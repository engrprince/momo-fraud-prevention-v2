# Deployment Guide

Local deployment uses Docker Compose with four services: MySQL, API, web, and ML service. MySQL stores platform data, API exposes REST endpoints, web serves the Next.js interface, and ML service exposes FastAPI endpoints for validation, training, registry, scoring, drift, and feedback. Environment variables come from `.env.example` and must be replaced with deployment-specific secrets before staging or production.

Recommended flow is dependency install, Prisma validation, migration, seed, API build, web build, ML tests, Docker build, and service health checks. Production should use managed MySQL with backups, durable object storage for evidence and model artifacts, centralized logs, secret manager injection, TLS termination, restricted CORS, least privilege database credentials, monitoring, alerting, and a documented rollback process for API, web, database migration, and ML model deployments.
