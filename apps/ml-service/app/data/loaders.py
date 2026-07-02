from pathlib import Path
from typing import Any
import csv


def load_csv(path: str | Path) -> list[dict[str, Any]]:
    with Path(path).open(newline="", encoding="utf-8") as handle:
        return list(csv.DictReader(handle))


def load_mysql(_database_url: str, _query: str) -> list[dict[str, Any]]:
    raise NotImplementedError("MySQL loading is configured through deployment credentials and enabled per institution.")
