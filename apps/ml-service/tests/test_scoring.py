from app.models.predict import score_transaction


def test_scoring_returns_required_output():
    result = score_transaction({"transaction_id": "t1", "amount": 7000, "channel": "USSD", "transaction_status": "SUCCESS"})
    assert result["transaction_id"] == "t1"
    assert result["risk_level"] in {"LOW", "MEDIUM", "HIGH", "CRITICAL"}
    assert result["recommended_action"]
