"""Admin-only endpoints (role-guarded)."""

from fastapi import APIRouter, HTTPException, status

from app.core.deps import CurrentAdmin, DbSession
from app.models.user import User
from app.repositories.user_repo import UserRepository
from app.schemas.analytics import AdminOverview
from app.schemas.user import UserRead
from app.services.admin_service import AdminService

router = APIRouter(prefix="/admin", tags=["admin"])


@router.get("/overview", response_model=AdminOverview)
async def admin_overview(_: CurrentAdmin, db: DbSession) -> AdminOverview:
    return await AdminService(db).overview()


@router.get("/users", response_model=list[UserRead])
async def list_users(
    _: CurrentAdmin, db: DbSession, limit: int = 50, offset: int = 0
) -> list[UserRead]:
    users = await UserRepository(db).list(limit=limit, offset=offset)
    return [UserRead.model_validate(u) for u in users]


@router.patch("/users/{user_id}/toggle-active", response_model=UserRead)
async def toggle_active(
    user_id: str, admin: CurrentAdmin, db: DbSession
) -> UserRead:
    target = await UserRepository(db).get(user_id)
    if not target:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="User not found"
        )
    if target.id == admin.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You cannot deactivate your own account",
        )
    target.is_active = not target.is_active
    await db.commit()
    await db.refresh(target)
    return UserRead.model_validate(target)
