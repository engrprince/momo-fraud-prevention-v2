from pydantic import BaseModel


class ScoringRequest(BaseModel):
    transaction_id: str
    transaction_type: str = "P2P_TRANSFER"
    channel: str = "APP"
    amount: float
    currency: str = "GHS"
    sender_wallet_id: str | None = None
    receiver_wallet_id: str | None = None
    agent_id: str | None = None
    merchant_id: str | None = None
    device_id: str | None = None
    sim_id: str | None = None
    location_region: str | None = None
    location_district: str | None = None
    transaction_status: str = "SUCCESS"


class ScoringResponse(BaseModel):
    transaction_id: str
    model_version: str
    ml_score: float
    risk_level: str
    top_reasons: list[str]
    recommended_action: str
    scored_at: str
