"""Chat orchestration: sessions, messages, and mentor replies."""

from collections.abc import AsyncGenerator

from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.analytics import AnalyticsEvent
from app.models.chat import ChatSession, Message
from app.models.enums import MessageRole
from app.repositories.chat_repo import ChatRepository
from app.schemas.chat import ChatSessionRead
from app.services import ai_service


class ChatService:
    def __init__(self, db: AsyncSession) -> None:
        self.db = db
        self.repo = ChatRepository(db)

    async def list_sessions(self, user_id: str) -> list[ChatSessionRead]:
        sessions = await self.repo.list_for_user(user_id)
        out: list[ChatSessionRead] = []
        for s in sessions:
            last = await self.repo.last_message(s.id)
            out.append(
                ChatSessionRead(
                    id=s.id,
                    title=s.title,
                    created_at=s.created_at,
                    updated_at=s.updated_at,
                    message_count=await self.repo.message_count(s.id),
                    last_message_preview=(last.content[:80] if last else None),
                )
            )
        return out

    async def create_session(
        self, user_id: str, title: str | None
    ) -> ChatSession:
        session = ChatSession(user_id=user_id, title=title or "New conversation")
        await self.repo.add(session)
        self.db.add(
            AnalyticsEvent(user_id=user_id, event_type="session_created")
        )
        await self.db.commit()
        await self.db.refresh(session)
        return session

    async def _owned_session(self, session_id: str, user_id: str) -> ChatSession:
        session = await self.repo.get_with_messages(session_id, user_id)
        if session is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Conversation not found",
            )
        return session

    async def get_detail(self, session_id: str, user_id: str) -> ChatSession:
        return await self._owned_session(session_id, user_id)

    async def rename(self, session_id: str, user_id: str, title: str) -> ChatSession:
        session = await self._owned_session(session_id, user_id)
        session.title = title
        await self.db.commit()
        await self.db.refresh(session)
        return session

    async def delete(self, session_id: str, user_id: str) -> None:
        session = await self._owned_session(session_id, user_id)
        await self.repo.delete(session)
        await self.db.commit()

    async def _persist_exchange(
        self, session: ChatSession, prompt: str, reply: str
    ) -> tuple[Message, Message]:
        user_msg = Message(
            session_id=session.id,
            role=MessageRole.USER,
            content=prompt,
            tokens=ai_service.estimate_tokens(prompt),
        )
        assistant_msg = Message(
            session_id=session.id,
            role=MessageRole.ASSISTANT,
            content=reply,
            tokens=ai_service.estimate_tokens(reply),
        )
        self.db.add_all([user_msg, assistant_msg])

        # Auto-title a fresh conversation from the first user prompt.
        if session.title == "New conversation":
            session.title = prompt[:48] + ("…" if len(prompt) > 48 else "")

        self.db.add(
            AnalyticsEvent(
                user_id=session.user_id,
                event_type="message_sent",
                value=assistant_msg.tokens,
            )
        )
        await self.db.commit()
        await self.db.refresh(user_msg)
        await self.db.refresh(assistant_msg)
        return user_msg, assistant_msg

    async def send_message(
        self, session_id: str, user_id: str, content: str
    ) -> tuple[Message, Message]:
        """Non-streaming: persist prompt + full reply, return both."""
        session = await self._owned_session(session_id, user_id)
        reply = ai_service.generate_reply(content)
        return await self._persist_exchange(session, content, reply)

    async def stream_message(
        self, session_id: str, user_id: str, content: str
    ) -> AsyncGenerator[str, None]:
        """Stream the reply token-by-token, persisting once complete."""
        session = await self._owned_session(session_id, user_id)
        chunks: list[str] = []
        async for token in ai_service.stream_reply(content):
            chunks.append(token)
            yield token
        await self._persist_exchange(session, content, "".join(chunks))
