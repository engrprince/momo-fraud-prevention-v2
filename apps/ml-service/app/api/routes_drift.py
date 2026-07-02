from fastapi import APIRouter
from app.api.routes_scoring import SCORES
from app.monitoring.drift import drift_report
from app.monitoring.feedback import add_feedback

router = APIRouter(prefix="/api/v1")


@router.get("/drift")
def drift() -> dict:
    return drift_report(SCORES)


@router.post("/feedback")
def feedback(entry: dict[str, str]) -> dict[str, str]:
    return add_feedback(entry)
