import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from app.core.config import settings


def registry_path(model_version: str) -> Path:
    return settings.model_registry_dir / f"{model_version}.json"


def save_model_metadata(metadata: dict[str, Any]) -> dict[str, Any]:
    path = registry_path(metadata["model_version"])
    metadata["artifact_path"] = str(path)
    path.write_text(json.dumps(metadata, indent=2), encoding="utf-8")
    return metadata


def list_models() -> list[dict[str, Any]]:
    return [json.loads(path.read_text(encoding="utf-8")) for path in settings.model_registry_dir.glob("*.json")]


def get_model(model_version: str) -> dict[str, Any] | None:
    path = registry_path(model_version)
    if not path.exists():
        return None
    return json.loads(path.read_text(encoding="utf-8"))


def mark_deployed(model_version: str) -> dict[str, Any]:
    models = list_models()
    selected = None
    for metadata in models:
        metadata["status"] = "ARCHIVED" if metadata["status"] == "DEPLOYED" else metadata["status"]
        if metadata["model_version"] == model_version:
            metadata["status"] = "DEPLOYED"
            metadata["deployed_at"] = datetime.now(timezone.utc).isoformat()
            selected = metadata
        save_model_metadata(metadata)
    if selected is None:
        raise KeyError(model_version)
    return selected


def deployed_model() -> dict[str, Any] | None:
    for metadata in list_models():
        if metadata.get("status") == "DEPLOYED":
            return metadata
    models = list_models()
    return models[-1] if models else None
