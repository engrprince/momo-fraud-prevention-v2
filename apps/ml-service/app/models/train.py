from datetime import datetime, timezone
from typing import Any
from app.data.validators import validate_training_rows
from app.features.builder import build_feature_matrix
from app.models.evaluate import metrics_report
from app.models.predict import score_transaction
from app.models.registry import save_model_metadata


def train_model(rows: list[dict[str, Any]], model_name: str, model_version: str | None, model_type: str) -> dict[str, Any]:
    validation = validate_training_rows(rows)
    if not validation["valid"]:
        raise ValueError("; ".join(validation["errors"]))
    features, feature_names = build_feature_matrix(rows)
    labels = [int(row.get("is_fraud") or 0) for row in rows]
    scores = [score_transaction({"transaction_id": row["transaction_id"], **row})["ml_score"] for row in rows]
    metadata = {
        "model_name": model_name,
        "model_version": model_version or f"model-{int(datetime.now(timezone.utc).timestamp())}",
        "model_type": model_type,
        "status": "TRAINED",
        "metrics": metrics_report(labels, scores),
        "feature_names": feature_names,
        "feature_count": len(features[0]) if features else 0,
        "trained_at": datetime.now(timezone.utc).isoformat(),
        "deployed_at": None,
    }
    return save_model_metadata(metadata)
