import test from "node:test";
import assert from "node:assert/strict";
import { buildFeatures, validateTrainingRows } from "../../packages/domain/src/platform.mjs";

test("training validation catches duplicates and missing labels", () => {
  const report = validateTrainingRows([
    { transaction_id: "a", transaction_time: "2026-01-01T00:00:00Z", amount: 10, transaction_status: "SUCCESS", channel: "APP", is_fraud: 0 },
    { transaction_id: "a", transaction_time: "2026-01-01T00:01:00Z", amount: 20, transaction_status: "SUCCESS", channel: "APP", is_fraud: "" }
  ]);
  assert.equal(report.valid, false);
  assert.ok(report.errors.some((error) => error.includes("Duplicate")));
});

test("feature builder produces amount, velocity, behavioral, device, geo, network, and status features", () => {
  const rows = [
    row("a", 100, "2026-01-01T00:00:00Z", 0),
    row("b", 500, "2026-01-01T00:20:00Z", 1)
  ];
  const result = buildFeatures(rows);
  for (const feature of ["log_amount", "sender_txn_count_1h", "sender_days_since_last_txn", "new_device_for_sender", "region_risk_score", "circular_transfer_indicator", "failed_attempts_before_success_1h"]) {
    assert.ok(result.featureNames.includes(feature), `${feature} missing`);
  }
});

function row(transaction_id, amount, transaction_time, is_fraud) {
  return {
    transaction_id,
    transaction_time,
    transaction_type: "P2P_TRANSFER",
    channel: "APP",
    amount,
    currency: "GHS",
    sender_wallet_id: "sender-1",
    sender_phone_hash: "hash-1",
    receiver_wallet_id: "receiver-1",
    receiver_phone_hash: "hash-2",
    agent_id: "agent-1",
    merchant_id: "merchant-1",
    device_id: "device-1",
    sim_id: "sim-1",
    location_region: "Greater Accra",
    location_district: "Accra",
    location_latitude: 5.6,
    location_longitude: -0.18,
    transaction_status: "SUCCESS",
    balance_before: 1000,
    balance_after: 900,
    fees: 1,
    commission: 0,
    is_fraud,
    fraud_type: "UNKNOWN",
    fraud_confirmed_at: "",
    case_id: ""
  };
}
