from app.data.validators import validate_training_rows


def test_validation_rejects_duplicates():
    rows = [
        {"transaction_id": "a", "transaction_time": "2026-01-01T00:00:00Z", "amount": 10, "transaction_status": "SUCCESS", "channel": "APP", "is_fraud": 0},
        {"transaction_id": "a", "transaction_time": "2026-01-01T00:01:00Z", "amount": 20, "transaction_status": "SUCCESS", "channel": "APP", "is_fraud": 1},
    ]
    result = validate_training_rows(rows)
    assert result["valid"] is False
    assert any("Duplicate" in error for error in result["errors"])
