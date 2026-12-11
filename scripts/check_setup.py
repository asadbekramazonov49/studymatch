"""Stage 0 setup checker.

Run:  python scripts/check_setup.py

It checks tools, folders and which secrets are FILLED IN.
It never prints secret values, and it never contacts any paid service.
"""

from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from conation import config  # noqa: E402

OK, WARN, FAIL = "[ OK ]", "[WARN]", "[FAIL]"
problems = 0


def report(status: str, message: str) -> None:
    global problems
    if status == FAIL:
        problems += 1
    print(f"{status} {message}")


def main() -> int:
    print("CONATION AI MANAGER — Stage 0 check\n")

    # 1. Python
    v = sys.version_info
    if (v.major, v.minor) == (3, 12):
        report(OK, f"Python {v.major}.{v.minor}.{v.micro}")
    else:
        report(WARN, f"Python {v.major}.{v.minor} — this project is tested on 3.12")

    # 2. FFmpeg
    ffmpeg = shutil.which("ffmpeg")
    if ffmpeg:
        first = subprocess.run([ffmpeg, "-version"], capture_output=True, text=True).stdout.splitlines()[0]
        report(OK, f"FFmpeg found: {first[:60]}")
    else:
        report(FAIL, "FFmpeg not found — close and reopen the terminal, or reinstall (see docs/STAGE0_SETUP.md)")

    # 3. Settings + data folder
    settings = config.load_settings()
    report(OK, "config/settings.yaml loaded")
    data = config.data_dir(settings)
    data.mkdir(parents=True, exist_ok=True)
    report(OK, f"Data folder ready: {data}")

    # 4. OneDrive warning
    if "onedrive" in str(config.PROJECT_ROOT).lower():
        report(WARN, "Project is inside OneDrive — .env would be uploaded to the cloud. "
                     "Move the project to C:\\Projects before adding secrets.")

    # 5. Secrets (filled or not — values are never shown)
    config.load_secrets()
    if config.ENV_FILE.exists():
        report(OK, ".env file exists")
    else:
        report(WARN, ".env not created yet (copy .env.example to .env when you have your first key)")

    stage0_keys = ["TELEGRAM_BOT_TOKEN", "TELEGRAM_OWNER_ID", "SUPABASE_URL",
                   "SUPABASE_SECRET_KEY", "PEXELS_API_KEY"]
    for key in stage0_keys:
        report(OK if config.has_secret(key) else WARN,
               f"{key}: {'filled in' if config.has_secret(key) else 'empty'}")

    # 6. Safety switches must be OFF in Stage 0
    for switch in ["PUBLISHING_ENABLED", "PAID_PROVIDERS_ENABLED"]:
        if config.flag(switch):
            report(FAIL, f"{switch} is true — it must stay false until you approve it")
        else:
            report(OK, f"{switch} is off")

    print("\nResult:", "ready" if problems == 0 else f"{problems} problem(s) to fix")
    return 0 if problems == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
