# Notes for Claude: CREATIVenergie biogas course

This is the working copy of the course (Jupyter Book in `biogas-course/`, deployed to https://learn.creativenergie.co.uk by GitHub Actions on every push to `main`). The older folder `Documents/Biogas-wiki-broken-backup` is out of date; work here.

## Where things stand (23 November 2026)

- Branch `course-feedback-and-game-update` holds the latest work, pushed to GitHub and **not yet merged into `main`** (merging updates the live site).
- That branch contains:
  - Session 1 and 2 changes from the reviewer's marked-up PDF.
  - A rebuilt end-of-course game in `biogas-course/sessions/game-biogaz.md`.
  - Leaderboard actions in `biogas-course/apps-script/Code.gs`.
  - `fundraising_ideas.md`.
- **Apps Script still needs redeploying** (paste `Code.gs`, then Deploy → Manage deployments → Edit → New version) before the shared leaderboard works. Until then the game keeps scores on each computer.

## The Bio-Gaz game (`sessions/game-biogaz.md`)

- One raw-HTML block with an inline `<script>` IIFE (about 300 KB): SVG side-scrolling village, plain JS, no libraries.
- Main parts:
  - Street, market and fields; villagers who walk, chat, quiz you and lead you to "follow me" scenes.
  - Mama Zuri (mentor) intro and tips; character creator (look, pet, outfit); a week-length slider (default 2 min).
  - Households to size, sell to (cash, loan or pay-as-you-go), train and repair.
  - Productive-use equipment, slurry gardening and 64 chance cards.
  - Cash plus a loan fund with a loan book.
  - 8 weeks per village with goals (3/70%, 4/75%, 4/80%), a final score, Mama Zuri's learning review, and a leaderboard.
- Leaderboard names come from three word lists (50 × 40 × 50 = 100,000). **The lists in the game and in `Code.gs` must stay identical.**
- Testing approach that worked:
  - Extract the raw block into a standalone HTML page and check its syntax with `node --check`.
  - Run headless Chrome with a `setTimeout`-based `requestAnimationFrame` polyfill (headless Chrome here doesn't fire animation frames) and log `window.onerror`.
  - Expose internals only in the test copy.
- A local preview is easiest by serving that standalone page with `python3 -m http.server`.

## Digester Designer (`digester-designer.md`, at the top of the course)

- A public page (no course code needed: `isPublic` in `_static/progress.js`). Designs are saved in the link (`#d=...`).
- It designs the **CREATIVenergie Expanding Bag Digester**, following the "Biogas Plant Quantities Plastic Bag Expansion Displacement" spreadsheet (Vutsela Rev12, October 2024, Eswatini/South Africa prices). `window.DigesterDesigner` holds the engine (`calc`, `bag`, `materials`, `guide`) and the dimensioned SVG drawings (`drawings`).
- It reads `_static/digester-config.yml` (js-yaml 4.1.0 from cdnjs): course figures, feeds, appliances, `dung_collection`, `bag_design` and `bag_prices`.
- **It matches the spreadsheet exactly** (all 24 figures, to the cent, for 7 sizes) when set to the spreadsheet's inputs: 0.66 water, 0.0315 gas per kg, 40 days, the same diameter. The deliberate differences: the course defaults (1:1 water, 0.04 gas per kg), and no ferro-cement roof (the spreadsheet counts its cement and sand even with a pond-liner cover). To re-check: change the spreadsheet's inputs (Sizing!B5 cows, 'Sizing Chart'!D2 diameter), recalculate in LibreOffice headless with OOXMLRecalcMode=0, and compare.
- Tabs: Your design (quick start 1/4/10/20 cows), ⚙️ Settings (dung collected = 10 kg × 16 h ÷ 24 × 90% = 6 kg, water, gas per kg, retention, bag diameter, pipe length, cover), 💲 Prices (edit; save to the Apps Script `PriceLists` sheet under the email behind a course code; shared only when ticked Approved).
- "Download site drawings and build guide (PDF)" prints a site pack (`#dd-site`, print CSS in `digester-designer.css`): sizes, 6 drawings, a 13-step build guide with that design's measurements, materials and costs.
- **Course figures, the same everywhere** (Session 2, the designer, the game, Build a Digester): 6 kg of dung collected per cow, 0.04 m³ gas per kg, 1:1 water, 40 days, a small stove 0.33 m³/h, the bag stores 0.66 of a day's gas (total = Vs + 0.66 × Vg). Session 2's size chart was generated from the designer.

## Open questions with the user

- Digester sizes follow the standard sizing chart from CREATIVenergie's plant quantities spreadsheet (Rev03, July 2024; BSP Nepal based): 2/4/6/8/10/15/20 m³ for 15/24/36/48/60/90/120 kg dung a day. Session 2 shows the chart; the game's `SIZES` uses 2–15 m³ and `capDung` = the chart's daily dung. The old Five/Six/Twenty Cow names were removed pending the user's decision.
- Equipment gas use and income figures, apart from the brooder, are estimates; all game dialogue needs an expert review.
- Fundraising features (share score, score card, challenge a friend, donate panel) wait on CREATIVenergie's answers in `fundraising_ideas.md`.

## Working preferences

- Commit or push only when asked; branch first, because `main` deploys the live site.
- End commit messages with: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
