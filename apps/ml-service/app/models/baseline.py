def baseline_score(amount: float, failed_attempts: int = 0, new_device: int = 0) -> float:
    return min(0.99, 0.08 + (0.42 if amount >= 5000 else 0) + failed_attempts * 0.04 + new_device * 0.08)
