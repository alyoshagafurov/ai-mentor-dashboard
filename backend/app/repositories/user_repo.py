"""User data-access."""

from sqlalchemy import desc, func, select

from app.models.user import User
from app.repositories.base import BaseRepository


class UserRepository(BaseRepository[User]):
    model = User

    async def get_by_email(self, email: str) -> User | None:
        result = await self.db.execute(
            select(User).where(func.lower(User.email) == email.lower())
        )
        return result.scalar_one_or_none()

    async def recent(self, limit: int = 8) -> list[User]:
        result = await self.db.execute(
            select(User).order_by(desc(User.created_at)).limit(limit)
        )
        return list(result.scalars().all())

    async def count_by_plan(self) -> dict[str, int]:
        result = await self.db.execute(
            select(User.plan, func.count()).group_by(User.plan)
        )
        return {plan: count for plan, count in result.all()}
