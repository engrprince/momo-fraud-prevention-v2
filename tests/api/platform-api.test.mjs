import test from "node:test";
import assert from "node:assert/strict";
import { Platform, createStore, roleHasPermission, hashIdentifier } from "../../packages/domain/src/platform.mjs";

test("auth rejects invalid credentials and audits failure", () => {
  const platform = new Platform(createStore());
  assert.throws(() => platform.login("super.admin@example.test", "bad-password"), /Invalid credentials/);
  assert.equal(platform.store.auditLogs.at(-1).action, "auth.login_failed");
});

test("login returns tokens without exposing password hash", () => {
  const platform = new Platform(createStore());
  const result = platform.login("super.admin@example.test", "Password123!");
  assert.ok(result.accessToken);
  assert.equal(result.user.passwordHash, undefined);
  assert.equal(platform.me(result.accessToken).email, "super.admin@example.test");
});

test("RBAC denies unauthorized institution creation", () => {
  const platform = new Platform(createStore());
  const analyst = platform.store.users.find((user) => user.role === "FSP_FRAUD_ANALYST");
  assert.equal(roleHasPermission(analyst.role, "institutions.create"), false);
  assert.throws(() => platform.createInstitution(analyst, { name: "Denied", institutionType: "BANK" }), /Permission denied/);
});

test("transaction ingestion hashes sensitive identifiers", () => {
  const platform = new Platform(createStore());
  const admin = platform.store.users.find((user) => user.role === "SUPER_ADMIN");
  const { transaction } = platform.ingestTransaction(admin, {
    institutionId: "inst_bank",
    transactionType: "P2P_TRANSFER",
    channel: "APP",
    amount: 25,
    senderPhone: "+233240000000",
    receiverPhone: "+233250000000",
    transactionStatus: "SUCCESS",
    transactionTime: "2026-01-01T00:00:00Z"
  });
  assert.equal(transaction.senderPhone, undefined);
  assert.equal(transaction.senderPhoneHash, hashIdentifier("+233240000000"));
});
