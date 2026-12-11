# CONATION AI MANAGER

Daily Instagram Reel system for Conation (conation.life): research → script → video → Telegram approval → official Instagram publishing → analytics → learning.

- Architecture: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Current stage: **Stage 0 — setup** → [docs/STAGE0_SETUP.md](docs/STAGE0_SETUP.md)

Safety defaults: nothing publishes without the owner's Telegram approval (`PUBLISHING_ENABLED=false`), and no paid API runs without the owner's yes (`PAID_PROVIDERS_ENABLED=false`, monthly cap $5).

Check setup:
```powershell
& "$env:USERPROFILE\.venvs\conation-ai-manager\Scripts\python.exe" scripts\check_setup.py
```
