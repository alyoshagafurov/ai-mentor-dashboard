"""Aggregate the v1 API routers."""

from fastapi import APIRouter

from app.api.v1.routers import admin, analytics, auth, chat, users

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(users.router)
api_router.include_router(chat.router)
api_router.include_router(analytics.router)
api_router.include_router(admin.router)
