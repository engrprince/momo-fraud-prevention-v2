import fs from "node:fs";
import path from "node:path";

const root = findRoot(process.cwd());
const ignored = new Set(["node_modules", ".git", ".next", "dist", "coverage", "__pycache__", ".pytest_cache", ".venv"]);
const exts = new Set([".js", ".mjs", ".ts", ".tsx", ".json", ".md", ".yml", ".yaml", ".prisma", ".py", ".env", ".example"]);
const findings = [];

for (const file of walk(root)) {
  const ext = path.extname(file);
  if (!exts.has(ext) && !file.endsWith(".env.example")) continue;
  const relative = path.relative(root, file).replaceAll("\\", "/");
  const text = fs.readFileSync(file, "utf8");
  if (/\t/.test(text) && !relative.includes("MASTER_EXECUTION")) findings.push(`${relative}: tab character found`);
  if (relative !== "scripts/audits/lint.mjs" && /\b(TODO|FIXME)\b/.test(text)) findings.push(`${relative}: unresolved work marker`);
  if (/console\.log\(/.test(text) && !relative.startsWith("scripts/")) findings.push(`${relative}: console.log should use structured logging`);
  if (/JWT_ACCESS_SECRET\s*=\s*(?!replace_me)/.test(text) && relative !== ".env.example") findings.push(`${relative}: possible hardcoded access secret`);
  if (/password\s*[:=]\s*["'][^"']{1,20}["']/i.test(text) && !allowedPasswordFixture(relative, text)) findings.push(`${relative}: possible hardcoded password`);
  if (ext === ".json") {
    try {
      JSON.parse(text);
    } catch (error) {
      findings.push(`${relative}: invalid JSON (${error.message})`);
    }
  }
}

if (findings.length) {
  console.error("Lint audit failed:");
  findings.forEach((finding) => console.error(`- ${finding}`));
  process.exit(1);
}

console.log("Lint audit passed: formatting, JSON, logging, and secret hygiene checks completed.");

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

function allowedPasswordFixture(relative, text) {
  return relative.includes("platform.mjs") || relative.includes("docker-compose.yml") || relative.includes("init.sql") || text.includes("development password");
}

function findRoot(start) {
  let dir = start;
  while (dir !== path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, "MASTER_EXECUTION_MOBILE_MONEY_FRAUD_PLATFORM.md"))) return dir;
    dir = path.dirname(dir);
  }
  return start;
}
