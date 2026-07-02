from fastapi import FastAPI
from app.api.routes_drift import router as drift_router
from app.api.routes_health import router as health_router
from app.api.routes_models import router as models_router
from app.api.routes_scoring import router as scoring_router
from app.api.routes_training import router as training_router
from app.core.config import settings

app = FastAPI(title="Mobile Money Fraud ML Service", version="1.0.0")
app.include_router(health_router)
app.include_router(training_router)
app.include_router(scoring_router)
app.include_router(models_router)
app.include_router(drift_router)


@app.get("/")
def root() -> dict[str, str]:
    return {"service": settings.service_name, "status": "ok"}
