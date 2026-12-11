import os
from sqlalchemy import create_engine
from sqlalchemy.engine import URL


def database_url():
    """Require explicit DB configuration; never use a fallback password."""
    if os.environ.get("DATABASE_URL"):
        return os.environ["DATABASE_URL"]
    return URL.create(
        "postgresql+psycopg",
        username=os.environ["POSTGRES_USER"],
        password=os.environ["POSTGRES_PASSWORD"],
        host=os.environ.get("POSTGRES_HOST", "127.0.0.1"),
        port=int(os.environ.get("POSTGRES_PORT", "5432")),
        database=os.environ["POSTGRES_DB"],
    )


def make_engine():
    return create_engine(database_url(), pool_pre_ping=True)
