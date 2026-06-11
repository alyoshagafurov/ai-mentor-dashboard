"""Authentication & registration business logic."""

from datetime import datetime, timedelta, timezone

from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.security import (
    create_access_token,
    hash_password,
    verify_password,
)
from app.models.enums import Plan, SubscriptionStatus
from app.models.subscription import Subscription
from app.models.user import User
from app.repositories.user_repo import UserRepository
from app.schemas.auth import RegisterRequest


class AuthService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.users = UserRepository(db)

    async def register(self, data: RegisterRequest) -> tuple[User, str]:
        existing = await self.users.get_by_email(data.email)
        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="An account with this email already exists",
            )

        user = User(
            email=data.email.lower(),
            full_name=data.full_name.strip(),
            hashed_password=hash_password(data.password),
            plan=Plan.FREE,
        )
        await self.users.add(user)

        # Every new user gets a free subscription record.
        self.db.add(
            Subscription(
                user_id=user.id,
                plan=Plan.FREE,
                status=SubscriptionStatus.ACTIVE,
                amount=0,
                current_period_end=datetime.now(timezone.utc) + timedelta(days=30),
            )
        )
        await self.db.commit()
        await self.db.refresh(user)

        return user, create_access_token(user.id)

    async def authenticate(self, email: str, password: str) -> tuple[User, str]:
        user = await self.users.get_by_email(email)
        if not user or not verify_password(password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password",
            )
        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="This account has been deactivated",
            )
        return user, create_access_token(user.id)
