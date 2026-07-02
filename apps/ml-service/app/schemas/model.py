from pydantic import BaseModel
from typing import Any


class ModelMetadata(BaseModel):
    model_name: str
    model_version: str
    model_type: str
    status: str
    metrics: dict[str, Any]
    feature_names: list[str]
    artifact_path: str | None = None
    trained_at: str | None = None
    deployed_at: str | None = None
