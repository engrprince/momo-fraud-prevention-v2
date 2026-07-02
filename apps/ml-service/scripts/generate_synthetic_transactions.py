import csv
import random
from datetime import datetime, timedelta, timezone
from pathlib import Path

FRAUD_TYPES = [
    "SIM_SWAP_FRAUD",
    "ACCOUNT_TAKEOVER",
    "SOCIAL_ENGINEERING",
    "AGENT_COLLUSION",
    "MERCHANT_COLLUSION",
    "MONEY_MULE_ACTIVITY",
    "RAPID_CASH_OUT",
    "VELOCITY_ABUSE",
]

HEADER = [
    "transaction_id",
    "transaction_time",
    "transaction_type",
    "channel",
    "amount",
    "currency",
    "sender_wallet_id",
    "sender_phone_hash",
    "receiver_wallet_id",
    "receiver_phone_hash",
    "agent_id",
    "merchant_id",
    "device_id",
    "sim_id",
    "location_region",
    "location_district",
    "location_latitude",
    "location_longitude",
    "transaction_status",
    "balance_before",
    "balance_after",
    "fees",
    "commission",
    "is_fraud",
    "fraud_type",
    "fraud_confirmed_at",
    "case_id",
]


def generate(path: str = "synthetic_transactions.csv", rows: int = 5000) -> Path:
    out = Path(path)
    start = datetime.now(timezone.utc) - timedelta(days=90)
    with out.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=HEADER)
        writer.writeheader()
        for index in range(rows):
            is_fraud = 1 if random.random() < 0.03 else 0
            transaction_time = start + timedelta(minutes=index * 25)
            amount = round(random.expovariate(1 / 120), 2)
            if is_fraud:
                amount += random.randint(1000, 9000)
            writer.writerow(
                {
                    "transaction_id": f"syn-{index}",
                    "transaction_time": transaction_time.isoformat(),
                    "transaction_type": random.choice(["CASH_IN", "CASH_OUT", "P2P_TRANSFER", "MERCHANT_PAYMENT", "BILL_PAYMENT", "REVERSAL"]),
                    "channel": random.choice(["USSD", "APP", "API", "AGENT"]),
                    "amount": amount,
                    "currency": "GHS",
                    "sender_wallet_id": f"sender-{random.randint(1, 1200)}",
                    "sender_phone_hash": f"s-hash-{random.randint(1, 1200)}",
                    "receiver_wallet_id": f"receiver-{random.randint(1, 1200)}",
                    "receiver_phone_hash": f"r-hash-{random.randint(1, 1200)}",
                    "agent_id": f"agent-{random.randint(1, 120)}",
                    "merchant_id": f"merchant-{random.randint(1, 120)}",
                    "device_id": f"device-{random.randint(1, 1600)}",
                    "sim_id": f"sim-{random.randint(1, 1600)}",
                    "location_region": random.choice(["Greater Accra", "Ashanti", "Northern", "Border"]),
                    "location_district": random.choice(["Accra", "Kumasi", "Tamale", "Aflao"]),
                    "location_latitude": round(random.uniform(4.8, 11.1), 6),
                    "location_longitude": round(random.uniform(-3.2, 1.2), 6),
                    "transaction_status": random.choice(["SUCCESS", "SUCCESS", "SUCCESS", "FAILED", "REVERSED"]),
                    "balance_before": 1000,
                    "balance_after": 900,
                    "fees": 1,
                    "commission": 0,
                    "is_fraud": is_fraud,
                    "fraud_type": random.choice(FRAUD_TYPES) if is_fraud else "UNKNOWN",
                    "fraud_confirmed_at": transaction_time.isoformat() if is_fraud else "",
                    "case_id": f"case-{index}" if is_fraud else "",
                }
            )
    return out


if __name__ == "__main__":
    print(generate())
