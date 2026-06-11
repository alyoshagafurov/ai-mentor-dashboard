"""Chat session & messaging endpoints (incl. SSE streaming)."""

import json

from fastapi import APIRouter, status
from fastapi.responses import StreamingResponse

from app.core.deps import CurrentUser, DbSession
from app.schemas.chat import (
    ChatSessionDetail,
    ChatSessionRead,
    MessageCreate,
    MessageRead,
    SessionCreate,
    SessionUpdate,
)
from app.services.chat_service import ChatService

router = APIRouter(prefix="/chat", tags=["chat"])


@router.get("/sessions", response_model=list[ChatSessionRead])
async def list_sessions(user: CurrentUser, db: DbSession):
    return await ChatService(db).list_sessions(user.id)


@router.post(
    "/sessions",
    response_model=ChatSessionRead,
    status_code=status.HTTP_201_CREATED,
)
async def create_session(
    payload: SessionCreate, user: CurrentUser, db: DbSession
):
    session = await ChatService(db).create_session(user.id, payload.title)
    return ChatSessionRead(
        id=session.id,
        title=session.title,
        created_at=session.created_at,
        updated_at=session.updated_at,
        message_count=0,
    )


@router.get("/sessions/{session_id}", response_model=ChatSessionDetail)
async def get_session(session_id: str, user: CurrentUser, db: DbSession):
    session = await ChatService(db).get_detail(session_id, user.id)
    return ChatSessionDetail(
        id=session.id,
        title=session.title,
        created_at=session.created_at,
        updated_at=session.updated_at,
        message_count=len(session.messages),
        messages=[MessageRead.model_validate(m) for m in session.messages],
    )


@router.patch("/sessions/{session_id}", response_model=ChatSessionRead)
async def rename_session(
    session_id: str, payload: SessionUpdate, user: CurrentUser, db: DbSession
):
    session = await ChatService(db).rename(session_id, user.id, payload.title)
    return ChatSessionRead(
        id=session.id,
        title=session.title,
        created_at=session.created_at,
        updated_at=session.updated_at,
    )


@router.delete("/sessions/{session_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_session(session_id: str, user: CurrentUser, db: DbSession):
    await ChatService(db).delete(session_id, user.id)


@router.post("/sessions/{session_id}/messages")
async def send_message(
    session_id: str,
    payload: MessageCreate,
    user: CurrentUser,
    db: DbSession,
):
    user_msg, assistant_msg = await ChatService(db).send_message(
        session_id, user.id, payload.content
    )
    return {
        "user_message": MessageRead.model_validate(user_msg),
        "assistant_message": MessageRead.model_validate(assistant_msg),
    }


@router.post("/sessions/{session_id}/stream")
async def stream_message(
    session_id: str,
    payload: MessageCreate,
    user: CurrentUser,
    db: DbSession,
):
    service = ChatService(db)

    async def event_stream():
        async for token in service.stream_message(
            session_id, user.id, payload.content
        ):
            yield f"data: {json.dumps({'token': token})}\n\n"
        yield "data: [DONE]\n\n"

    return StreamingResponse(
        event_stream(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
