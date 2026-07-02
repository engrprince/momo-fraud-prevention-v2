export type PageConfig = {
  title: string;
  subtitle: string;
  metrics: Array<{ label: string; value: string; tone?: string }>;
  tableTitle: string;
  columns: string[];
  rows: string[][];
  sideTitle: string;
  sideItems: Array<{ title: string; meta: string; tone?: string }>;
  actions: string[];
};

const commonMetrics = [
  { label: "Transactions", value: "128,430" },
  { label: "Flagged", value: "1,284", tone: "high" },
  { label: "Open Cases", value: "86", tone: "medium" },
  { label: "Audit Events", value: "42,910", tone: "low" }
];

export const pageConfigs = {
  dashboard: {
    title: "Role Dashboard",
    subtitle: "Institution-filtered risk, complaints, settlements, rules, reports, and ML operations.",
    metrics: commonMetrics,
    tableTitle: "Risk Work Queue",
    columns: ["Reference", "Owner", "Risk", "Status", "SLA"],
    rows: [
      ["ALR-1049", "Fraud Analyst", "CRITICAL", "ASSIGNED", "2h"],
      ["CMP-8821", "Customer Support", "HIGH", "UNDER_INVESTIGATION", "18h"],
      ["RPT-2026-05", "Compliance", "MEDIUM", "QUERY_RAISED", "3d"]
    ],
    sideTitle: "Control Signals",
    sideItems: [
      { title: "Rule engine", meta: "18 active rules", tone: "low" },
      { title: "ML model", meta: "model-e2e-v1 deployed", tone: "low" },
      { title: "Late reports", meta: "2 institutions", tone: "medium" }
    ],
    actions: ["Generate report", "Assign alert", "Open audit"]
  },
  institutions: {
    title: "Institution Management",
    subtitle: "Banks, EMIs, PSPs, regulators, license status, contacts, credentials, and obligations.",
    metrics: [
      { label: "Approved", value: "24", tone: "low" },
      { label: "Pending", value: "5", tone: "medium" },
      { label: "Suspended", value: "1", tone: "high" },
      { label: "Credential Sets", value: "30" }
    ],
    tableTitle: "Institutions",
    columns: ["Institution", "Type", "License", "Regulator Status", "Status"],
    rows: [
      ["Sample Trust Bank", "BANK", "BNK-GH-001", "APPROVED", "ACTIVE"],
      ["Swift EMI", "EMI", "EMI-GH-018", "PENDING", "ACTIVE"],
      ["Metro PSP", "PSP", "PSP-GH-003", "APPROVED", "ACTIVE"]
    ],
    sideTitle: "Workflow",
    sideItems: [
      { title: "License review", meta: "3 awaiting regulator action", tone: "medium" },
      { title: "Data credentials", meta: "2 expiring this month", tone: "medium" },
      { title: "Compliance obligations", meta: "All active", tone: "low" }
    ],
    actions: ["Create institution", "Approve", "Suspend"]
  },
  transactions: {
    title: "Transaction Monitoring",
    subtitle: "Live and historical transaction ingestion, search, risk scoring, timelines, and exports.",
    metrics: [
      { label: "Ingested Today", value: "18,204" },
      { label: "High Risk", value: "142", tone: "high" },
      { label: "Rule Hits", value: "311", tone: "medium" },
      { label: "ML Scored", value: "99.8%", tone: "low" }
    ],
    tableTitle: "Recent Transactions",
    columns: ["Transaction", "Type", "Amount", "Risk", "Action"],
    rows: [
      ["TXN-90021", "CASH_OUT", "GHS 9,000", "HIGH", "HOLD_AND_REVIEW"],
      ["TXN-90022", "P2P_TRANSFER", "GHS 120", "LOW", "ALLOW"],
      ["TXN-90023", "MERCHANT_PAYMENT", "GHS 1,450", "MEDIUM", "ALLOW_WITH_MONITORING"]
    ],
    sideTitle: "Entity View",
    sideItems: [
      { title: "Sender wallet", meta: "3 receivers in 24h", tone: "medium" },
      { title: "Device", meta: "New for sender", tone: "high" },
      { title: "SIM", meta: "No confirmed fraud history", tone: "low" }
    ],
    actions: ["Ingest", "Score", "Export"]
  },
  alerts: {
    title: "Fraud Alerts",
    subtitle: "Alert queue, assignment, status transitions, escalation, and false-positive feedback.",
    metrics: [
      { label: "Open", value: "64", tone: "medium" },
      { label: "Critical", value: "11", tone: "high" },
      { label: "Assigned", value: "38" },
      { label: "Closed Today", value: "27", tone: "low" }
    ],
    tableTitle: "Alert Queue",
    columns: ["Alert", "Source", "Severity", "Owner", "Status"],
    rows: [
      ["ALR-1049", "ML_MODEL", "CRITICAL", "Ama Mensah", "ASSIGNED"],
      ["ALR-1050", "RULE_ENGINE", "HIGH", "Kwesi Boateng", "UNDER_REVIEW"],
      ["ALR-1051", "PUBLIC_REPORT", "MEDIUM", "Unassigned", "OPEN"]
    ],
    sideTitle: "Resolution",
    sideItems: [
      { title: "False positives", meta: "7 sent to ML feedback", tone: "medium" },
      { title: "Escalations", meta: "5 became cases", tone: "high" },
      { title: "Closed alerts", meta: "92% within SLA", tone: "low" }
    ],
    actions: ["Assign", "Escalate", "Close"]
  },
  complaints: {
    title: "CRM Complaints",
    subtitle: "Complaint onboarding, investigation, evidence, communication timeline, settlement, appeal, and closure.",
    metrics: [
      { label: "New", value: "29", tone: "medium" },
      { label: "Investigating", value: "57" },
      { label: "SLA Risk", value: "8", tone: "high" },
      { label: "Closed", value: "214", tone: "low" }
    ],
    tableTitle: "Cases",
    columns: ["Reference", "Type", "Priority", "Status", "Assigned"],
    rows: [
      ["CMP-8821", "UNAUTHORIZED_TRANSACTION", "HIGH", "UNDER_INVESTIGATION", "Fraud Team"],
      ["CMP-8822", "WRONG_RECIPIENT", "MEDIUM", "AWAITING_CUSTOMER_INFO", "Support"],
      ["CMP-8823", "AGENT_MISCONDUCT", "HIGH", "SETTLEMENT_PENDING", "Settlement"]
    ],
    sideTitle: "Case File",
    sideItems: [
      { title: "Evidence", meta: "3 verified uploads", tone: "low" },
      { title: "Communications", meta: "6 timeline entries" },
      { title: "Duplicate match", meta: "1 possible duplicate", tone: "medium" }
    ],
    actions: ["Assign", "Add note", "Close"]
  },
  settlements: {
    title: "Settlements",
    subtitle: "Recommendation, approval, rejection, processing, references, reporting data, and closure.",
    metrics: [
      { label: "Pending Approval", value: "13", tone: "medium" },
      { label: "Approved", value: "21", tone: "low" },
      { label: "Processing", value: "6" },
      { label: "Value", value: "GHS 84k" }
    ],
    tableTitle: "Settlement Queue",
    columns: ["Settlement", "Complaint", "Amount", "Status", "Reference"],
    rows: [
      ["SET-310", "CMP-8823", "GHS 420", "PENDING_APPROVAL", "-"],
      ["SET-311", "CMP-8811", "GHS 1,200", "APPROVED", "-"],
      ["SET-312", "CMP-8799", "GHS 75", "PROCESSED", "REF-0081"]
    ],
    sideTitle: "Controls",
    sideItems: [
      { title: "Approval gate", meta: "Required before processing", tone: "medium" },
      { title: "Audit trail", meta: "All actions logged", tone: "low" },
      { title: "Report feed", meta: "Included in settlement reports", tone: "low" }
    ],
    actions: ["Recommend", "Approve", "Process"]
  },
  rules: {
    title: "Regulator Rules",
    subtitle: "Rule authoring, approval, activation, simulation, enforcement logs, notices, and audit trail.",
    metrics: [
      { label: "Active Rules", value: "18", tone: "low" },
      { label: "Drafts", value: "4" },
      { label: "Pending Review", value: "3", tone: "medium" },
      { label: "Rule Hits", value: "311", tone: "high" }
    ],
    tableTitle: "Rules",
    columns: ["Code", "Type", "Severity", "Status", "Scope"],
    rows: [
      ["REG-HIGH-VELOCITY-SENDER-001", "VELOCITY_LIMIT", "HIGH", "ACTIVE", "ALL_INSTITUTIONS"],
      ["REG-WALLET-BALANCE-004", "WALLET_BALANCE_LIMIT", "MEDIUM", "APPROVED", "EMI"],
      ["REG-AML-STRUCTURING-009", "AML_PATTERN", "CRITICAL", "PENDING_REVIEW", "ALL_INSTITUTIONS"]
    ],
    sideTitle: "Builder",
    sideItems: [
      { title: "Conditions", meta: "all/any JSON validation", tone: "low" },
      { title: "Actions", meta: "Alerts, holds, notices, reports" },
      { title: "Simulation", meta: "Historical breach preview", tone: "medium" }
    ],
    actions: ["Create rule", "Approve", "Activate"]
  },
  enforcement: {
    title: "Rule Enforcement",
    subtitle: "Live enforcement, breach alerts, action logs, institution notices, and regulator monitoring.",
    metrics: [
      { label: "Hits Today", value: "41", tone: "high" },
      { label: "Alerts Created", value: "28", tone: "medium" },
      { label: "Notices", value: "9" },
      { label: "Included Reports", value: "12", tone: "low" }
    ],
    tableTitle: "Rule Hits",
    columns: ["Hit", "Rule", "Transaction", "Severity", "Action"],
    rows: [
      ["HIT-001", "REG-HIGH-VELOCITY-SENDER-001", "TXN-90021", "HIGH", "CREATE_ALERT"],
      ["HIT-002", "REG-AML-STRUCTURING-009", "TXN-90031", "CRITICAL", "NOTIFY_REGULATOR"],
      ["HIT-003", "REG-WALLET-BALANCE-004", "TXN-90044", "MEDIUM", "INCLUDE_IN_REPORT"]
    ],
    sideTitle: "Notices",
    sideItems: [
      { title: "Institution notice", meta: "5 delivered" },
      { title: "Regulator notice", meta: "2 pending acknowledgement", tone: "medium" },
      { title: "Manual review", meta: "14 required", tone: "high" }
    ],
    actions: ["Simulate", "Notify", "Export"]
  },
  reports: {
    title: "Compliance Reports",
    subtitle: "Generation, validation, submission, regulator queries, responses, approval, rejection, and scorecards.",
    metrics: [
      { label: "Generated", value: "38" },
      { label: "Submitted", value: "31", tone: "low" },
      { label: "Queries", value: "6", tone: "medium" },
      { label: "Late", value: "2", tone: "high" }
    ],
    tableTitle: "Reports",
    columns: ["Report", "Type", "Period", "Status", "Reviewer"],
    rows: [
      ["RPT-2026-05", "MONTHLY_FRAUD_SUMMARY", "May 2026", "QUERY_RAISED", "Regulator"],
      ["RPT-2026-AML", "AML_MONITORING_REPORT", "Q2 2026", "SUBMITTED", "Pending"],
      ["RPT-2026-SET", "SETTLEMENT_REPORT", "May 2026", "APPROVED", "Regulator"]
    ],
    sideTitle: "Validation",
    sideItems: [
      { title: "Data completeness", meta: "99.2%", tone: "low" },
      { title: "Rule breaches", meta: "12 included", tone: "medium" },
      { title: "Submission clock", meta: "2 days remaining" }
    ],
    actions: ["Generate", "Submit", "Respond"]
  },
  mlModels: {
    title: "ML Model Registry",
    subtitle: "Training metrics, deployed model card, deployment workflow, rollback, explainability, and governance.",
    metrics: [
      { label: "Trained", value: "12" },
      { label: "Deployed", value: "1", tone: "low" },
      { label: "PR-AUC", value: "0.74" },
      { label: "Recall", value: "0.82", tone: "low" }
    ],
    tableTitle: "Models",
    columns: ["Version", "Type", "Recall", "PR-AUC", "Status"],
    rows: [
      ["model-e2e-v1", "GRADIENT_BOOSTING", "0.82", "0.74", "DEPLOYED"],
      ["rf-2026-05", "RANDOM_FOREST", "0.78", "0.69", "TRAINED"],
      ["iso-2026-05", "ISOLATION_FOREST", "-", "-", "EVALUATED"]
    ],
    sideTitle: "Governance",
    sideItems: [
      { title: "Deployment gate", meta: "Recall threshold met", tone: "low" },
      { title: "Rollback target", meta: "rf-2026-04" },
      { title: "Explainability", meta: "Top reasons available", tone: "low" }
    ],
    actions: ["Deploy", "Rollback", "Evaluate"]
  },
  mlTraining: {
    title: "ML Training",
    subtitle: "Historical data validation, feature engineering, model training, evaluation, registry, and deployment.",
    metrics: [
      { label: "Rows", value: "5,000" },
      { label: "Fraud Rate", value: "3.0%" },
      { label: "Features", value: "47" },
      { label: "Validation", value: "Passed", tone: "low" }
    ],
    tableTitle: "Training Runs",
    columns: ["Run", "Rows", "Model", "Recall", "Status"],
    rows: [
      ["RUN-041", "5,000", "GRADIENT_BOOSTING", "0.82", "REGISTERED"],
      ["RUN-040", "5,000", "RANDOM_FOREST", "0.78", "REGISTERED"],
      ["RUN-039", "5,000", "LOGISTIC_REGRESSION", "0.66", "ARCHIVED"]
    ],
    sideTitle: "Feature Groups",
    sideItems: [
      { title: "Amount and velocity", meta: "Ready", tone: "low" },
      { title: "Device, SIM, geo", meta: "Ready", tone: "low" },
      { title: "Network and status", meta: "Ready", tone: "low" }
    ],
    actions: ["Validate", "Train", "Register"]
  },
  drift: {
    title: "ML Drift",
    subtitle: "Score distribution, feature drift, performance monitoring, retraining signals, and feedback loop.",
    metrics: [
      { label: "Status", value: "Stable", tone: "low" },
      { label: "High-Risk Rate", value: "8.4%" },
      { label: "False Positives", value: "7", tone: "medium" },
      { label: "Retrain Due", value: "14d" }
    ],
    tableTitle: "Drift Signals",
    columns: ["Signal", "Baseline", "Current", "Status", "Owner"],
    rows: [
      ["amount_p95", "GHS 3,200", "GHS 3,410", "STABLE", "ML"],
      ["new_device_rate", "6.1%", "9.4%", "WATCH", "Fraud"],
      ["region_risk_score", "0.21", "0.24", "STABLE", "ML"]
    ],
    sideTitle: "Feedback",
    sideItems: [
      { title: "False positive queue", meta: "7 reviewed", tone: "medium" },
      { title: "Confirmed fraud", meta: "23 labels added", tone: "low" },
      { title: "Retraining dataset", meta: "Next batch ready" }
    ],
    actions: ["Review", "Retrain", "Export"]
  },
  publicReport: {
    title: "Public Fraud Report",
    subtitle: "External fraud report intake with reference generation, duplicate detection, and institution routing.",
    metrics: [
      { label: "Reports Today", value: "18" },
      { label: "Routed", value: "16", tone: "low" },
      { label: "Duplicates", value: "2", tone: "medium" },
      { label: "Escalated", value: "5", tone: "high" }
    ],
    tableTitle: "Intake Form",
    columns: ["Field", "Value", "Validation", "Routing", "Status"],
    rows: [
      ["Complaint type", "Unauthorized transaction", "Valid", "Bank", "NEW"],
      ["Reporter contact", "Hashed", "Valid", "CRM", "NEW"],
      ["Evidence", "PDF", "Allowed", "Case file", "ATTACHED"]
    ],
    sideTitle: "References",
    sideItems: [
      { title: "Generated reference", meta: "CMP-8824", tone: "low" },
      { title: "SLA", meta: "72 hours", tone: "medium" },
      { title: "Sensitive data", meta: "Masked and hashed", tone: "low" }
    ],
    actions: ["Submit", "Attach", "Track"]
  }
} satisfies Record<string, PageConfig>;
