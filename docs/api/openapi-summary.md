# OpenAPI Summary

The API publishes an OpenAPI-compatible document from `apps/api/src/docs/openapi.ts` and exposes it at `/api/v1/openapi.json`. The document includes authentication, institution management, transaction ingestion and scoring, ML training and registry, fraud alerts, CRM complaints, settlements, regulator rules, rule hits, compliance reports, dashboards, and audit logs.

Every route follows the standard response format and is designed for authentication, RBAC, validation, centralized error handling, and audit logging. Public complaint intake is intentionally unauthenticated but still normalizes sensitive identifiers before persistence. Production deployments should export the OpenAPI document into generated client SDKs and API gateway policy checks.
