from datetime import datetime, timezone
from typing import Any


def risk_level(score: float) -> str:
    if score >= 0.75:
        return "CRITICAL"
    if score >= 0.50:
        return "HIGH"
    if score >= 0.25:
        return "MEDIUM"
    return "LOW"


def action_for_risk(level: str) -> str:
    return {
        "LOW": "ALLOW",
        "MEDIUM": "ALLOW_WITH_MONITORING",
        "HIGH": "HOLD_AND_REVIEW",
        "CRITICAL": "ESCALATE_TO_FRAUD_TEAM",
    }.get(level, "ALLOW")


def score_transaction(row: dict[str, Any], model_version: str = "baseline-local-v1") -> dict[str, Any]:
    amount = float(row.get("amount") or 0)
    score = 0.08
    reasons = []
    if amount >= 5000:
        score += 0.42
        reasons.append("High transaction amount relative to typical wallet activity")
    if row.get("channel") == "USSD":
        score += 0.08
        reasons.append("USSD transaction channel adds monitoring weight")
    if row.get("device_id") and row.get("sim_id"):
        score += 0.08
        reasons.append("Device and SIM attributes evaluated for sender behavior")
    if row.get("transaction_status") == "FAILED":
        score += 0.12
        reasons.append("Failed transaction status pattern increased risk")
    score = min(score, 0.99)
    level = risk_level(score)
    return {
        "transaction_id": row["transaction_id"],
        "model_version": model_version,
        "ml_score": round(score, 4),
        "risk_level": level,
        "top_reasons": reasons[:3] or ["Transaction is within baseline behavioral thresholds"],
        "recommended_action": action_for_risk(level),
        "scored_at": datetime.now(timezone.utc).isoformat(),
    }
