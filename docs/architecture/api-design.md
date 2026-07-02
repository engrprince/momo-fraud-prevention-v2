# API Design

The API uses `/api/v1` REST endpoints and a standard JSON response shape with `success`, `message`, `data`, `meta`, and structured errors. Authentication endpoints cover login, refresh, logout, password recovery, reset, and authenticated profile. Protected endpoints apply RBAC before service behavior and write audit logs for sensitive actions.

Core resources include institutions, transactions, ML integration, fraud alerts, complaints, settlements, regulator rules, rule hits, compliance reports, dashboards, and audit logs. Transaction ingestion normalizes sensitive identifiers into hashes. Scoring combines ML output, rule score, entity risk, complaint history, and watchlist-style risk into final levels. Rule workflows prevent activation before approval. Settlements cannot be processed before approval. Compliance reports must be generated and validated before submission. OpenAPI metadata is exposed at `/api/v1/openapi.json`.
