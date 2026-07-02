from pathlib import Path
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    service_name: str = "mmfp-ml-service"
    ml_service_port: int = 8000
    model_registry_dir: Path = Path("model_registry")
    min_supervised_rows: int = 20
    deployment_recall_threshold: float = 0.60


settings = Settings()
settings.model_registry_dir.mkdir(parents=True, exist_ok=True)
