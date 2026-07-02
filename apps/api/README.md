# API Service

Express/TypeScript REST API for authentication, institution administration, transaction monitoring, ML scoring integration, regulator rules, fraud alerts, complaints, settlements, compliance reports, dashboards, files, and audit logs.

The API follows clean boundaries:

- Controllers live in route registration functions.
- Business behavior is delegated to service/domain modules.
- Input validation is centralized.
- Errors are normalized by middleware.
- Sensitive actions write audit logs.
- RBAC is enforced before service actions.

Local commands:

```bash
npm run lint
npm run test
npm run build
```
