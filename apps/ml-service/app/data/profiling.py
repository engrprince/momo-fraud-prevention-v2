from typing import Any


def profile_rows(rows: list[dict[str, Any]]) -> dict[str, Any]:
    amounts = [float(row.get("amount") or 0) for row in rows]
    return {
        "row_count": len(rows),
        "amount_min": min(amounts) if amounts else 0,
        "amount_max": max(amounts) if amounts else 0,
        "amount_avg": sum(amounts) / len(amounts) if amounts else 0,
        "channel_count": len({row.get("channel") for row in rows}),
        "transaction_type_count": len({row.get("transaction_type") for row in rows}),
    }
