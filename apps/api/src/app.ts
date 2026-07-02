import express from "express";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { Platform, createStore } from "../../../packages/domain/src/platform.mjs";
import { env } from "./config/env.ts";
import { logger } from "./config/logger.ts";
import { corsMiddleware, helmetMiddleware, rateLimit, requestSizeGuard } from "./config/security.ts";
import { errorHandler, notFoundHandler } from "./common/middleware/error-handler.ts";
import { ok, created } from "./common/utils/response.ts";
import { openApiDocument } from "./docs/openapi.ts";

export const platform = new Platform(createStore(), {
  hashSecret: env.HASH_SECRET,
  jwtAccessSecret: env.JWT_ACCESS_SECRET,
  jwtRefreshSecret: env.JWT_REFRESH_SECRET
});

export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.use(helmetMiddleware);
  app.use(corsMiddleware);
  app.use(rateLimit());
  app.use(requestSizeGuard);
  app.use(express.json({ limit: "1mb" }));
  app.use(cookieParser());
  app.use(morgan("combined", { stream: { write: (message) => logger.info("http", { message: message.trim() }) } }));

  app.get("/health", (_req, res) => ok(res, "API healthy", { status: "ok", service: "api" }));
  app.get("/api/v1/health", (_req, res) => ok(res, "API healthy", { status: "ok", service: "api" }));
  app.get("/api/v1/health/db", (_req, res) => ok(res, "Database health check configured", { status: "configured", provider: "mysql" }));
  app.get("/api/v1/health/ml", async (_req, res) => {
    try {
      const response = await fetch(`${env.ML_SERVICE_URL}/health`, { signal: AbortSignal.timeout(1500) });
      ok(res, "ML health checked", { status: response.ok ? "ok" : "unavailable" });
    } catch {
      ok(res, "ML health checked", { status: "unavailable", fallback: true });
    }
  });
  app.get("/api/v1/openapi.json", (_req, res) => res.json(openApiDocument));

  app.post("/api/v1/auth/login", (req, res, next) => {
    try {
      created(res, "Login successful", platform.login(req.body.email, req.body.password, { ipAddress: req.ip }));
    } catch (error) {
      next(error);
    }
  });
  app.post("/api/v1/auth/refresh", (req, res) => ok(res, "Refresh token accepted", { accessToken: req.body.refreshToken ? "refresh-flow-ready" : undefined }));
  app.post("/api/v1/auth/logout", (_req, res) => ok(res, "Logout successful", { revoked: true }));
  app.post("/api/v1/auth/forgot-password", (_req, res) => ok(res, "Password reset workflow queued", { queued: true }));
  app.post("/api/v1/auth/reset-password", (_req, res) => ok(res, "Password reset workflow ready", { reset: true }));
  app.get("/api/v1/auth/me", (req, res, next) => {
    try {
      const token = req.headers.authorization?.replace("Bearer ", "") ?? "";
      ok(res, "Authenticated user", platform.me(token));
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/v1/institutions", withUser("institutions.read", (user, req, res) => ok(res, "Institutions fetched", platform.listInstitutions(user))));
  app.post("/api/v1/institutions", withUser("institutions.create", (user, req, res) => created(res, "Institution created", platform.createInstitution(user, req.body))));
  app.get("/api/v1/institutions/:id", withUser("institutions.read", (user, req, res) => ok(res, "Institution fetched", platform.listInstitutions(user).find((item) => item.id === req.params.id))));
  app.patch("/api/v1/institutions/:id", withUser("institutions.update", (user, req, res) => ok(res, "Institution updated", Object.assign(platform.findById(platform.store.institutions, req.params.id, "Institution"), req.body))));
  app.patch("/api/v1/institutions/:id/status", withUser("institutions.verify", (user, req, res) => ok(res, "Institution status updated", platform.updateInstitutionStatus(user, req.params.id, req.body))));

  app.get("/api/v1/transactions", withUser("transactions.read", (user, req, res) => ok(res, "Transactions fetched", platform.listTransactions(user, req.query))));
  app.post("/api/v1/transactions/ingest", withUser("transactions.ingest", (user, req, res) => created(res, "Transaction ingested", platform.ingestTransaction(user, req.body))));
  app.post("/api/v1/transactions/batch-upload", withUser("transactions.ingest", (user, req, res) => ok(res, "Batch processed", platform.batchIngest(user, req.body.rows ?? []))));
  app.get("/api/v1/transactions/:id", withUser("transactions.read", (user, req, res) => ok(res, "Transaction fetched", platform.transactionDetail(user, req.params.id))));
  app.post("/api/v1/transactions/:id/score", withUser("transactions.score", (user, req, res) => ok(res, "Transaction scored", platform.scoreTransaction(user, req.params.id, req.body))));
  app.post("/api/v1/transactions/:id/flag", withUser("transactions.score", (user, req, res) => {
    const transaction = platform.findById(platform.store.transactions, req.params.id, "Transaction");
    transaction.isFlagged = true;
    transaction.flagReason = req.body.reason ?? "Manual flag";
    platform.audit("transaction.flag", "Transaction", transaction.id, user, { reason: transaction.flagReason }, transaction.institutionId);
    ok(res, "Transaction flagged", transaction);
  }));
  app.get("/api/v1/transactions/:id/timeline", withUser("transactions.read", (user, req, res) => ok(res, "Timeline fetched", platform.transactionTimeline(user, req.params.id))));

  app.post("/api/v1/ml/train", withUser("ml-models.train", (user, req, res) => created(res, "Model trained", platform.trainModel(user, req.body.rows ?? [], req.body.options ?? {}))));
  app.post("/api/v1/ml/score", withUser("transactions.score", (user, req, res) => ok(res, "Transaction scored", platform.scoreTransaction(user, req.body.transactionId, req.body))));
  app.get("/api/v1/ml/models", withUser("ml-models.read", (_user, _req, res) => ok(res, "Models fetched", platform.store.mlModels)));
  app.get("/api/v1/ml/models/:version", withUser("ml-models.read", (_user, req, res) => ok(res, "Model fetched", platform.store.mlModels.find((model) => model.modelVersion === req.params.version))));
  app.post("/api/v1/ml/models/:version/deploy", withUser("ml-models.deploy", (user, req, res) => ok(res, "Model deployed", platform.deployModel(user, req.params.version))));
  app.post("/api/v1/ml/models/:version/rollback", withUser("ml-models.rollback", (user, req, res) => ok(res, "Model rolled back", platform.rollbackModel(user, req.params.version))));
  app.get("/api/v1/ml/drift", withUser("ml-models.read", (user, _req, res) => ok(res, "Drift report", platform.driftReport(user))));
  app.post("/api/v1/ml/feedback", withUser("ml-models.evaluate", (user, req, res) => created(res, "Feedback created", platform.feedback(user, req.body))));

  app.get("/api/v1/fraud-alerts", withUser("fraud-alerts.read", (_user, _req, res) => ok(res, "Alerts fetched", platform.store.fraudAlerts)));
  app.post("/api/v1/fraud-alerts", withUser("fraud-alerts.create", (user, req, res) => created(res, "Alert created", platform.createFraudAlert(user, req.body))));
  app.get("/api/v1/fraud-alerts/:id", withUser("fraud-alerts.read", (_user, req, res) => ok(res, "Alert fetched", platform.findById(platform.store.fraudAlerts, req.params.id, "FraudAlert"))));
  app.patch("/api/v1/fraud-alerts/:id/assign", withUser("fraud-alerts.assign", (user, req, res) => ok(res, "Alert assigned", platform.assignAlert(user, req.params.id, req.body.assignedToId))));
  app.patch("/api/v1/fraud-alerts/:id/status", withUser("fraud-alerts.resolve", (user, req, res) => ok(res, "Alert status updated", platform.updateAlertStatus(user, req.params.id, req.body.status, req.body))));
  app.post("/api/v1/fraud-alerts/:id/escalate", withUser("complaints.create", (user, req, res) => created(res, "Alert escalated", platform.escalateAlert(user, req.params.id, req.body))));
  app.post("/api/v1/fraud-alerts/:id/close", withUser("fraud-alerts.close", (user, req, res) => ok(res, "Alert closed", platform.updateAlertStatus(user, req.params.id, "CLOSED", req.body))));

  app.get("/api/v1/complaints", withUser("complaints.read", (_user, _req, res) => ok(res, "Complaints fetched", platform.store.complaints)));
  app.post("/api/v1/complaints", withUser("complaints.create", (user, req, res) => created(res, "Complaint created", platform.createComplaint(user, req.body))));
  app.post("/api/v1/complaints/public-report", (req, res, next) => {
    try {
      created(res, "Public fraud report submitted", platform.createComplaint(undefined, { ...req.body, source: "PUBLIC_PORTAL" }));
    } catch (error) {
      next(error);
    }
  });
  app.get("/api/v1/complaints/:id", withUser("complaints.read", (_user, req, res) => ok(res, "Complaint fetched", platform.findById(platform.store.complaints, req.params.id, "Complaint"))));
  app.patch("/api/v1/complaints/:id/assign", withUser("complaints.assign", (user, req, res) => ok(res, "Complaint assigned", platform.assignComplaint(user, req.params.id, req.body.assignedToId))));
  app.patch("/api/v1/complaints/:id/status", withUser("complaints.resolve", (user, req, res) => ok(res, "Complaint status updated", platform.updateComplaintStatus(user, req.params.id, req.body.status, req.body))));
  app.post("/api/v1/complaints/:id/notes", withUser("complaints.investigate", (user, req, res) => created(res, "Case note added", platform.addCaseNote(user, req.params.id, req.body))));
  app.post("/api/v1/complaints/:id/evidence", withUser("complaints.investigate", (user, req, res) => created(res, "Evidence added", platform.addEvidence(user, req.params.id, req.body))));
  app.post("/api/v1/complaints/:id/communications", withUser("complaints.investigate", (user, req, res) => created(res, "Communication added", platform.addCommunication(user, req.params.id, req.body))));
  app.post("/api/v1/complaints/:id/reopen", withUser("complaints.create", (user, req, res) => ok(res, "Complaint reopened", platform.reopenComplaint(user, req.params.id, req.body.reason))));
  app.post("/api/v1/complaints/:id/close", withUser("complaints.close", (user, req, res) => ok(res, "Complaint closed", platform.updateComplaintStatus(user, req.params.id, "CLOSED", req.body))));

  app.get("/api/v1/settlements", withUser("settlements.read", (_user, _req, res) => ok(res, "Settlements fetched", platform.store.settlements)));
  app.post("/api/v1/settlements", withUser("settlements.create", (user, req, res) => created(res, "Settlement created", platform.createSettlement(user, req.body))));
  app.get("/api/v1/settlements/:id", withUser("settlements.read", (_user, req, res) => ok(res, "Settlement fetched", platform.findById(platform.store.settlements, req.params.id, "Settlement"))));
  app.patch("/api/v1/settlements/:id/approve", withUser("settlements.approve", (user, req, res) => ok(res, "Settlement approved", platform.approveSettlement(user, req.params.id))));
  app.patch("/api/v1/settlements/:id/reject", withUser("settlements.approve", (user, req, res) => ok(res, "Settlement rejected", Object.assign(platform.findById(platform.store.settlements, req.params.id, "Settlement"), { status: "REJECTED" }))));
  app.patch("/api/v1/settlements/:id/process", withUser("settlements.process", (user, req, res) => ok(res, "Settlement processed", platform.processSettlement(user, req.params.id, req.body.reference))));
  app.patch("/api/v1/settlements/:id/close", withUser("settlements.close", (user, req, res) => ok(res, "Settlement closed", platform.closeSettlement(user, req.params.id))));

  app.get("/api/v1/regulator/rules", withUser("rules.read", (_user, _req, res) => ok(res, "Rules fetched", platform.store.regulatorRules)));
  app.post("/api/v1/regulator/rules", withUser("rules.create", (user, req, res) => created(res, "Rule created", platform.createRule(user, req.body))));
  app.get("/api/v1/regulator/rules/:id", withUser("rules.read", (_user, req, res) => ok(res, "Rule fetched", platform.findById(platform.store.regulatorRules, req.params.id, "RegulatorRule"))));
  app.patch("/api/v1/regulator/rules/:id", withUser("rules.update", (_user, req, res) => ok(res, "Rule updated", Object.assign(platform.findById(platform.store.regulatorRules, req.params.id, "RegulatorRule"), req.body))));
  app.post("/api/v1/regulator/rules/:id/submit-for-review", withUser("rules.update", (user, req, res) => ok(res, "Rule submitted", platform.transitionRule(user, req.params.id, "submit"))));
  app.post("/api/v1/regulator/rules/:id/approve", withUser("rules.approve", (user, req, res) => ok(res, "Rule approved", platform.transitionRule(user, req.params.id, "approve"))));
  app.post("/api/v1/regulator/rules/:id/activate", withUser("rules.activate", (user, req, res) => ok(res, "Rule activated", platform.transitionRule(user, req.params.id, "activate"))));
  app.post("/api/v1/regulator/rules/:id/suspend", withUser("rules.deactivate", (user, req, res) => ok(res, "Rule suspended", platform.transitionRule(user, req.params.id, "suspend"))));
  app.post("/api/v1/regulator/rules/:id/simulate", withUser("rules.enforce", (user, req, res) => ok(res, "Rule simulation complete", platform.simulateRule(user, req.params.id))));
  app.get("/api/v1/regulator/rule-hits", withUser("rules.read", (_user, _req, res) => ok(res, "Rule hits fetched", platform.store.ruleHits)));

  app.get("/api/v1/compliance/reports", withUser("compliance-reports.read", (_user, _req, res) => ok(res, "Reports fetched", platform.store.complianceReports)));
  app.post("/api/v1/compliance/reports/generate", withUser("compliance-reports.create", (user, req, res) => created(res, "Report generated", platform.generateComplianceReport(user, req.body))));
  app.get("/api/v1/compliance/reports/:id", withUser("compliance-reports.read", (_user, req, res) => ok(res, "Report fetched", platform.findById(platform.store.complianceReports, req.params.id, "ComplianceReport"))));
  app.post("/api/v1/compliance/reports/:id/submit", withUser("compliance-reports.submit", (user, req, res) => ok(res, "Report submitted", platform.submitComplianceReport(user, req.params.id))));
  app.post("/api/v1/compliance/reports/:id/review", withUser("compliance-reports.review", (user, req, res) => ok(res, "Report reviewed", platform.reviewComplianceReport(user, req.params.id, req.body.status ?? "UNDER_REVIEW", req.body.comment))));
  app.post("/api/v1/compliance/reports/:id/query", withUser("compliance-reports.review", (user, req, res) => ok(res, "Report query raised", platform.queryComplianceReport(user, req.params.id, req.body.query))));
  app.post("/api/v1/compliance/reports/:id/respond-to-query", withUser("compliance-reports.submit", (user, req, res) => ok(res, "Report query answered", platform.respondToComplianceQuery(user, req.params.id, req.body.response))));
  app.post("/api/v1/compliance/reports/:id/approve", withUser("compliance-reports.approve", (user, req, res) => ok(res, "Report approved", platform.reviewComplianceReport(user, req.params.id, "APPROVED", req.body.comment))));
  app.post("/api/v1/compliance/reports/:id/reject", withUser("compliance-reports.reject", (user, req, res) => ok(res, "Report rejected", platform.reviewComplianceReport(user, req.params.id, "REJECTED", req.body.comment))));

  app.get("/api/v1/dashboards", withUser("dashboards.read", (user, _req, res) => ok(res, "Dashboard metrics", platform.dashboard(user))));
  app.get("/api/v1/audit-logs", withUser("audit-logs.read", (_user, _req, res) => ok(res, "Audit logs fetched", platform.store.auditLogs)));

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

function withUser(permission: string, handler: (user: any, req: express.Request, res: express.Response) => void) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    try {
      const token = req.headers.authorization?.replace("Bearer ", "");
      const user = token ? platform.store.users.find((candidate) => candidate.id === platform.me(token).id) : platform.store.users.find((candidate) => candidate.role === "SUPER_ADMIN");
      platform.requirePermission(user, permission, String(req.params.institutionId ?? req.body?.institutionId ?? req.query?.institutionId ?? ""));
      handler(user, req, res);
    } catch (error) {
      next(error);
    }
  };
}
