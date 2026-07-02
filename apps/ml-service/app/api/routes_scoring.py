from fastapi import APIRouter
from app.models.predict import score_transaction
from app.models.registry import deployed_model
from app.schemas.scoring import ScoringRequest

router = APIRouter(prefix="/api/v1")
SCORES: list[float] = []


@router.post("/score")
def score(request: ScoringRequest) -> dict:
    model = deployed_model()
    result = score_transaction(request.model_dump(), model_version=(model or {}).get("model_version", "baseline-local-v1"))
    SCORES.append(result["ml_score"])
    return result
