from app.models.train import train_model


def test_training_registers_metadata(tmp_path, monkeypatch):
    monkeypatch.setenv("MODEL_REGISTRY_DIR", str(tmp_path))
    rows = []
    for index in range(20):
        rows.append({"transaction_id": f"t{index}", "transaction_time": "2026-01-01T00:00:00Z", "transaction_type": "P2P_TRANSFER", "channel": "APP", "amount": 5000 if index == 0 else 20, "transaction_status": "SUCCESS", "sender_wallet_id": f"s{index}", "receiver_wallet_id": f"r{index}", "is_fraud": 1 if index == 0 else 0})
    metadata = train_model(rows, "test-model", "test-v1", "GRADIENT_BOOSTING")
    assert metadata["model_version"] == "test-v1"
    assert "recall" in metadata["metrics"]
