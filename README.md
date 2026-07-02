# Mobile Money Fraud Platform

This repository implements a mobile money transaction monitoring and fraud prevention platform for banks, electronic money issuers, payment service providers, regulators, compliance teams, fraud analysts, and public reporters.

The platform includes:

- Express/TypeScript REST API with RBAC, JWT-ready authentication, audit logging, OpenAPI documentation, and clean module boundaries.
- Prisma/MySQL data model for institutions, users, transactions, fraud alerts, complaints, settlements, regulator rules, compliance reports, ML models, ML scores, and audit logs.
- Python FastAPI ML service structure for training data validation, feature engineering, model training, registry, scoring, explainability, drift, and feedback.
- Next.js/Tailwind frontend workspace with role-aware operational pages for monitoring, CRM, settlements, rules, compliance, ML operations, and dashboards.
- Docker Compose for MySQL, API, web, and ML service.
- Local audit gates for lint, tests, build checks, docs checks, security checks, and E2E scenarios.

## Quick Start

```bash
npm install
npm run audit
docker compose config
```

For Python ML development:

```bash
cd apps/ml-service
python -m pip install -r requirements.txt
python -m pytest
python -m compileall app
```

The Docker MySQL service is published on host port `3308` to avoid collisions with local database services. Services inside Compose still connect to `mysql:3306`.

## Seeded Users

The seed script defines representative super admin, regulator admin, compliance manager, fraud analyst, settlement officer, reporting officer, and ML engineer accounts. The development password convention is documented in [docs/operations/security-guide.md](docs/operations/security-guide.md); production deployments must rotate all generated secrets and credentials.

## Audit Discipline

The master execution file requires each stage to pass linting, tests, build checks, database validation, security review, code quality review, and documentation updates before continuing. The repository keeps those checks in `scripts/audits` and records final status in `FINAL_REVIEW.md`.
