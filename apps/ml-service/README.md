# ML Service

FastAPI service for validating historical mobile money transaction data, building fraud-detection features, training supervised and anomaly models, registering artifacts, deploying model versions, scoring transactions, monitoring drift, and collecting false-positive feedback.

Local commands:

```bash
python -m pip install -r requirements.txt
python -m pytest
python -m compileall app
uvicorn app.main:app --reload --port 8000
```

The service intentionally accepts hashed personal identifiers for training. Raw phone numbers are not required by the training schema.
