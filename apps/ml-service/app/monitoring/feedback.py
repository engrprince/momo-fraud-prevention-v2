FEEDBACK: list[dict[str, str]] = []


def add_feedback(entry: dict[str, str]) -> dict[str, str]:
    FEEDBACK.append(entry)
    return entry
