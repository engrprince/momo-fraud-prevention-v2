import fs from "node:fs";
import path from "node:path";
import { Platform, createStore, buildFeatures, validateTrainingRows } from "../../packages/domain/src/platform.mjs";

const root = findRoot(process.cwd());
const requiredPaths = [
  "apps/api/src/app.ts",
  "apps/api/src/server.ts",
  "apps/api/src/docs/openapi.ts",
  "apps/web/app/page.tsx",
  "apps/web/app/layout.tsx",
  "apps/ml-service/app/main.py",
  "prisma/schema.prisma",
  "docker-compose.yml",
  ".env.example",
  "docs/architecture/system-architecture.md"
];

const missing = requiredPaths.filter((item) => !fs.existsSync(path.join(root, item)));
if (missing.length) {
  console.error(`Build audit failed. Missing required files: ${missing.join(", ")}`);
  process.exit(1);
}

const sampleRows = [
  baseRow("t1", 100, 0, "2026-01-01T00:00:00Z"),
  baseRow("t2", 6500, 1, "2026-01-01T00:05:00Z"),
  baseRow("t3", 70, 0, "2026-01-01T01:00:00Z")
];
const validation = validateTrainingRows(sampleRows);
if (!validation.valid) throw new Error(`ML data validation unexpectedly failed: ${validation.errors.join(", ")}`);
const features = buildFeatures(sampleRows);
if (!features.featureNames.includes("sender_txn_count_1h") || !features.featureNames.includes("circular_transfer_indicator")) throw new Error("Feature builder missing required feature groups");

const platform = new Platform(createStore());
const login = platform.login("super.admin@example.test", "Password123!");
const actor = platform.store.users.find((user) => user.id === login.user.id);
const created = platform.createInstitution(actor, { name: "Build Audit EMI", institutionType: "EMI", licenseNumber: "EMI-AUDIT" });
if (!created.id) throw new Error("Institution creation failed during build audit");

console.log("Build audit passed: required files exist and core domain modules execute.");

function baseRow(transaction_id, amount, is_fraud, transaction_time) {
  return {
    transaction_id,
    transaction_time,
    transaction_type: "P2P_TRANSFER",
    channel: "APP",
    amount,
    currency: "GHS",
    sender_wallet_id: "wallet-a",
    sender_phone_hash: "hash-a",
    receiver_wallet_id: "wallet-b",
    receiver_phone_hash: "hash-b",
    agent_id: "agent-1",
    merchant_id: "merchant-1",
    device_id: "device-1",
    sim_id: "sim-1",
    location_region: "Greater Accra",
    location_district: "Accra",
    location_latitude: 5.6037,
    location_longitude: -0.187,
    transaction_status: "SUCCESS",
    balance_before: 1000,
    balance_after: 900,
    fees: 1,
    commission: 0,
    is_fraud,
    fraud_type: is_fraud ? "SOCIAL_ENGINEERING" : "UNKNOWN",
    fraud_confirmed_at: is_fraud ? transaction_time : "",
    case_id: is_fraud ? "case-1" : ""
  };
}

function findRoot(start) {
  let dir = start;
  while (dir !== path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, "MASTER_EXECUTION_MOBILE_MONEY_FRAUD_PLATFORM.md"))) return dir;
    dir = path.dirname(dir);
  }
  return start;
}
