import json
import sys
from datetime import datetime, timezone
from typing import Any


def log(level: str, message: str, **metadata: Any) -> None:
    payload = {
        "level": level,
        "message": message,
        "metadata": metadata,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "service": "ml-service",
    }
    sys.stdout.write(json.dumps(payload) + "\n")
