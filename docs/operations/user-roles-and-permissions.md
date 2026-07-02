# User Roles And Permissions

The platform roles are super admin, regulator admin, regulator rule manager, regulator auditor, regulator report reviewer, FSP admin, FSP compliance manager, FSP fraud manager, FSP fraud analyst, FSP customer support, FSP settlement officer, FSP reporting officer, public reporter, customer, internal auditor, ML engineer, and system viewer.

Permissions are grouped around users, institutions, transactions, fraud alerts, complaints, settlements, rules, compliance reports, ML models, audit logs, and dashboards. Super admins receive broad operational permissions. Regulators can review institutions, approve rules, monitor enforcement, review reports, and audit activity. FSP roles are institution-scoped and cannot access another institution’s data. ML engineers train, evaluate, deploy, and roll back models. Public reporters can create complaints only. All sensitive cross-institution requests are blocked by IDOR guards and written to audit logs.
