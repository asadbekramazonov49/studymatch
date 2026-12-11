# Stage 0 — Setup guide (beginner friendly)

Everything in Stage 0 is **free**. No credit card is needed for any step.
Nothing here publishes anything or spends money.

## ✅ Already done on your laptop
| Item | Result |
|---|---|
| Python 3.12.10 | Installed (next to your Python 3.15, which is too new for many video libraries) |
| FFmpeg 9.1 | Installed (the free tool that builds the videos) |
| Git | Already installed |
| Project folders + modules | Created (see `docs/ARCHITECTURE.md` section 4) |
| Python environment | `C:\Users\ASUS\.venvs\conation-ai-manager` (kept outside OneDrive) |
| Data folder | `C:\Users\ASUS\ConationData` (videos + database, outside OneDrive) |
| Safety switches | `PUBLISHING_ENABLED=false`, `PAID_PROVIDERS_ENABLED=false` |

**What is a "Python environment"?** A private folder holding this project's libraries, so they never clash with other Python programs.

---

## Step 1 — Move the project out of OneDrive (recommended, before any key)
OneDrive uploads every file in this folder to Microsoft's cloud, including the `.env` secrets file you'll create.
Target location: `C:\Projects\conation-ai-manager`. Claude can do the move for you, or you can drag the folder in File Explorer.

---

## Step 2 — Switch Instagram to a Business account (5 min)
1. Open the Instagram app → your profile.
2. Tap **☰** (top right) → **Settings and activity**.
3. Tap **Account type and tools** → **Switch to professional account**.
4. Pick a category (e.g. *Software Company* or *App Page*) → **Business** → finish.
5. Make sure the account is **public**.

Why: Instagram's official publishing API only works with professional accounts. Nothing is linked yet.

---

## Step 3 — Create the Telegram review bot (5 min)
1. In Telegram, open **@BotFather** (blue check mark) → send `/newbot`.
2. Give it a name (e.g. *Conation Reels Review*) and a username ending in `bot` (e.g. `conation_reels_review_bot`).
3. BotFather replies with a **token** like `123456789:AAE...`. **This is a secret.** Don't share it, and don't paste it into any chat (Claude included).
4. Open **@userinfobot** → send any message → it replies with your numeric **Id**. That's your `TELEGRAM_OWNER_ID`. The bot will obey only this ID.
5. Open your new bot and press **Start** (bots can't message you first).

---

## Step 4 — Supabase free account (10 min)
Used later only to give Instagram a temporary link to each approved video.
1. Go to **supabase.com** → **Start your project** → sign up (GitHub or email). Choose the **Free** plan. No card.
2. **New project** → name `conation-ai-manager`, generate a strong database password (save it in a password manager), pick the region closest to you.
3. Left menu **Storage** → **New bucket** → name `reels-temp` → leave **Public** OFF (we'll use short-lived signed links).
4. **Project Settings → API Keys**. You need the **Project URL** and the **secret** key (older dashboards call it `service_role`). The secret key is powerful: keep it only in `.env`.

Note: free projects pause after about a week without use. Daily use keeps them awake, and a paused project can be restored for free.

---

## Step 5 — Pexels API key (3 min)
Free licensed stock videos for style C.
1. Go to **pexels.com** → sign up.
2. Open **pexels.com/api** → **Your API Key** → fill in the short form (project: "Conation Instagram Reels").
3. Copy the key.

---

## Step 6 — Meta developer account (5 min, used in Stage 5)
1. Go to **developers.facebook.com** → **Get Started** → log in → verify your account.
2. Stop there. We create the app together in Stage 5.

---

## Step 7 — Put your keys into `.env` (yourself, privately)
Open PowerShell **in the project folder** and run:

```powershell
Copy-Item .env.example .env
```

```powershell
notepad .env
```

Fill in `TELEGRAM_BOT_TOKEN`, `TELEGRAM_OWNER_ID`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `PEXELS_API_KEY`. Save and close.
**Leave `PUBLISHING_ENABLED=false` and `PAID_PROVIDERS_ENABLED=false`.**

---

## Step 8 — Run the setup check

```powershell
& "$env:USERPROFILE\.venvs\conation-ai-manager\Scripts\python.exe" scripts\check_setup.py
```

Every line should show `[ OK ]`. It shows only "filled in" or "empty" for each key, never the key itself. Tell Claude the result, not the keys.

---

## Not in Stage 0 (needs your permission later)
- Any paid API (the writing AI in Stage 2): Claude will show the exact cost and wait for your **yes**.
- Instagram publishing (Stage 5): stays off until you approve the first Reel in Telegram.
