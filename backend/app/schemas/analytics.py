"""Dashboard / analytics response schemas."""

from pydantic import BaseModel

from app.schemas.user import UserRead


class StatBlock(BaseModel):
    total_messages: int
    messages_delta: float
    active_sessions: int
    sessions_delta: float
    tokens_used: int
    tokens_delta: float
    streak_days: int
    streak_delta: int


class ActivityPoint(BaseModel):
    date: str
    messages: int
    tokens: int


class NamedValue(BaseModel):
    name: str
    value: int


class RecentActivity(BaseModel):
    id: str
    type: str
    title: str
    description: str
    created_at: str


class UsageStat(BaseModel):
    label: str
    used: int
    limit: int
    unit: str


class DashboardOverview(BaseModel):
    stats: StatBlock
    activity: list[ActivityPoint]
    skill_distribution: list[NamedValue]
    recent_activity: list[RecentActivity]
    usage: list[UsageStat]


class AdminTotals(BaseModel):
    users: int
    users_delta: float
    mrr: float
    mrr_delta: float
    active_today: int
    active_delta: float
    messages_total: int
    messages_delta: float


class SignupPoint(BaseModel):
    date: str
    count: int


class AdminOverview(BaseModel):
    totals: AdminTotals
    signups: list[SignupPoint]
    plan_breakdown: list[NamedValue]
    recent_users: list[UserRead]
