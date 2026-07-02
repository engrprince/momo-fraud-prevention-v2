from __future__ import annotations

from collections import defaultdict
from datetime import datetime
from math import log1p, sqrt
from typing import Any


def parse_time(value: str) -> datetime:
    return datetime.fromisoformat(str(value).replace("Z", "+00:00"))


def build_feature_matrix(rows: list[dict[str, Any]]) -> tuple[list[dict[str, float]], list[str]]:
    sorted_rows = sorted(rows, key=lambda row: parse_time(row["transaction_time"]))
    sender_history: dict[str, list[dict[str, Any]]] = defaultdict(list)
    feature_rows: list[dict[str, float]] = []
    for row in sorted_rows:
        sender = str(row.get("sender_wallet_id") or "unknown")
        history = sender_history[sender]
        features = {}
        features.update(amount_features(row, history))
        features.update(velocity_features(row, history))
        features.update(behavioral_features(row, history))
        features.update(device_sim_features(row, history))
        features.update(geo_features(row, history))
        features.update(network_features(row, history))
        features.update(status_features(row, history))
        feature_rows.append(features)
        history.append(row)
    feature_names = list(feature_rows[0].keys()) if feature_rows else []
    return feature_rows, feature_names


def amount_features(row: dict[str, Any], history: list[dict[str, Any]]) -> dict[str, float]:
    amount = float(row.get("amount") or 0)
    amounts = [float(item.get("amount") or 0) for item in history]
    average = sum(amounts) / len(amounts) if amounts else amount or 1
    deviation = sqrt(sum((value - average) ** 2 for value in amounts) / len(amounts)) if amounts else 1
    return {
        "amount": amount,
        "log_amount": log1p(max(0, amount)),
        "amount_zscore_by_sender": (amount - average) / (deviation or 1),
        "amount_percentile_by_sender": len([value for value in amounts if value <= amount]) / len(amounts) if amounts else 1,
        "amount_vs_sender_7d_avg": amount / (average or 1),
        "amount_vs_receiver_7d_avg": 1,
    }


def velocity_features(row: dict[str, Any], history: list[dict[str, Any]]) -> dict[str, float]:
    now = parse_time(row["transaction_time"])
    def count(ms: int) -> int:
        return len([item for item in history if (now - parse_time(item["transaction_time"])).total_seconds() <= ms])
    def total(ms: int) -> float:
        return sum(float(item.get("amount") or 0) for item in history if (now - parse_time(item["transaction_time"])).total_seconds() <= ms)
    return {
        "sender_txn_count_5m": count(300),
        "sender_txn_count_1h": count(3600),
        "sender_txn_count_24h": count(86400),
        "receiver_txn_count_5m": 0,
        "receiver_txn_count_1h": 0,
        "receiver_txn_count_24h": 0,
        "sender_total_amount_1h": total(3600),
        "sender_total_amount_24h": total(86400),
        "receiver_total_amount_24h": 0,
    }


def behavioral_features(row: dict[str, Any], history: list[dict[str, Any]]) -> dict[str, float]:
    now = parse_time(row["transaction_time"])
    first = parse_time(history[0]["transaction_time"]) if history else now
    last = parse_time(history[-1]["transaction_time"]) if history else now
    recent = [item for item in history if (now - parse_time(item["transaction_time"])).total_seconds() <= 86400]
    return {
        "sender_days_since_first_seen": (now - first).total_seconds() / 86400,
        "receiver_days_since_first_seen": 0,
        "sender_days_since_last_txn": (now - last).total_seconds() / 86400 if history else 999,
        "receiver_days_since_last_txn": 999,
        "sender_unique_receivers_24h": len({item.get("receiver_wallet_id") for item in recent}),
        "receiver_unique_senders_24h": 0,
        "sender_channel_switch_count_24h": len({item.get("channel") for item in recent}),
        "sender_transaction_type_mix_change": len({item.get("transaction_type") for item in recent}),
    }


def device_sim_features(row: dict[str, Any], history: list[dict[str, Any]]) -> dict[str, float]:
    return {
        "device_wallet_count_24h": 1,
        "sim_wallet_count_24h": 1,
        "wallet_device_count_24h": len({item.get("device_id") for item in history if item.get("device_id")}),
        "new_device_for_sender": 0 if any(item.get("device_id") == row.get("device_id") for item in history) else 1,
        "new_sim_for_sender": 0 if any(item.get("sim_id") == row.get("sim_id") for item in history) else 1,
        "device_seen_with_fraud_before": 1 if any(item.get("device_id") == row.get("device_id") and int(item.get("is_fraud") or 0) == 1 for item in history) else 0,
        "sim_seen_with_fraud_before": 1 if any(item.get("sim_id") == row.get("sim_id") and int(item.get("is_fraud") or 0) == 1 for item in history) else 0,
    }


def geo_features(row: dict[str, Any], history: list[dict[str, Any]]) -> dict[str, float]:
    changed = bool(history and history[-1].get("location_region") != row.get("location_region"))
    return {
        "distance_from_sender_usual_location": 0,
        "impossible_travel_indicator": 0,
        "location_changed_within_30m": 1 if changed else 0,
        "region_risk_score": 0.8 if row.get("location_region") in {"High Risk Region", "Border"} else 0.2,
        "district_risk_score": 0.2,
    }


def network_features(row: dict[str, Any], history: list[dict[str, Any]]) -> dict[str, float]:
    return {
        "receiver_shared_with_known_fraud_sender": 0,
        "sender_connected_to_fraud_cluster": 1 if any(int(item.get("is_fraud") or 0) == 1 for item in history) else 0,
        "agent_connected_to_fraud_cluster": 0,
        "merchant_connected_to_fraud_cluster": 0,
        "circular_transfer_indicator": 1 if row.get("sender_wallet_id") == row.get("receiver_wallet_id") else 0,
    }


def status_features(row: dict[str, Any], history: list[dict[str, Any]]) -> dict[str, float]:
    now = parse_time(row["transaction_time"])
    failed_1h = [item for item in history if item.get("transaction_status") == "FAILED" and (now - parse_time(item["transaction_time"])).total_seconds() <= 3600]
    return {
        "failed_attempts_before_success_1h": len(failed_1h),
        "reversal_count_7d": len([item for item in history if item.get("transaction_type") == "REVERSAL"]),
        "chargeback_count_30d": len([item for item in history if item.get("transaction_type") == "CHARGEBACK"]),
        "transaction_status_pattern_score": 0.7 if row.get("transaction_status") == "FAILED" else 0.1,
    }
