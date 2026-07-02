from datetime import datetime
from typing import Any
from app.data.schema import VALID_CHANNELS, VALID_STATUSES


def validate_training_rows(rows: list[dict[str, Any]]) -> dict[str, Any]:
    errors: list[str] = []
    seen: set[str] = set()
    previous_time: datetime | None = None
    fraud_count = 0

    if not rows:
        errors.append("Training data must contain at least one row")

    for index, row in enumerate(rows):
        for field in ["transaction_id", "transaction_time", "amount", "transaction_status", "channel", "is_fraud"]:
            if row.get(field) in (None, ""):
                errors.append(f"Row {index} missing {field}")

        transaction_id = str(row.get("transaction_id", ""))
        if transaction_id in seen:
            errors.append(f"Duplicate transaction_id {transaction_id}")
        seen.add(transaction_id)

        try:
            amount = float(row.get("amount", 0))
            if amount < 0 and row.get("transaction_type") not in {"REVERSAL", "REFUND"}:
                errors.append(f"Row {index} has negative amount")
        except (TypeError, ValueError):
            errors.append(f"Row {index} has invalid amount")

        if row.get("transaction_status") not in VALID_STATUSES:
            errors.append(f"Row {index} has invalid transaction_status")
        if row.get("channel") not in VALID_CHANNELS:
            errors.append(f"Row {index} has invalid channel")
        if row.get("is_fraud") not in (0, 1, "0", "1", True, False):
            errors.append(f"Row {index} has invalid fraud label")
        if int(row.get("is_fraud") or 0) == 1:
            fraud_count += 1

        try:
            current_time = datetime.fromisoformat(str(row.get("transaction_time")).replace("Z", "+00:00"))
            if previous_time and current_time < previous_time:
                pass
            previous_time = current_time
        except ValueError:
            errors.append(f"Row {index} has invalid transaction_time")

    if len(rows) >= 20 and fraud_count == 0:
        errors.append("Sufficient fraud examples required for supervised training")

    return {
        "valid": not errors,
        "errors": errors,
        "profile": {
            "row_count": len(rows),
            "duplicate_count": max(0, len(rows) - len(seen)),
            "fraud_count": fraud_count,
            "fraud_rate": round(fraud_count / len(rows), 4) if rows else 0,
            "class_imbalance_ratio": round((len(rows) - fraud_count) / max(fraud_count, 1), 4) if rows else 0,
        },
    }
