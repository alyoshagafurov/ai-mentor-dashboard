"""Chat session & message data-access."""

from sqlalchemy import desc, func, select
from sqlalchemy.orm import selectinload

from app.models.chat import ChatSession, Message
from app.repositories.base import BaseRepository


class ChatRepository(BaseRepository[ChatSession]):
    model = ChatSession

    async def list_for_user(self, user_id: str) -> list[ChatSession]:
        result = await self.db.execute(
            select(ChatSession)
            .where(ChatSession.user_id == user_id)
            .order_by(desc(ChatSession.updated_at))
        )
        return list(result.scalars().all())

    async def get_with_messages(
        self, session_id: str, user_id: str
    ) -> ChatSession | None:
        result = await self.db.execute(
            select(ChatSession)
            .where(
                ChatSession.id == session_id,
                ChatSession.user_id == user_id,
            )
            .options(selectinload(ChatSession.messages))
        )
        return result.scalar_one_or_none()

    async def message_count(self, session_id: str) -> int:
        result = await self.db.execute(
            select(func.count())
            .select_from(Message)
            .where(Message.session_id == session_id)
        )
        return int(result.scalar_one())

    async def last_message(self, session_id: str) -> Message | None:
        result = await self.db.execute(
            select(Message)
            .where(Message.session_id == session_id)
            .order_by(desc(Message.created_at))
            .limit(1)
        )
        return result.scalar_one_or_none()

    async def add_message(self, message: Message) -> Message:
        self.db.add(message)
        await self.db.flush()
        return message

    async def total_messages_for_user(self, user_id: str) -> int:
        result = await self.db.execute(
            select(func.count())
            .select_from(Message)
            .join(ChatSession, Message.session_id == ChatSession.id)
            .where(ChatSession.user_id == user_id)
        )
        return int(result.scalar_one())
