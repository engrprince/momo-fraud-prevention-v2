import test from "node:test";
import assert from "node:assert/strict";
import { Platform, createStore } from "../../packages/domain/src/platform.mjs";

function context() {
  const platform = new Platform(createStore());
  return {
    platform,
    superAdmin: platform.store.users.find((user) => user.role === "SUPER_ADMIN"),
    regulator: platform.store.users.find((user) => user.role === "REGULATOR_ADMIN"),
    ruleManager: platform.store.users.find((user) => user.role === "REGULATOR_RULE_MANAGER"),
    fraudAnalyst: platform.store.users.find((user) => user.role === "FSP_FRAUD_ANALYST"),
    compliance: platform.store.users.find((user) => user.role === "FSP_COMPLIANCE_MANAGER"),
    settlement: platform.store.users.find((user) => user.role === "FSP_SETTLEMENT_OFFICER"),
    reporting: platform.store.users.find((user) => user.role === "FSP_REPORTING_OFFICER"),
    ml: platform.store.users.find((user) => user.role === "ML_ENGINEER")
  };
}

test("transaction scoring creates alert and supports close workflow", () => {
  const { platform, superAdmin, fraudAnalyst } = context();
  const { transaction } = platform.ingestTransaction(superAdmin, {
    institutionId: "inst_bank",
    transactionType: "CASH_OUT",
    channel: "USSD",
    amount: 9000,
    senderWalletId: "wallet-1",
    receiverWalletId: "wallet-2",
    deviceId: "device-new",
    simId: "sim-new",
    transactionStatus: "SUCCESS",
    transactionTime: "2026-01-01T00:00:00Z"
  });
  const score = platform.scoreTransaction(superAdmin, transaction.id, { mlScore: 0.88 });
  assert.equal(score.risk_level, "HIGH");
  const alert = platform.store.fraudAlerts.find((candidate) => candidate.transactionId === transaction.id && candidate.source === "ML_MODEL");
  platform.assignAlert(superAdmin, alert.id, fraudAnalyst.id);
  platform.updateAlertStatus(superAdmin, alert.id, "CLOSED");
  assert.equal(alert.status, "CLOSED");
});

test("public fraud complaint goes through investigation, settlement, and closure", () => {
  const { platform, fraudAnalyst, settlement, superAdmin } = context();
  const complaint = platform.createComplaint(undefined, {
    institutionId: "inst_bank",
    source: "PUBLIC_PORTAL",
    complaintType: "UNAUTHORIZED_TRANSACTION",
    reporterName: "Public Reporter",
    reporterPhone: "+233240000001",
    title: "Unauthorized wallet transfer",
    description: "A transfer was made from my wallet without approval.",
    amountDisputed: 300
  });
  platform.assignComplaint(superAdmin, complaint.id, fraudAnalyst.id);
  platform.addCaseNote(fraudAnalyst, complaint.id, { content: "Verified customer statement and transaction reference." });
  platform.addEvidence(fraudAnalyst, complaint.id, { fileName: "statement.pdf", fileType: "application/pdf", size: 1200 });
  const settlementRecord = platform.createSettlement(settlement, { complaintId: complaint.id, institutionId: "inst_bank", amount: 300, settlementType: "REFUND" });
  platform.approveSettlement(superAdmin, settlementRecord.id);
  platform.processSettlement(settlement, settlementRecord.id, "SET-001");
  platform.updateComplaintStatus(superAdmin, complaint.id, "CLOSED");
  assert.equal(complaint.status, "CLOSED");
  assert.ok(platform.store.auditLogs.some((log) => log.action === "settlement.process"));
});

test("regulator rule approval, activation, enforcement, and report inclusion", () => {
  const { platform, ruleManager, regulator, superAdmin, reporting } = context();
  const rule = platform.createRule(ruleManager, {
    name: "High Velocity Sender Rule",
    code: "REG-HIGH-VELOCITY-SENDER-001",
    ruleType: "VELOCITY_LIMIT",
    scope: "ALL_INSTITUTIONS",
    conditionsJson: { all: [{ field: "sender_txn_count_10m", operator: ">", value: 10 }] },
    actionsJson: ["CREATE_ALERT", "INCLUDE_IN_COMPLIANCE_REPORT"],
    severity: "HIGH"
  });
  platform.transitionRule(ruleManager, rule.id, "submit");
  platform.transitionRule(regulator, rule.id, "approve");
  platform.transitionRule(regulator, rule.id, "activate");
  const { transaction } = platform.ingestTransaction(superAdmin, {
    institutionId: "inst_bank",
    transactionType: "P2P_TRANSFER",
    channel: "APP",
    amount: 100,
    transactionStatus: "SUCCESS",
    transactionTime: "2026-01-01T00:00:00Z"
  });
  assert.ok(platform.store.ruleHits.some((hit) => hit.transactionId === transaction.id));
  const report = platform.generateComplianceReport(reporting, {
    institutionId: "inst_bank",
    reportType: "RULE_BREACH_REPORT",
    reportingPeriodStart: "2026-01-01T00:00:00Z",
    reportingPeriodEnd: "2026-01-31T23:59:59Z"
  });
  assert.equal(report.generatedDataJson.ruleBreachCount, 1);
});

test("compliance report submission, query response, and approval", () => {
  const { platform, reporting, regulator } = context();
  const report = platform.generateComplianceReport(reporting, {
    institutionId: "inst_bank",
    reportType: "MONTHLY_FRAUD_SUMMARY",
    reportingPeriodStart: "2026-02-01T00:00:00Z",
    reportingPeriodEnd: "2026-02-28T23:59:59Z"
  });
  platform.submitComplianceReport(reporting, report.id);
  platform.queryComplianceReport(regulator, report.id, "Explain unusually low fraud alert volume.");
  platform.respondToComplianceQuery(reporting, report.id, "No high-risk transactions were processed in period.");
  platform.reviewComplianceReport(regulator, report.id, "APPROVED", "Accepted.");
  assert.equal(report.status, "APPROVED");
});

test("ML retraining validates data, registers model, deploys, and feeds backend scoring", () => {
  const { platform, ml, superAdmin } = context();
  const rows = Array.from({ length: 30 }, (_, index) => ({
    transaction_id: `train-${index}`,
    transaction_time: `2026-03-${String((index % 20) + 1).padStart(2, "0")}T00:00:00Z`,
    transaction_type: "P2P_TRANSFER",
    channel: index % 2 ? "APP" : "USSD",
    amount: index % 10 === 0 ? 8000 : 50 + index,
    currency: "GHS",
    sender_wallet_id: `sender-${index % 10}`,
    sender_phone_hash: `sender-hash-${index}`,
    receiver_wallet_id: `receiver-${index}`,
    receiver_phone_hash: `receiver-hash-${index}`,
    agent_id: `agent-${index % 5}`,
    merchant_id: `merchant-${index % 5}`,
    device_id: `device-${index}`,
    sim_id: `sim-${index}`,
    location_region: "Greater Accra",
    location_district: "Accra",
    location_latitude: 5.6,
    location_longitude: -0.18,
    transaction_status: "SUCCESS",
    balance_before: 1000,
    balance_after: 900,
    fees: 1,
    commission: 0,
    is_fraud: index % 10 === 0 ? 1 : 0,
    fraud_type: index % 10 === 0 ? "SOCIAL_ENGINEERING" : "UNKNOWN",
    fraud_confirmed_at: "",
    case_id: ""
  }));
  const model = platform.trainModel(ml, rows, { modelVersion: "model-e2e-v1" });
  platform.deployModel(ml, model.modelVersion);
  const { transaction } = platform.ingestTransaction(superAdmin, {
    institutionId: "inst_bank",
    transactionType: "CASH_OUT",
    channel: "USSD",
    amount: 7200,
    transactionStatus: "SUCCESS",
    transactionTime: "2026-03-30T00:00:00Z"
  });
  const score = platform.scoreTransaction(superAdmin, transaction.id);
  assert.equal(score.model_version, "model-e2e-v1");
});
