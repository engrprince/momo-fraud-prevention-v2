import test from "node:test";
import assert from "node:assert/strict";
import { Platform, createStore, maskIdentifier } from "../../packages/domain/src/platform.mjs";

test("IDOR guard blocks cross-institution access for FSP users", () => {
  const platform = new Platform(createStore());
  const other = platform.createInstitution(platform.store.users.find((user) => user.role === "SUPER_ADMIN"), { name: "Other PSP", institutionType: "PSP" });
  const analyst = platform.store.users.find((user) => user.role === "FSP_FRAUD_ANALYST");
  assert.throws(() => platform.listTransactions(analyst, { institutionId: other.id }), /Institution access denied/);
});

test("file upload restrictions reject executable evidence", () => {
  const platform = new Platform(createStore());
  const superAdmin = platform.store.users.find((user) => user.role === "SUPER_ADMIN");
  const fraudAnalyst = platform.store.users.find((user) => user.role === "FSP_FRAUD_ANALYST");
  const complaint = platform.createComplaint(superAdmin, {
    institutionId: "inst_bank",
    complaintType: "OTHER",
    title: "Suspicious evidence",
    description: "Testing upload guard."
  });
  assert.throws(() => platform.addEvidence(fraudAnalyst, complaint.id, { fileName: "payload.exe", fileType: "application/x-msdownload", size: 1000 }), /Unsupported file type/);
});

test("settlements cannot be processed before approval", () => {
  const platform = new Platform(createStore());
  const superAdmin = platform.store.users.find((user) => user.role === "SUPER_ADMIN");
  const settlementOfficer = platform.store.users.find((user) => user.role === "FSP_SETTLEMENT_OFFICER");
  const complaint = platform.createComplaint(superAdmin, {
    institutionId: "inst_bank",
    complaintType: "FAILED_TRANSACTION_DEBITED",
    title: "Debit not reversed",
    description: "Customer was debited and needs settlement."
  });
  const settlement = platform.createSettlement(settlementOfficer, { complaintId: complaint.id, institutionId: "inst_bank", amount: 100 });
  assert.throws(() => platform.processSettlement(settlementOfficer, settlement.id), /approved before processing/);
});

test("sensitive identifiers are masked for presentation", () => {
  assert.equal(maskIdentifier("+233240000000"), "+2****00");
});
