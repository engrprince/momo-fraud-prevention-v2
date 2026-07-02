import hashlib
import hmac
import os


def hash_identifier(value: str | None) -> str | None:
    if not value:
        return None
    secret = os.getenv("HASH_SECRET", "development_hash_secret_change_me").encode()
    return hmac.new(secret, value.strip().lower().encode(), hashlib.sha256).hexdigest()
