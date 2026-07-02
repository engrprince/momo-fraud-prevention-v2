from app.features.builder import build_feature_matrix


def test_feature_builder_outputs_required_groups():
    rows = [
        {"transaction_id": "a", "transaction_time": "2026-01-01T00:00:00Z", "transaction_type": "P2P_TRANSFER", "channel": "APP", "amount": 10, "transaction_status": "SUCCESS", "sender_wallet_id": "s1", "receiver_wallet_id": "r1", "device_id": "d1", "sim_id": "sim1", "location_region": "Greater Accra", "is_fraud": 0},
        {"transaction_id": "b", "transaction_time": "2026-01-01T00:05:00Z", "transaction_type": "P2P_TRANSFER", "channel": "USSD", "amount": 6000, "transaction_status": "SUCCESS", "sender_wallet_id": "s1", "receiver_wallet_id": "r2", "device_id": "d2", "sim_id": "sim2", "location_region": "Border", "is_fraud": 1},
    ]
    _, names = build_feature_matrix(rows)
    assert "log_amount" in names
    assert "sender_txn_count_5m" in names
    assert "new_device_for_sender" in names
    assert "region_risk_score" in names
    assert "circular_transfer_indicator" in names
