import fs from "node:fs";
import path from "node:path";

const root = findRoot(process.cwd());

const requiredDocs = [
  "docs/architecture/system-architecture.md",
  "docs/architecture/database-design.md",
  "docs/architecture/api-design.md",
  "docs/ml/ml-training-guide.md",
  "docs/ml/ml-feature-guide.md",
  "docs/ml/model-governance.md",
  "docs/compliance/compliance-reporting-guide.md",
  "docs/compliance/regulator-rule-guide.md",
  "docs/operations/deployment-guide.md",
  "docs/operations/security-guide.md",
  "docs/operations/incident-response-guide.md",
  "docs/operations/user-roles-and-permissions.md",
  "FINAL_REVIEW.md"
];

const missing = [];
const short = [];
for (const doc of requiredDocs) {
  const docPath = path.join(root, doc);
  if (!fs.existsSync(docPath)) {
    missing.push(doc);
    continue;
  }
  const words = fs.readFileSync(docPath, "utf8").trim().split(/\s+/).filter(Boolean).length;
  if (words < 80 && doc !== "FINAL_REVIEW.md") short.push(`${doc} (${words} words)`);
}

if (missing.length || short.length) {
  if (missing.length) console.error(`Missing docs: ${missing.join(", ")}`);
  if (short.length) console.error(`Docs too thin: ${short.join(", ")}`);
  process.exit(1);
}

console.log("Documentation audit passed: required technical, ML, compliance, and operations docs exist.");

function findRoot(start) {
  let dir = start;
  while (dir !== path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, "MASTER_EXECUTION_MOBILE_MONEY_FRAUD_PLATFORM.md"))) return dir;
    dir = path.dirname(dir);
  }
  return start;
}
