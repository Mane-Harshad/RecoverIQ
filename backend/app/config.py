"""Local development environment. Explicit environment variables take precedence."""
from pathlib import Path
from dotenv import load_dotenv

BACKEND_ROOT = Path(__file__).resolve().parents[1]


def load_local_environment():
    load_dotenv(BACKEND_ROOT / '.env', override=False, interpolate=False)
