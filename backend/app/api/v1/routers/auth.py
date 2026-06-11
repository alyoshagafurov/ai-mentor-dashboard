"""Authentication endpoints."""

from fastapi import APIRouter, status

from app.core.deps import DbSession
from app.schemas.auth import LoginRequest, RegisterRequest, Token
from app.schemas.user import UserRead
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=Token, status_code=status.HTTP_201_CREATED)
async def register(payload: RegisterRequest, db: DbSession) -> Token:
    user, token = await AuthService(db).register(payload)
    return Token(access_token=token, user=UserRead.model_validate(user))


@router.post("/login", response_model=Token)
async def login(payload: LoginRequest, db: DbSession) -> Token:
    user, token = await AuthService(db).authenticate(
        payload.email, payload.password
    )
    return Token(access_token=token, user=UserRead.model_validate(user))
