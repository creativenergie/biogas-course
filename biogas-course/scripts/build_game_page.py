"""
Build the public, stand-alone Bio-Gaz game page: _root/game/index.html
(served at https://learn.creativenergie.co.uk/game/).

It copies the game out of sessions/game-biogaz.md, so the game is only ever edited in one place,
and wraps it in a page of its own: no course menu, search or links into the course, so the public
link isn't a way into the course without registering. At the bottom are a sign-up link for the
course and a link to support CREATIVenergie.

Run it after changing the game:   python scripts/build_game_page.py
The deploy workflow also runs it before building the site.
"""
import html
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'sessions', 'game-biogaz.md')
OUT = os.path.join(ROOT, '_root', 'game', 'index.html')

SUPPORT_URL = 'https://www.stewardship.org.uk/partners/creativenergie'
COURSE_URL = '../intro.html#reg-form'      # the course home page, at its sign-up form
SITE = 'https://learn.creativenergie.co.uk'


def md_inline(text):
    """The little Markdown the 'How to Play' list uses: **bold** and *italic*."""
    text = html.escape(text, quote=False)
    text = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', text)
    text = re.sub(r'(?<![*\w])\*(?!\s)(.+?)\*(?!\w)', r'<i>\1</i>', text)
    return text


def main():
    md = open(SRC, encoding='utf-8').read()

    # the game: the first raw HTML block
    m = re.search(r'```\{raw\} html\n(.*?)\n```', md, re.S)
    if not m or 'id="bg-root"' not in m.group(1):
        raise SystemExit('Could not find the game block in ' + SRC)
    game = m.group(1)

    # "How to Play": the bullet list under that heading
    how = re.search(r'## How to Play\n(.*?)\n---', md, re.S)
    how_html = ''
    if how:
        paras, items = [], []
        for line in how.group(1).strip().splitlines():
            line = line.strip()
            if line.startswith('- '):
                items.append('<li>' + md_inline(line[2:]) + '</li>')
            elif line:
                paras.append('<p>' + md_inline(line) + '</p>')
        how_html = (paras[0] if paras else '') + '<ul>' + ''.join(items) + '</ul>' + ''.join(paras[1:])

    page = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<!-- Built by scripts/build_game_page.py from sessions/game-biogaz.md. Edit the game there, then re-run the script. -->
<title>Bio-Gaz: Village Energy Entrepreneur — CREATIVenergie</title>
<link rel="icon" href="../_static/favicon-flame.svg"/>
<meta name="description" content="A free game from CREATIVenergie. Run a biogas business across three villages: size digesters, lend wisely, keep families happy and climb the leaderboard."/>
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="CREATIVenergie"/>
<meta property="og:title" content="🎮 Bio-Gaz: Village Energy Entrepreneur"/>
<meta property="og:description" content="A free game from CREATIVenergie. Run a biogas business across three villages: size digesters, lend wisely, keep families happy and climb the leaderboard."/>
<meta property="og:url" content="{SITE}/game/"/>
<meta property="og:image" content="{SITE}/_images/image1.jpg"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="🎮 Bio-Gaz: Village Energy Entrepreneur"/>
<meta name="twitter:description" content="A free game from CREATIVenergie. Run a biogas business across three villages and climb the leaderboard."/>
<meta name="twitter:image" content="{SITE}/_images/image1.jpg"/>
<style>
  * {{ box-sizing: border-box; }}
  body {{ margin: 0; background: #f4f1ea; color: #263238; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }}
  .gp-head {{ background: #1b5e20; color: #fff; text-align: center; padding: 1rem 16px 0.9rem; }}
  .gp-head h1 {{ margin: 0; font-size: 1.45rem; line-height: 1.25; }}
  .gp-head p {{ margin: 0.3rem auto 0; max-width: 40rem; font-size: 0.92rem; opacity: 0.92; line-height: 1.45; }}
  .gp-main {{ max-width: 760px; margin: 0 auto; padding: 1rem 16px 0; }}
  details.gp-how {{ background: #fff; border: 2px solid #c8e6c9; border-radius: 12px; padding: 0.6rem 0.9rem; margin-bottom: 1rem; font-size: 0.88rem; line-height: 1.5; }}
  details.gp-how summary {{ cursor: pointer; font-weight: 800; color: #1b5e20; }}
  details.gp-how ul {{ padding-left: 1.2rem; }}
  details.gp-how li {{ margin: 0.2rem 0; }}
  .gp-cards {{ max-width: 760px; margin: 1.5rem auto 0; padding: 0 16px; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 0.9rem; }}
  @media (max-width: 620px) {{ .gp-cards {{ grid-template-columns: minmax(0,1fr); }} }}
  .gp-card {{ background: #fff; border: 2px solid #c8e6c9; border-radius: 14px; padding: 1rem 1.1rem; }}
  .gp-card.support {{ border-color: #a5d6a7; background: #f1f8e9; }}
  .gp-card h2 {{ margin: 0 0 0.4rem; font-size: 1.08rem; color: #1b5e20; }}
  .gp-card p {{ margin: 0 0 0.8rem; font-size: 0.9rem; line-height: 1.5; }}
  .gp-btn {{ display: inline-block; background: #1b5e20; color: #fff; font-weight: 800; padding: 0.6rem 1.1rem; border-radius: 10px; text-decoration: none; font-size: 0.95rem; }}
  .gp-btn:hover {{ background: #2e7d32; }}
  .gp-btn.alt {{ background: #fff; color: #1b5e20; border: 2px solid #1b5e20; }}
  .gp-foot {{ text-align: center; font-size: 0.8rem; color: #607d8b; padding: 1.5rem 16px 2rem; line-height: 1.6; }}
  .gp-foot a {{ color: #2e7d32; }}
</style>
<script>
  // This page stands on its own: it doesn't load the course's scripts.
  // The deploy workflow fills in the address of the course's Apps Script, for the shared leaderboard and play counts.
  window.biogasProgress = {{ scriptUrl: '%%APPS_SCRIPT_URL%%' }};
  window.BG_STANDALONE = {{ course: '{COURSE_URL}' }};
</script>
</head>
<body>
<header class="gp-head">
  <h1>🎮 Bio-Gaz: Village Energy Entrepreneur</h1>
  <p>A free game from CREATIVenergie. Run a biogas business across three villages: size digesters, lend wisely and keep families happy.</p>
</header>
<main class="gp-main">
<details class="gp-how"><summary>How to play</summary>{how_html}</details>
{game}
</main>

<section class="gp-cards">
  <div class="gp-card">
    <h2>📚 Learn to build a real digester</h2>
    <p>Bio-Gaz is based on CREATIVenergie's <b>free Biogas Training Course</b>: eight short sessions on how biogas works, sizing, siting, safety, building and running a biogas business, with quizzes and a certificate.</p>
    <a class="gp-btn alt" href="{COURSE_URL}">Sign up for the free course →</a>
  </div>
  <div class="gp-card support">
    <h2>💚 Support CREATIVenergie</h2>
    <p>The game is made up. The families are real. CREATIVenergie trains people to build and look after biogas digesters, so more families can cook with clean gas. Your gift helps train more people in biogas.</p>
    <a class="gp-btn" href="{SUPPORT_URL}" target="_blank" rel="noopener">Support our work →</a>
  </div>
</section>

<footer class="gp-foot">
  Made by <a href="https://creativenergie.co.uk" target="_blank" rel="noopener">CREATIVenergie</a>.
  Donations go through Stewardship, CREATIVenergie's giving partner.
</footer>
</body>
</html>
'''
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(page)
    print('Wrote', os.path.relpath(OUT, ROOT), f'({len(page) // 1024} KB)')


if __name__ == '__main__':
    main()
