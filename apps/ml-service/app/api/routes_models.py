from fastapi import APIRouter, HTTPException
from app.models.registry import get_model, list_models, mark_deployed

router = APIRouter(prefix="/api/v1")


@router.get("/models")
def models() -> list[dict]:
    return list_models()


@router.get("/models/{model_version}")
def model(model_version: str) -> dict:
    metadata = get_model(model_version)
    if metadata is None:
        raise HTTPException(status_code=404, detail="Model not found")
    return metadata


@router.post("/models/{model_version}/deploy")
def deploy(model_version: str) -> dict:
    try:
        return mark_deployed(model_version)
    except KeyError as error:
        raise HTTPException(status_code=404, detail="Model not found") from error


@router.post("/models/{model_version}/rollback")
def rollback(model_version: str) -> dict:
    return deploy(model_version)
