def drift_report(scores: list[float]) -> dict[str, float | str | int]:
    if not scores:
        return {"status": "NO_DATA", "score_count": 0, "high_risk_rate": 0.0}
    high_risk_rate = len([score for score in scores if score >= 0.5]) / len(scores)
    return {
        "status": "DRIFT_REVIEW_REQUIRED" if high_risk_rate > 0.35 else "STABLE",
        "score_count": len(scores),
        "high_risk_rate": round(high_risk_rate, 4),
    }
