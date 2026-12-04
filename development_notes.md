# CREATIVenergie Biogas Course — Deployment Notes

Live URL: https://learn.creativenergie.co.uk/

> Note: `https://keepexploring.github.io/surplus-biogas/` is the separate Surplus Biogas Calculator tool linked from Session 6 — a different repo.

---

## Deploying to GitHub Pages

The site deploys automatically on every `git push` via GitHub Actions.

### First-time GitHub setup (one-time only)

1. **Create the GitHub repo** at github.com → New repository → name: `biogas-course` (under `creativenergie` account)

2. **Add the remote and push:**
   ```bash
   git remote add origin https://github.com/creativenergie/biogas-course.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:** Repo → Settings → Pages → Source: **GitHub Actions** → Save

4. **Add GitHub Secrets** (Repo → Settings → Secrets → Actions → New repository secret):

   | Secret name | Value |
   |---|---|
   | `APPS_SCRIPT_URL` | from `_config.env` |
   | `QUIZ_FORM_ID` | from `_config.env` |
   | `ENTRY_NAME` | from `_config.env` |
   | `ENTRY_CODE` | from `_config.env` |
   | `ENTRY_SESSION` | from `_config.env` |
   | `ENTRY_SCORE` | from `_config.env` |
   | `REG_FORM_ID` | from `_config.env` |
   | `REG_ENTRY_NAME` | from `_config.env` |
   | `REG_ENTRY_EMAIL` | from `_config.env` |
   | `REG_ENTRY_CTRY` | from `_config.env` |
   | `REG_ENTRY_CODE` | from `_config.env` |

5. **Trigger a deploy** by pushing any change, or go to Actions → Run workflow manually.

The site goes live at: **https://learn.creativenergie.co.uk/**
Build takes ~2 minutes.

### Subsequent updates (day-to-day)

```bash
# Edit .md files, then:
git add -p          # stage selectively, or:
git add .           # stage everything
git commit -m "describe what changed"
git push            # triggers automatic build + deploy (~2 min)
```

You do NOT need to build locally to deploy — GitHub Actions does the build. Local builds are only for previewing before pushing.

---

## How Config Works

All sensitive values (Apps Script URL, Google Form IDs) live in one file:

```
biogas-course/_config.env   ← gitignored, never committed
```

The source JS files use `%%PLACEHOLDER%%` tokens. Before building, a script
substitutes the real values in. After building, restore the placeholders so
the real values never land in git.

---

## Local Build (with config injection)

```bash
cd biogas-course
source .venv/bin/activate

# 1. Inject real values
source _config.env
python scripts/inject_config.py

# 2. Build
jupyter-book build .

# 3. Restore placeholders (once files are committed to git)
git checkout -- _static/progress.js _static/quiz.js intro.md

# 4. Preview
python3 -m http.server 8765 --directory _build/html
# Open http://localhost:8765
```

> Until the files are tracked by git, restore manually by re-running
> `inject_config.py` won't help — just don't commit after injecting.
> Once you've done the initial `git push`, step 3 works automatically.

---

## GitHub Pages Deploy (automatic on push)

The workflow at `.github/workflows/deploy.yml` injects secrets before building.

### One-time GitHub Secrets setup

Go to your GitHub repo → **Settings → Secrets and variables → Actions → New repository secret**

Add each of these (values are in `_config.env`):

| Secret name | Where used |
|---|---|
| `APPS_SCRIPT_URL` | `_static/progress.js` |
| `QUIZ_FORM_ID` | `_static/quiz.js` |
| `ENTRY_NAME` | `_static/quiz.js` |
| `ENTRY_CODE` | `_static/quiz.js` |
| `ENTRY_SESSION` | `_static/quiz.js` |
| `ENTRY_SCORE` | `_static/quiz.js` |
| `REG_FORM_ID` | `intro.md` |
| `REG_ENTRY_NAME` | `intro.md` |
| `REG_ENTRY_EMAIL` | `intro.md` |
| `REG_ENTRY_CTRY` | `intro.md` |
| `REG_ENTRY_CODE` | `intro.md` |

After that, every `git push` to `main` builds and deploys automatically (~2 min).

### Subsequent updates

```bash
# Edit .md files, then:
git add .
git commit -m "describe what changed"
git push
```

---

## Full First-Time Setup (start from scratch)

### Step 1 — Google Sheet

1. Go to sheets.google.com → create a blank spreadsheet
2. Name it **Biogas Course Registrations**
3. Copy the Spreadsheet ID from the URL:
   `https://docs.google.com/spreadsheets/d/`**THIS_PART**`/edit`

Current sheet IDs (keep private):
- `1phaxmLTgFGGhI2A24Lzt5H9UmszFu0RHmp7hjZbEPeo`
- `1ocZWDVyQ39arZzlncEdsILlLyJGbmNulsCT-GPSn1ng`

### Step 2 — Apps Script

1. In the spreadsheet: **Extensions → Apps Script**
2. Delete all existing code, paste the entire contents of `apps-script/Code.gs`
3. On line 38, replace `PASTE_YOUR_SPREADSHEET_ID_HERE` with your Sheet ID
4. Save (Cmd+S)

Current deployment:
- Deployment ID: `AKfycbwTIK1hPyRidJVTwSYycsweW-VJovB2jQQRWGb0wNy7SB2RUvV_ycCAC61afyvUipwaSw`
- URL: `https://script.google.com/macros/s/AKfycbwTIK1hPyRidJVTwSYycsweW-VJovB2jQQRWGb0wNy7SB2RUvV_ycCAC61afyvUipwaSw/exec`

### Step 3 — Deploy Apps Script as Web App

1. **Deploy → New deployment**
2. Gear icon → **Web app**
3. Execute as: **Me** / Who has access: **Anyone**
4. Click Deploy → Authorise → Allow
5. Copy the Web app URL → paste into `_config.env` as `APPS_SCRIPT_URL`

**If you get "Error code INTERNAL"** during authorisation:
- This is a transient Google error — just try again
- Or: gear icon ⚙️ (Project Settings) → Google Cloud Platform → Change project → link an existing GCP project
- Or: try in a personal Gmail account if your org blocks auto-project creation

### Step 4 — Pre-load Access Codes

In the Apps Script editor, paste and run this once:

```javascript
function addCodes() {
  const sheet = getOrCreateSheet();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let i = 0; i < 50; i++) {
    let code = 'BG-';
    for (let j = 0; j < 4; j++) code += chars[Math.floor(Math.random() * chars.length)];
    sheet.appendRow([code, '', '', '', '']);
  }
}
```

Function dropdown (top of editor) → select `addCodes` → ▶ Run.
This writes 50 unique `BG-XXXX` codes into column A — hand these to learners.

### Step 5 — Google Forms

**Form 1 — Registration** (forms.google.com → new form)

Fields (Short answer): Full name, Email address, Country, Course code

Get entry IDs: three-dot menu → **Get pre-filled link** → fill dummy values → Get link.
The URL contains `entry.XXXXXXXXXX=dummy` for each field.

Update `_config.env`:
```
REG_FORM_ID=<form ID from URL: forms.google.com/d/THIS_PART/edit>
REG_ENTRY_NAME=entry.XXXXXXXXXX
REG_ENTRY_EMAIL=entry.XXXXXXXXXX
REG_ENTRY_CTRY=entry.XXXXXXXXXX
REG_ENTRY_CODE=entry.XXXXXXXXXX
```

**Form 2 — Quiz Scores** (new form)

Fields (Short answer): Learner name, Course code, Session, Score

Update `_config.env`:
```
QUIZ_FORM_ID=<form ID>
ENTRY_NAME=entry.XXXXXXXXXX
ENTRY_CODE=entry.XXXXXXXXXX
ENTRY_SESSION=entry.XXXXXXXXXX
ENTRY_SCORE=entry.XXXXXXXXXX
```

### Step 6 — GitHub Pages

```bash
cd biogas-course

# Update _config.yml — replace YOUR_USERNAME with your GitHub username
# repository:
#   url: https://github.com/YOUR_USERNAME/biogas-course

git init
git add .
git commit -m "Initial course upload"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/biogas-course.git
git push -u origin main
```

On GitHub: repo → **Settings → Pages → Source: GitHub Actions → Save**

Add the 11 secrets (Step 2 of the GitHub Pages section above).

Course goes live at: `https://YOUR_USERNAME.github.io/biogas-course`

---

## Pre-Launch Checklist

- [ ] `_config.env` filled in with all 11 real values
- [ ] `SPREADSHEET_ID` set in `apps-script/Code.gs` and redeployed
- [ ] Apps Script deployed as Web App (Anyone can access)
- [ ] 50 codes loaded into sheet via `addCodes()`
- [ ] `YOUR_USERNAME` replaced in `_config.yml`
- [ ] Video IDs replaced in sessions 7 and 8
- [ ] All 11 GitHub Secrets added to the repo
- [ ] `git push` triggers successful Actions build

---

## Digester Designer and its settings

Public page: `digester-designer.md` (https://learn.creativenergie.co.uk/digester-designer.html). Anyone can open it without a course code, and every design can be shared as a link.

It designs the **CREATIVenergie Expanding Bag Digester** from the "Biogas Plant Quantities Plastic Bag Expansion Displacement" spreadsheet (Vutsela Rev12, October 2024), and matches it exactly (checked for 7 sizes, 4–25 cows). It gives the bag, pit, chamber and arch sizes, six dimensioned drawings, a printable site pack with a 13-step build guide, and a materials list with costs in US dollars and Rand.

| File | What it holds | How to change it |
|---|---|---|
| `_static/digester-config.yml` | Course figures, feeds, appliances, climates, dung collection (10 kg × 16 h ÷ 24 × 90% = 6 kg), the bag design constants, and the Eswatini/South Africa price list | Edit by hand, commit, push. The pages read it when they load. |
| `_static/digester-designer.js` / `.css` | The calculations, drawings, build guide, site pack and page | Code |
| Google Sheet, `PriceLists` tab | Price lists people save from the 💲 Prices tab, kept with their email | Tick **Approved** to share a list with everyone |

**For CREATIVenergie to check:**
- [ ] The spreadsheet counts cement and sand for a ferro-cement roof even when the cover is pond-liner offcuts (R160–570). The designer leaves them out.
- [ ] Bag sizes below 1.2 m across (0.8–1.1 m, for 1–2 cows) go beyond the spreadsheet's chart.
- [ ] The diameter rule (the narrowest bag no more than 1.7 × as long as it is wide) is mine; the spreadsheet chart picks sizes by hand.
- [ ] The exchange rate (R18 to $1) and the gas pipe being bought twice over (as in the spreadsheet).
- [ ] The build guide's working space (15 cm round each chamber) and 50 cm example string height.

---

## Offline use, game link and play counts (4 December 2026)

- **Offline:** `_root/sw.js` (service worker, copied to the site root) and `_static/offline.js` (the "📥 Use offline" button). Pages are saved as learners visit them; "Save the whole course" saves everything (~25 MB). Online, pages, scripts and settings are always fetched fresh. Change `VERSION` in `sw.js` to make phones drop their saved copy.
- **Public game link:** https://learn.creativenergie.co.uk/game/ is a page of its own with just the game, a sign-up link for the course and a "Support CREATIVenergie" link (Stewardship). It's built from the game in `sessions/game-biogaz.md` by `scripts/build_game_page.py` (the deploy workflow runs it; run it yourself to preview). It has no course menu or links into the course, so it isn't a way round registration. The course's own game page still needs a code.
- **Digester Designer** stays public; visitors who haven't registered see it in "guest mode" (no course menu, search or next/previous links, a sign-up banner, and links into the course go to sign-up).
- The game's end screen asks players to support CREATIVenergie (https://www.stewardship.org.uk/partners/creativenergie).
- **Play counts:** each game start calls the Apps Script `gameplay` action (random player id, course or link, phone or computer; no personal details). Totals are in the "Game stats" tab of the Google Sheet.
- **Build animation:** `_static/build-animation.js`, shown in Session 7.
- Jupyter Book includes each `html_js_files` script twice on every page (it was already doing this). `offline.js` guards against it; `progress.js` and `quiz.js` don't.

## To Do (as of 23 November 2026)

Work in progress is on the branch `course-feedback-and-game-update` (not yet merged into `main`, which would update the live site).

### Before merging to `main`
- [ ] Play the Bio-Gaz game end to end and review it
- [ ] Expert review of the game dialogue and advice (all written by Claude)
- [ ] Merge `course-feedback-and-game-update` into `main` (the site rebuilds automatically)

### Shared leaderboard
- [ ] Paste the new `apps-script/Code.gs` into the Apps Script editor
- [ ] Deploy → Manage deployments → Edit → Version: New version → Deploy (keeps the same URL)
- [ ] Check that a "GameScores" tab appears in the Google Sheet after the first finished game
- [ ] Check that "GamePlays" and "Game stats" tabs appear after the first game is started (they count plays; needs the new Code.gs deployed)

### Game content to confirm
- [x] Digester sizes now follow the standard sizing chart in `30July2024 Biogas Plant Quantities with custom size Rev03.xlsx` (2, 4, 6, 8, 10, 15, 20 m³), in Session 2 and the game (the game uses 2–15 m³)
- [ ] Confirm whether to keep the old "Five Cow / Six Cow / Twenty Cow" names (removed for now, as they don't match the chart)
- [ ] Equipment gas use and family income (only the brooder's 0.3 m³/hour and $220 come from the course; the lamp, chopper and dryer figures are estimates)
- [ ] Game balance and difficulty after playtesting with learners (starting money: $150 cash + $300 loan fund; 8 weeks per village)

### Digester Designer
- [ ] Update the 2011 prices in `_static/digester-config.yml`, and add prices for the items marked "price not set"
- [ ] Add more countries (copy a country block)
- [ ] Check the designer's results against real CREATIVenergie builds
- [ ] Decide whether the designer should also offer CREATIVenergie's bag digesters (it currently designs fixed dome plants, as the spreadsheet does)

### Fundraising (see `fundraising_ideas.md`)
- [ ] Discuss with CREATIVenergie
- [ ] Get: donation page link, charity name and number, one real impact figure, social handles and hashtag, logo
- [ ] Then build: share my score, score card image, challenge a friend, help-a-real-family donate panel

### Housekeeping
- [ ] Bring the old `Biogas-wiki-broken-backup` folder up to date (git pull) or delete it
- [ ] `.gitignore` lists `claude.md`; `CLAUDE.md` was force-added on purpose. Remove that line if the handover notes should stay in the repo
