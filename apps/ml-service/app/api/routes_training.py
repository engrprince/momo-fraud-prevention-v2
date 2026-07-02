from fastapi import APIRouter, HTTPException
from app.data.validators import validate_training_rows
from app.models.train import train_model
from app.schemas.training import TrainingRequest

router = APIRouter(prefix="/api/v1")


@router.post("/validate-training-data")
def validate_training_data(request: TrainingRequest) -> dict:
    return validate_training_rows([row.model_dump() for row in request.rows])


@router.post("/train")
def train(request: TrainingRequest) -> dict:
    try:
        return train_model([row.model_dump() for row in request.rows], request.model_name, request.model_version, request.model_type)
    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error)) from error
