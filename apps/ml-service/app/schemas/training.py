from pydantic import BaseModel, Field
from typing import Any


class TrainingRow(BaseModel):
    transaction_id: str
    transaction_time: str
    transaction_type: str
    channel: str
    amount: float
    currency: str = "GHS"
    sender_wallet_id: str | None = None
    sender_phone_hash: str | None = None
    receiver_wallet_id: str | None = None
    receiver_phone_hash: str | None = None
    agent_id: str | None = None
    merchant_id: str | None = None
    device_id: str | None = None
    sim_id: str | None = None
    location_region: str | None = None
    location_district: str | None = None
    location_latitude: float | None = None
    location_longitude: float | None = None
    transaction_status: str
    balance_before: float | None = None
    balance_after: float | None = None
    fees: float | None = None
    commission: float | None = None
    is_fraud: int | bool | None = None
    fraud_type: str | None = None
    fraud_confirmed_at: str | None = None
    case_id: str | None = None


class TrainingRequest(BaseModel):
    rows: list[TrainingRow] = Field(default_factory=list)
    model_name: str = "mobile-money-fraud-detector"
    model_version: str | None = None
    model_type: str = "GRADIENT_BOOSTING"


class ValidationResponse(BaseModel):
    valid: bool
    errors: list[str]
    profile: dict[str, Any]
