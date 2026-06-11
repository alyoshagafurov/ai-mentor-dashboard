"""Seed the database with realistic demo data.

Run with:  python -m app.db.seed

Creates an admin account, a demo account, a fleet of sample users for the
admin dashboard, chat history, and 14 days of analytics events so every
chart looks alive on first launch. Idempotent: re-running is a no-op.
"""

import asyncio
import random
from datetime import datetime, timedelta, timezone

from app.core.security import hash_password
from app.db.session import SessionLocal, init_db
from app.models.analytics import AnalyticsEvent
from app.models.chat import ChatSession, Message
from app.models.enums import MessageRole, Plan, Role, SubscriptionStatus
from app.models.subscription import Subscription
from app.models.user import User
from app.repositories.user_repo import UserRepository

DEMO_EMAIL = "demo@aimentor.app"
ADMIN_EMAIL = "admin@aimentor.app"

SAMPLE_NAMES = [
    ("Sarah Chen", "sarah.chen@example.com", Plan.PRO),
    ("Marcus Webb", "marcus.webb@example.com", Plan.PRO),
    ("Aisha Patel", "aisha.patel@example.com", Plan.ENTERPRISE),
    ("David Kim", "david.kim@example.com", Plan.FREE),
    ("Elena Rossi", "elena.rossi@example.com", Plan.PRO),
    ("Tom Nguyen", "tom.nguyen@example.com", Plan.FREE),
    ("Maya Johnson", "maya.johnson@example.com", Plan.ENTERPRISE),
    ("Leo Martins", "leo.martins@example.com", Plan.FREE),
    ("Hana Suzuki", "hana.suzuki@example.com", Plan.PRO),
    ("Omar Haddad", "omar.haddad@example.com", Plan.FREE),
]

SKILLS = ["Python", "System Design", "Frontend", "Career", "Algorithms"]

SAMPLE_CHAT = [
    (MessageRole.USER, "How do I structure a scalable FastAPI application?"),
    (
        MessageRole.ASSISTANT,
        "Great question — use a layered architecture. Keep routers thin, push "
        "business logic into services, and isolate DB access in repositories. "
        "That separation makes the app testable and easy to grow.",
    ),
    (MessageRole.USER, "What about authentication?"),
    (
        MessageRole.ASSISTANT,
        "Use JWT access tokens with hashed passwords (bcrypt). Put the token "
        "verification in a single dependency so every protected route reuses it.",
    ),
]

_PLAN_AMOUNT = {Plan.FREE: 0, Plan.PRO: 19, Plan.ENTERPRISE: 64}


def _amount(plan: Plan) -> float:
    return _PLAN_AMOUNT[plan]


async def seed() -> None:
    await init_db()

    async with SessionLocal() as db:
        users = UserRepository(db)
        if await users.get_by_email(DEMO_EMAIL):
            print("✓ Database already seeded — nothing to do.")
            return

        now = datetime.now(timezone.utc)

        # --- Core accounts ---
        admin = User(
            email=ADMIN_EMAIL,
            full_name="Alex Morgan",
            hashed_password=hash_password("admin12345"),
            role=Role.ADMIN,
            plan=Plan.ENTERPRISE,
            avatar_url=None,
        )
        demo = User(
            email=DEMO_EMAIL,
            full_name="Jordan Rivera",
            hashed_password=hash_password("demo12345"),
            role=Role.USER,
            plan=Plan.PRO,
        )
        db.add_all([admin, demo])
        await db.flush()

        for u in (admin, demo):
            db.add(
                Subscription(
                    user_id=u.id,
                    plan=Plan(u.plan),
                    status=SubscriptionStatus.ACTIVE,
                    amount=_amount(Plan(u.plan)),
                    seats=1,
                    current_period_end=now + timedelta(days=23),
                )
            )

        # --- Sample users (spread sign-ups across the last 14 days) ---
        for i, (name, email, plan) in enumerate(SAMPLE_NAMES):
            created = now - timedelta(days=random.randint(0, 13), hours=i)
            u = User(
                email=email,
                full_name=name,
                hashed_password=hash_password("password123"),
                plan=plan,
                created_at=created,
            )
            db.add(u)
            await db.flush()
            db.add(
                Subscription(
                    user_id=u.id,
                    plan=plan,
                    status=SubscriptionStatus.ACTIVE,
                    amount=_amount(plan),
                    current_period_end=now + timedelta(days=20),
                )
            )
            # a few activity events per sample user (drives admin "active today")
            for _ in range(random.randint(1, 6)):
                db.add(
                    AnalyticsEvent(
                        user_id=u.id,
                        event_type="message_sent",
                        value=random.randint(80, 400),
                        created_at=now - timedelta(hours=random.randint(0, 36)),
                    )
                )

        # --- Demo user chat history ---
        session = ChatSession(
            user_id=demo.id,
            title="Scaling a FastAPI backend",
            created_at=now - timedelta(days=1),
        )
        db.add(session)
        await db.flush()
        for j, (role, content) in enumerate(SAMPLE_CHAT):
            db.add(
                Message(
                    session_id=session.id,
                    role=role,
                    content=content,
                    tokens=len(content) // 4,
                    created_at=now - timedelta(days=1, minutes=-j),
                )
            )

        extra_session = ChatSession(
            user_id=demo.id,
            title="Career growth roadmap",
            created_at=now - timedelta(hours=5),
        )
        db.add(extra_session)

        # --- 14 days of demo analytics so the dashboard is rich ---
        for d in range(14):
            day = now - timedelta(days=13 - d)
            for _ in range(random.randint(2, 11)):
                db.add(
                    AnalyticsEvent(
                        user_id=demo.id,
                        event_type="message_sent",
                        value=random.randint(120, 520),
                        created_at=day
                        + timedelta(hours=random.randint(8, 22)),
                    )
                )
            db.add(
                AnalyticsEvent(
                    user_id=demo.id,
                    event_type="skill",
                    label=random.choice(SKILLS),
                    created_at=day,
                )
            )

        await db.commit()

    print("✅ Seed complete.")
    print(f"   Admin → {ADMIN_EMAIL} / admin12345")
    print(f"   Demo  → {DEMO_EMAIL} / demo12345")


if __name__ == "__main__":
    asyncio.run(seed())
