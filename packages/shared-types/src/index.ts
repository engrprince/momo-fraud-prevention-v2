export type UserRole =
  | "SUPER_ADMIN"
  | "REGULATOR_ADMIN"
  | "REGULATOR_RULE_MANAGER"
  | "REGULATOR_AUDITOR"
  | "REGULATOR_REPORT_REVIEWER"
  | "FSP_ADMIN"
  | "FSP_COMPLIANCE_MANAGER"
  | "FSP_FRAUD_MANAGER"
  | "FSP_FRAUD_ANALYST"
  | "FSP_CUSTOMER_SUPPORT"
  | "FSP_SETTLEMENT_OFFICER"
  | "FSP_REPORTING_OFFICER"
  | "PUBLIC_REPORTER"
  | "CUSTOMER"
  | "INTERNAL_AUDITOR"
  | "ML_ENGINEER"
  | "SYSTEM_VIEWER";

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type RecommendedAction =
  | "ALLOW"
  | "ALLOW_WITH_MONITORING"
  | "STEP_UP_AUTHENTICATION"
  | "HOLD_AND_REVIEW"
  | "TEMPORARY_BLOCK"
  | "ESCALATE_TO_FRAUD_TEAM"
  | "REPORT_TO_REGULATOR";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  meta?: Record<string, unknown>;
  error?: {
    code: string;
    details?: unknown[];
  };
}

export interface MlScoreOutput {
  transaction_id: string;
  model_version: string;
  ml_score: number;
  risk_level: RiskLevel;
  top_reasons: string[];
  recommended_action: RecommendedAction;
  scored_at: string;
}
