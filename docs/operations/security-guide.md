# Security Guide

Security controls include JWT access tokens, refresh-token architecture, RBAC permission mapping, audit logging, strict CORS, security headers, request size limits, rate limiting, file upload type and size restrictions, sensitive identifier hashing, UI masking, structured errors without sensitive leakage, IDOR protections, mass assignment discipline, Prisma-based query safety, environment-based secrets, and API abuse hooks.

The development seed password convention is `Password123!` for local-only fixtures. Production must rotate all generated users, enforce strong password policy, enable MFA, store secrets in a managed secret store, require TLS, monitor failed logins, restrict database privileges, and review audit logs. File uploads are limited to PDF, text, PNG, and JPEG in the current implementation; malware scanning is represented as an integration point and must be connected to a scanning service before production evidence intake.
