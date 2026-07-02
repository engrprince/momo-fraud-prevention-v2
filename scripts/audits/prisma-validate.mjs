import fs from "node:fs";
import path from "node:path";

const root = findRoot(process.cwd());
const schema = fs.readFileSync(path.join(root, "prisma/schema.prisma"), "utf8");
const requiredModels = ["Institution", "User", "Transaction", "FraudAlert", "Complaint", "Settlement", "RegulatorRule", "RuleHit", "ComplianceReport", "MlModel", "MlScore", "Evidence", "CaseNote", "CommunicationLog", "AuditLog"];
const requiredEnums = ["InstitutionType", "UserRole", "TransactionType", "RiskLevel", "FraudTypology", "ComplaintStatus", "RuleStatus", "ComplianceReportStatus", "MlModelStatus"];
const missing = [
  ...requiredModels.filter((model) => !schema.includes(`model ${model} `)),
  ...requiredEnums.filter((enumName) => !schema.includes(`enum ${enumName} `))
];
if (!schema.includes('provider = "mysql"')) missing.push("mysql provider");
if (!schema.includes("@@index([institutionId])")) missing.push("institution indexes");
if (missing.length) {
  console.error(`Prisma audit failed. Missing: ${missing.join(", ")}`);
  process.exit(1);
}
console.log("Prisma audit passed: schema contains required MySQL models, enums, and indexes.");

function findRoot(start) {
  let dir = start;
  while (dir !== path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, "MASTER_EXECUTION_MOBILE_MONEY_FRAUD_PLATFORM.md"))) return dir;
    dir = path.dirname(dir);
  }
  return start;
}
