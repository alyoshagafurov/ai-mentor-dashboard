"""User-facing analytics / dashboard endpoints."""

from fastapi import APIRouter

from app.core.deps import CurrentUser, DbSession
from app.schemas.analytics import DashboardOverview
from app.services.analytics_service import AnalyticsService

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("/overview", response_model=DashboardOverview)
async def dashboard_overview(user: CurrentUser, db: DbSession) -> DashboardOverview:
    return await AnalyticsService(db).dashboard(user)
