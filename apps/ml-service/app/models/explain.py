def explain_score(feature_values: dict[str, float]) -> list[str]:
    ranked = sorted(feature_values.items(), key=lambda item: abs(item[1]), reverse=True)
    return [f"{name} contributed {round(value, 3)}" for name, value in ranked[:3]]
