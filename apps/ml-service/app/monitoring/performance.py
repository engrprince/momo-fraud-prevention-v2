def workload_estimate(alert_count: int, analysts: int) -> dict[str, float]:
    return {"alerts_per_analyst": alert_count / max(analysts, 1)}
