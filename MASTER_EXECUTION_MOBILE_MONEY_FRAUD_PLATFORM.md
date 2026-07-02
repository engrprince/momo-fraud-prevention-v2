# MASTER_EXECUTION.md

# Mobile Money Transaction Monitoring and Fraud Prevention Platform
## Master Execution File for VS Code / AI Coding Agent

**Primary Objective:** Build a production-ready mobile money transaction monitoring and fraud prevention platform for Banks, Electronic Money Issuers (EMIs), Payment Service Providers (PSPs), and Regulators.

**Core Modules**
1. Complete Machine Learning module ready for training using historical mobile money transaction data from financial institutions.
2. Complete CRM module for customer/public complaint onboarding, fraud reporting, conflict resolution, case investigation, settlement, and closure.
3. Rule setting and enforcement module for regulators.
4. Compliance reporting module for financial service providers.

**Required Stack**
- Frontend: Next.js, TypeScript, Tailwind CSS
- Backend: TypeScript, Express.js
- Database: MySQL
- ORM: Prisma
- Machine Learning: Python
- API Style: REST-first with OpenAPI documentation
- Auth: JWT + Refresh Tokens + RBAC + MFA-ready architecture
- Deployment-ready: Docker, environment separation, test gates, audit gates

---

## 0. Execution Rules for the AI Coding Agent

You are a senior fintech systems architect, senior full-stack engineer, machine learning engineer, compliance systems engineer, and DevSecOps engineer.

Build this system in strict stages. Do not skip any stage.

After every stage:
1. Run linting.
2. Run unit tests.
3. Run integration tests where applicable.
4. Run database migration validation.
5. Run security review.
6. Run code quality review.
7. Update documentation.
8. Do not proceed to the next stage until the current stage passes.

When implementing:
- Use clean architecture.
- Keep business logic out of controllers.
- Use service layers.
- Use repository/data-access layers where useful.
- Validate all inputs.
- Log all critical actions.
- Protect all sensitive data.
- Add audit trails for regulator, compliance, rule, case, and settlement actions.
- Use role-based access control everywhere.
- Write production-quality code, not prototypes.
- Every API must have clear validation, error handling, and tests.
- Every financial/compliance action must be traceable.

---

## 1. Platform Scope

### 1.1 Business Purpose

The platform monitors mobile money transactions, detects suspicious behavior, supports fraud investigation, manages complaints, enforces regulator-defined rules, and generates compliance reports for financial institutions.

The platform must serve:

- Banks
- Electronic Money Issuers
- Payment Service Providers
- Regulators
- Compliance officers
- Fraud analysts
- Customer support agents
- External complainants from the general public

### 1.2 Core Outcomes

The final application must be able to:

- Ingest historical transaction data.
- Train ML fraud detection models.
- Score incoming transactions using ML and rules.
- Flag suspicious transactions.
- Create fraud alerts.
- Open investigation cases.
- Accept fraud complaints from customers and the public.
- Manage conflict resolution.
- Track settlement obligations.
- Let regulators define rules and enforcement actions.
- Let financial service providers submit compliance reports.
- Produce dashboards and downloadable reports.
- Maintain complete audit trails.

---

## 2. High-Level Architecture

```text
mobile-money-fraud-platform/
├── apps/
│   ├── web/                         # Next.js frontend
│   ├── api/                         # Express.js backend
│   └── ml-service/                  # Python ML service
├── packages/
│   ├── shared-types/                # Shared TypeScript types
│   ├── validation/                  # Shared validation schemas
│   └── config/                      # Shared app config helpers
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── docs/
│   ├── architecture/
│   ├── compliance/
│   ├── api/
│   ├── ml/
│   └── operations/
├── scripts/
│   ├── db/
│   ├── dev/
│   ├── seed/
│   └── audits/
├── docker/
│   ├── mysql/
│   ├── api/
│   ├── web/
│   └── ml-service/
├── tests/
│   ├── api/
│   ├── e2e/
│   ├── ml/
│   └── security/
├── .env.example
├── docker-compose.yml
├── package.json
├── pnpm-workspace.yaml
├── README.md
└── MASTER_EXECUTION.md
```

---

## 3. User Roles and Permissions

### 3.1 Platform Roles

Create RBAC for the following roles:

```text
SUPER_ADMIN
REGULATOR_ADMIN
REGULATOR_RULE_MANAGER
REGULATOR_AUDITOR
REGULATOR_REPORT_REVIEWER

FSP_ADMIN
FSP_COMPLIANCE_MANAGER
FSP_FRAUD_MANAGER
FSP_FRAUD_ANALYST
FSP_CUSTOMER_SUPPORT
FSP_SETTLEMENT_OFFICER
FSP_REPORTING_OFFICER

PUBLIC_REPORTER
CUSTOMER
INTERNAL_AUDITOR
ML_ENGINEER
SYSTEM_VIEWER
```

### 3.2 Permission Domains

Create permission groups:

```text
users.read
users.create
users.update
users.disable

institutions.read
institutions.create
institutions.update
institutions.verify

transactions.read
transactions.ingest
transactions.score
transactions.export

fraud-alerts.read
fraud-alerts.create
fraud-alerts.assign
fraud-alerts.resolve
fraud-alerts.close

complaints.read
complaints.create
complaints.assign
complaints.investigate
complaints.resolve
complaints.close
complaints.settle

settlements.read
settlements.create
settlements.approve
settlements.process
settlements.close

rules.read
rules.create
rules.update
rules.approve
rules.activate
rules.deactivate
rules.enforce

compliance-reports.read
compliance-reports.create
compliance-reports.submit
compliance-reports.review
compliance-reports.approve
compliance-reports.reject

ml-models.read
ml-models.train
ml-models.evaluate
ml-models.deploy
ml-models.rollback

audit-logs.read
dashboards.read
```

---

## 4. Main Functional Modules

### 4.1 Institution Management

Support onboarding and administration of:

- Banks
- EMIs
- PSPs
- Regulators
- Other approved financial service providers

Required features:

- Institution profile
- License type
- License number
- Regulator approval status
- Contact persons
- Data integration credentials
- Compliance obligations
- Active/inactive/suspended status

---

### 4.2 Transaction Monitoring Module

Required features:

- Historical transaction data ingestion
- Batch upload through CSV/Excel/API
- Real-time transaction ingestion API
- Transaction normalization
- Fraud risk scoring
- Rule evaluation
- Alert generation
- Transaction search
- Transaction timeline
- Entity relationship view:
  - sender
  - receiver
  - agent
  - merchant
  - device
  - SIM
  - wallet/account
  - institution
- Case linking
- Export for investigation and compliance

Transaction fields must support:

```text
transaction_id
institution_id
provider_transaction_reference
transaction_type
channel
amount
currency
sender_wallet_id
sender_phone
sender_account_reference
receiver_wallet_id
receiver_phone
receiver_account_reference
agent_id
merchant_id
device_id
sim_id
ip_address
location_latitude
location_longitude
location_region
location_district
transaction_status
failure_reason
transaction_time
settlement_time
balance_before
balance_after
fees
commission
risk_score
ml_score
rule_score
final_risk_level
is_flagged
flag_reason
created_at
updated_at
```

---

### 4.3 Machine Learning Fraud Detection Module

The ML module must be Python-first and ready for training with historical mobile money transaction data.

Required ML features:

- Data ingestion
- Data validation
- Data profiling
- Feature engineering
- Fraud label handling
- Model training
- Model evaluation
- Model registry
- Model versioning
- Batch scoring
- Real-time scoring API
- Drift monitoring
- Explainability outputs
- Retraining pipeline
- False-positive review feedback loop

#### 4.3.1 ML Service Recommended Stack

Use Python with:

```text
FastAPI
Pandas
NumPy
Scikit-learn
XGBoost or LightGBM
Pydantic
SQLAlchemy or direct MySQL connector
Joblib
MLflow-compatible structure or local model registry
SHAP-compatible explainability structure
Pytest
Great Expectations or Pandera-style validation
```

Keep the ML service independent from the Node.js API but accessible through REST.

#### 4.3.2 ML Service Folder Structure

```text
apps/ml-service/
├── app/
│   ├── main.py
│   ├── api/
│   │   ├── routes_health.py
│   │   ├── routes_training.py
│   │   ├── routes_scoring.py
│   │   ├── routes_models.py
│   │   └── routes_drift.py
│   ├── core/
│   │   ├── config.py
│   │   ├── logging.py
│   │   └── security.py
│   ├── data/
│   │   ├── loaders.py
│   │   ├── validators.py
│   │   ├── schema.py
│   │   └── profiling.py
│   ├── features/
│   │   ├── builder.py
│   │   ├── aggregations.py
│   │   ├── velocity_features.py
│   │   ├── behavioral_features.py
│   │   ├── geo_features.py
│   │   └── network_features.py
│   ├── models/
│   │   ├── baseline.py
│   │   ├── train.py
│   │   ├── evaluate.py
│   │   ├── registry.py
│   │   ├── predict.py
│   │   └── explain.py
│   ├── monitoring/
│   │   ├── drift.py
│   │   ├── performance.py
│   │   └── feedback.py
│   ├── schemas/
│   │   ├── training.py
│   │   ├── scoring.py
│   │   └── model.py
│   └── utils/
│       ├── time.py
│       ├── hashing.py
│       └── metrics.py
├── notebooks/
│   ├── 01_data_profile.ipynb
│   ├── 02_feature_exploration.ipynb
│   └── 03_model_evaluation.ipynb
├── tests/
│   ├── test_data_validation.py
│   ├── test_feature_builder.py
│   ├── test_training.py
│   ├── test_scoring.py
│   └── test_api.py
├── model_registry/
│   ├── README.md
│   └── .gitkeep
├── requirements.txt
├── pyproject.toml
├── Dockerfile
└── README.md
```

#### 4.3.3 ML Training Data Requirements

The system must support historical training data with the following minimum columns:

```text
transaction_id
transaction_time
transaction_type
channel
amount
currency
sender_wallet_id
sender_phone_hash
receiver_wallet_id
receiver_phone_hash
agent_id
merchant_id
device_id
sim_id
location_region
location_district
location_latitude
location_longitude
transaction_status
balance_before
balance_after
fees
commission
is_fraud
fraud_type
fraud_confirmed_at
case_id
```

The ML module must not require raw phone numbers during model training. Use hashed identifiers where possible.

#### 4.3.4 Fraud Typologies to Support

Model labels and rule typologies should support:

```text
SIM_SWAP_FRAUD
ACCOUNT_TAKEOVER
SOCIAL_ENGINEERING
AGENT_COLLUSION
MERCHANT_COLLUSION
CARD_OR_WALLET_LINK_ABUSE
MONEY_MULE_ACTIVITY
RAPID_CASH_OUT
STRUCTURING
VELOCITY_ABUSE
DEVICE_SHARING_ABUSE
UNUSUAL_GEOLOCATION
DORMANT_WALLET_REACTIVATION
FAILED_PIN_ATTEMPT_PATTERN
REVERSAL_ABUSE
CHARGEBACK_ABUSE
FAKE_COMPLAINT
INSIDER_FRAUD
UNKNOWN
```

#### 4.3.5 ML Feature Groups

Implement these feature groups:

```text
Amount Features
- amount
- log_amount
- amount_zscore_by_sender
- amount_percentile_by_sender
- amount_vs_sender_7d_avg
- amount_vs_receiver_7d_avg

Velocity Features
- sender_txn_count_5m
- sender_txn_count_1h
- sender_txn_count_24h
- receiver_txn_count_5m
- receiver_txn_count_1h
- receiver_txn_count_24h
- sender_total_amount_1h
- sender_total_amount_24h
- receiver_total_amount_24h

Behavioral Features
- sender_days_since_first_seen
- receiver_days_since_first_seen
- sender_days_since_last_txn
- receiver_days_since_last_txn
- sender_unique_receivers_24h
- receiver_unique_senders_24h
- sender_channel_switch_count_24h
- sender_transaction_type_mix_change

Device and SIM Features
- device_wallet_count_24h
- sim_wallet_count_24h
- wallet_device_count_24h
- new_device_for_sender
- new_sim_for_sender
- device_seen_with_fraud_before
- sim_seen_with_fraud_before

Geographic Features
- distance_from_sender_usual_location
- impossible_travel_indicator
- location_changed_within_30m
- region_risk_score
- district_risk_score

Network Features
- receiver_shared_with_known_fraud_sender
- sender_connected_to_fraud_cluster
- agent_connected_to_fraud_cluster
- merchant_connected_to_fraud_cluster
- circular_transfer_indicator

Transaction Status Features
- failed_attempts_before_success_1h
- reversal_count_7d
- chargeback_count_30d
- transaction_status_pattern_score
```

#### 4.3.6 ML Model Types

Implement at least:

```text
Baseline Logistic Regression
Random Forest
Gradient Boosting
XGBoost or LightGBM where available
Anomaly Detection model for unlabeled data:
- Isolation Forest
- One-Class SVM only as optional
```

#### 4.3.7 ML Evaluation Metrics

Fraud detection must be evaluated with:

```text
Precision
Recall
F1 Score
ROC-AUC
PR-AUC
Confusion Matrix
False Positive Rate
False Negative Rate
Recall at top 1 percent risk
Recall at top 5 percent risk
Cost-sensitive fraud loss estimate
Average investigation workload
```

#### 4.3.8 ML Scoring Output

Every scored transaction must return:

```json
{
  "transaction_id": "string",
  "model_version": "string",
  "ml_score": 0.87,
  "risk_level": "HIGH",
  "top_reasons": [
    "High sender velocity in last 1 hour",
    "New device for sender",
    "Receiver connected to previous fraud cluster"
  ],
  "recommended_action": "HOLD_AND_REVIEW",
  "scored_at": "ISO_DATE"
}
```

Risk levels:

```text
LOW
MEDIUM
HIGH
CRITICAL
```

Recommended actions:

```text
ALLOW
ALLOW_WITH_MONITORING
STEP_UP_AUTHENTICATION
HOLD_AND_REVIEW
TEMPORARY_BLOCK
ESCALATE_TO_FRAUD_TEAM
REPORT_TO_REGULATOR
```

---

### 4.4 CRM, Complaint and Fraud Reporting Module

This module must handle:

- Customer fraud reports
- Public fraud reports
- Internal fraud cases
- Complaint onboarding
- Case assignment
- Investigation
- Evidence collection
- Communication logs
- Resolution
- Settlement
- Closure
- Appeal/reopening

#### 4.4.1 Complaint Sources

Support:

```text
CUSTOMER_PORTAL
PUBLIC_PORTAL
CALL_CENTER
BRANCH
AGENT_NETWORK
EMAIL
WHATSAPP_OR_CHAT_IMPORT
REGULATOR_REFERRAL
INTERNAL_ALERT
LAW_ENFORCEMENT_REFERRAL
```

#### 4.4.2 Complaint Types

```text
UNAUTHORIZED_TRANSACTION
FAILED_TRANSACTION_DEBITED
WRONG_RECIPIENT
AGENT_MISCONDUCT
MERCHANT_DISPUTE
SIM_SWAP_SUSPECTED
ACCOUNT_TAKEOVER
REVERSAL_REQUEST
DELAYED_SETTLEMENT
DOUBLE_DEBIT
CARD_WALLET_LINK_ISSUE
FRAUDULENT_CALL_OR_SMS
SOCIAL_ENGINEERING
OTHER
```

#### 4.4.3 Case Lifecycle

```text
NEW
ACKNOWLEDGED
TRIAGED
ASSIGNED
UNDER_INVESTIGATION
AWAITING_CUSTOMER_INFO
AWAITING_INSTITUTION_RESPONSE
AWAITING_REGULATOR_REVIEW
RESOLUTION_PROPOSED
SETTLEMENT_PENDING
SETTLED
REJECTED
CLOSED
REOPENED
ESCALATED
```

#### 4.4.4 CRM Features

Implement:

- Public reporting form
- Customer complaint portal
- Institution staff dashboard
- Regulator oversight dashboard
- Case search
- Case assignment
- SLA tracking
- Evidence upload
- Notes and internal comments
- Communication timeline
- Status changes
- Settlement recommendation
- Settlement approval
- Settlement processing
- Reopening/appeal workflow
- Duplicate complaint detection
- Link complaint to transaction
- Link complaint to fraud alert
- Link complaint to ML/rule score
- Export case file as PDF-ready structured data

---

### 4.5 Regulator Rule Setting and Enforcement Module

This module allows regulators to define, approve, activate, enforce, and monitor financial crime rules.

#### 4.5.1 Rule Types

```text
TRANSACTION_LIMIT
VELOCITY_LIMIT
GEOGRAPHIC_RESTRICTION
CUSTOMER_DUE_DILIGENCE
KYC_LEVEL_LIMIT
AGENT_ACTIVITY_LIMIT
MERCHANT_ACTIVITY_LIMIT
WALLET_BALANCE_LIMIT
REVERSAL_LIMIT
REPORTING_OBLIGATION
BLACKLIST_SCREENING
WATCHLIST_SCREENING
AML_PATTERN
FRAUD_PATTERN
CONSUMER_PROTECTION
SLA_REQUIREMENT
```

#### 4.5.2 Rule Lifecycle

```text
DRAFT
PENDING_REVIEW
APPROVED
ACTIVE
SUSPENDED
RETIRED
REJECTED
```

#### 4.5.3 Rule Engine Requirements

The rule engine must support:

- Rule authoring
- Rule conditions
- Rule actions
- Rule thresholds
- Rule versioning
- Institution-specific rules
- System-wide regulator rules
- Effective dates
- Expiry dates
- Enforcement scope
- Approval workflow
- Simulation against historical data
- Live enforcement
- Rule hit logs
- Rule breach alerts
- Audit trail
- Regulatory notices

#### 4.5.4 Example Rule Format

```json
{
  "name": "High Velocity Sender Rule",
  "code": "REG-HIGH-VELOCITY-SENDER-001",
  "description": "Flag wallets sending more than 10 transactions within 10 minutes.",
  "rule_type": "VELOCITY_LIMIT",
  "scope": "ALL_INSTITUTIONS",
  "conditions": {
    "all": [
      {
        "field": "sender_txn_count_10m",
        "operator": ">",
        "value": 10
      }
    ]
  },
  "actions": [
    "CREATE_ALERT",
    "REQUIRE_REVIEW",
    "INCLUDE_IN_COMPLIANCE_REPORT"
  ],
  "severity": "HIGH",
  "effective_from": "2026-01-01",
  "effective_to": null
}
```

#### 4.5.5 Rule Enforcement Actions

```text
CREATE_ALERT
FLAG_TRANSACTION
HOLD_TRANSACTION
REQUIRE_STEP_UP_AUTHENTICATION
REQUIRE_MANUAL_REVIEW
TEMPORARILY_RESTRICT_WALLET
NOTIFY_INSTITUTION
NOTIFY_REGULATOR
INCLUDE_IN_COMPLIANCE_REPORT
```

---

### 4.6 Compliance Reporting Module

This module supports compliance reporting by banks, EMIs, and PSPs to the regulator.

#### 4.6.1 Report Types

```text
DAILY_FRAUD_SUMMARY
WEEKLY_FRAUD_SUMMARY
MONTHLY_FRAUD_SUMMARY
SUSPICIOUS_TRANSACTION_REPORT
CONSUMER_COMPLAINT_REPORT
SETTLEMENT_REPORT
RULE_BREACH_REPORT
AML_MONITORING_REPORT
AGENT_FRAUD_REPORT
MERCHANT_FRAUD_REPORT
SYSTEM_OUTAGE_REPORT
INCIDENT_REPORT
REGULATORY_RETURN
```

#### 4.6.2 Report Lifecycle

```text
DRAFT
GENERATED
SUBMITTED
UNDER_REVIEW
QUERY_RAISED
RESUBMITTED
APPROVED
REJECTED
ARCHIVED
```

#### 4.6.3 Report Features

Implement:

- Report generation
- Report templates
- Report data validation
- Report submission
- Regulator review
- Query and response workflow
- Report resubmission
- Approval/rejection
- Export to PDF/CSV/Excel-ready data
- Report audit trail
- Compliance dashboard
- Late submission tracking
- Institution performance scorecard

---

## 5. Backend Architecture

### 5.1 Backend Folder Structure

```text
apps/api/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   │   ├── env.ts
│   │   ├── logger.ts
│   │   └── security.ts
│   ├── common/
│   │   ├── errors/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── constants/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── institutions/
│   │   ├── transactions/
│   │   ├── fraud-alerts/
│   │   ├── complaints/
│   │   ├── settlements/
│   │   ├── regulator-rules/
│   │   ├── rule-engine/
│   │   ├── compliance-reports/
│   │   ├── ml-integration/
│   │   ├── dashboards/
│   │   ├── notifications/
│   │   ├── audit-logs/
│   │   └── files/
│   ├── prisma/
│   │   └── client.ts
│   └── docs/
│       └── openapi.ts
├── tests/
│   ├── unit/
│   ├── integration/
│   └── fixtures/
├── package.json
├── tsconfig.json
├── Dockerfile
└── README.md
```

### 5.2 Backend API Standards

Every endpoint must implement:

- Authentication where required
- RBAC permission check
- Request validation
- Structured response
- Centralized error handling
- Audit logging for sensitive actions
- Pagination for list endpoints
- Filtering and search where appropriate
- OpenAPI documentation
- Tests

Standard response format:

```json
{
  "success": true,
  "message": "Request completed successfully",
  "data": {},
  "meta": {}
}
```

Standard error format:

```json
{
  "success": false,
  "message": "Validation failed",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": []
  }
}
```

---

## 6. Prisma Data Model Blueprint

Implement the Prisma schema with these core models.

### 6.1 Required Models

```prisma
model Institution {
  id                String   @id @default(cuid())
  name              String
  institutionType   InstitutionType
  licenseNumber     String?
  regulatorStatus   RegulatorStatus @default(PENDING)
  country           String   @default("GH")
  contactEmail      String?
  contactPhone      String?
  status            InstitutionStatus @default(ACTIVE)
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  users             User[]
  transactions      Transaction[]
  complaints        Complaint[]
  complianceReports ComplianceReport[]
  fraudAlerts       FraudAlert[]
}

model User {
  id             String   @id @default(cuid())
  institutionId  String?
  email          String   @unique
  phone          String?
  passwordHash   String
  firstName      String
  lastName       String
  role           UserRole
  status         UserStatus @default(ACTIVE)
  lastLoginAt    DateTime?
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt

  institution    Institution? @relation(fields: [institutionId], references: [id])
  assignedCases  Complaint[]  @relation("AssignedCases")
  auditLogs      AuditLog[]
}

model Transaction {
  id                           String   @id @default(cuid())
  institutionId                String
  providerTransactionReference String?
  transactionType              TransactionType
  channel                      TransactionChannel
  amount                       Decimal
  currency                     String   @default("GHS")
  senderWalletId               String?
  senderPhoneHash              String?
  senderAccountReference       String?
  receiverWalletId             String?
  receiverPhoneHash            String?
  receiverAccountReference     String?
  agentId                      String?
  merchantId                   String?
  deviceId                     String?
  simId                        String?
  ipAddressHash                String?
  locationLatitude             Decimal?
  locationLongitude            Decimal?
  locationRegion               String?
  locationDistrict             String?
  transactionStatus            TransactionStatus
  failureReason                String?
  transactionTime              DateTime
  settlementTime               DateTime?
  balanceBefore                Decimal?
  balanceAfter                 Decimal?
  fees                         Decimal?
  commission                   Decimal?
  riskScore                    Decimal?
  mlScore                      Decimal?
  ruleScore                    Decimal?
  finalRiskLevel               RiskLevel?
  isFlagged                    Boolean  @default(false)
  flagReason                   String?
  createdAt                    DateTime @default(now())
  updatedAt                    DateTime @updatedAt

  institution                  Institution @relation(fields: [institutionId], references: [id])
  fraudAlerts                  FraudAlert[]
  complaints                   Complaint[]
  ruleHits                     RuleHit[]
  mlScores                     MlScore[]
}

model FraudAlert {
  id              String   @id @default(cuid())
  institutionId   String
  transactionId   String?
  alertType       FraudTypology
  source          AlertSource
  severity        RiskLevel
  status          AlertStatus @default(OPEN)
  title           String
  description     String?
  mlScore         Decimal?
  ruleScore       Decimal?
  finalScore      Decimal?
  recommendedAction RecommendedAction?
  assignedToId    String?
  resolvedAt      DateTime?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  institution     Institution @relation(fields: [institutionId], references: [id])
  transaction     Transaction? @relation(fields: [transactionId], references: [id])
  complaint       Complaint?
}

model Complaint {
  id                    String   @id @default(cuid())
  institutionId          String?
  transactionId          String?
  fraudAlertId           String?
  complaintReference     String   @unique
  source                 ComplaintSource
  complaintType          ComplaintType
  reporterName           String?
  reporterPhoneHash      String?
  reporterEmailHash      String?
  customerWalletId       String?
  customerPhoneHash      String?
  title                  String
  description            String
  amountDisputed         Decimal?
  currency               String   @default("GHS")
  status                 ComplaintStatus @default(NEW)
  priority               CasePriority @default(MEDIUM)
  assignedToId           String?
  slaDueAt               DateTime?
  resolvedAt             DateTime?
  closedAt               DateTime?
  createdAt              DateTime @default(now())
  updatedAt              DateTime @updatedAt

  institution            Institution? @relation(fields: [institutionId], references: [id])
  transaction            Transaction? @relation(fields: [transactionId], references: [id])
  fraudAlert             FraudAlert? @relation(fields: [fraudAlertId], references: [id])
  assignedTo             User? @relation("AssignedCases", fields: [assignedToId], references: [id])
  notes                  CaseNote[]
  evidences              Evidence[]
  settlements            Settlement[]
  communications         CommunicationLog[]
}

model Settlement {
  id                String   @id @default(cuid())
  complaintId        String
  institutionId      String?
  settlementType     SettlementType
  amount             Decimal
  currency           String @default("GHS")
  status             SettlementStatus @default(PENDING_APPROVAL)
  approvedById       String?
  processedById      String?
  approvedAt         DateTime?
  processedAt        DateTime?
  settlementReference String?
  notes              String?
  createdAt          DateTime @default(now())
  updatedAt          DateTime @updatedAt

  complaint          Complaint @relation(fields: [complaintId], references: [id])
}

model RegulatorRule {
  id              String   @id @default(cuid())
  name            String
  code            String   @unique
  description     String?
  ruleType        RuleType
  scope           RuleScope
  institutionId   String?
  conditionsJson  Json
  actionsJson     Json
  severity        RiskLevel
  status          RuleStatus @default(DRAFT)
  version         Int      @default(1)
  effectiveFrom   DateTime?
  effectiveTo     DateTime?
  createdById     String?
  approvedById    String?
  approvedAt      DateTime?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  ruleHits        RuleHit[]
}

model RuleHit {
  id              String   @id @default(cuid())
  ruleId          String
  transactionId   String?
  institutionId   String?
  severity        RiskLevel
  actionTakenJson Json?
  hitDataJson     Json?
  createdAt       DateTime @default(now())

  rule            RegulatorRule @relation(fields: [ruleId], references: [id])
  transaction     Transaction? @relation(fields: [transactionId], references: [id])
}

model ComplianceReport {
  id              String   @id @default(cuid())
  institutionId   String
  reportType      ComplianceReportType
  reportingPeriodStart DateTime
  reportingPeriodEnd   DateTime
  status          ComplianceReportStatus @default(DRAFT)
  generatedDataJson Json?
  submittedAt     DateTime?
  reviewedAt      DateTime?
  reviewerComment String?
  createdById     String?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  institution     Institution @relation(fields: [institutionId], references: [id])
}

model MlModel {
  id              String   @id @default(cuid())
  modelName       String
  modelVersion    String   @unique
  modelType       String
  status          MlModelStatus @default(TRAINED)
  metricsJson     Json?
  featureListJson Json?
  artifactPath    String?
  trainedById     String?
  trainedAt       DateTime?
  deployedAt      DateTime?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model MlScore {
  id              String   @id @default(cuid())
  transactionId   String
  modelVersion    String
  mlScore         Decimal
  riskLevel       RiskLevel
  reasonsJson     Json?
  recommendedAction RecommendedAction?
  scoredAt        DateTime @default(now())

  transaction     Transaction @relation(fields: [transactionId], references: [id])
}

model Evidence {
  id              String   @id @default(cuid())
  complaintId      String
  fileName        String
  fileType        String
  fileUrl         String
  description     String?
  uploadedById    String?
  createdAt       DateTime @default(now())

  complaint       Complaint @relation(fields: [complaintId], references: [id])
}

model CaseNote {
  id              String   @id @default(cuid())
  complaintId      String
  authorId        String?
  noteType        CaseNoteType @default(INTERNAL)
  content         String
  createdAt       DateTime @default(now())

  complaint       Complaint @relation(fields: [complaintId], references: [id])
}

model CommunicationLog {
  id              String   @id @default(cuid())
  complaintId      String
  channel         CommunicationChannel
  direction       CommunicationDirection
  subject         String?
  message         String
  sentById        String?
  sentAt          DateTime @default(now())

  complaint       Complaint @relation(fields: [complaintId], references: [id])
}

model AuditLog {
  id              String   @id @default(cuid())
  userId          String?
  action          String
  entityType      String
  entityId        String?
  institutionId   String?
  ipAddressHash   String?
  metadataJson    Json?
  createdAt       DateTime @default(now())

  user            User? @relation(fields: [userId], references: [id])
}
```

### 6.2 Required Enums

Implement all required enums:

```prisma
enum InstitutionType {
  BANK
  EMI
  PSP
  REGULATOR
  OTHER
}

enum RegulatorStatus {
  PENDING
  APPROVED
  REJECTED
  SUSPENDED
}

enum InstitutionStatus {
  ACTIVE
  INACTIVE
  SUSPENDED
}

enum UserRole {
  SUPER_ADMIN
  REGULATOR_ADMIN
  REGULATOR_RULE_MANAGER
  REGULATOR_AUDITOR
  REGULATOR_REPORT_REVIEWER
  FSP_ADMIN
  FSP_COMPLIANCE_MANAGER
  FSP_FRAUD_MANAGER
  FSP_FRAUD_ANALYST
  FSP_CUSTOMER_SUPPORT
  FSP_SETTLEMENT_OFFICER
  FSP_REPORTING_OFFICER
  PUBLIC_REPORTER
  CUSTOMER
  INTERNAL_AUDITOR
  ML_ENGINEER
  SYSTEM_VIEWER
}

enum UserStatus {
  ACTIVE
  DISABLED
  LOCKED
  PENDING_VERIFICATION
}

enum TransactionType {
  CASH_IN
  CASH_OUT
  P2P_TRANSFER
  MERCHANT_PAYMENT
  BILL_PAYMENT
  BANK_TO_WALLET
  WALLET_TO_BANK
  AIRTIME
  REVERSAL
  REFUND
  BULK_PAYMENT
  INTERNATIONAL_REMITTANCE
}

enum TransactionChannel {
  USSD
  MOBILE_APP
  WEB
  API
  AGENT
  MERCHANT_POS
  QR
  ATM
  OTHER
}

enum TransactionStatus {
  SUCCESS
  FAILED
  PENDING
  REVERSED
  CANCELLED
}

enum RiskLevel {
  LOW
  MEDIUM
  HIGH
  CRITICAL
}

enum FraudTypology {
  SIM_SWAP_FRAUD
  ACCOUNT_TAKEOVER
  SOCIAL_ENGINEERING
  AGENT_COLLUSION
  MERCHANT_COLLUSION
  CARD_OR_WALLET_LINK_ABUSE
  MONEY_MULE_ACTIVITY
  RAPID_CASH_OUT
  STRUCTURING
  VELOCITY_ABUSE
  DEVICE_SHARING_ABUSE
  UNUSUAL_GEOLOCATION
  DORMANT_WALLET_REACTIVATION
  FAILED_PIN_ATTEMPT_PATTERN
  REVERSAL_ABUSE
  CHARGEBACK_ABUSE
  FAKE_COMPLAINT
  INSIDER_FRAUD
  UNKNOWN
}

enum AlertSource {
  ML_MODEL
  RULE_ENGINE
  CUSTOMER_COMPLAINT
  REGULATOR_REFERRAL
  INTERNAL_REVIEW
}

enum AlertStatus {
  OPEN
  ASSIGNED
  UNDER_REVIEW
  RESOLVED
  FALSE_POSITIVE
  ESCALATED
  CLOSED
}

enum RecommendedAction {
  ALLOW
  ALLOW_WITH_MONITORING
  STEP_UP_AUTHENTICATION
  HOLD_AND_REVIEW
  TEMPORARY_BLOCK
  ESCALATE_TO_FRAUD_TEAM
  REPORT_TO_REGULATOR
}

enum ComplaintSource {
  CUSTOMER_PORTAL
  PUBLIC_PORTAL
  CALL_CENTER
  BRANCH
  AGENT_NETWORK
  EMAIL
  WHATSAPP_OR_CHAT_IMPORT
  REGULATOR_REFERRAL
  INTERNAL_ALERT
  LAW_ENFORCEMENT_REFERRAL
}

enum ComplaintType {
  UNAUTHORIZED_TRANSACTION
  FAILED_TRANSACTION_DEBITED
  WRONG_RECIPIENT
  AGENT_MISCONDUCT
  MERCHANT_DISPUTE
  SIM_SWAP_SUSPECTED
  ACCOUNT_TAKEOVER
  REVERSAL_REQUEST
  DELAYED_SETTLEMENT
  DOUBLE_DEBIT
  CARD_WALLET_LINK_ISSUE
  FRAUDULENT_CALL_OR_SMS
  SOCIAL_ENGINEERING
  OTHER
}

enum ComplaintStatus {
  NEW
  ACKNOWLEDGED
  TRIAGED
  ASSIGNED
  UNDER_INVESTIGATION
  AWAITING_CUSTOMER_INFO
  AWAITING_INSTITUTION_RESPONSE
  AWAITING_REGULATOR_REVIEW
  RESOLUTION_PROPOSED
  SETTLEMENT_PENDING
  SETTLED
  REJECTED
  CLOSED
  REOPENED
  ESCALATED
}

enum CasePriority {
  LOW
  MEDIUM
  HIGH
  URGENT
}

enum SettlementType {
  REFUND
  REVERSAL
  COMPENSATION
  FEE_WAIVER
  PARTIAL_REFUND
  NO_MONETARY_SETTLEMENT
}

enum SettlementStatus {
  PENDING_APPROVAL
  APPROVED
  REJECTED
  PROCESSING
  PROCESSED
  FAILED
  CLOSED
}

enum RuleType {
  TRANSACTION_LIMIT
  VELOCITY_LIMIT
  GEOGRAPHIC_RESTRICTION
  CUSTOMER_DUE_DILIGENCE
  KYC_LEVEL_LIMIT
  AGENT_ACTIVITY_LIMIT
  MERCHANT_ACTIVITY_LIMIT
  WALLET_BALANCE_LIMIT
  REVERSAL_LIMIT
  REPORTING_OBLIGATION
  BLACKLIST_SCREENING
  WATCHLIST_SCREENING
  AML_PATTERN
  FRAUD_PATTERN
  CONSUMER_PROTECTION
  SLA_REQUIREMENT
}

enum RuleScope {
  ALL_INSTITUTIONS
  SPECIFIC_INSTITUTION
  INSTITUTION_TYPE
  TRANSACTION_TYPE
  CHANNEL
}

enum RuleStatus {
  DRAFT
  PENDING_REVIEW
  APPROVED
  ACTIVE
  SUSPENDED
  RETIRED
  REJECTED
}

enum ComplianceReportType {
  DAILY_FRAUD_SUMMARY
  WEEKLY_FRAUD_SUMMARY
  MONTHLY_FRAUD_SUMMARY
  SUSPICIOUS_TRANSACTION_REPORT
  CONSUMER_COMPLAINT_REPORT
  SETTLEMENT_REPORT
  RULE_BREACH_REPORT
  AML_MONITORING_REPORT
  AGENT_FRAUD_REPORT
  MERCHANT_FRAUD_REPORT
  SYSTEM_OUTAGE_REPORT
  INCIDENT_REPORT
  REGULATORY_RETURN
}

enum ComplianceReportStatus {
  DRAFT
  GENERATED
  SUBMITTED
  UNDER_REVIEW
  QUERY_RAISED
  RESUBMITTED
  APPROVED
  REJECTED
  ARCHIVED
}

enum MlModelStatus {
  TRAINED
  EVALUATED
  APPROVED
  DEPLOYED
  RETIRED
  FAILED
}

enum CaseNoteType {
  INTERNAL
  CUSTOMER_VISIBLE
  REGULATOR_VISIBLE
}

enum CommunicationChannel {
  EMAIL
  SMS
  PHONE
  PORTAL
  WHATSAPP
  LETTER
}

enum CommunicationDirection {
  INBOUND
  OUTBOUND
}
```

---

## 7. Frontend Architecture

### 7.1 Frontend Folder Structure

```text
apps/web/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── login/
│   ├── dashboard/
│   ├── institutions/
│   ├── transactions/
│   ├── fraud-alerts/
│   ├── complaints/
│   ├── settlements/
│   ├── regulator/
│   │   ├── rules/
│   │   ├── enforcement/
│   │   └── reports/
│   ├── compliance/
│   │   ├── reports/
│   │   ├── submissions/
│   │   └── scorecard/
│   ├── ml/
│   │   ├── models/
│   │   ├── training/
│   │   ├── scoring/
│   │   └── drift/
│   └── public-report/
├── components/
│   ├── ui/
│   ├── forms/
│   ├── tables/
│   ├── charts/
│   ├── dashboards/
│   ├── case-management/
│   ├── rule-builder/
│   └── compliance/
├── lib/
│   ├── api.ts
│   ├── auth.ts
│   ├── permissions.ts
│   ├── constants.ts
│   └── utils.ts
├── hooks/
├── types/
├── styles/
├── tests/
├── package.json
├── tailwind.config.ts
└── README.md
```

### 7.2 Required UI Pages

Build the following pages:

#### Authentication
- Login
- Forgot password
- Reset password
- MFA-ready verification page
- Session expired page

#### Dashboard
- Regulator dashboard
- FSP dashboard
- Fraud analyst dashboard
- Compliance officer dashboard
- ML engineer dashboard

#### Transaction Monitoring
- Transaction list
- Transaction detail
- Transaction risk timeline
- Flagged transactions
- Batch upload page
- Real-time ingestion monitor

#### Fraud Alerts
- Alert queue
- Alert detail
- Assign alert
- Escalate alert
- Close alert
- False positive review

#### Complaints and CRM
- Public fraud report form
- Customer complaint form
- Complaint dashboard
- Complaint detail
- Evidence upload
- Case notes
- Communication timeline
- Investigation workflow
- Settlement workflow
- Appeal/reopening workflow

#### Regulator Rules
- Rule list
- Rule builder
- Rule detail
- Rule approval workflow
- Rule simulation
- Rule hit logs
- Enforcement actions
- Regulatory notices

#### Compliance Reporting
- Report templates
- Generate report
- Report submission
- Report review
- Query response workflow
- Compliance scorecard
- Late submission dashboard

#### Machine Learning
- Training data upload/status
- Data validation report
- Model training dashboard
- Model metrics
- Model registry
- Deployed model view
- Drift monitoring
- Explainability view
- Feedback loop dashboard

---

## 8. API Endpoint Blueprint

### 8.1 Auth

```text
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout
POST   /api/v1/auth/forgot-password
POST   /api/v1/auth/reset-password
GET    /api/v1/auth/me
```

### 8.2 Institutions

```text
GET    /api/v1/institutions
POST   /api/v1/institutions
GET    /api/v1/institutions/:id
PATCH  /api/v1/institutions/:id
PATCH  /api/v1/institutions/:id/status
```

### 8.3 Transactions

```text
GET    /api/v1/transactions
POST   /api/v1/transactions/ingest
POST   /api/v1/transactions/batch-upload
GET    /api/v1/transactions/:id
POST   /api/v1/transactions/:id/score
POST   /api/v1/transactions/:id/flag
GET    /api/v1/transactions/:id/timeline
```

### 8.4 ML Integration

```text
POST   /api/v1/ml/train
POST   /api/v1/ml/score
GET    /api/v1/ml/models
GET    /api/v1/ml/models/:version
POST   /api/v1/ml/models/:version/deploy
POST   /api/v1/ml/models/:version/rollback
GET    /api/v1/ml/drift
POST   /api/v1/ml/feedback
```

### 8.5 Fraud Alerts

```text
GET    /api/v1/fraud-alerts
POST   /api/v1/fraud-alerts
GET    /api/v1/fraud-alerts/:id
PATCH  /api/v1/fraud-alerts/:id/assign
PATCH  /api/v1/fraud-alerts/:id/status
POST   /api/v1/fraud-alerts/:id/escalate
POST   /api/v1/fraud-alerts/:id/close
```

### 8.6 Complaints and CRM

```text
GET    /api/v1/complaints
POST   /api/v1/complaints
POST   /api/v1/complaints/public-report
GET    /api/v1/complaints/:id
PATCH  /api/v1/complaints/:id
PATCH  /api/v1/complaints/:id/assign
PATCH  /api/v1/complaints/:id/status
POST   /api/v1/complaints/:id/notes
POST   /api/v1/complaints/:id/evidence
POST   /api/v1/complaints/:id/communications
POST   /api/v1/complaints/:id/reopen
POST   /api/v1/complaints/:id/close
```

### 8.7 Settlements

```text
GET    /api/v1/settlements
POST   /api/v1/settlements
GET    /api/v1/settlements/:id
PATCH  /api/v1/settlements/:id/approve
PATCH  /api/v1/settlements/:id/reject
PATCH  /api/v1/settlements/:id/process
PATCH  /api/v1/settlements/:id/close
```

### 8.8 Regulator Rules

```text
GET    /api/v1/regulator/rules
POST   /api/v1/regulator/rules
GET    /api/v1/regulator/rules/:id
PATCH  /api/v1/regulator/rules/:id
POST   /api/v1/regulator/rules/:id/submit-for-review
POST   /api/v1/regulator/rules/:id/approve
POST   /api/v1/regulator/rules/:id/activate
POST   /api/v1/regulator/rules/:id/suspend
POST   /api/v1/regulator/rules/:id/simulate
GET    /api/v1/regulator/rule-hits
```

### 8.9 Compliance Reports

```text
GET    /api/v1/compliance/reports
POST   /api/v1/compliance/reports/generate
GET    /api/v1/compliance/reports/:id
POST   /api/v1/compliance/reports/:id/submit
POST   /api/v1/compliance/reports/:id/review
POST   /api/v1/compliance/reports/:id/query
POST   /api/v1/compliance/reports/:id/respond-to-query
POST   /api/v1/compliance/reports/:id/approve
POST   /api/v1/compliance/reports/:id/reject
```

---

## 9. Hybrid Fraud Risk Scoring Logic

Final risk score must combine:

```text
ML Score
+ Rule Score
+ Case History Risk
+ Entity Risk
+ Regulator Watchlist Risk
+ Institution-specific Risk
```

Example formula:

```text
final_score = (
  ml_score * 0.50
  + rule_score * 0.25
  + entity_risk_score * 0.10
  + complaint_history_score * 0.10
  + regulator_watchlist_score * 0.05
)
```

Risk mapping:

```text
0.00 - 0.24 = LOW
0.25 - 0.49 = MEDIUM
0.50 - 0.74 = HIGH
0.75 - 1.00 = CRITICAL
```

Create a configurable risk scoring settings table later in the build.

---

## 10. Build Execution Stages

---

# STAGE 1 — Repository and Monorepo Setup

## Objective
Create the project repository, monorepo structure, shared tooling, environment files, Docker setup, and base documentation.

## Tasks

1. Create root project.
2. Initialize package manager workspace.
3. Create `apps/web`, `apps/api`, and `apps/ml-service`.
4. Create `packages/shared-types`, `packages/validation`, and `packages/config`.
5. Add root scripts.
6. Add Docker Compose with MySQL, API, Web, and ML service.
7. Add `.env.example`.
8. Add root README.
9. Add base linting and formatting.

## Required Commands

```bash
mkdir mobile-money-fraud-platform
cd mobile-money-fraud-platform

mkdir -p apps/web apps/api apps/ml-service packages/shared-types packages/validation packages/config prisma docs scripts tests docker

npm init -y
corepack enable
```

## Root `.env.example`

```env
NODE_ENV=development

DATABASE_URL="mysql://root:password@localhost:3306/mm_fraud_platform"

API_PORT=4000
WEB_PORT=3000
ML_SERVICE_PORT=8000

JWT_ACCESS_SECRET=replace_me
JWT_REFRESH_SECRET=replace_me
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

ML_SERVICE_URL=http://localhost:8000

FILE_STORAGE_DRIVER=local
UPLOAD_DIR=uploads

HASH_SECRET=replace_me
```

## Acceptance Criteria

- Repo structure exists.
- Docker Compose starts MySQL.
- Root README explains project purpose.
- Root scripts are defined.
- Environment example exists.
- No hardcoded secrets.

## Audit Gate

Run:

```bash
npm run lint
npm run test
docker compose config
```

Do not proceed until this stage passes.

---

# STAGE 2 — Backend Foundation

## Objective
Build the Express.js TypeScript API foundation.

## Tasks

1. Initialize Express TypeScript app in `apps/api`.
2. Add structured logging.
3. Add environment validation.
4. Add security middleware.
5. Add centralized error handling.
6. Add request validation utilities.
7. Add health endpoints.
8. Add OpenAPI base setup.
9. Add Prisma client.
10. Add test framework.

## Required Backend Packages

```text
express
cors
helmet
morgan
zod
jsonwebtoken
bcryptjs
cookie-parser
multer
uuid
@prisma/client
```

Development packages:

```text
typescript
tsx
jest or vitest
supertest
eslint
prettier
prisma
```

## Required Health Endpoints

```text
GET /health
GET /api/v1/health
GET /api/v1/health/db
GET /api/v1/health/ml
```

## Acceptance Criteria

- API starts on configured port.
- Health endpoint returns success.
- Central error handler works.
- Invalid routes return structured 404.
- Environment validation blocks missing critical envs.
- Tests exist for health endpoints.

## Audit Gate

```bash
cd apps/api
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 3 — Database and Prisma Schema

## Objective
Implement MySQL schema with Prisma, migrations, seed data, and database validation.

## Tasks

1. Configure Prisma at root or inside `apps/api`.
2. Implement all models and enums from Section 6.
3. Add indexes for transaction search and fraud scoring.
4. Add migrations.
5. Add seed data:
   - Regulator institution
   - Sample bank
   - Sample EMI
   - Sample PSP
   - Super admin
   - Regulator admin
   - FSP compliance manager
   - Fraud analyst
   - ML engineer
6. Add database reset and seed scripts.

## Critical Indexes

Add indexes on:

```text
Transaction.institutionId
Transaction.transactionTime
Transaction.senderWalletId
Transaction.receiverWalletId
Transaction.agentId
Transaction.merchantId
Transaction.deviceId
Transaction.simId
Transaction.isFlagged
Transaction.finalRiskLevel

Complaint.complaintReference
Complaint.status
Complaint.complaintType
Complaint.createdAt

FraudAlert.status
FraudAlert.severity
FraudAlert.createdAt

RegulatorRule.code
RegulatorRule.status

ComplianceReport.institutionId
ComplianceReport.reportType
ComplianceReport.status
```

## Acceptance Criteria

- Prisma schema compiles.
- Migration runs successfully.
- Seed runs successfully.
- Prisma Studio opens.
- Seeded users can be queried.
- Database relation integrity works.

## Audit Gate

```bash
npx prisma validate
npx prisma migrate dev
npx prisma db seed
npx prisma studio
npm run test
```

Do not proceed until this stage passes.

---

# STAGE 4 — Authentication, Authorization and Audit Logging

## Objective
Build secure authentication, role-based access control, and audit logging.

## Tasks

1. Implement login.
2. Implement JWT access token.
3. Implement refresh token.
4. Implement password hashing.
5. Implement authenticated user endpoint.
6. Implement RBAC middleware.
7. Implement permission map.
8. Implement audit log service.
9. Log sensitive actions:
   - login
   - failed login
   - rule creation/update/approval
   - complaint assignment/status change
   - settlement approval/processing
   - report submission/review
   - ML model deployment
10. Add tests.

## Acceptance Criteria

- Login works.
- Invalid login fails securely.
- Protected endpoints reject unauthenticated users.
- RBAC blocks unauthorized access.
- Audit logs are created.
- Passwords are never returned by API.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 5 — Institution Management Module

## Objective
Build institution onboarding and administration.

## Tasks

1. Create institution CRUD.
2. Add institution status workflow.
3. Add license details.
4. Add regulator approval status.
5. Add user assignment to institution.
6. Add institution dashboard metrics endpoint.
7. Add tests.

## Acceptance Criteria

- Super admin can create institutions.
- Regulator admin can approve or suspend institution.
- FSP admin can view own institution.
- Users cannot access unauthorized institution data.
- Audit logs are created for status changes.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 6 — Transaction Ingestion and Monitoring

## Objective
Build transaction ingestion, normalization, validation, search, and detail view APIs.

## Tasks

1. Implement single transaction ingestion endpoint.
2. Implement batch upload endpoint.
3. Validate required transaction fields.
4. Normalize phone/account identifiers into hashed values.
5. Implement transaction list with filters:
   - institution
   - transaction type
   - date range
   - amount range
   - risk level
   - flagged status
   - sender
   - receiver
   - agent
   - merchant
6. Implement transaction detail endpoint.
7. Implement transaction timeline endpoint.
8. Add tests.
9. Add sample transaction fixture.

## Acceptance Criteria

- API accepts valid transaction.
- API rejects invalid transaction.
- Batch upload handles partial failures gracefully.
- Sensitive identifiers are hashed before storage where required.
- Transaction list is paginated.
- Transaction detail includes ML scores, rule hits, complaints, and alerts.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 7 — Python ML Service Foundation

## Objective
Build FastAPI ML service with health, validation, data loading, and base scoring structure.

## Tasks

1. Initialize Python service.
2. Add FastAPI app.
3. Add settings/config.
4. Add logging.
5. Add health endpoint.
6. Add Pydantic schemas.
7. Add data validation.
8. Add base scoring placeholder.
9. Add pytest setup.
10. Add Dockerfile.

## Required ML Endpoints

```text
GET  /health
POST /api/v1/validate-training-data
POST /api/v1/train
POST /api/v1/score
GET  /api/v1/models
GET  /api/v1/models/{model_version}
POST /api/v1/models/{model_version}/deploy
GET  /api/v1/drift
POST /api/v1/feedback
```

## Acceptance Criteria

- ML service starts on port 8000.
- Health endpoint works.
- Training data validation accepts valid schema.
- Invalid training data returns useful errors.
- Pytest runs successfully.
- Docker build works.

## Audit Gate

```bash
cd apps/ml-service
python -m pytest
python -m compileall app
```

Do not proceed until this stage passes.

---

# STAGE 8 — ML Data Pipeline and Feature Engineering

## Objective
Implement ML data preparation and feature engineering pipeline.

## Tasks

1. Implement historical data loader from CSV.
2. Implement optional MySQL loader.
3. Implement schema validation.
4. Implement missing value handling.
5. Implement fraud label validation.
6. Implement time-based train/test split.
7. Implement feature builder.
8. Implement feature groups:
   - amount
   - velocity
   - behavioral
   - device/SIM
   - geographic
   - network
   - transaction status
9. Add reusable feature transformation pipeline.
10. Add tests for each feature group.

## Training Data Quality Checks

Validate:

```text
No missing transaction_id
No missing transaction_time
No missing amount
No negative amount unless explicitly allowed for reversal/refund
No invalid transaction status
No invalid channel
Fraud label is binary or mappable
No duplicate transaction_id
Chronological consistency
Sufficient fraud examples for supervised training
Class imbalance ratio
```

## Acceptance Criteria

- CSV training data loads.
- Data validation report is produced.
- Feature matrix is produced.
- Feature names are stored.
- Tests cover important feature functions.
- Pipeline handles small sample data safely.

## Audit Gate

```bash
python -m pytest
python -m compileall app
```

Do not proceed until this stage passes.

---

# STAGE 9 — ML Model Training, Evaluation and Registry

## Objective
Implement full model training, evaluation, and model registry.

## Tasks

1. Implement baseline logistic regression.
2. Implement random forest.
3. Implement gradient boosting.
4. Add XGBoost/LightGBM adapter where available.
5. Implement anomaly model for unlabeled data.
6. Implement model selection based on PR-AUC and fraud recall.
7. Implement metrics report.
8. Implement confusion matrix output.
9. Implement model artifact saving.
10. Implement model registry metadata.
11. Implement deploy/rollback status.
12. Implement model explainability structure.
13. Add tests.

## Training Endpoint Behavior

`POST /api/v1/train` must:

1. Accept training data path or uploaded data reference.
2. Validate data.
3. Build features.
4. Train candidate models.
5. Evaluate candidate models.
6. Select best model.
7. Save model artifact.
8. Save metrics.
9. Register model version.
10. Return training summary.

## Example Training Response

```json
{
  "success": true,
  "model_version": "fraud_model_20260101_001",
  "selected_model": "gradient_boosting",
  "metrics": {
    "precision": 0.82,
    "recall": 0.76,
    "f1": 0.79,
    "roc_auc": 0.91,
    "pr_auc": 0.84,
    "recall_at_top_1_percent": 0.55,
    "recall_at_top_5_percent": 0.78
  },
  "artifact_path": "model_registry/fraud_model_20260101_001/model.joblib"
}
```

## Acceptance Criteria

- Training endpoint works with sample data.
- Metrics are generated.
- Model is saved.
- Model registry metadata exists.
- Model can be loaded for scoring.
- Tests pass.

## Audit Gate

```bash
python -m pytest
python -m compileall app
```

Do not proceed until this stage passes.

---

# STAGE 10 — ML Scoring Integration With Backend

## Objective
Connect Node.js API to Python ML service.

## Tasks

1. Implement backend ML client.
2. Implement transaction scoring service.
3. Send transaction and derived fields to ML service.
4. Store ML score in `MlScore`.
5. Update transaction risk fields.
6. Generate fraud alert where risk is high or critical.
7. Add retry and timeout handling.
8. Add fallback behavior if ML service is unavailable.
9. Add tests.

## Acceptance Criteria

- Backend can call ML score endpoint.
- Score is stored.
- Transaction risk is updated.
- High-risk transaction creates fraud alert.
- ML failure does not crash API.
- Audit logs are created for manual model deployment actions.

## Audit Gate

```bash
cd apps/api
npm run lint
npm run test
npm run build

cd ../ml-service
python -m pytest
```

Do not proceed until this stage passes.

---

# STAGE 11 — Rule Engine Module

## Objective
Build regulator-controlled rule authoring, simulation, enforcement, and rule hit logging.

## Tasks

1. Implement rule CRUD.
2. Implement rule conditions JSON validation.
3. Implement rule action validation.
4. Implement rule lifecycle:
   - draft
   - pending review
   - approved
   - active
   - suspended
   - retired
5. Implement approval workflow.
6. Implement rule evaluator.
7. Implement simulation against historical transactions.
8. Implement live rule enforcement during transaction ingestion/scoring.
9. Store rule hits.
10. Generate alerts from rule hits.
11. Add tests.

## Rule Condition Operators

Support:

```text
=
!=
>
>=
<
<=
IN
NOT_IN
CONTAINS
BETWEEN
EXISTS
NOT_EXISTS
```

## Acceptance Criteria

- Regulator can create a rule.
- Rule cannot activate without approval.
- Active rule evaluates transactions.
- Rule hits are logged.
- Rule-generated alerts are created.
- Rule simulation returns hit count and sample matches.
- All actions are audit-logged.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 12 — Fraud Alerts and Case Escalation

## Objective
Build fraud alert lifecycle and escalation into complaint/case management.

## Tasks

1. Create fraud alert list.
2. Create fraud alert detail.
3. Implement assignment.
4. Implement status transitions.
5. Implement escalation.
6. Link alert to transaction.
7. Link alert to complaint/case.
8. Implement false positive handling.
9. Feed false positive feedback to ML module.
10. Add tests.

## Acceptance Criteria

- Fraud analyst can view alert queue.
- Fraud manager can assign alert.
- Alert can be escalated to complaint/case.
- Alert can be marked false positive.
- False positive feedback is stored for ML improvement.
- Audit logs are created.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 13 — CRM Complaint and Public Fraud Reporting Module

## Objective
Build full CRM for complaints, public fraud reports, investigation, conflict resolution, and closure.

## Tasks

1. Implement public fraud reporting endpoint.
2. Implement customer complaint endpoint.
3. Implement complaint list.
4. Implement complaint detail.
5. Implement status workflow.
6. Implement assignment.
7. Implement priority and SLA.
8. Implement evidence upload.
9. Implement case notes.
10. Implement communication logs.
11. Implement duplicate complaint detection.
12. Implement transaction linking.
13. Implement fraud alert linking.
14. Implement appeal/reopening.
15. Add tests.

## Complaint SLA Defaults

```text
URGENT: 24 hours
HIGH: 48 hours
MEDIUM: 5 business days
LOW: 10 business days
```

## Acceptance Criteria

- Public users can submit reports without platform account.
- Complaint reference is generated.
- Staff can triage and assign complaint.
- Evidence can be uploaded.
- Case timeline shows all important actions.
- Complaint can move through full lifecycle.
- All sensitive data is protected.
- Audit logs are created.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 14 — Conflict Resolution and Settlement Module

## Objective
Build settlement workflow for complaints and fraud cases.

## Tasks

1. Create settlement recommendation.
2. Add settlement approval workflow.
3. Add settlement rejection workflow.
4. Add settlement processing workflow.
5. Add settlement closure.
6. Link settlement to complaint.
7. Add settlement reporting data.
8. Add tests.

## Settlement Rules

- Settlement cannot be processed without approval.
- Settlement amount must be positive unless settlement type is `NO_MONETARY_SETTLEMENT`.
- Processed settlement must have reference.
- Settlement must update complaint status when complete.
- All actions must be audit-logged.

## Acceptance Criteria

- Settlement officer can create settlement.
- Authorized approver can approve.
- Unauthorized user cannot approve.
- Processed settlement updates complaint.
- Settlement appears in compliance report data.
- Tests pass.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 15 — Compliance Reporting Module

## Objective
Build financial service provider compliance reporting and regulator review workflows.

## Tasks

1. Implement report template structure.
2. Implement report generator.
3. Implement report data validation.
4. Implement report submission.
5. Implement regulator review.
6. Implement query raised workflow.
7. Implement response to query.
8. Implement approval/rejection.
9. Implement late submission tracking.
10. Implement compliance scorecard.
11. Add tests.

## Compliance Report Data Must Include

For fraud reports:

```text
total_transactions
total_transaction_value
total_flagged_transactions
total_fraud_alerts
confirmed_fraud_cases
false_positive_cases
total_fraud_value
recovered_amount
settled_amount
pending_investigations
rule_breaches
high_risk_transaction_count
critical_risk_transaction_count
top_fraud_typologies
top_affected_regions
average_resolution_time
sla_breaches
```

For complaint reports:

```text
total_complaints
complaints_by_type
complaints_by_status
complaints_by_source
resolved_complaints
unresolved_complaints
average_resolution_time
settlement_count
settlement_value
reopened_cases
appeals
sla_breaches
```

## Acceptance Criteria

- FSP can generate report.
- FSP can submit report.
- Regulator can review report.
- Regulator can raise query.
- FSP can respond and resubmit.
- Regulator can approve or reject.
- Report data is traceable.
- Audit logs are created.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 16 — Frontend Foundation

## Objective
Build Next.js app shell, authentication UI, layout, navigation, and shared components.

## Tasks

1. Initialize Next.js TypeScript app.
2. Configure Tailwind CSS.
3. Create app layout.
4. Create auth pages.
5. Create protected route handling.
6. Create role-based navigation.
7. Create API client.
8. Create shared UI components:
   - Button
   - Input
   - Select
   - Textarea
   - Card
   - Table
   - Badge
   - Modal
   - Tabs
   - Drawer
   - Toast
   - Pagination
   - Date range picker
9. Add tests where applicable.

## Design Direction

Use a clean, contemporary fintech dashboard style:

- White background
- Clear spacing
- Dark text
- Subtle borders
- Risk badges
- Data tables
- Dashboard cards
- Charts
- Minimal clutter
- Professional regulatory/compliance feel

## Acceptance Criteria

- Frontend runs on port 3000.
- Login page connects to API.
- Auth state persists correctly.
- Role-based sidebar renders correct links.
- Shared components exist.
- UI is responsive.

## Audit Gate

```bash
cd apps/web
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 17 — Frontend Transaction and Fraud Monitoring UI

## Objective
Build transaction monitoring, fraud alerts, risk views, and scoring interfaces.

## Tasks

1. Transaction list page.
2. Transaction filters.
3. Transaction detail page.
4. Risk score card.
5. ML scoring reasons panel.
6. Rule hits panel.
7. Related complaints panel.
8. Fraud alert queue.
9. Fraud alert detail page.
10. Alert assignment modal.
11. Alert status update workflow.
12. False positive feedback modal.

## Acceptance Criteria

- Transaction data loads from API.
- Filters work.
- Risk levels display clearly.
- Fraud alert queue works.
- Alert detail displays transaction, ML, rule, and case links.
- False positive feedback works.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 18 — Frontend CRM, Complaint and Settlement UI

## Objective
Build public reporting, customer complaints, case management, and settlement interfaces.

## Tasks

1. Public fraud reporting page.
2. Customer complaint form.
3. Complaint dashboard.
4. Complaint list filters.
5. Complaint detail.
6. Case timeline.
7. Evidence upload UI.
8. Case notes UI.
9. Communication log UI.
10. Assignment modal.
11. Status transition controls.
12. Settlement creation form.
13. Settlement approval page.
14. Settlement processing page.
15. Appeal/reopening action.

## Acceptance Criteria

- Public report can be submitted.
- Complaint case opens successfully.
- Staff can update case lifecycle.
- Evidence upload works.
- Settlement workflow is visible and usable.
- Audit-relevant actions are reflected in timeline.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 19 — Frontend Regulator Rule and Compliance UI

## Objective
Build regulator rule management and compliance reporting dashboards.

## Tasks

1. Rule list.
2. Rule builder.
3. Rule detail.
4. Rule approval page.
5. Rule activation/suspension controls.
6. Rule simulation page.
7. Rule hit logs.
8. Compliance report generator.
9. Compliance report list.
10. Compliance report detail.
11. Report submission page.
12. Regulator review page.
13. Query and response page.
14. Compliance scorecard.

## Acceptance Criteria

- Regulator can create and approve rules.
- Rule simulation is visible.
- Rule hit logs load.
- FSP can generate and submit compliance report.
- Regulator can review and query reports.
- Compliance dashboard displays core metrics.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 20 — Frontend ML Operations UI

## Objective
Build ML management screens.

## Tasks

1. Training data validation page.
2. Model training trigger page.
3. Model metrics dashboard.
4. Confusion matrix view.
5. Model registry.
6. Deployed model card.
7. Model deployment workflow.
8. Model rollback workflow.
9. Drift monitoring page.
10. Feedback loop dashboard.

## Acceptance Criteria

- ML engineer can view model registry.
- Training metrics display correctly.
- Model deployment is protected by RBAC.
- Drift page displays monitoring output.
- Feedback loop data is visible.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 21 — Dashboards and Analytics

## Objective
Build executive, compliance, fraud, regulator, and ML dashboards.

## Required Dashboard Cards

### Regulator Dashboard

```text
Total institutions
Active institutions
Suspended institutions
Submitted reports
Late reports
Rule breaches
High-risk institutions
Fraud trend
Complaint trend
Settlement trend
```

### FSP Dashboard

```text
Total transactions
Flagged transactions
High-risk transactions
Fraud alerts
Open complaints
Resolved complaints
Settlement amount
SLA breaches
Compliance reports due
Compliance reports submitted
```

### Fraud Analyst Dashboard

```text
Assigned alerts
Open cases
High-priority cases
Critical transactions
False positives
Confirmed fraud
Average investigation time
```

### ML Dashboard

```text
Active model version
Last trained date
PR-AUC
Recall
Precision
False positive rate
Drift score
Feedback count
Retraining recommendation
```

## Acceptance Criteria

- Dashboards are role-aware.
- Metrics match database data.
- Charts are responsive.
- Date filters work.
- Dashboard APIs are tested.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 22 — Security, Privacy and Compliance Hardening

## Objective
Harden the platform for financial data, fraud cases, and regulatory use.

## Required Controls

1. Input validation everywhere.
2. Output sanitization.
3. Password hashing.
4. JWT signing and expiry.
5. Refresh token handling.
6. RBAC enforcement.
7. Audit logging.
8. Sensitive data hashing.
9. File upload restrictions.
10. Malware scanning placeholder.
11. Rate limiting.
12. IP logging with hashing.
13. Request size limits.
14. CORS restrictions.
15. Security headers.
16. Database least privilege guidance.
17. Secrets through environment variables.
18. Error messages without sensitive leakage.
19. Protection against IDOR.
20. Protection against mass assignment.
21. SQL injection prevention through Prisma.
22. API abuse detection hooks.

## Privacy Requirements

- Do not expose raw phone numbers unnecessarily.
- Hash personal identifiers for ML training.
- Mask sensitive identifiers in UI.
- Limit access to complaint details by role and institution.
- Create audit trail for access to sensitive case data.
- Add data retention configuration.
- Add legal hold flag for fraud investigations.

## Acceptance Criteria

- Security review checklist completed.
- Rate limits work.
- Unauthorized access tests pass.
- File upload validation works.
- Sensitive data is masked in UI.
- Audit logs capture critical actions.

## Audit Gate

```bash
npm run lint
npm run test
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 23 — End-to-End Testing

## Objective
Test complete workflows from transaction ingestion to compliance reporting.

## Required E2E Scenarios

### Scenario 1: Transaction Scoring and Alert
1. Ingest transaction.
2. Run rule engine.
3. Run ML scoring.
4. Generate high-risk alert.
5. Assign alert.
6. Close alert.

### Scenario 2: Public Fraud Complaint
1. Public user submits fraud report.
2. Complaint reference is generated.
3. FSP staff triages.
4. Fraud analyst investigates.
5. Evidence is attached.
6. Settlement is recommended.
7. Settlement is approved.
8. Case is closed.

### Scenario 3: Regulator Rule Enforcement
1. Regulator creates rule.
2. Rule is reviewed.
3. Rule is approved.
4. Rule is activated.
5. Transaction breaches rule.
6. Rule hit is logged.
7. Compliance report includes breach.

### Scenario 4: Compliance Report
1. FSP generates monthly report.
2. Report validates data.
3. Report is submitted.
4. Regulator raises query.
5. FSP responds.
6. Regulator approves.

### Scenario 5: ML Retraining
1. ML engineer uploads historical dataset.
2. Data validation runs.
3. Model training runs.
4. Model metrics are generated.
5. Best model is registered.
6. Model is deployed.
7. Backend uses deployed model.

## Acceptance Criteria

- E2E tests pass.
- Core user journeys work.
- No critical bugs remain.
- Audit logs exist for each workflow.

## Audit Gate

```bash
npm run test:e2e
npm run build
```

Do not proceed until this stage passes.

---

# STAGE 24 — Documentation

## Objective
Create complete technical, operational, and compliance documentation.

## Required Documents

```text
docs/architecture/system-architecture.md
docs/architecture/database-design.md
docs/architecture/api-design.md
docs/ml/ml-training-guide.md
docs/ml/ml-feature-guide.md
docs/ml/model-governance.md
docs/compliance/compliance-reporting-guide.md
docs/compliance/regulator-rule-guide.md
docs/operations/deployment-guide.md
docs/operations/security-guide.md
docs/operations/incident-response-guide.md
docs/operations/user-roles-and-permissions.md
```

## Acceptance Criteria

- All docs exist.
- Docs match implemented system.
- API docs are generated.
- ML docs explain training, evaluation, and deployment.
- Compliance docs explain report workflows.

## Audit Gate

```bash
npm run docs:check
```

Do not proceed until this stage passes.

---

# STAGE 25 — Dockerization and Deployment Readiness

## Objective
Prepare system for local, staging, and production deployment.

## Tasks

1. Dockerize API.
2. Dockerize Web.
3. Dockerize ML service.
4. Add MySQL service.
5. Add environment-specific configs.
6. Add health checks.
7. Add deployment README.
8. Add migration command.
9. Add seed command.
10. Add backup guidance.
11. Add logs guidance.

## Required Docker Compose Services

```text
mysql
api
web
ml-service
```

## Acceptance Criteria

- `docker compose up` starts all services.
- API can reach MySQL.
- API can reach ML service.
- Web can reach API.
- Health checks pass.
- Migrations run in deployment flow.

## Audit Gate

```bash
docker compose build
docker compose up
docker compose ps
```

Do not proceed until this stage passes.

---

# STAGE 26 — Final Production Readiness Review

## Objective
Perform final quality, security, compliance, and operational review.

## Final Checklist

### Architecture
- Clean module separation
- API/service boundaries clear
- ML service independent
- Database relations stable
- Frontend role-based

### Security
- Auth secure
- RBAC enforced
- Audit logging active
- Sensitive identifiers protected
- File uploads restricted
- Rate limits active

### Fraud Monitoring
- Transaction ingestion works
- Rule engine works
- ML scoring works
- Alerts work
- Case escalation works

### CRM
- Public reporting works
- Complaint onboarding works
- Investigation lifecycle works
- Settlement works
- Closure and reopening work

### Regulator
- Rule creation works
- Rule approval works
- Rule activation works
- Rule simulation works
- Enforcement logs work

### Compliance
- Report generation works
- Report submission works
- Regulator query works
- Approval/rejection works
- Late reporting works

### ML
- Historical training works
- Feature engineering works
- Evaluation works
- Model registry works
- Deployment works
- Drift monitoring structure works
- Feedback loop works

### DevOps
- Docker works
- Env config works
- Migrations work
- Tests pass
- Build passes
- Docs complete

## Final Commands

```bash
npm run lint
npm run test
npm run build
npm run test:e2e

cd apps/ml-service
python -m pytest
python -m compileall app

cd ../..
docker compose build
docker compose up
```

---

## 11. Implementation Prompts for AI Coding Agent

Use these prompts in sequence inside VS Code/Codex.

---

### Prompt 1 — Create Repository Foundation

```text
You are a senior full-stack fintech architect. Create the monorepo foundation for a mobile money transaction monitoring and fraud prevention platform using Next.js, TypeScript, Tailwind CSS, Express.js, Prisma, MySQL, and Python FastAPI for ML.

Create the full folder structure exactly as specified in MASTER_EXECUTION.md. Add root package scripts, Docker Compose, .env.example, README, and development documentation. Do not implement business modules yet. Add quality gates and basic lint/build/test scripts. After implementation, run lint, tests, and build checks. Fix every error before stopping.
```

---

### Prompt 2 — Build Backend Foundation

```text
Build the Express.js TypeScript backend foundation in apps/api. Add environment validation, logger, security middleware, request validation, centralized error handling, health endpoints, Prisma client setup, OpenAPI base setup, and tests for health/error behavior. Follow clean architecture. Do not implement business modules yet. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 3 — Implement Prisma Database Schema

```text
Implement the complete Prisma schema for the mobile money fraud prevention platform using the models and enums in MASTER_EXECUTION.md. Add migrations, indexes, and seed data for regulator, bank, EMI, PSP, super admin, regulator admin, compliance manager, fraud analyst, and ML engineer. Validate the schema, run migration, run seed, and fix all errors.
```

---

### Prompt 4 — Implement Auth, RBAC and Audit Logging

```text
Implement authentication, JWT access tokens, refresh tokens, password hashing, authenticated user endpoint, RBAC middleware, permission mapping, and audit logging. Protect all sensitive endpoints. Add tests for successful login, failed login, protected route rejection, permission denial, and audit log creation. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 5 — Implement Institution Management

```text
Build institution management for banks, EMIs, PSPs, and regulators. Implement CRUD, approval/suspension workflow, institution users, dashboard metrics, RBAC protections, and audit logs. Add tests. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 6 — Implement Transaction Ingestion and Monitoring

```text
Build transaction ingestion and monitoring. Implement single transaction ingestion, batch upload, validation, sensitive identifier hashing, transaction search/filtering, transaction detail, transaction timeline, and test fixtures. Link the structure to future ML scoring, rule hits, complaints, and fraud alerts. Add tests. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 7 — Build Python ML Service Foundation

```text
Build the Python FastAPI ML service in apps/ml-service. Add health endpoint, settings, logging, Pydantic schemas, training data validation endpoint, scoring placeholder endpoint, model registry placeholder, drift placeholder, feedback endpoint, pytest setup, requirements.txt, pyproject.toml, Dockerfile, and README. Run pytest and compile checks. Fix all errors.
```

---

### Prompt 8 — Implement ML Data Pipeline and Feature Engineering

```text
Implement the ML data pipeline and feature engineering module. Add CSV loader, optional MySQL loader, schema validation, missing value handling, label validation, time-based split, and feature builder. Implement amount, velocity, behavioral, device/SIM, geographic, network, and transaction status features. Add tests for all feature groups. Run pytest and compile checks. Fix all errors.
```

---

### Prompt 9 — Implement ML Training, Evaluation and Registry

```text
Implement complete ML model training, evaluation, and model registry. Add logistic regression, random forest, gradient boosting, optional XGBoost/LightGBM adapter, anomaly detection, model selection, metrics, artifact saving, model metadata, model deployment/rollback status, and explainability structure. Make POST /api/v1/train fully functional with sample data. Add tests. Run pytest and compile checks. Fix all errors.
```

---

### Prompt 10 — Integrate Backend With ML Scoring

```text
Connect the Express.js backend to the Python ML service. Implement ML client, transaction scoring service, score storage, transaction risk update, high-risk alert creation, retry/timeout handling, and fallback behavior when ML is unavailable. Add tests for successful scoring, high-risk alert creation, and ML service failure. Run lint, tests, build, and ML pytest. Fix all errors.
```

---

### Prompt 11 — Implement Regulator Rule Engine

```text
Build regulator rule management and rule engine. Implement rule CRUD, condition/action JSON validation, lifecycle workflow, approval, activation, suspension, rule evaluator, historical simulation, live enforcement during transaction processing, rule hit logging, rule-generated alerts, and audit logs. Add tests for each rule lifecycle and evaluation path. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 12 — Implement Fraud Alerts

```text
Build fraud alert lifecycle. Implement alert queue, alert detail, assignment, status transitions, escalation to complaint/case, false positive handling, and ML feedback creation. Add RBAC and audit logs. Add tests. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 13 — Implement CRM, Public Reporting and Complaints

```text
Build the complete CRM complaint and public fraud reporting module. Implement public report submission, customer complaint submission, complaint list/detail, status workflow, assignment, priority/SLA, evidence upload, case notes, communication logs, duplicate complaint detection, transaction linking, fraud alert linking, appeal/reopening, and closure. Add tests for complete case lifecycle. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 14 — Implement Settlement Workflow

```text
Build conflict resolution and settlement workflow. Implement settlement recommendation, approval, rejection, processing, closure, complaint status updates, settlement references, reporting data, RBAC protections, and audit logs. Add tests. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 15 — Implement Compliance Reporting

```text
Build compliance reporting for FSPs and regulator review. Implement report templates, report generation, report validation, submission, regulator review, query raised workflow, response to query, approval, rejection, late submission tracking, compliance scorecard, and audit logs. Add tests. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 16 — Build Frontend Foundation

```text
Build the Next.js frontend foundation with TypeScript and Tailwind CSS. Add app shell, login, protected route handling, role-based navigation, API client, dashboard layout, and shared UI components. Use a clean contemporary fintech dashboard design. Add basic tests and build checks. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 17 — Build Transaction and Fraud Monitoring UI

```text
Build frontend pages for transaction monitoring and fraud alerts. Include transaction list, filters, transaction detail, risk score card, ML reasons panel, rule hits panel, related complaints, fraud alert queue, fraud alert detail, assignment modal, status updates, and false positive feedback. Connect to API. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 18 — Build CRM and Settlement UI

```text
Build frontend pages for public fraud reporting, customer complaints, complaint dashboard, complaint detail, case timeline, evidence upload, notes, communication logs, assignment, status changes, settlement creation, settlement approval, settlement processing, appeal, and reopening. Connect to API. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 19 — Build Regulator Rules and Compliance UI

```text
Build frontend pages for regulator rule management and compliance reporting. Include rule list, rule builder, rule detail, approval, activation/suspension, simulation, rule hit logs, report generation, report submission, regulator review, query/response, and compliance scorecard. Connect to API. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 20 — Build ML Operations UI

```text
Build frontend ML operations pages. Include training data validation, model training, model metrics, confusion matrix, model registry, deployed model card, deployment workflow, rollback workflow, drift monitoring, and feedback loop dashboard. Connect to API and enforce RBAC. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 21 — Build Dashboards and Analytics

```text
Build role-based dashboards for regulator, FSP, fraud analyst, compliance officer, and ML engineer. Implement dashboard APIs and frontend charts/cards. Ensure all metrics are accurate and filtered by institution and user role. Run lint, tests, and build. Fix all errors.
```

---

### Prompt 22 — Security and Privacy Hardening

```text
Perform security and privacy hardening. Add rate limiting, strict CORS, secure headers, request size limits, file upload restrictions, IDOR protection tests, mass assignment protection tests, sensitive data masking, hashed identifiers, audit log verification, and secure error messages. Run full tests and fix all issues.
```

---

### Prompt 23 — End-to-End Tests

```text
Implement end-to-end tests for transaction scoring and alert generation, public fraud complaint lifecycle, regulator rule enforcement, compliance report submission/review, and ML retraining/deployment. Run all E2E tests. Fix all errors.
```

---

### Prompt 24 — Documentation

```text
Create complete documentation for architecture, database design, API design, ML training, ML features, model governance, compliance reporting, regulator rules, deployment, security, incident response, and roles/permissions. Ensure documentation matches the implemented system.
```

---

### Prompt 25 — Docker and Deployment Readiness

```text
Finalize Dockerization and deployment readiness. Ensure docker compose starts MySQL, API, Web, and ML service. Add health checks, migration flow, seed flow, environment documentation, backup guidance, and deployment guide. Run docker compose build and docker compose up. Fix all errors.
```

---

### Prompt 26 — Final Production Review

```text
Run the final production readiness review. Execute all lint, test, build, E2E, ML pytest, compile checks, and Docker checks. Review architecture, security, fraud monitoring, CRM, regulator rules, compliance reporting, ML, DevOps, and documentation. Create a FINAL_REVIEW.md file listing passed checks, remaining issues, and recommended next improvements.
```

---

## 12. Sample Historical Training CSV Header

Use this header for the first sample ML training dataset:

```csv
transaction_id,transaction_time,transaction_type,channel,amount,currency,sender_wallet_id,sender_phone_hash,receiver_wallet_id,receiver_phone_hash,agent_id,merchant_id,device_id,sim_id,location_region,location_district,location_latitude,location_longitude,transaction_status,balance_before,balance_after,fees,commission,is_fraud,fraud_type,fraud_confirmed_at,case_id
```

---

## 13. Minimum Sample Data Requirements for ML Testing

For early development, create a synthetic dataset with:

```text
Minimum rows: 5,000
Fraud rate: 1 percent to 5 percent
Time period: 90 days
Transaction types: at least 6
Channels: at least 4
Unique senders: at least 1,000
Unique receivers: at least 1,000
Agents: at least 100
Merchants: at least 100
Devices: at least 1,500
SIM IDs: at least 1,500
Fraud typologies: at least 8
```

Create a script:

```text
apps/ml-service/scripts/generate_synthetic_transactions.py
```

The synthetic data must not be used as a substitute for real historical financial institution data during production model training.

---

## 14. Final Deliverables

The final repository must contain:

```text
Working Next.js frontend
Working Express.js API
Working MySQL/Prisma database
Working Python ML service
Historical training pipeline
Fraud scoring API
Rule engine
CRM complaint module
Settlement workflow
Regulator rule module
Compliance reporting module
Role-based dashboards
Audit logging
Security controls
Docker setup
Tests
Documentation
Final review report
```

---

## 15. Success Definition

The platform is complete when:

1. A financial institution can ingest historical and live mobile money transactions.
2. The ML module can validate historical data, train models, evaluate models, register models, deploy a model, and score transactions.
3. The rule engine can enforce regulator-defined rules.
4. Suspicious transactions generate alerts.
5. Alerts can become fraud cases or complaints.
6. Customers and the public can submit fraud reports.
7. Staff can investigate, resolve, settle, close, and reopen cases.
8. Financial service providers can generate and submit compliance reports.
9. Regulators can review reports, raise queries, approve reports, and monitor rule breaches.
10. All critical actions are protected by RBAC and recorded in audit logs.
11. Tests, builds, Docker checks, and documentation are complete.

---

## 16. Non-Negotiable Build Principles

- Do not build a demo-only system.
- Do not skip tests.
- Do not hardcode secrets.
- Do not store raw sensitive identifiers where hashes can be used.
- Do not allow unapproved rules to become active.
- Do not process settlements without approval.
- Do not submit compliance reports without validation.
- Do not deploy ML models without evaluation metrics.
- Do not expose cross-institution data.
- Do not proceed to the next stage when the current stage fails.
