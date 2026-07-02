# Regulator Rule Guide

Regulator rules are defined with a name, unique code, description, type, scope, conditions JSON, actions JSON, severity, version, effective dates, and lifecycle status. Supported rule types include transaction limits, velocity limits, geographic restrictions, KYC limits, agent and merchant activity limits, wallet balance limits, reversal limits, reporting obligations, blacklist and watchlist screening, AML patterns, fraud patterns, consumer protection rules, and SLA requirements.

Rules begin as drafts, move to pending review, can be approved, and only approved rules may be activated. Suspended, retired, and rejected statuses prevent live enforcement. Active rules are evaluated during transaction processing. Hits produce rule hit logs and can create alerts, flag transactions, require review, notify institutions or regulators, hold transactions, or include the breach in compliance reports. Simulation previews historical impact before activation.
