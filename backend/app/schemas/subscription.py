"""Subscription schemas."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict

from app.models.enums import Plan, SubscriptionStatus


class SubscriptionRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    plan: Plan
    status: SubscriptionStatus
    seats: int
    amount: float
    current_period_end: datetime | None = None
