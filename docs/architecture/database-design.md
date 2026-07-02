# Database Design

The Prisma schema targets MySQL and captures the compliance-grade traceability required by the master execution file. Institutions own users, transactions, complaints, settlements, fraud alerts, compliance reports, regulator rules, and rule hits. Transactions store hashed phone and IP identifiers rather than raw sensitive values, with indexes on institution, transaction time, wallet, agent, merchant, device, SIM, risk level, and flagged status for investigation search.

Complaints connect to transactions and fraud alerts, and hold notes, evidence, communications, duplicate references, legal hold, SLA dates, assignment, resolution, closure, and reopening status. Regulator rules store JSON conditions and actions with approval and activation metadata. Compliance reports store generated report data, query state, reviewer comments, submission dates, and approval state. Audit logs track user, action, entity, institution, IP hash, metadata, and timestamp.
