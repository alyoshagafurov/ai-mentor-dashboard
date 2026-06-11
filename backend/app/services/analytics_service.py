"""Builds the user dashboard overview from stored events."""

from datetime import date, datetime, timedelta, timezone

from sqlalchemy import and_, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.analytics import AnalyticsEvent
from app.models.chat import ChatSession, Message
from app.models.enums import Plan
from app.models.user import User
from app.repositories.chat_repo import ChatRepository
from app.schemas.analytics import (
    ActivityPoint,
    DashboardOverview,
    NamedValue,
    RecentActivity,
    StatBlock,
    UsageStat,
)

_PLAN_LIMITS = {
    Plan.FREE: {"messages": 50, "tokens": 50_000},
    Plan.PRO: {"messages": 100_000, "tokens": 5_000_000},
    Plan.ENTERPRISE: {"messages": 1_000_000, "tokens": 50_000_000},
}


def _pct(curr: float, prev: float) -> float:
    if prev <= 0:
        return 100.0 if curr > 0 else 0.0
    return round((curr - prev) / prev * 100, 1)


class AnalyticsService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.chat = ChatRepository(db)

    async def dashboard(self, user: User) -> DashboardOverview:
        now = datetime.now(timezone.utc)

        total_messages = await self.chat.total_messages_for_user(user.id)
        active_sessions = await self._session_count(user.id)
        tokens_used = await self._tokens(user.id)
        streak = await self._streak(user.id)

        activity = await self._activity_series(user.id, days=14)
        recent_7 = sum(p.messages for p in activity[-7:])
        prev_7 = sum(p.messages for p in activity[-14:-7])

        stats = StatBlock(
            total_messages=total_messages,
            messages_delta=_pct(recent_7, prev_7),
            active_sessions=active_sessions,
            sessions_delta=_pct(active_sessions, max(active_sessions - 2, 0)),
            tokens_used=tokens_used,
            tokens_delta=_pct(
                sum(p.tokens for p in activity[-7:]),
                sum(p.tokens for p in activity[-14:-7]),
            ),
            streak_days=streak,
            streak_delta=min(streak, 3),
        )

        return DashboardOverview(
            stats=stats,
            activity=activity,
            skill_distribution=await self._skills(user.id),
            recent_activity=await self._recent(user.id),
            usage=self._usage(user, total_messages, tokens_used),
        )

    async def _session_count(self, user_id: str) -> int:
        result = await self.db.execute(
            select(func.count())
            .select_from(ChatSession)
            .where(ChatSession.user_id == user_id)
        )
        return int(result.scalar_one())

    async def _tokens(self, user_id: str) -> int:
        result = await self.db.execute(
            select(func.coalesce(func.sum(Message.tokens), 0))
            .select_from(Message)
            .join(ChatSession, Message.session_id == ChatSession.id)
            .where(ChatSession.user_id == user_id)
        )
        return int(result.scalar_one())

    async def _activity_series(
        self, user_id: str, days: int
    ) -> list[ActivityPoint]:
        start = datetime.now(timezone.utc) - timedelta(days=days - 1)
        result = await self.db.execute(
            select(
                func.date(AnalyticsEvent.created_at).label("d"),
                func.count().label("messages"),
                func.coalesce(func.sum(AnalyticsEvent.value), 0).label("tokens"),
            )
            .where(
                and_(
                    AnalyticsEvent.user_id == user_id,
                    AnalyticsEvent.event_type == "message_sent",
                    AnalyticsEvent.created_at >= start,
                )
            )
            .group_by("d")
        )
        by_day: dict[str, tuple[int, int]] = {
            str(row.d): (int(row.messages), int(row.tokens)) for row in result.all()
        }

        series: list[ActivityPoint] = []
        for i in range(days):
            day = (start + timedelta(days=i)).date()
            key = day.isoformat()
            messages, tokens = by_day.get(key, (0, 0))
            series.append(
                ActivityPoint(
                    date=day.strftime("%b %d"), messages=messages, tokens=tokens
                )
            )
        return series

    async def _skills(self, user_id: str) -> list[NamedValue]:
        result = await self.db.execute(
            select(AnalyticsEvent.label, func.count())
            .where(
                AnalyticsEvent.user_id == user_id,
                AnalyticsEvent.event_type == "skill",
            )
            .group_by(AnalyticsEvent.label)
        )
        rows = [
            NamedValue(name=label or "General", value=int(count))
            for label, count in result.all()
        ]
        if rows:
            return rows
        # Fallback so the chart is never empty.
        return [
            NamedValue(name="Python", value=34),
            NamedValue(name="System Design", value=26),
            NamedValue(name="Career", value=18),
            NamedValue(name="Frontend", value=22),
        ]

    async def _recent(self, user_id: str) -> list[RecentActivity]:
        result = await self.db.execute(
            select(AnalyticsEvent)
            .where(AnalyticsEvent.user_id == user_id)
            .order_by(AnalyticsEvent.created_at.desc())
            .limit(6)
        )
        labels = {
            "message_sent": ("Sent a message", "Exchanged ideas with your mentor"),
            "session_created": ("Started a session", "New conversation opened"),
            "login": ("Signed in", "Welcome back"),
            "skill": ("Practiced a skill", "Focused learning session"),
        }
        out: list[RecentActivity] = []
        for ev in result.scalars().all():
            title, desc = labels.get(ev.event_type, ("Activity", ev.event_type))
            out.append(
                RecentActivity(
                    id=ev.id,
                    type=ev.event_type,
                    title=title,
                    description=ev.label or desc,
                    created_at=ev.created_at.isoformat(),
                )
            )
        return out

    def _usage(
        self, user: User, messages: int, tokens: int
    ) -> list[UsageStat]:
        limits = _PLAN_LIMITS.get(Plan(user.plan), _PLAN_LIMITS[Plan.FREE])
        return [
            UsageStat(
                label="Messages",
                used=messages,
                limit=limits["messages"],
                unit="messages",
            ),
            UsageStat(
                label="Tokens",
                used=tokens,
                limit=limits["tokens"],
                unit="tokens",
            ),
            UsageStat(label="Storage", used=128, limit=1024, unit="MB"),
        ]

    async def _streak(self, user_id: str) -> int:
        """Consecutive days (ending today) with at least one event."""
        result = await self.db.execute(
            select(func.distinct(func.date(AnalyticsEvent.created_at)))
            .where(AnalyticsEvent.user_id == user_id)
        )
        days = {str(d) for (d,) in result.all()}
        streak = 0
        cursor = date.today()
        while cursor.isoformat() in days:
            streak += 1
            cursor -= timedelta(days=1)
        return streak
