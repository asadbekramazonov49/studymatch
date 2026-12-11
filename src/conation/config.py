"""Loads non-secret settings (config/settings.yaml) and secrets (.env).

Secrets are read from environment variables only and are never printed.
"""

from __future__ import annotations

import os
from pathlib import Path

import yaml
from dotenv import load_dotenv

PROJECT_ROOT = Path(__file__).resolve().parents[2]
SETTINGS_FILE = PROJECT_ROOT / "config" / "settings.yaml"
ENV_FILE = PROJECT_ROOT / ".env"


def load_settings() -> dict:
    with SETTINGS_FILE.open(encoding="utf-8") as f:
        return yaml.safe_load(f)


def load_secrets() -> None:
    """Put .env values into the process environment (if .env exists)."""
    if ENV_FILE.exists():
        load_dotenv(ENV_FILE, override=False)


def data_dir(settings: dict) -> Path:
    raw = settings["paths"]["data_dir"]
    return Path(os.path.expandvars(raw)).expanduser()


def flag(name: str) -> bool:
    """Safety switches default to False unless explicitly 'true'."""
    return os.environ.get(name, "false").strip().lower() == "true"


def has_secret(name: str) -> bool:
    return bool(os.environ.get(name, "").strip())
