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

## Open questions with the user

- The game's digester sizes (4/8/15 m³) don't match Session 2 (5/6/10 m³), and the Twenty Cow size (10 m³) doesn't match the course formula.
- Equipment gas use and income figures, apart from the brooder, are estimates; all game dialogue needs an expert review.
- Fundraising features (share score, score card, challenge a friend, donate panel) wait on CREATIVenergie's answers in `fundraising_ideas.md`.

## Working preferences

- Commit or push only when asked; branch first, because `main` deploys the live site.
- End commit messages with: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
