# CONATION AI MANAGER — Architecture (v0.2, 2026-12-11)

Status: **Stage 0 (setup) in progress. Nothing publishes anything.**

## 0. Confirmed decisions

| Topic | Decision |
|---|---|
| Owner | Conation is the owner's own company; this is its **official** Instagram marketing system |
| Instagram | Currently a Personal account → owner switches it to **Business** (free) |
| Output | **1 Reel per day**, **English only**, international audience |
| Facts | Only facts marked `verified_by_owner: true` in `knowledge/facts.yaml` may appear in content |
| Product footage | **None.** No screen recordings are available. **Never** create fake Conation interfaces, screens, dashboards or chat windows |
| Visuals | Original educational content, animation, typography, licensed stock footage, AI-generated *conceptual* visuals |
| Budget | **$5–6 / month maximum.** Free and open-source first. **No paid API or subscription is activated without the owner's explicit yes** |
| Approval | Every Reel goes to Telegram first. **Nothing is published without an explicit Approve tap by the owner** |
| Runs on | The owner's Windows laptop (Intel Iris Plus GPU, 16 GB RAM) at first; a server later is optional |
| Design | Modular: every outside service sits behind a small "provider" module, so it can be swapped later |

---

## 1. What Conation actually is (research findings)

Sources: the only public pages on the site (per `sitemap.xml`): `/`, `/about`, `/terms`, `/privacy`.
`/business` and `/projects` redirect to the login page.

| Fact | Source |
|---|---|
| Conation is an AI assistant with two modes: **Business Lumi** and **Personal Lumi**. | `/`, `/about` |
| **Business Lumi**: you describe a startup, website, app or game in one prompt; it writes code, connects supported services, tests the product and prepares it for launch. Goal = a *working MVP*. | `/`, `/about` |
| Lumi works in its **own virtual computer**; you can watch the work and open the live computer. | `/about` |
| Business Lumi areas: websites & startup MVPs; apps & browser games; services & APIs (credentials created and stored privately, no copying secrets into chat); launch preparation (publish + verify where a supported hosting connection exists; connect an existing domain when the provider supports it); business automation. | `/about` |
| "You sign in. Lumi handles the setup." Passwords, codes and keys go to private account or Vault handling, not chat. | `/about` |
| Lumi distinguishes code written / checks passed / running preview / verified deployment, and says what is blocking. An MVP is a focused first version, not a promise that every feature works. | `/about` |
| **Personal Lumi**: research, flights, hotels, restaurant reservations, shopping and connected-app tasks; usable in **iMessage** or on the website. Bookings depend on provider support and user authorization. | `/about` |
| Connectable tools named on the site: Google Workspace, Slack, Notion, Linear, Telegram. Google sign-in does not auto-grant Gmail/Drive access. | `/about` |
| Sign-in is with Google. | `/` |
| Conation is a **beta** service. | `/terms` |
| External actions (messages, purchases, etc.) may require the user to approve the exact action. | `/terms` |
| **No public pricing** was found. | `/terms` |

**Never claim** (until the owner adds and verifies them): prices or a free plan, user numbers, customers, testimonials, results, integrations beyond the five named, specific hosting providers, mobile apps, team size, funding.

These facts are copied into `knowledge/facts.yaml` with `verified_by_owner: false`. The owner flips each to `true` after checking it. The AI may never add or edit facts.

---

## 2. Audience & content strategy

**Audience:** startup founders, entrepreneurs, developers, business owners, technology enthusiasts, everyday AI users. International, English.

| Segment | Their problem | Angle (from verified facts only) |
|---|---|---|
| Startup founders | Slow, expensive path from idea to a testable product | "One prompt → working MVP"; what an MVP honestly is |
| Entrepreneurs / business owners | No tech team; repetitive operations | Business Lumi builds and automates operations with connected tools |
| Developers | Setup chores, credentials, deploys | Lumi's own computer, service setup, keys kept private, "written vs. tested vs. deployed" |
| Tech enthusiasts | Curious what AI agents can really do | How an AI agent works through a goal step by step |
| Everyday AI users | Busy life, too many apps | Personal Lumi: research, travel, restaurants, shopping, iMessage |

### Weekly rotation (1 Reel/day)
| Day | Pillar | Example idea |
|---|---|---|
| Mon | Build with Business Lumi | "From one sentence to a booking-site MVP — the steps an AI agent takes" |
| Tue | Practical use case | "3 things you could test this weekend: customer portal, online store, browser game" |
| Wed | AI automation | "Let an AI agent handle the operations behind your business" |
| Thu | Personal Lumi | "Plan a trip by texting an AI" |
| Fri | Productivity / tech insight | "Code written ≠ product shipped: 4 stages of done" |
| Sat | Builder tips (no product claims) | "Validate an idea before you write code" |
| Sun | Trust / myth vs. reality | "Why your passwords should never go in an AI chat" |

About 70% educational, 30% product. Same CTA every time: **"Build what comes next → conation.life"**.

Hook types (first 2 seconds) are tracked: question, contrast, POV, list, myth.

---

## 3. Brand identity system (same look in every style)

Stored in `knowledge/brand.yaml`. Every renderer reads it.

| Element | Rule |
|---|---|
| Colors | Primary, accent, dark and light neutral taken from conation.life's real CSS, approved by the owner |
| Fonts | 1 headline + 1 body font, free (Google Fonts, open licence) |
| Logo | Small corner mark + full logo on end card (official file from owner, or extracted from the site for approval) |
| Safe zones | No text in the top 220 px or bottom 400 px of the 1080×1920 frame |
| Subtitles | Same font, position and highlight color in every style |
| Intro / outro | 0.5 s branded sting; identical 2 s end card: logo + "conation.life" + CTA |
| Voice | One consistent open-source TTS voice |
| Writing tone | Clear, confident, honest; banned: "revolutionary", "guaranteed", "100%", "best in the world", invented numbers |
| Names | Exactly "Conation", "Business Lumi", "Personal Lumi" |

---

## 4. System overview

```
  Windows Task Scheduler (daily, e.g. 09:00, laptop on)
        │
        ▼
 [1] Knowledge  ──►  [2] Content Brain (LLM)  ──►  [3] Fact Checker (LLM)
  facts.yaml          idea, hook, scenes,          every product claim must
  brand.yaml          caption, hashtags            cite a VERIFIED fact ID
        │
        ▼
 [4] Video Factory (Python + FFmpeg, on the laptop)
      voice (local open-source TTS) + visuals (style plugin) + subtitles + brand
      → 1080×1920 MP4, 20–45 s
        │
        ▼
 [5] Telegram Review Bot  ──►  OWNER  (only the owner's Telegram ID is obeyed)
      ✅ Approve   ❌ Reject   🔁 Regenerate   ✏️ Edit caption
        │  approved
        ▼
 [6] Publisher (official Instagram API)
      gates: APPROVED + file hash matches + max 1/day + PUBLISHING_ENABLED switch
      → temporary public upload (Supabase Storage free) → Reel → delete temp file
        │
        ▼
 [7] Analytics (24 h / 72 h / 7 d)  ──►  [8] Weekly learning report to Telegram
```

### Modular layout (each box is a replaceable module)
```
src/conation/
  config.py           loads settings.yaml + .env
  knowledge/          fact + brand loading, fact verification gate
  llm/                provider interface → claude.py (later others)
  content/            idea, script, caption, hashtag generation
  factcheck/          claim checker
  tts/                provider interface → local open-source voice
  visuals/            style plugins (one file per style)
  video/              FFmpeg assembly, subtitles, brand overlay
  review/             Telegram bot
  publish/            Instagram publisher + safety gates
  storage/            temporary public hosting for Instagram
  analytics/          metrics collector
  learning/           weekly report
  db/                 SQLite database
  budget/             cost ledger + paid-provider lock
```
To upgrade later (better voice, AI video, a server), we add one provider file and change one line in `config/settings.yaml`.

---

## 5. Components

### [1] Knowledge
`facts.yaml` (id, text, source_url, verified_by_owner), `brand.yaml`. Monthly check of the public site that only **alerts** the owner about changes.

### [2] Content Brain
One request/day → JSON: `pillar, hook, scenes[] (on-screen text, voiceover, visual prompt), caption, hashtags (8–15), cta, fact_ids_used[], style`. Reads the last 30 Reels and their stats to avoid repeats.

### [3] Fact Checker
Separate check: list every product claim; each must match a verified fact. Fail → regenerate (max 2), then send to owner flagged ⚠️. A second rule rejects any visual prompt describing an app screen, dashboard, chat window or "Conation interface".

### [4] Video Factory — styles (no product footage)
| Style | What it looks like | Tool | Cost |
|---|---|---|---|
| A. Kinetic typography | Bold animated words on brand colors | Python (Pillow) + FFmpeg | Free |
| B. Motion-graphic explainer | Animated shapes, arrows, icons, step diagrams ("idea → build → test → launch") | Python + FFmpeg + open-licence icons (e.g. Lucide, ISC licence) | Free |
| C. Licensed stock footage | Real-world b-roll (people working, cities, laptops) + text overlay | Pexels / Pixabay free API & licence | Free |
| D. AI conceptual visuals | Abstract / metaphor images (rocket, blueprint, robot helper) with slow zoom — **never UI** | Free-tier cloud image API (candidate: Cloudflare Workers AI free daily allowance; confirmed in Stage 3) | $0 target |
| E. AI video clips | Short generated clips | Paid providers | **Disabled** (over budget) — plug-in slot kept |

Rotation: no style two days in a row; the learning loop later favors what performs.
Voice: local open-source TTS on the laptop's CPU (candidates: Kokoro, Apache-2.0; Piper) — $0, no account.
Music: royalty-free tracks downloaded once (e.g. Pixabay Music licence), or none.

### [5] Telegram Review Bot
Runs on the laptop using "long polling" (no public server needed). Sends the MP4, caption, hashtags, facts used, fact-check result, style. Ignores every Telegram user except the owner.

### [6] Publisher
Instagram **Business** account + Meta developer app, "Instagram API with Instagram Login" (no Facebook Page needed), permissions `instagram_business_basic`, `instagram_business_content_publish`.
Flow: upload MP4 to Supabase Storage (free, temporary public link) → `POST /{ig-id}/media` (`media_type=REELS`) → wait for `FINISHED` → `POST /{ig-id}/media_publish` → delete temp file.
Gates (all must pass): status `APPROVED` by owner's Telegram ID; SHA-256 equals approved file; ≤ 1 Reel per day; `PUBLISHING_ENABLED=true` in `.env` (default **false**).

### [7] Analytics / [8] Learning
`instagram_business_manage_insights`: views, reach, likes, comments, shares, saves, average watch time — whatever Meta provides. Weekly Telegram report with suggestions; owner chooses which become rules.

### Database
SQLite file on the laptop (free, no account). Tables: `facts`, `ideas`, `scripts`, `videos`, `approvals`, `posts`, `metrics`, `learnings`, `costs`.

---

## 6. Services

| Service | Purpose | Cost | Card needed? | When |
|---|---|---|---|---|
| Python 3.12, FFmpeg, Git | Runtime, video, backups | Free | No | Stage 0 ✅ installed |
| Telegram bot (@BotFather) | Approval | Free | No | Stage 0 |
| Instagram Business account | Publishing target | Free | No | Stage 0 |
| Meta for Developers app | Official API | Free | No | Stage 0 (create), Stage 5 (use) |
| Supabase (free plan) | Temporary public video link | Free | No | Stage 0 |
| Pexels API | Stock footage | Free | No | Stage 0 |
| LLM API (Claude) | Writing + fact checking | Paid (prepaid credit) | Yes | **Stage 2, only after owner approves** |
| Free-tier image API | Style D | $0 target | Check in Stage 3 | Stage 3, after owner approves |

---

## 7. Budget ($5–6/month cap)

| Item | Cost/month |
|---|---|
| Video, voice, database, Telegram, Instagram API, Supabase, stock | $0 |
| LLM writing + fact check (~30 runs; ~15k input + ~4k output tokens each) | Claude Haiku 5.5 ≈ **$0.15** · Claude Sonnet 5.5 ≈ **$2** · Claude Opus 5.5 ≈ **$4** (Dec 2026 prices: $0.10/$0.50, $2/$10, $4/$20 per million tokens) |
| AI images (style D) | $0 target (free tier) |
| **Total** | **≈ $0.15 – $4** |

Model choice is the owner's, made at Stage 2. The `budget/` module records every paid call; `paid_providers_enabled: false` blocks all paid calls until the owner turns it on, and a monthly cap stops spending at the limit.

---

## 8. Security

- Secrets only in a `.env` file, listed in `.gitignore`; `.env.example` shows the names with empty values.
- Never paste keys into any chat (including with Claude). The owner types them into `.env` directly.
- ⚠️ The project currently sits inside **OneDrive**, which uploads every file (including `.env`) to Microsoft's cloud. Recommended: move the project to `C:\Projects\conation-ai-manager` before any secret is added. Until then, the Python environment and generated videos are kept outside OneDrive.
- Instagram tokens expire after 60 days → auto-refresh + Telegram warning.
- Telegram bot obeys only the owner's user ID.
- Every approval and publish is logged.

---

## 9. Stages

| Stage | Result | Owner does |
|---|---|---|
| **0. Setup** | Tools installed, project skeleton, Python environment, setup checker, free accounts | Switch Instagram to Business; create Telegram bot, Supabase, Pexels, Meta developer accounts (see `docs/STAGE0_SETUP.md`) |
| 1. Knowledge | `facts.yaml` + `brand.yaml` | Verify each fact; approve colors/fonts/logo |
| 2. Content brain | Daily script/caption/hashtags as text in Telegram | Choose LLM model and approve the small prepaid credit |
| 3. Video factory | Styles A, B, C render MP4s; D if a free tier works | Approve voice and look |
| 4. Review loop | Approve/Reject/Regenerate/Edit buttons | Test |
| 5. Publishing | First approved Reel published via official API | Connect Meta app; approve first post |
| 6. Analytics | Metrics stored | — |
| 7. Learning | Weekly report | Pick suggestions |
| 8. Automation | Daily Windows schedule; optional server later | Keep laptop on at run time |

---

## 10. Open questions
1. Official Conation logo file, colors and fonts — or extract from the website for approval? (Stage 1)
2. Move the project out of OneDrive to `C:\Projects\conation-ai-manager`? (recommended before adding secrets)
