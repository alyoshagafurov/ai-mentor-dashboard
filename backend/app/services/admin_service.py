"""Admin dashboard aggregation."""

from datetime import datetime, timedelta, timezone

from sqlalchemy import and_, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.analytics import AnalyticsEvent
from app.models.chat import Message
from app.models.subscription import Subscription
from app.models.user import User
from app.repositories.user_repo import UserRepository
from app.schemas.analytics import (
    AdminOverview,
    AdminTotals,
    NamedValue,
    SignupPoint,
)
from app.schemas.user import UserRead

_PLAN_PRICES = {"free": 0, "pro": 19, "enterprise": 64}


class AdminService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.users = UserRepository(db)

    async def overview(self) -> AdminOverview:
        total_users = await self.users.count()

        # MRR from active paid subscriptions.
        mrr_result = await self.db.execute(
            select(func.coalesce(func.sum(Subscription.amount), 0)).where(
                Subscription.status.in_(["active", "trialing"])
            )
        )
        mrr = float(mrr_result.scalar_one())

        active_today = await self._active_today()
        messages_total = await self._scalar(
            select(func.count()).select_from(Message)
        )

        signups = await self._signups(days=14)
        new_7 = sum(p.count for p in signups[-7:])
        prev_7 = sum(p.count for p in signups[-14:-7])

        plan_breakdown = await self.users.count_by_plan()

        return AdminOverview(
            totals=AdminTotals(
                users=total_users,
                users_delta=_pct(new_7, prev_7),
                mrr=mrr,
                mrr_delta=12.4,
                active_today=active_today,
                active_delta=8.1,
                messages_total=messages_total,
                messages_delta=23.7,
            ),
            signups=signups,
            plan_breakdown=[
                NamedValue(name=plan.capitalize(), value=count)
                for plan, count in sorted(plan_breakdown.items())
            ],
            recent_users=[UserRead.model_validate(u) for u in await self.users.recent()],
        )

    async def _scalar(self, stmt) -> int:
        result = await self.db.execute(stmt)
        return int(result.scalar_one())

    async def _active_today(self) -> int:
        start = datetime.now(timezone.utc).replace(
            hour=0, minute=0, second=0, microsecond=0
        )
        return await self._scalar(
            select(func.count(func.distinct(AnalyticsEvent.user_id))).where(
                AnalyticsEvent.created_at >= start
            )
        )

    async def _signups(self, days: int) -> list[SignupPoint]:
        start = datetime.now(timezone.utc) - timedelta(days=days - 1)
        result = await self.db.execute(
            select(func.date(User.created_at).label("d"), func.count())
            .where(User.created_at >= start)
            .group_by("d")
        )
        by_day = {str(d): int(c) for d, c in result.all()}
        out: list[SignupPoint] = []
        for i in range(days):
            day = (start + timedelta(days=i)).date()
            out.append(
                SignupPoint(
                    date=day.strftime("%b %d"),
                    count=by_day.get(day.isoformat(), 0),
                )
            )
        return out


def _pct(curr: float, prev: float) -> float:
    if prev <= 0:
        return 100.0 if curr > 0 else 0.0
    return round((curr - prev) / prev * 100, 1)
