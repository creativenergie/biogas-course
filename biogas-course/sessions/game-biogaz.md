# 🎮 Bio-Gaz: Village Energy Entrepreneur

*Apply everything from this course. Install digesters, negotiate payment models, keep customers happy, and build a biogas business across three villages.*

---

## How to Play

You are **Bio-Gaz**, a biogas technician with **$150 cash** and a **$300 loan fund**.

- **Make your own Bio-Gaz** at the start: choose your look and a pet (dog, cat, goat or duck) that follows you everywhere

- **Walk along the village street** with the **← →** arrow keys (or A / D, or the on-screen arrows on a phone or tablet)
- **Click a house** to visit and talk to the family who lives there. If it's further along the street you'll walk there first. You can also press **Enter** when you're standing next to someone
- **Chat to villagers** you meet on the street and at the market: ask if they want a digester, or ask for village news (they'll tell you who needs biogas and whose digester has a problem)
- **People will test you with tricky questions** like "Can I have a 30 m³ digester?" Give bad advice and you'll see what really happens a few months later. Then rewind time and try again, or live with the consequences
- **Explore the village:** the street of houses, the market (soko) and the fields (shamba), each with people to meet
- **Sell productive-use equipment** (lamps, fodder choppers, chicken brooders, crop dryers), but only if the digester makes enough spare gas to run it. Do the sums first, or watch it fail!
- **Teach families to grow vegetables with bio-slurry.** Teach them well and their veg patch thrives; get it wrong and it scorches
- **Fix breakdowns** by working out what's wrong from what the customer tells you
- **Draw a chance card every week:** a delighted customer, a referral from another village, a hungry goat, a flash flood, a family falling ill…
- **Follow people when they want to show you something:** a child's chicken, a pile of rotting fruit, a school science experiment, a farmer's yellowing maize. Then give your advice
- **Get to know the kids.** They quiz you, race you and beg for tricks. Some play pranks: watch out for your toolbox!
- **Spend money at the market:** walking makes you hungry (and slow), so eat at the food kiosk. Buy new clothes (people will notice) or a chicken (keep an eye on her…)
- **Your money is in two pots:** 💵 cash for running costs, and a 🏦 loan fund for anything customers buy on credit. Click your workshop to open the **loan book**: see who owes you what, and move profit into the fund so you can lend to more families
- **Productive-use equipment earns customers money**, so they can pay you back early
- **Collect a badge for each course session** (1–8) by giving good advice on that topic
- **The sun crossing the sky is your clock.** When it sets, the week ends and you get a report card: money, happy customers, problems, and up to 3 stars
- **Ask about cows, cooking needs, and budget** — then propose the right digester size
- **Negotiate payment**: customer pays outright (cash), gets a loan and repays weekly, or you install and they pay-as-you-go (PAYG) each week
- **A timer counts down each week** — if you do nothing, the week advances automatically. Business waits for no one!
- **PAYG customers stop paying if unhappy** — and can demand system removal if ignored
- **You get 8 weeks in each village.** Each village has a goal (for example, 3 digesters installed with customers at least 70% happy). Reach it early to move on with bonus points; otherwise you move on when the 8 weeks are up
- **After village 3 the game ends** with your final score, and you can add your name to the leaderboard

**Game over if:** you run out of money, any customer hits 0% satisfaction, or your reputation stays below 20% for 2 weeks.

---

```{raw} html
<div id="bg-root" style="font-family:system-ui,-apple-system,sans-serif;max-width:700px;margin:0 auto;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.14);">

<!-- Header -->
<div style="background:linear-gradient(135deg,#1b5e20,#388e3c);color:white;padding:0.75rem 1.1rem;display:flex;align-items:center;gap:0.9rem;">
  <span style="font-size:1.8rem;">⚡</span>
  <div style="flex:1;">
    <div style="font-weight:800;font-size:1.05rem;">Bio-Gaz: Village Energy Entrepreneur</div>
    <div id="bg-sub" style="font-size:0.76rem;opacity:0.85;margin-top:0.1rem;">Village 1 of 3 — Walk with ← → and click a house</div>
  </div>
  <div style="text-align:right;font-size:0.72rem;opacity:0.85;margin-right:0.5rem;">
    <div id="bg-vdots" style="font-size:1rem;letter-spacing:2px;">⬜⬜⬜</div>
    <div>Villages</div>
  </div>
  <div id="bg-timer" style="min-width:70px;text-align:right;"></div>
</div>

<!-- Village street (side-scrolling) -->
<div id="bg-scene" tabindex="0" aria-label="Village street. Use the left and right arrow keys to walk. Click a house or a villager to talk." style="position:relative;background:#b3e5fc;border:1px solid #c8e6c9;border-top:none;outline:none;touch-action:manipulation;user-select:none;-webkit-user-select:none;overflow:hidden;">
  <svg id="bg-svg" viewBox="0 0 560 260" style="display:block;width:100%;height:auto;"></svg>
  <div id="bg-zone">🏘️ Mtaa · Village street</div>
  <div id="bg-hud"></div>
  <div id="bg-hint">⬅️ ➡️ Walk with the arrow keys · 🏠 Click a house · 💬 Click a villager to chat</div>
  <button class="bg-walk" id="bg-left" style="left:10px;" aria-label="Walk left">◀</button>
  <button class="bg-walk" id="bg-right" style="right:10px;" aria-label="Walk right">▶</button>
</div>

<!-- Business dashboard -->
<div style="background:#f9fbe7;border:1px solid #dce775;border-top:none;padding:0.45rem 0.9rem;font-size:0.78rem;">
  <div style="display:flex;flex-wrap:wrap;gap:0.1rem 1.1rem;color:#555;line-height:1.6;">
    <div id="m-cap">💵 Cash: <b style="color:#2e7d32;">$150</b></div>
    <div id="m-fund" style="cursor:pointer;" onclick="bgBook()" title="Open your loan book"></div>
    <div id="m-earn">📈 Earned: <b style="color:#2e7d32;">$0</b></div>
    <div id="m-inst">🔧 Installed: <b style="color:#2e7d32;">0/5</b></div>
    <div id="m-sat">😊 Avg sat: <b style="color:#2e7d32;">—</b></div>
    <div id="m-co2">🌱 CO₂ saved: <b style="color:#2e7d32;">0 kg</b></div>
    <div id="m-vent">💨 CH₄ vented: <b style="color:#2e7d32;">0 m³</b></div>
    <div id="m-know"></div>
    <div id="m-wear" style="cursor:pointer;" onclick="bgWardrobe()" title="Change your clothes"></div>
  </div>
  <div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;margin-top:0.25rem;">
    <div id="m-dots" style="flex:1;display:flex;flex-wrap:wrap;gap:3px;"></div>
    <div id="bg-wkwrap" style="display:none;">
      <button onclick="bgWeek()" style="padding:0.4rem 0.9rem;background:#1b5e20;color:white;border:none;border-radius:7px;font-size:0.76rem;font-weight:700;cursor:pointer;">▶ Next week (Week <span id="bg-nw">1</span>)</button>
    </div>
  </div>
</div>

<!-- Dialogue panel -->
<div id="bg-panel" style="background:white;border:1px solid #c8e6c9;border-top:none;min-height:130px;padding:0.85rem 1rem;font-size:0.83rem;line-height:1.5;"></div>

<!-- Log -->
<div id="bg-log" style="background:#fafafa;border:1px solid #e0e0e0;border-top:none;border-radius:0 0 12px 12px;max-height:130px;overflow-y:auto;padding:0.55rem 0.9rem;font-size:0.75rem;color:#666;display:none;"></div>

</div>

<!-- Week-end modal — outside bg-root to avoid overflow:hidden clipping -->
<div id="bg-modal" style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(27,94,32,0.88);z-index:9999;align-items:center;justify-content:center;padding:1rem;box-sizing:border-box;">
  <div id="bg-modal-inner" style="background:white;border-radius:12px;padding:1.2rem;max-width:460px;width:100%;max-height:85vh;overflow-y:auto;box-shadow:0 8px 32px rgba(0,0,0,0.3);"></div>
</div>

<style>
#bg-modal{display:none;}
#bg-modal.active{display:flex;}
.bg-house{cursor:pointer;}
#bg-hud{position:absolute;left:8px;top:40px;background:rgba(255,253,231,0.92);border:2px solid #3e2723;border-radius:12px;padding:0.1rem 0.5rem;font-size:0.78rem;pointer-events:none;white-space:nowrap;}
#bg-zone{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);background:rgba(255,253,231,0.92);border:2px solid #3e2723;border-radius:14px;padding:0.15rem 0.7rem;font-size:0.72rem;font-weight:900;color:#3e2723;pointer-events:none;white-space:nowrap;}
.gasbox{margin-top:0.4rem;background:#f1f8e9;border:1.5px dashed #7cb342;border-radius:8px;padding:0.3rem 0.5rem;font-size:0.74rem;color:#33691e;line-height:1.5;}
.ch-card{perspective:900px;height:178px;margin:0 0 0.7rem;}
.ch-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;animation:ch-flip 0.9s 0.4s ease-in-out forwards;}
.ch-back,.ch-front{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;border:3px solid #3e2723;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0.6rem 0.9rem;box-sizing:border-box;}
.ch-back{background:repeating-linear-gradient(45deg,#7e57c2,#7e57c2 10px,#673ab7 10px,#673ab7 20px);color:#fff;font-weight:900;font-size:1.05rem;letter-spacing:2px;}
.ch-front{transform:rotateY(180deg);color:#3e2723;}
.ch-front.good{background:#e8f5e9;}.ch-front.bad{background:#ffebee;}.ch-front.call{background:#e3f2fd;}.ch-front.mixed{background:#fff8e1;}
@keyframes ch-flip{to{transform:rotateY(180deg);}}
.chat-log{max-height:230px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;padding:2px 2px 4px;margin-bottom:6px;scroll-behavior:smooth;}
.cb-row{display:flex;}
.cb-row.you{justify-content:flex-end;}
.cb{max-width:86%;padding:0.45rem 0.75rem;font-size:0.82rem;line-height:1.45;color:#333;border:2px solid #3e2723;animation:bg-pop 0.25s ease-out;}
.cb.them{background:#fff9c4;border-radius:4px 14px 14px 14px;}
.cb.you{background:#bbdefb;border-radius:14px 4px 14px 14px;}
.cb-ff{background:#263238;color:#fff;border-radius:12px;padding:0.6rem 0.8rem;font-size:0.8rem;line-height:1.5;border:3px solid #ffca28;animation:bg-shake 0.45s;}
.ff-title{font-weight:900;color:#ffeb3b;font-size:0.9rem;}
.ff-scene{font-size:1.9rem;letter-spacing:6px;margin:2px 0 4px;}
.ff-hit{margin-top:5px;color:#ffab91;font-weight:700;}
.ff-lesson{margin-top:6px;background:rgba(255,255,255,0.12);padding:5px 8px;border-radius:8px;}
.cb-toast{background:#e8f5e9;border:2px dashed #43a047;border-radius:12px;padding:0.45rem 0.7rem;font-size:0.8rem;line-height:1.5;color:#1b5e20;animation:bg-pop 0.35s ease-out;}
.dlg-ask{border-color:#90caf9;color:#0d47a1;background:#e3f2fd;}
.dlg-ask:hover{background:#bbdefb;}
.kb{display:inline-block;width:17px;height:17px;border-radius:50%;background:#e0e0e0;color:#9e9e9e;font-size:0.62rem;font-weight:800;text-align:center;line-height:17px;margin-left:2px;}
.kb.on{background:#ffca28;color:#3e2723;box-shadow:0 0 0 1.5px #3e2723;}
.wk-stats{display:flex;gap:0.5rem;margin-bottom:0.4rem;}
.wk-stat{flex:1;background:#f9fbe7;border:2px solid #dce775;border-radius:10px;text-align:center;padding:0.35rem 0.2rem;}
.wk-sec{font-weight:900;color:#1b5e20;font-size:0.85rem;margin:0.65rem 0 0.25rem;}
.wk-c{display:flex;align-items:center;gap:0.45rem;font-size:0.78rem;color:#333;margin:0.18rem 0;flex-wrap:wrap;}
.wk-bar{flex:1;min-width:70px;height:9px;background:#eee;border-radius:5px;overflow:hidden;}
.wk-bar div{height:100%;border-radius:5px;}
.wk-tip{background:#fff8e1;border:2px solid #ffe082;border-radius:10px;padding:0.45rem 0.65rem;font-size:0.8rem;color:#5d4037;margin-top:0.7rem;}
.wk-go{display:block;width:100%;margin-top:0.7rem;background:#1b5e20;color:white;border:none;border-radius:10px;padding:0.65rem;font-size:1rem;font-weight:900;cursor:pointer;box-shadow:0 3px 0 #0d3b10;}
.wk-go:active{transform:translateY(2px);box-shadow:0 1px 0 #0d3b10;}
@keyframes bg-wiggle{0%,80%,100%{transform:rotate(0);}84%{transform:rotate(-2deg);}88%{transform:rotate(2deg);}92%{transform:rotate(-1deg);}}
@keyframes bg-pop{0%{transform:scale(0.85);opacity:0;}100%{transform:scale(1);opacity:1;}}
@keyframes bg-shake{0%,100%{transform:translateX(0);}20%{transform:translateX(-6px);}40%{transform:translateX(6px);}60%{transform:translateX(-4px);}80%{transform:translateX(4px);}}
.bg-house:hover{filter:brightness(1.08) drop-shadow(0 0 4px #fff59d);}
.bg-villager:hover{filter:drop-shadow(0 0 4px #fff59d);}
#bg-scene:focus-visible{box-shadow:inset 0 0 0 3px #ffeb3b;}
#bg-hint{position:absolute;left:50%;top:8px;transform:translateX(-50%);background:rgba(33,33,33,0.72);color:#fff;font-size:0.72rem;font-weight:700;padding:0.3rem 0.8rem;border-radius:14px;pointer-events:none;white-space:nowrap;transition:opacity 0.6s;max-width:94%;overflow:hidden;text-overflow:ellipsis;}
.bg-walk{position:absolute;bottom:10px;width:46px;height:46px;border-radius:50%;border:3px solid #3e2723;background:#ffeb3b;color:#3e2723;font-size:1.1rem;font-weight:900;cursor:pointer;box-shadow:0 3px 0 #3e2723;opacity:0.9;touch-action:none;}
.bg-walk:active{transform:translateY(2px);box-shadow:0 1px 0 #3e2723;}
.dlg-opt{display:block;width:100%;text-align:left;margin:0.18rem 0;padding:0.35rem 0.75rem;border-radius:7px;border:1px solid;font-size:0.79rem;cursor:pointer;font-weight:600;background:white;transition:background 0.15s;}
.dlg-ok{border-color:#a5d6a7;color:#1b5e20;background:#f1f8e9;}
.dlg-ok:hover{background:#c8e6c9;}
.dlg-warn{border-color:#ffcc80;color:#e65100;background:#fff8e1;}
.dlg-warn:hover{background:#ffe0b2;}
.dlg-red{border-color:#ef9a9a;color:#b71c1c;background:#ffebee;}
.dlg-red:hover{background:#ffcdd2;}
.dlg-neutral{border-color:#e0e0e0;color:#555;background:#fafafa;}
.dlg-neutral:hover{background:#f0f0f0;}
.dlg-dim{border-color:#eee;color:#bbb;background:#fafafa;cursor:not-allowed;}
.bubble-owner{background:#fffde7;border:1px solid #ffe082;border-radius:4px 12px 12px 12px;padding:0.5rem 0.8rem;font-size:0.82rem;color:#333;margin-bottom:0.55rem;}
.bubble-you{background:#e3f2fd;border:1px solid #90caf9;border-radius:12px 4px 12px 12px;padding:0.5rem 0.8rem;font-size:0.82rem;color:#333;margin-bottom:0.55rem;}
@keyframes bg-pulse{0%{opacity:1;}100%{opacity:0.3;}}
</style>

<script>
(function(){

// ════════════════════════ CONSTANTS — edit here to tune the game ══════════════
var C = {
  // Physics (from course manual — Session 2)
  DUNG_PER_COW_KG:      6,     // kg dung COLLECTED per cow per day: 10 kg made × 16 h penned ÷ 24 × 90% collected (plant spreadsheet)
  GAS_PER_KG:           0.04,  // m³ biogas per kg dung input (manual: 0.04 m³/kg)
  STOVE_M3_PER_HR:      0.33,  // m³/hour, a small (2″) biogas stove (plant spreadsheet)
  CO2_PER_M3:           2.5,   // kg CO₂ saved per m³ biogas used (vs firewood/charcoal)
  // Feeding consistency: % of ideal daily dung actually fed each day
  FEED_TRAINED_MIN:     90,    // trained households are consistent
  FEED_TRAINED_MAX:     100,
  FEED_UNTRAINED_MIN:   65,    // untrained households skip days
  FEED_UNTRAINED_MAX:   100,
  // Cooking demand variability: multiplier on baseline h.cook (m³/day)
  COOK_TRAINED_MIN:     0.85,  // trained: consistent cooking schedule
  COOK_TRAINED_MAX:     1.15,
  COOK_UNTRAINED_MIN:   0.60,  // untrained: forgets to cook OR over-cooks
  COOK_UNTRAINED_MAX:   1.40,
  // Income
  SURPLUS_PER_M3_WK:    5,     // $ earned per m³/week surplus (used by player as service income)
  PROD_SELL:            80,    // $ customer pays for productive use equipment (cash sale)
  PROD_LOAN_WEEKS:      5,     // weeks to repay productive use loan
  PROD_LOAN_WEEKLY:     20,    // $ per week productive use loan repayment
  // Player costs
  START_CAPITAL:        150,   // $ cash the player starts with (running costs)
  START_FUND:           300,   // $ in the loan fund at the start (for loans, PAYG and instalments)
  TRAIN_COST:           30,    // $ to train a household
  METER_COST:           80,    // $ to install a smart meter
  PROD_COST:            50,    // $ to connect productive use equipment
  PAYG_FEE_MULT:        2.3,   // PAYG weekly fee = digester.fee × this multiplier
  LOAN_WEEKS:           12,    // number of weekly loan repayment instalments
  // PAYG satisfaction payment thresholds
  PAYG_SAT_FULL:        50,    // sat% ≥ this → full PAYG fee collected
  PAYG_SAT_HALF:        30,    // sat% ≥ this → half fee; below → no fee
  PAYG_REMOVAL:         9,     // sat% ≤ this → customer demands system removal
  // Random event probability per installed household per week
  EVENT_PROB_TRAINED:   0.08,  // 8% per week for trained households
  EVENT_PROB_UNTRAINED: 0.20,  // 20% per week for untrained households
  // Timer
  VILLAGE_WEEKS:        8,     // weeks you get in each village
  TIMER_SECS:           120,   // seconds per week countdown (players can change it on the start screen: 1–5 minutes)
};
// ══════════════════════════════════════════════════════════════════════════════

// ════════════════════════ CHARACTER PORTRAITS ════════════════════════════════
// SVG portrait generator — all characters 64×84 viewBox
function mkPortrait(sk,sh,hair,extras,smile){
  var eyes='<circle cx="25" cy="28" r="2.5" fill="#1a1a1a"/><circle cx="39" cy="28" r="2.5" fill="#1a1a1a"/>';
  return '<svg width="64" height="84" viewBox="0 0 64 84">'
    +'<rect x="10" y="54" width="44" height="30" rx="6" fill="'+sh+'"/>'
    +'<rect x="25" y="42" width="14" height="14" fill="'+sk+'"/>'
    +'<ellipse cx="32" cy="30" rx="20" ry="22" fill="'+sk+'"/>'
    +hair+eyes+(extras||'')
    +'<path d="'+(smile||'M25,39 Q32,45 39,39')+'" stroke="#795548" stroke-width="1.5" fill="none"/>'
    +'</svg>';
}
function hCurly(c){return '<ellipse cx="32" cy="12" rx="17" ry="11" fill="'+c+'"/><circle cx="17" cy="14" r="6" fill="'+c+'"/><circle cx="24" cy="7" r="6" fill="'+c+'"/><circle cx="32" cy="5" r="6" fill="'+c+'"/><circle cx="40" cy="7" r="6" fill="'+c+'"/><circle cx="47" cy="14" r="6" fill="'+c+'"/>';}
function hAfro(c){return '<circle cx="32" cy="10" r="19" fill="'+c+'"/><circle cx="15" cy="17" r="7" fill="'+c+'"/><circle cx="49" cy="17" r="7" fill="'+c+'"/>';}
function hShort(c){return '<ellipse cx="32" cy="13" rx="20" ry="11" fill="'+c+'"/>';}
function hWrap(f,b){return '<ellipse cx="32" cy="12" rx="24" ry="14" fill="'+f+'"/><ellipse cx="32" cy="8" rx="21" ry="8" fill="'+b+'"/><ellipse cx="50" cy="11" rx="9" ry="6" fill="'+f+'" transform="rotate(-20 50 11)"/>';}
function hHat(c){return '<ellipse cx="32" cy="14" rx="28" ry="5" fill="'+c+'"/><rect x="16" y="5" width="32" height="12" rx="3" fill="#ffe082"/><rect x="16" y="14" width="32" height="3" fill="#e65100" opacity="0.55"/>';}
function hHijab(c,c2){return '<ellipse cx="32" cy="12" rx="28" ry="16" fill="'+c+'"/><ellipse cx="32" cy="14" rx="22" ry="14" fill="'+(c2||c)+'"/><ellipse cx="32" cy="50" rx="28" ry="8" fill="'+c+'"/>';}
function hCap(){return '<rect x="14" y="8" width="36" height="14" rx="3" fill="white"/><rect x="14" y="18" width="36" height="3" fill="#1565c0" opacity="0.7"/><ellipse cx="46" cy="20" rx="4" ry="5" fill="#1a1a1a"/>';}
function hBun(c){return '<ellipse cx="32" cy="11" rx="14" ry="9" fill="'+c+'"/><circle cx="32" cy="7" r="8" fill="'+c+'"/><rect x="12" y="15" width="6" height="22" rx="3" fill="'+c+'"/><rect x="46" y="15" width="6" height="22" rx="3" fill="'+c+'"/>';}
function hElder(c){return '<ellipse cx="32" cy="12" rx="22" ry="13" fill="'+c+'"/>';}
function hBraids(c){return '<ellipse cx="32" cy="10" rx="18" ry="9" fill="'+c+'"/><rect x="12" y="8" width="8" height="46" rx="4" fill="'+c+'"/><rect x="44" y="8" width="8" height="46" rx="4" fill="'+c+'"/>';}
// Glasses helpers (drawn over eyes)
var GRECT='<rect x="17" y="23" width="13" height="9" rx="2.5" fill="none" stroke="#aaa" stroke-width="1.5"/><rect x="31" y="23" width="13" height="9" rx="2.5" fill="none" stroke="#aaa" stroke-width="1.5"/><line x1="30" y1="27" x2="31" y2="27" stroke="#aaa" stroke-width="1.5"/>';
var GOVAL='<ellipse cx="23" cy="27" rx="7" ry="5" fill="none" stroke="#666" stroke-width="1.5"/><ellipse cx="41" cy="27" rx="7" ry="5" fill="none" stroke="#666" stroke-width="1.5"/><line x1="30" y1="27" x2="34" y2="27" stroke="#666" stroke-width="1.5"/>';
var GRND='<circle cx="23" cy="27" r="7" fill="none" stroke="#555" stroke-width="1.5"/><circle cx="41" cy="27" r="7" fill="none" stroke="#555" stroke-width="1.5"/><line x1="30" y1="27" x2="34" y2="27" stroke="#555" stroke-width="1.5"/>';

var PORTRAITS={
  // Bio-Gaz (player): dark skin, voluminous curly afro, rectangular glasses, slate shirt
  'bg':     mkPortrait('#4e342e','#546e7a',hCurly('#1a1a1a'),GRECT,'M24,38 Q32,44 40,38'),
  // Village 1
  'amara':  mkPortrait('#6D4C41','#e65100',hWrap('#F9A825','#FFB300'),'<circle cx="11" cy="32" r="2.5" fill="#FFD700"/>','M22,38 Q32,48 42,38'),
  'kofi':   mkPortrait('#4e342e','#1565c0',hShort('#1a1a1a'),GOVAL+'<polygon points="25,54 32,60 39,54" fill="white"/>','M26,37 Q32,42 38,37'),
  'diallo': mkPortrait('#6D4C41','#4caf50',hHat('#ffd54f'),null,'M25,39 Q32,44 39,39'),
  'zara':   mkPortrait('#8D6E63','#e53935',hAfro('#1a1a1a'),'<circle cx="11" cy="31" r="3" fill="#FFD700"/><circle cx="53" cy="31" r="3" fill="#FFD700"/>','M24,38 Q32,45 40,38'),
  'chief':  mkPortrait('#6D4C41','#F9A825',hElder('#9e9e9e'),'<ellipse cx="32" cy="44" rx="8" ry="4" fill="#9e9e9e" opacity="0.7"/>','M26,38 Q32,43 38,38'),
  // Village 2
  'grace':  mkPortrait('#4e342e','white',hCap(),null,'M25,38 Q32,44 39,38'),
  'peter':  mkPortrait('#8D6E63','#f5f5f5',hShort('#3e2723'),GRND+'<polygon points="26,54 32,62 38,54" fill="#e0e0e0"/>','M26,37 Q32,42 38,37'),
  'fatima': mkPortrait('#6D4C41','#4a148c',hHijab('#1a237e','#283593'),null,'M24,38 Q32,46 40,38'),
  'jacob':  mkPortrait('#8D6E63','#1565c0',hHat('#ffd54f'),null,'M25,38 Q32,43 39,38'),
  'nurse':  mkPortrait('#5d4037','#b3e5fc',hCap(),'<rect x="28" y="56" width="8" height="16" rx="1" fill="#e53935" opacity="0.8"/><rect x="22" y="62" width="20" height="6" rx="1" fill="#e53935" opacity="0.8"/>','M25,38 Q32,44 39,38'),
  // Village 3
  'ben':    mkPortrait('#4e342e','white',hShort('#1a1a1a'),'<polygon points="30,54 34,54 33,72 31,72" fill="#1a237e"/><polygon points="29,54 35,54 34,58 30,58" fill="#283593"/>','M25,38 Q32,43 39,38'),
  'charity':mkPortrait('#7B5E57','#7b1fa2',hBraids('#3e2723'),GOVAL,'M25,37 Q32,43 39,37'),
  'moses':  mkPortrait('#8D6E63','#388e3c',hShort('#1a1a1a'),'<path d="M20,22 Q24,19 28,22" stroke="#1a1a1a" stroke-width="1.5" fill="none"/><path d="M36,22 Q40,19 44,22" stroke="#1a1a1a" stroke-width="1.5" fill="none"/>','M22,38 Q32,47 42,38'),
  'bishop': mkPortrait('#6D4C41','#4a148c',hElder('#bdbdbd'),'<ellipse cx="32" cy="45" rx="10" ry="5" fill="#bdbdbd" opacity="0.7"/><rect x="6" y="54" width="52" height="4" fill="#FFD700"/><line x1="32" y1="58" x2="32" y2="84" stroke="#FFD700" stroke-width="2"/><circle cx="32" cy="61" r="3" fill="#FFD700"/>','M26,37 Q32,42 38,37'),
  'sophia': mkPortrait('#5D4037','#f5f5f5',hBun('#3e2723'),'<polygon points="26,54 32,62 38,54" fill="#e0e0e0"/><line x1="24" y1="22" x2="30" y2="22" stroke="#1a1a1a" stroke-width="1.5"/><line x1="34" y1="22" x2="40" y2="22" stroke="#1a1a1a" stroke-width="1.5"/>','M26,38 Q32,42 38,38'),
};
// ══════════════════════════════════════════════════════════════════════════════

// ═══════════════════════════════════ DATA ═══════════════════════════════════

var VILLAGES=[
  {name:'Village 1 — Mwanzo',unlockTarget:{installed:3,sat:70},
   hh:[
    {id:'amara', name:'Mama Amara',  emoji:'👩‍🌾',x:65, y:58, cows:3,cook:0.54,budget:320,
     payPref:'cash',
     greeting:'Bio-Gaz! Welcome. I\'ve been hoping someone like you would come.',
     cookingText:'We cook three meals a day for five people. I spend two hours collecting firewood every morning and the smoke makes the youngest cough every night. It\'s exhausting.',
     satHigh:'The biogas is wonderful. We cook any time we want, no smoke, no firewood. The children are healthier.',
     satLow:'Things haven\'t been going well with the system. I\'m worried about it.'},
    {id:'kofi',  name:'Teacher Kofi',emoji:'📚',  x:285,y:58, cows:2,cook:1.2,budget:530,
     payPref:'loan',
     greeting:'Ah, the biogas technician! Please come in. The school kitchen is desperate for a better solution.',
     cookingText:'We feed 40 children every school day. Charcoal costs $40 a month — that\'s money that should go to books. And I worry about the children breathing the smoke.',
     satHigh:'The school kitchen runs on biogas now. Parents are impressed. It\'s become a teaching example for the science lessons.',
     satLow:'The kitchen has had problems. Teachers are complaining. I need this fixed.'},
    {id:'diallo',name:'Farmer Diallo',emoji:'🌾', x:65, y:198,cows:8,cook:1.2,budget:860,
     payPref:'cash',
     greeting:'Welcome! Eight cows and I still burn wood for cooking — that makes no sense. Tell me about biogas.',
     cookingText:'I cook large meals — workers eat here too. And in dry season I struggle to water my crops. I\'ve heard biogas can run a pump. Is that true?',
     satHigh:'Excellent! The cooking gas is consistent and I\'m using the surplus to run my irrigation pump. My yields are up 20% this season.',
     satLow:'Something\'s wrong. The gas keeps dropping and I can\'t rely on it for the pump.'},
    {id:'zara',  name:'Market Zara', emoji:'🛒',  x:285,y:198,cows:1,cook:0.3,budget:310,
     payPref:'payg',
     greeting:'Biogas? Yes! Come in. I cook all day at my stall and the charcoal costs are ruining my profit.',
     cookingText:'I start cooking at 6am and finish at 6pm. Charcoal takes 30% of my profits. And customers complain about the smoke near the food. I only have one cow though — is that enough?',
     satHigh:'My customers love the clean cooking. No smoke smell on the food. And I save money every week!',
     satLow:'The gas isn\'t reliable. I\'ve had to go back to charcoal some days and customers notice.'},
    {id:'chief', name:'Chief Nzinga',emoji:'👴',  x:175,y:122,cows:5,cook:0.84,budget:540,
     payPref:'cash',
     greeting:'Bio-Gaz. I have been expecting you. As village chief, I must be first to adopt clean energy.',
     cookingText:'Twelve people in my household. Five cows. I want to demonstrate to the whole village what is possible — they will follow my example. What do you recommend?',
     satHigh:'Three families have asked me about biogas after seeing mine. You should visit them — word travels fast in this village.',
     satLow:'People are watching my system. If it keeps having problems, they will not trust biogas. Please fix this quickly.'},
  ]},
  {name:'Village 2 — Kati',unlockTarget:{installed:4,sat:75},
   hh:[
    {id:'grace',  name:'Grace',     emoji:'👩‍🍳',x:65, y:58, cows:4,cook:0.78,budget:400,
     payPref:'payg',
     greeting:'Welcome! I run a small restaurant here. Reliable gas is everything to my business.',
     cookingText:'I serve customers all day. If gas stops, I lose business. Four cows — please tell me exactly how much gas I would get and whether it is reliable.',
     satHigh:'The restaurant has not had a single gas outage since the digester was installed. Revenue is up 15%.',
     satLow:'The gas has been unreliable. I\'ve had to turn customers away twice this week.'},
    {id:'peter',  name:'Peter',     emoji:'👨‍🔬',x:285,y:58, cows:2,cook:0.6,budget:350,
     payPref:'loan',
     greeting:'Excellent timing! I\'ve been researching biogas. Ask me anything — I may know more than you expect!',
     cookingText:'Small family, just two of us. Two cows. I want to understand the process properly before I commit. How does the retention time affect gas yield at my temperature?',
     satHigh:'I\'ve been monitoring the gas production daily. The data matches your predictions exactly. Fascinating system.',
     satLow:'Production has been lower than your estimates. I have data. Would you like to review it?'},
    {id:'fatima', name:'Fatima',    emoji:'👩',   x:65, y:198,cows:6,cook:1.5,budget:720,
     payPref:'cash',
     greeting:'Please sit. Six cows and a large family — we spend more on LPG than on food some months.',
     cookingText:'We have twelve family members living here. We cook three times a day plus preserve food. LPG cylinders cost so much and run out at the worst times. Can biogas fully replace them?',
     satHigh:'No more LPG deliveries. We cook freely. I cannot believe we waited so long for this.',
     satLow:'The gas sometimes runs out before cooking is done. We still need to buy LPG. I\'m disappointed.'},
    {id:'jacob',  name:'Jacob',     emoji:'👨‍🌾',x:285,y:198,cows:3,cook:0.42,budget:380,
     payPref:'loan',
     greeting:'I\'ve seen what biogas did for Mama Amara in the next village. I want the same.',
     cookingText:'Three cows, careful family. My wife says we should also think about a small generator for evenings — is excess gas enough for that?',
     satHigh:'Cooking is sorted and we\'re using the surplus to charge phone batteries for neighbours. Small income but it adds up.',
     satLow:'We\'re not getting enough gas for reliable cooking. Something needs to be checked.'},
    {id:'nurse',  name:'Nurse Anna',emoji:'👩‍⚕️',x:175,y:122,cows:4,cook:1.2,budget:600,
     payPref:'cash',
     greeting:'Thank you for coming. The clinic needs reliable heat for sterilising equipment. Safety is paramount here.',
     cookingText:'We sterilise instruments twice daily. We also cook for in-patients. Four cows. I need to know: is biogas safe enough for a medical setting? What about the H₂S?',
     satHigh:'The clinic has been running smoothly. The H₂S filter is replaced monthly as you showed us. Staff feel confident with the system.',
     satLow:'We had a H₂S smell last week. Staff were worried. This cannot happen here — please come urgently.'},
  ]},
  {name:'Village 3 — Mwisho',unlockTarget:null,
   hh:[
    {id:'ben',    name:'Ben',       emoji:'👨‍💼',x:65, y:58, cows:15,cook:1.2,budget:900,
     payPref:'cash',
     greeting:'Bio-Gaz! I run a crop processing business. Energy costs are killing my margins.',
     cookingText:'Fifteen cows, big operation. I want gas to dry crops AND run the kitchen. Can one digester do both, or do I need two? I want to maximise the return on investment.',
     satHigh:'Both the drying unit and kitchen run on biogas. I\'ve calculated the ROI — system pays back in 14 months.',
     satLow:'The system isn\'t producing enough for both uses. I need a serious conversation about what was promised.'},
    {id:'charity',name:'Charity',  emoji:'👩‍🏫',x:285,y:58, cows:3,cook:0.9,budget:440,
     payPref:'loan',
     greeting:'Welcome! I\'m the school headteacher. I want a showcase digester the students can study.',
     cookingText:'Three cows and a school kitchen for sixty children. But the educational value is just as important to me as the gas. I want students to measure inputs, record gas production, everything.',
     satHigh:'Students take daily readings and have won the district science fair with their biogas project. The community is so proud.',
     satLow:'The system has had issues that I can\'t explain to the students. They notice when things go wrong.'},
    {id:'moses',  name:'Moses',    emoji:'👨',   x:65, y:198,cows:2,cook:0.6,budget:300,
     payPref:'payg',
     greeting:'I am the first in my area to want biogas. My neighbours are watching. Please, be honest with me.',
     cookingText:'Two cows, modest home. I don\'t have much money but I believe in this. My wife is worried it won\'t work. I need you to be completely honest — will two cows be enough?',
     satHigh:'It works! My wife is converted. My neighbours are asking questions. You should come back with more systems.',
     satLow:'My wife said "I told you so." Please help me — my marriage depends on this system working.'},
    {id:'bishop', name:'Bishop K.',emoji:'🧑‍🤝‍🧑',x:285,y:198,cows:14,cook:1.2,budget:1100,
     payPref:'cash',
     greeting:'Bio-Gaz, the community hall serves three hundred families. We need serious capacity.',
     cookingText:'Fourteen cows, community hall kitchen for events and a daily feeding programme. We also want to sell surplus gas to neighbours — there is real demand here. What is the largest system you can install?',
     satHigh:'The hall kitchen runs every day. We\'ve started a gas-sharing scheme — three neighbouring households pipe from our system. This is transforming the whole area.',
     satLow:'The hall kitchen cannot be unreliable. Three hundred families depend on this. I need answers.'},
    {id:'sophia', name:'Sophia',   emoji:'👩‍🔬',x:175,y:122,cows:5,cook:1.02,budget:650,
     payPref:'loan',
     greeting:'Excellent. I\'m running a 3-year study on bio-slurry impact on crop yield. I need a reliable system.',
     cookingText:'Five cows, research compound. I need consistent, measurable gas production. I\'ll also be testing the bio-slurry on three crop varieties. This data will be published — it matters that the system works properly.',
     satHigh:'The bio-slurry is outperforming chemical fertiliser by 40% in my nitrogen trial. I\'m citing this installation in my paper.',
     satLow:'Variable gas production is introducing confounding factors into my research. I need the system stable.'},
  ]},
];

var SIZES=[
  // Expanding bag digesters, sized as in Session 2 and the Digester Designer:
  // 6 kg of dung per cow, mixed 1:1 with water, 40 days, plus ⅔ of a day's gas (0.04 m³/kg).
  // dung = the daily dung feed (kg) each size is built for.
  {m3:0.6, label:'0.6 m³', dung:6,  cost:180,sell:220,fee:12,goodFor:'1 cow'},
  {m3:1.3, label:'1.3 m³', dung:12, cost:250,sell:300,fee:15,goodFor:'2 cows'},
  {m3:1.9, label:'1.9 m³', dung:18, cost:320,sell:390,fee:17,goodFor:'3 cows'},
  {m3:2.6, label:'2.6 m³', dung:24, cost:400,sell:500,fee:20,goodFor:'4 cows'},
  {m3:3.8, label:'3.8 m³', dung:36, cost:480,sell:600,fee:24,goodFor:'5–6 cows'},
  {m3:5.7, label:'5.7 m³', dung:54, cost:650,sell:800,fee:30,goodFor:'7–9 cows'},
  {m3:9.6, label:'9.6 m³', dung:90, cost:820,sell:1000,fee:36,goodFor:'10–15 cows'},
];

var EVENTS=[
  {id:'underfeed',emoji:'😴',title:'Household stopped feeding daily',
   outcome:function(h){
     if(h.trained)return{sat:-5,cost:0,note:'Training paid off — they noticed the drop and corrected it quickly.'};
     return{sat:-20,cost:0,note:'Nobody reminded them to feed daily. Gas production down 50% this week.'};
   }},
  {id:'valve_on',emoji:'🔴',title:'Gas valve left open overnight',
   outcome:function(h){
     if(h.trained&&h.smartMeter)return{sat:-5,cost:0,note:'Smart meter + training: valve closed within minutes. No damage.'};
     if(h.trained)return{sat:-10,cost:0,note:'Trained customer smelled gas and closed the valve. No flashback.'};
     if(h.smartMeter)return{sat:-18,cost:30,note:'Smart meter alerted you. Emergency night visit — customer safe but shaken.'};
     return{sat:-38,cost:40,note:'UNTRAINED: valve open all night. Gas in the kitchen. Near miss! Village is talking.'};
   }},
  {id:'puncture',emoji:'💨',title:'Bag puncture — gas escaping',
   outcome:function(h){
     if(h.smartMeter)return{sat:-6,cost:15,note:'Smart meter flagged pressure loss instantly. Quick patch, minimal gas lost.'};
     if(h.trained)return{sat:-14,cost:20,note:'Trained customer noticed the bag deflating and called you the same day.'};
     return{sat:-22,cost:30,note:'Puncture went unnoticed for days. Significant gas lost and customer very unhappy.'};
   }},
  {id:'pipe_joint',emoji:'🔧',title:'Gas pipe joint has come loose',
   outcome:function(h){
     if(h.smartMeter)return{sat:-4,cost:10,note:'Smart meter pressure alert. You directed the fix remotely — 15-minute job.'};
     if(h.trained)return{sat:-10,cost:12,note:'Trained customer noticed the smell and called you the same day.'};
     return{sat:-22,cost:15,note:'No smart meter, untrained. Customer waited 5 days to report. Reputation hit.'};
   }},
  {id:'children',emoji:'👶',title:'Children in the exclusion zone',
   outcome:function(h){
     if(h.trained)return{sat:-5,cost:8,note:'Exclusion zone was fenced as instructed. Minor: inlet cover hinge bent.'};
     return{sat:-30,cost:50,note:'No exclusion zone — children pulled a fitting loose and damaged the bag. Expensive repair.'};
   }},
  {id:'h2s',emoji:'☠️',title:'H₂S smell in the kitchen',
   outcome:function(h){
     if(h.trained&&h.smartMeter)return{sat:-8,cost:10,note:'Smart meter + training: valve closed, H₂S filter replaced. Clean outcome.'};
     if(h.trained)return{sat:-12,cost:10,note:'Trained: they shut the valve, opened windows, called you. Filter replaced — clear.'};
     return{sat:-50,cost:20,note:'DANGER: Untrained family kept cooking while smelling gas! Health complaint. Word spread.'};
   }},
  {id:'overpressure',emoji:'💥',title:'Bag dangerously over-inflated',
   outcome:function(h){
     if(h.trained)return{sat:-8,cost:0,note:'Trained: they opened the valve immediately as taught. Crisis averted.'};
     return{sat:-40,cost:75,note:'UNTRAINED: no idea what to do. Bag seam split. Major repair. Training would have prevented this.'};
   }},
  {id:'filter',emoji:'🪜',title:'H₂S filter needs replacing',
   outcome:function(h){
     if(h.smartMeter)return{sat:-3,cost:8,note:'Smart meter flow-rate alert flagged this. Quick filter swap.'};
     return{sat:-10,cost:8,note:'Customer noticed sulphur smell. H₂S filter was overdue — replaced.'};
   }},
];

// ═══════════════════════════════════ STATE ══════════════════════════════════

var G;

function newHH(t,i,v){
  var gi=(v||0)*5+(i||0),pr=(gi*3)%POST_CH.length;
  var pk=POST_CH.slice(pr).concat(POST_CH.slice(0,pr));pk.splice(1,0,'eq');
  return {gi:gi,trust:50,risk:0,ch:{},chWeek:0,preKey:PRE_CH[gi%PRE_CH.length],postKeys:pk,
    equip:[],pay:[],callKey:null,garden:null,gweeks:0,wantEq:({amara:'lamp',kofi:'lamp',diallo:'brooder',zara:'lamp',chief:'chopper',grace:'lamp',peter:'brooder',fatima:'dryer',jacob:'lamp',nurse:'lamp',ben:'dryer',charity:'brooder',moses:'chopper',bishop:'dryer',sophia:'lamp'})[t.id]||'lamp',
    id:t.id,name:t.name,emoji:t.emoji,x:houseX(i||0),y:t.y,
    cows:t.cows,cook:t.cook,budget:t.budget,payPref:t.payPref,
    greeting:t.greeting,cookingText:t.cookingText,
    satHigh:t.satHigh,satLow:t.satLow,
    digester:null,trained:false,smartMeter:false,prod:false,
    sat:80,issues:[],issueAge:0,
    financing:null,loanWeeksLeft:0,loanWeekly:0,paygWeekly:0,
    prodFinancing:null,prodLoanWeeksLeft:0,prodLoanWeekly:0,
    lastFeedPct:100,lastProdDay:0,lastCookDay:0};
}

function initState(){
  stopTimer();
  G={village:0,week:0,phase:'setup',capital:C.START_CAPITAL,earned:0,vented:0,co2:0,
     totalWeeks:0,log:[],at:null,critLowWeeks:0,started:false,
     hh:VILLAGES[0].hh.map(function(t,i){return newHH(t,i,0);}),vst:{},know:{},chat:[],first:{},
     fund:C.START_FUND,me:{outfit:'work',owned:{work:true},energy:100,noTools:false,teaWeek:-1},prank:{},props:[],wk:{fund:0,profit:0},orders:0};
  HEN={own:false,mode:'follow',x:0,dir:1,t:0};LEAD=null;RACE=null;FOLLOWER=null;WALKERS=[];resetVillagers();
}

// ═══════════════════════════════════ MAP ════════════════════════════════════

// ═══════════════════════════════ VILLAGE STREET ═════════════════════════════
// Side-scrolling village: walk with ← → (or A/D, or the on-screen arrows),
// click a house or a villager to talk. Everything is plain SVG + JS.

var VW=560,VH=260,WORLD_W=3620,HB=186,LANE=240,WLANE=216,SPEED=210,NEAR=80,OUT='#3e2723';
var THEMES=[
  {sky:['#4fc3f7','#e1f5fe'],far:'#c5e1a5',mid:'#aed581',grass:'#9ccc65',grassDk:'#7cb342',road:'#f0c98b',roadDk:'#d4a463',sun:'#ffeb3b',thatch:'#d9a441',wall:'#eab676'},
  {sky:['#29b6f6','#b3e5fc'],far:'#a5d6a7',mid:'#81c784',grass:'#66bb6a',grassDk:'#43a047',road:'#e6b980',roadDk:'#c4935a',sun:'#fff176',thatch:'#c8963a',wall:'#e3a96b'},
  {sky:['#ff8a65','#ffe0b2'],far:'#d7ccc8',mid:'#bcaaa4',grass:'#c0ca33',grassDk:'#9e9d24',road:'#f2cf9c',roadDk:'#d1a874',sun:'#ffd54f',thatch:'#b9853a',wall:'#efc189'}
];
function houseX(i){return 440+i*360;}

// Villagers who walk the street. kind: nocows | later | gossip | kid
// Villagers on the street. kind decides how they answer "would you like a digester?".
// ch = the question they ask YOU (see CH). stall = they run a market stall instead of walking.
var VILLAGERS=[
  [{name:'Mama Rose',role:'Carrying firewood',kind:'wood',ch:'smoke',
    hello:'Phew! I have been walking since sunrise to collect this firewood. Three hours, every single day!',
    day:'My neck aches from carrying this bundle. And tonight the kitchen will be full of smoke again.',
    buy:'If it saves me this walk, YES! We have two cows. Go and see {lead} first. If it works for them, I will convince my husband.',
    look:{skin:'#6d4c41',shirt:'#ef6c00',pants:'#ef6c00',hair:'wrap',wrap:'#43a047',dress:true,carry:'wood'}},
   {name:'Pendo',role:'Fruit seller',kind:'fruit',ch:'scraps',
    hello:'Mangoes! Bananas! Sweet, sweet pineapple! Only 20 shillings!',
    day:'Busy! But every evening I throw away a bucket of fruit that went too ripe. Such a waste.',
    buy:'I have no cows… only mountains of rotten fruit. Is that any use?',
    look:{skin:'#795548',shirt:'#ec407a',pants:'#ec407a',hair:'wrap',wrap:'#ffee58',dress:true,carry:'fruit'}},
   {name:'Baraka',role:'Villager',kind:'nocows',ch:'onecow',
    hello:'Jambo! Lovely day for a walk.',day:'Good, good! I am saving up to buy my first cow.',
    look:{skin:'#8d5524',shirt:'#e53935',pants:'#37474f',hair:'short'}},
   {name:'Neema',role:'Dairy farmer',kind:'later',cows:3,
    hello:'Hello! Are you the biogas technician everyone is talking about?',day:'Milking done, children at school, so a good day so far!',
    look:{skin:'#6d4c41',shirt:'#ab47bc',pants:'#ab47bc',hair:'wrap',wrap:'#ffca28',dress:true}},
   {name:'Mzee Juma',role:'Village elder',kind:'gossip',ch:'elder',
    hello:'Ah, young one. I have lived in this village for seventy years.',day:'At my age, every day I wake up is a good day! Heh heh.',
    look:{skin:'#5d4037',shirt:'#fafafa',pants:'#795548',hair:'hat'}},
   {name:'Little Asha',role:'Schoolgirl',kind:'kid',ch:'drink',
    hello:'Hi! Do you want to see my chicken? She is called Mpira!',day:'I got 10 out of 10 in maths! And Mpira laid an egg!',
    look:{skin:'#8d5524',shirt:'#29b6f6',pants:'#29b6f6',hair:'short',dress:true,kid:true}},
   {name:'Mama Mboga',role:'Vegetable stall',kind:'veg',ch:'slurryveg',stall:'veg',
    hello:'Karibu! Sukuma wiki, tomatoes, onions, all fresh this morning!',day:'Business is OK, but fertiliser is so expensive this year.',
    buy:'A digester? I do not keep cows. But that free fertiliser everyone talks about… I want that for my vegetable garden!',
    look:{skin:'#6d4c41',shirt:'#43a047',pants:'#43a047',hair:'wrap',wrap:'#e53935',dress:true}},
   {name:'Bwana Kuku',role:'Egg stall',kind:'eggs',ch:'chicken',stall:'eggs',
    hello:'Eggs! Fresh eggs! My hens are the happiest hens in Mwanzo!',day:'Fifty hens, fifty eggs. Well, forty-eight. Two hens are lazy.',
    buy:'I have no cows, but I have fifty hens and a LOT of droppings!',
    look:{skin:'#4e342e',shirt:'#fdd835',pants:'#5d4037',hair:'hat'}}],
  [{name:'Amina',role:'Carrying firewood',kind:'wood',ch:'smoke',
    hello:'Excuse me, this wood is heavy! I walked all the way to the forest edge for it.',day:'Tired. The forest is further away every year, as everyone cuts the trees.',
    buy:'We have three cows! But we have never seen biogas working. Show me at {lead}\'s house first.',
    look:{skin:'#5d4037',shirt:'#5c6bc0',pants:'#5c6bc0',hair:'wrap',wrap:'#ff7043',dress:true,carry:'wood'}},
   {name:'Joyce',role:'Selling eggs',kind:'eggs',ch:'chicken',
    hello:'Good morning! Eggs, anyone? Careful, careful, don\'t bump me!',day:'Good! I sold half my eggs already. My hens are very busy ladies.',
    buy:'No cows here, just chickens. Lots and lots of chickens.',
    look:{skin:'#795548',shirt:'#26c6da',pants:'#26c6da',hair:'wrap',wrap:'#ab47bc',dress:true,carry:'eggs'}},
   {name:'Otieno',role:'Bicycle repairs',kind:'nocows',ch:'onecow',
    hello:'Hey! I fix bicycles. Need a puncture fixed?',day:'Three punctures and one broken chain before lunch. Business is good!',
    look:{skin:'#4e342e',shirt:'#ffa726',pants:'#455a64',hair:'cap2'}},
   {name:'Wanjiru',role:'Farmer',kind:'later',cows:4,
    hello:'Karibu! Welcome to Kati.',day:'The rains came early this year. The maize is looking happy!',
    look:{skin:'#795548',shirt:'#26a69a',pants:'#26a69a',hair:'wrap',wrap:'#e91e63',dress:true}},
   {name:'Bibi Rehema',role:'Grandmother',kind:'gossip',ch:'elder',
    hello:'Sit down, sit down. Let me tell you what is happening in Kati.',day:'My knees complain, but my ears work perfectly. I hear EVERYTHING.',
    look:{skin:'#6d4c41',shirt:'#8d6e63',pants:'#8d6e63',hair:'wrap',wrap:'#7e57c2',dress:true}},
   {name:'Kito',role:'Schoolboy',kind:'kid',ch:'drink',
    hello:'I can run faster than you! Race me!',day:'I am going to be a biogas technician when I grow up. Like you!',
    look:{skin:'#8d5524',shirt:'#66bb6a',pants:'#1e88e5',hair:'short',kid:true}},
   {name:'Mama Achieng',role:'Vegetable stall',kind:'veg',ch:'slurryveg',stall:'veg',
    hello:'Fresh cabbages! Carrots! Come, come, look at these tomatoes!',day:'My customers want big, healthy vegetables. My soil is tired.',
    buy:'No cows for me. But if bio-slurry makes vegetables grow big, I want to buy some from your customers!',
    look:{skin:'#5d4037',shirt:'#ff7043',pants:'#ff7043',hair:'wrap',wrap:'#66bb6a',dress:true}},
   {name:'Baba Matunda',role:'Fruit stall',kind:'fruit',ch:'scraps',stall:'fruit',
    hello:'Mangoes as sweet as honey! Bananas as long as your arm!',day:'Good, but the flies love my fruit even more than my customers do.',
    buy:'No cows. But so much fruit goes bad here every week…',
    look:{skin:'#4e342e',shirt:'#7cb342',pants:'#4e342e',hair:'short'}}],
  [{name:'Fatuma',role:'Carrying firewood',kind:'wood',ch:'smoke',
    hello:'Phew! Hello! Just let me rest this firewood for one minute.',day:'I walked two hours today. My daughter should be at school, not collecting wood with me.',
    buy:'We have five cows! Five! Talk to {lead}, my sister-in-law. If she says yes, I say yes.',
    look:{skin:'#6d4c41',shirt:'#d81b60',pants:'#d81b60',hair:'wrap',wrap:'#fdd835',dress:true,carry:'wood'}},
   {name:'Esther',role:'Fruit seller',kind:'fruit',ch:'scraps',
    hello:'Pineapples! Avocados! The best in Mwisho!',day:'The sun is hot, the fruit is sweet, life is good!',
    buy:'No cows, sorry. Only fruit, fruit, fruit.',
    look:{skin:'#795548',shirt:'#ffa000',pants:'#ffa000',hair:'wrap',wrap:'#1e88e5',dress:true,carry:'fruit'}},
   {name:'Daudi',role:'Charcoal seller',kind:'charcoal',ch:'charcoal',
    hello:'Hello friend! I sell charcoal at the market. Best price in town!',day:'Business is fine… although people keep asking me about this biogas thing.',
    buy:'Biogas? Ha! You want to put me out of business?',
    look:{skin:'#5d4037',shirt:'#5c6bc0',pants:'#37474f',hair:'short'}},
   {name:'Halima',role:'Farmer',kind:'later',cows:5,
    hello:'Good evening! The sunset is beautiful today.',day:'Long day in the fields, but the beans are nearly ready.',
    look:{skin:'#6d4c41',shirt:'#ef5350',pants:'#ef5350',hair:'wrap',wrap:'#26c6da',dress:true}},
   {name:'Mzee Saidi',role:'Village elder',kind:'gossip',ch:'elder',
    hello:'Welcome to Mwisho, the last village on the road.',day:'Same as every day: tea, gossip, and a nap under the tree.',
    look:{skin:'#4e342e',shirt:'#bdbdbd',pants:'#6d4c41',hair:'hat'}},
   {name:'Zawadi',role:'Schoolgirl',kind:'kid',ch:'drink',
    hello:'My big sister says biogas smells like rotten eggs. Is that true?',day:'We learned about methane at school today! CH4! I know chemistry!',
    look:{skin:'#795548',shirt:'#ffee58',pants:'#ffee58',hair:'short',dress:true,kid:true}},
   {name:'Mama Wanjala',role:'Vegetable stall',kind:'veg',ch:'slurryveg',stall:'veg',
    hello:'Onions! Garlic! Spinach! Make your dinner delicious!',day:'Slow day. Everyone is at the cattle market.',
    buy:'I keep no animals. But my garden is hungry for fertiliser!',
    look:{skin:'#6d4c41',shirt:'#8e24aa',pants:'#8e24aa',hair:'wrap',wrap:'#ffca28',dress:true}},
   {name:'Bwana Mayai',role:'Egg stall',kind:'eggs',ch:'chicken',stall:'eggs',
    hello:'Mayai! Eggs! Boiled, raw, any way you like!',day:'My hens laid well this week. Must be the sunshine!',
    buy:'Cows? No. Chickens? Hundreds!',
    look:{skin:'#4e342e',shirt:'#fb8c00',pants:'#455a64',hair:'cap2'}}]
];
var STALL_X=[2150,2280,2410,2540];

var P={x:240,dir:1,phase:0,moving:false,target:null,cb:null,follow:-1};
var DOG={x:200,dir:1,phase:0};
var KEYS={l:false,r:false};
var CAM=0,WALKERS=[],CLOUDS=[],BIRDS=[],lastT=0,hintGone=false,talkV=-1;

// ─── tiny seeded random so scenery is the same every redraw ───
function rng(seed){return function(){seed=(seed*9301+49297)%233280;return seed/233280;};}

// ─── people ───
function limb(id,dx,y0,len,w,fill,anim,begin,foot){
  var a=anim?'<animateTransform attributeName="transform" type="rotate" values="-24 0 '+y0+';24 0 '+y0+';-24 0 '+y0+'" dur="0.62s" begin="'+begin+'s" repeatCount="indefinite"/>':'';
  return '<g transform="translate('+dx+',0)"><g'+(id?' id="'+id+'"':'')+'>'
    +'<rect x="'+(-w/2)+'" y="'+y0+'" width="'+w+'" height="'+len+'" rx="'+(w/2)+'" fill="'+fill+'" stroke="'+OUT+'" stroke-width="1.5"/>'
    +(foot?'<ellipse cx="2" cy="'+(y0+len)+'" rx="4.5" ry="2.6" fill="#4e342e"/>':'')
    +a+'</g></g>';
}
function personSVG(o,ids,anim,begin){
  ids=ids||{};begin=begin||0;
  var L=o.look,s='';
  s+=limb(ids.a2,-1,-43,19,5,L.skin,anim,begin+0.31);                 // back arm
  s+=limb(ids.l2,2,-22,22,6,L.pants,anim,begin+0.31,true);            // back leg
  s+=limb(ids.l1,-2,-22,22,6,L.pants,anim,begin,true);                // front leg
  if(L.dress) s+='<path d="M-10 -46 h20 l6 32 h-32 z" fill="'+L.shirt+'" stroke="'+OUT+'" stroke-width="2" stroke-linejoin="round"/>';
  else s+='<rect x="-10" y="-46" width="20" height="27" rx="8" fill="'+L.shirt+'" stroke="'+OUT+'" stroke-width="2"/>';
  s+=outfitBits(L);
  if(ids.badge) s+='<text x="0" y="-29" text-anchor="middle" font-size="8" font-weight="900" fill="white">BG</text>';
  s+=limb(ids.a1,1,-43,19,5,L.skin,anim,begin);                        // front arm
  if(L.toolbox)s+=toolboxSVG();
  s+='<circle cx="1" cy="-56" r="10.5" fill="'+L.skin+'" stroke="'+OUT+'" stroke-width="2"/>'
    +'<circle cx="6" cy="-58" r="1.8" fill="#212121"/>'
    +'<circle cx="6.5" cy="-52.5" r="2.2" fill="#ff8a80" opacity="0.6"/>'
    +'<path d="M3 -51.5 q3 2.6 6 0" stroke="#212121" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
  if(L.hair==='short') s+='<path d="M-9.5 -58 Q-7 -69 2 -67.5 Q10 -67 11.5 -60 Q5 -63.5 0 -62 Q-5 -60.5 -9.5 -58Z" fill="#212121"/>';
  else if(L.hair==='wrap') s+='<ellipse cx="0" cy="-64" rx="12.5" ry="7.5" fill="'+L.wrap+'" stroke="'+OUT+'" stroke-width="1.5"/><circle cx="-10" cy="-61" r="4.5" fill="'+L.wrap+'" stroke="'+OUT+'" stroke-width="1.5"/>';
  else if(L.hair==='hat') s+='<ellipse cx="1" cy="-63" rx="16" ry="3.8" fill="#ffca28" stroke="'+OUT+'" stroke-width="1.5"/><path d="M-7 -63 Q1 -76 9 -63Z" fill="#ffca28" stroke="'+OUT+'" stroke-width="1.5"/>';
  else if(L.hair==='cap') s+='<path d="M-10 -60 Q1 -74 12 -60 Z" fill="#2e7d32" stroke="'+OUT+'" stroke-width="1.5"/><rect x="7" y="-62.5" width="11" height="3.5" rx="1.7" fill="#2e7d32" stroke="'+OUT+'" stroke-width="1"/>';
  else if(L.hair==='cap2') s+='<path d="M-10 -60 Q1 -74 12 -60 Z" fill="#e53935" stroke="'+OUT+'" stroke-width="1.5"/><rect x="7" y="-62.5" width="11" height="3.5" rx="1.7" fill="#e53935" stroke="'+OUT+'" stroke-width="1"/>';
  if(L.carry==='wood') s+='<g transform="rotate(-6 0 -70)">'+[0,1,2].map(function(k){return '<rect x="'+(-25+k*3)+'" y="'+(-74-k*4.5)+'" width="'+(48-k*6)+'" height="5" rx="2.5" fill="'+['#8d6e63','#a1887f','#795548'][k]+'" stroke="'+OUT+'" stroke-width="1.2"/>';}).join('')+'<path d="M-7 -84 v14 M7 -84 v14" stroke="#4e342e" stroke-width="1.6"/></g>';
  else if(L.carry==='fruit'||L.carry==='eggs'){
    s+=L.carry==='fruit'
      ?'<circle cx="-8" cy="-82" r="5" fill="#ff9800" stroke="'+OUT+'" stroke-width="1"/><circle cx="2" cy="-84" r="5" fill="#e53935" stroke="'+OUT+'" stroke-width="1"/><circle cx="9" cy="-81" r="4.5" fill="#8bc34a" stroke="'+OUT+'" stroke-width="1"/><path d="M-4 -88 q6 -6 12 -1" stroke="#fdd835" stroke-width="4" fill="none" stroke-linecap="round"/>'
      :'<ellipse cx="-7" cy="-82" rx="3.5" ry="4.5" fill="#fff8e1" stroke="'+OUT+'" stroke-width="1"/><ellipse cx="0" cy="-84" rx="3.5" ry="4.5" fill="#ffe0b2" stroke="'+OUT+'" stroke-width="1"/><ellipse cx="7" cy="-82" rx="3.5" ry="4.5" fill="#fff8e1" stroke="'+OUT+'" stroke-width="1"/>';
    s+='<path d="M-16 -80 h32 l-5 11 h-22 z" fill="#d7a86e" stroke="'+OUT+'" stroke-width="1.5" stroke-linejoin="round"/><path d="M-12 -75 h24" stroke="#a1887f" stroke-width="1"/>';
  }
  if(L.tool==='hoe') s+='<g><path d="M2 -40 L22 -2" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/><path d="M18 -6 l11 1 l-3 6 z" fill="#78909c" stroke="'+OUT+'" stroke-width="1.2"/><animateTransform attributeName="transform" type="rotate" values="-28 2 -40;14 2 -40;-28 2 -40" dur="1.3s" repeatCount="indefinite"/></g>';
  var sc=L.kid?0.78:1;
  return '<g transform="scale('+sc+')">'+s+'</g>';
}

// ─── animals ───
function cowSVG(flip,begin){
  var sw='<animateTransform attributeName="transform" type="rotate" values="-12 -26 -30;14 -26 -30;-12 -26 -30" dur="1.7s" begin="'+begin+'s" repeatCount="indefinite"/>';
  var graze='<animateTransform attributeName="transform" type="rotate" values="0 22 -32;0 22 -32;28 22 -32;28 22 -32;0 22 -32" keyTimes="0;0.35;0.45;0.85;1" dur="5s" begin="'+begin+'s" repeatCount="indefinite"/>';
  return '<g transform="scale('+(flip?-0.62:0.62)+',0.62)">'
    +'<g><path d="M-26 -30 q-9 8 -6 21" stroke="'+OUT+'" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="-32" cy="-9" r="3" fill="'+OUT+'"/>'+sw+'</g>'
    +[-21,-11,9,17].map(function(x){return '<rect x="'+x+'" y="-16" width="6" height="16" rx="2" fill="#fff" stroke="'+OUT+'" stroke-width="2"/>';}).join('')
    +'<rect x="-28" y="-40" width="54" height="28" rx="13" fill="#fff" stroke="'+OUT+'" stroke-width="2.5"/>'
    +'<ellipse cx="-11" cy="-31" rx="9" ry="6.5" fill="#4e342e"/><ellipse cx="10" cy="-21" rx="6" ry="4.5" fill="#4e342e"/>'
    +'<ellipse cx="2" cy="-12" rx="5" ry="3" fill="#f8bbd0" stroke="'+OUT+'" stroke-width="1.5"/>'
    +'<g><rect x="18" y="-46" width="19" height="17" rx="7" fill="#fff" stroke="'+OUT+'" stroke-width="2.5"/>'
    +'<rect x="29" y="-38" width="11" height="10" rx="4.5" fill="#f8bbd0" stroke="'+OUT+'" stroke-width="2"/>'
    +'<circle cx="26" cy="-41" r="1.9" fill="#212121"/>'
    +'<path d="M21 -46 q-2 -7 -7 -7 M30 -46 q2 -7 7 -7" stroke="#bcaaa4" stroke-width="3" fill="none" stroke-linecap="round"/>'
    +'<ellipse cx="16" cy="-42" rx="5" ry="3" fill="#4e342e"/>'+graze+'</g>'
    +'</g>';
}
function stallEl(x,kind,vendor){
  var K={eggs:[['#ffca28','#fffde7'],'🥚 MAYAI'],fruit:[['#ef6c00','#fffde7'],'🍌 MATUNDA'],veg:[['#43a047','#fffde7'],'🥬 MBOGA'],
         food:[['#8e24aa','#fffde7'],'🍲 CHAKULA'],clothes:[['#1e88e5','#fffde7'],'👕 MITUMBA']}[kind]||[['#43a047','#fffde7'],'🥬 MBOGA'];
  var b=HB+12,cols=K[0],sign=K[1];
  var s='<g>';
  s+='<rect x="'+(x-57)+'" y="'+(b-86)+'" width="5" height="86" fill="#8d6e63" stroke="'+OUT+'" stroke-width="1.2"/><rect x="'+(x+52)+'" y="'+(b-86)+'" width="5" height="86" fill="#8d6e63" stroke="'+OUT+'" stroke-width="1.2"/>';
  for(var k=0;k<6;k++)s+='<path d="M'+(x-62+k*20.7)+' '+(b-98)+' h20.7 v14 a10.35 7 0 0 1 -20.7 0 z" fill="'+cols[k%2]+'" stroke="'+OUT+'" stroke-width="1.5"/>';
  s+='<rect x="'+(x-40)+'" y="'+(b-116)+'" width="80" height="17" rx="5" fill="#fffde7" stroke="'+OUT+'" stroke-width="1.5"/><text x="'+x+'" y="'+(b-104)+'" text-anchor="middle" font-size="9.5" font-weight="900" fill="#4e342e">'+sign+'</text>';
  if(kind==='clothes'){
    s+='<path d="M'+(x-52)+' '+(b-78)+' H'+(x+52)+'" stroke="#5d4037" stroke-width="2"/>';
    [['#e53935',-36],['#fdd835',-12],['#7e57c2',30]].forEach(function(c){var cx=x+c[1];
      s+='<path d="M'+(cx-9)+' '+(b-76)+' l-6 6 l4 4 l2 -2 v14 h18 v-14 l2 2 l4 -4 l-6 -6 z" fill="'+c[0]+'" stroke="'+OUT+'" stroke-width="1.2"><animateTransform attributeName="transform" type="rotate" values="-3 '+cx+' '+(b-78)+';3 '+cx+' '+(b-78)+';-3 '+cx+' '+(b-78)+'" dur="'+(2+Math.abs(c[1])/40)+'s" repeatCount="indefinite"/></path>';});
  }
  s+=vendor;
  s+='<rect x="'+(x-60)+'" y="'+(b-32)+'" width="120" height="32" rx="3" fill="#a1887f" stroke="'+OUT+'" stroke-width="2"/><path d="M'+(x-60)+' '+(b-16)+' h120" stroke="#8d6e63" stroke-width="1.5"/>';
  var t=b-34,p='';
  if(kind==='eggs'){for(var e=0;e<9;e++)p+='<ellipse cx="'+(x-44+e*11)+'" cy="'+(t-(e%2)*3)+'" rx="4.5" ry="5.5" fill="'+(e%3?'#fff8e1':'#ffcc80')+'" stroke="'+OUT+'" stroke-width="1"/>';}
  else if(kind==='fruit'){p+='<path d="M'+(x-46)+' '+t+' q12 -12 24 -2" stroke="#fdd835" stroke-width="6" fill="none" stroke-linecap="round"/>';for(var f=0;f<4;f++)p+='<circle cx="'+(x-8+f*13)+'" cy="'+(t-3)+'" r="6" fill="'+['#ff9800','#e53935','#ffb300','#8bc34a'][f]+'" stroke="'+OUT+'" stroke-width="1"/>';}
  else if(kind==='food'){
    p+='<path d="M'+(x-46)+' '+(t-12)+' h28 v8 a14 6 0 0 1 -28 0 z" fill="#546e7a" stroke="'+OUT+'" stroke-width="1.5"/>'+smoke(x-32,t-16);
    for(var c2=0;c2<4;c2++)p+='<ellipse cx="'+(x+22)+'" cy="'+(t-2-c2*3)+'" rx="15" ry="3.5" fill="'+(c2%2?'#ffcc80':'#ffb74d')+'" stroke="'+OUT+'" stroke-width="0.8"/>';
    p+='<rect x="'+(x-8)+'" y="'+(t-10)+'" width="9" height="10" rx="2" fill="#fff" stroke="'+OUT+'" stroke-width="1"/>';
  }
  else if(kind==='clothes'){[['#26a69a',-40],['#ec407a',-14],['#ffa726',12],['#5c6bc0',36]].forEach(function(c){p+='<rect x="'+(x+c[1]-10)+'" y="'+(t-7)+'" width="20" height="7" rx="1.5" fill="'+c[0]+'" stroke="'+OUT+'" stroke-width="1"/>';});}
  else{p+='<circle cx="'+(x-40)+'" cy="'+(t-5)+'" r="8" fill="#81c784" stroke="'+OUT+'" stroke-width="1"/><circle cx="'+(x-24)+'" cy="'+(t-5)+'" r="8" fill="#66bb6a" stroke="'+OUT+'" stroke-width="1"/>';for(var tm=0;tm<4;tm++)p+='<circle cx="'+(x-6+tm*10)+'" cy="'+(t-3)+'" r="5" fill="#e53935" stroke="'+OUT+'" stroke-width="1"/>';p+='<path d="M'+(x+36)+' '+(t-1)+' l12 -4 l-12 -4 z" fill="#ff9800" stroke="'+OUT+'" stroke-width="1"/>';}
  return s+p+'</g>';
}
function chickenSVG(begin,col){
  var peck='<animateTransform attributeName="transform" type="rotate" values="0 0 0;0 0 0;35 0 0;0 0 0;0 0 0;35 0 0;0 0 0" keyTimes="0;0.4;0.5;0.6;0.7;0.8;1" dur="3s" begin="'+begin+'s" repeatCount="indefinite"/>';
  return '<g>'+'<line x1="-2" y1="-6" x2="-3" y2="0" stroke="#ff8f00" stroke-width="1.6"/><line x1="2" y1="-6" x2="3" y2="0" stroke="#ff8f00" stroke-width="1.6"/>'
    +'<g><ellipse cx="0" cy="-11" rx="8.5" ry="6.5" fill="'+col+'" stroke="'+OUT+'" stroke-width="1.5"/>'
    +'<path d="M-8 -14 l-5 -4 l2 6z" fill="'+col+'" stroke="'+OUT+'" stroke-width="1.2"/>'
    +'<circle cx="7" cy="-17" r="4.5" fill="'+col+'" stroke="'+OUT+'" stroke-width="1.5"/>'
    +'<path d="M5 -21 q2 -4 4 0" fill="#e53935"/><path d="M11 -17.5 l4 1 l-4 1.5z" fill="#ff8f00"/>'
    +'<circle cx="8.5" cy="-18" r="1" fill="#212121"/>'+peck+'</g></g>';
}
function dogSVG(){
  return '<g id="bg-dogf">'
    +'<g><path d="M-14 -16 q-8 -6 -6 -14" stroke="'+OUT+'" stroke-width="3" fill="none" stroke-linecap="round"/>'
    +'<animateTransform attributeName="transform" type="rotate" values="-20 -14 -16;20 -14 -16;-20 -14 -16" dur="0.35s" repeatCount="indefinite"/></g>'
    +'<g id="bg-dogl">'+[-11,-5,5,10].map(function(x){return '<rect x="'+x+'" y="-10" width="4.5" height="10" rx="2" fill="#a1887f" stroke="'+OUT+'" stroke-width="1.5"/>';}).join('')+'</g>'
    +'<rect x="-15" y="-21" width="30" height="14" rx="7" fill="#bf8b5e" stroke="'+OUT+'" stroke-width="2"/>'
    +'<circle cx="15" cy="-23" r="7.5" fill="#bf8b5e" stroke="'+OUT+'" stroke-width="2"/>'
    +'<ellipse cx="11" cy="-27" rx="3.5" ry="6" fill="#6d4c41" transform="rotate(-20 11 -27)"/>'
    +'<circle cx="17.5" cy="-25" r="1.6" fill="#212121"/><circle cx="22.5" cy="-21.5" r="2" fill="#212121"/>'
    +'<path d="M18 -18 q2 3 4 0" stroke="#e57373" stroke-width="2" fill="none"/>'
    +'</g>';
}

// ─── scenery ───
function cloudSVG(i){
  return '<g id="bgc-'+i+'"><g fill="white" opacity="0.92">'
    +'<ellipse cx="0" cy="0" rx="30" ry="13"/><circle cx="-14" cy="-6" r="12"/><circle cx="6" cy="-11" r="15"/><circle cx="20" cy="-3" r="10"/></g></g>';
}
function acacia(x,b,s){
  s=s||1;
  return '<g transform="translate('+x+','+b+') scale('+s+')">'
    +'<path d="M-3 0 L-2 -38 L-14 -58 M-2 -38 L10 -60 M-2 -30 L-2 -38" stroke="#6d4c41" stroke-width="6" fill="none" stroke-linecap="round"/>'
    +'<ellipse cx="-2" cy="-64" rx="44" ry="11" fill="#7cb342" stroke="'+OUT+'" stroke-width="2"/>'
    +'<ellipse cx="-14" cy="-70" rx="22" ry="7" fill="#8bc34a"/></g>';
}
function roundTree(x,b,s){
  s=s||1;
  return '<g transform="translate('+x+','+b+') scale('+s+')">'
    +'<rect x="-5" y="-40" width="10" height="40" rx="3" fill="#795548" stroke="'+OUT+'" stroke-width="2"/>'
    +'<circle cx="-14" cy="-50" r="17" fill="#66bb6a" stroke="'+OUT+'" stroke-width="2"/>'
    +'<circle cx="14" cy="-52" r="17" fill="#66bb6a" stroke="'+OUT+'" stroke-width="2"/>'
    +'<circle cx="0" cy="-68" r="20" fill="#81c784" stroke="'+OUT+'" stroke-width="2"/>'
    +'<circle cx="-6" cy="-72" r="3" fill="#e53935"/><circle cx="9" cy="-60" r="3" fill="#e53935"/><circle cx="-16" cy="-52" r="3" fill="#e53935"/></g>';
}
function bush(x,b,c){
  return '<g transform="translate('+x+','+b+')"><circle cx="-9" cy="-7" r="9" fill="'+c+'" stroke="'+OUT+'" stroke-width="1.5"/><circle cx="7" cy="-8" r="10" fill="'+c+'" stroke="'+OUT+'" stroke-width="1.5"/><circle cx="-1" cy="-13" r="9" fill="'+c+'" stroke="'+OUT+'" stroke-width="1.5"/></g>';
}
function fence(x0,x1,b){
  var s='<g>';
  s+='<rect x="'+x0+'" y="'+(b-19)+'" width="'+(x1-x0)+'" height="4" fill="#a1887f" stroke="'+OUT+'" stroke-width="1"/>';
  s+='<rect x="'+x0+'" y="'+(b-10)+'" width="'+(x1-x0)+'" height="4" fill="#a1887f" stroke="'+OUT+'" stroke-width="1"/>';
  for(var x=x0;x<=x1;x+=16) s+='<rect x="'+(x-2.5)+'" y="'+(b-25)+'" width="5" height="25" rx="2" fill="#bcaaa4" stroke="'+OUT+'" stroke-width="1.2"/>';
  return s+'</g>';
}
function smoke(x,y){
  var s='';
  for(var i=0;i<3;i++){
    var b=(i*1.1).toFixed(1);
    s+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="#9e9e9e" opacity="0">'
      +'<animate attributeName="cy" values="'+y+';'+(y-42)+'" dur="3.3s" begin="'+b+'s" repeatCount="indefinite"/>'
      +'<animate attributeName="cx" values="'+x+';'+(x+12)+'" dur="3.3s" begin="'+b+'s" repeatCount="indefinite"/>'
      +'<animate attributeName="r" values="4;11" dur="3.3s" begin="'+b+'s" repeatCount="indefinite"/>'
      +'<animate attributeName="opacity" values="0.75;0" dur="3.3s" begin="'+b+'s" repeatCount="indefinite"/></circle>';
  }
  return s;
}
function bounce(inner,amp,dur){
  return '<g>'+inner+'<animateTransform attributeName="transform" type="translate" values="0 0;0 -'+amp+';0 0" dur="'+(dur||0.9)+'s" repeatCount="indefinite"/></g>';
}
function pill(x,y,txt,bg,fg){
  var w=txt.length*5.6+12;
  return '<rect x="'+(x-w/2)+'" y="'+(y-9)+'" width="'+w+'" height="13" rx="6.5" fill="'+bg+'" stroke="'+OUT+'" stroke-width="1.2"/>'
    +'<text x="'+x+'" y="'+(y+1)+'" text-anchor="middle" font-size="8.5" font-weight="800" fill="'+fg+'">'+txt+'</text>';
}

// ─── houses ───
function houseEl(h,th,i){
  var x=h.x,b=HB,s='';
  var bagCol=h.issues.length?'#ffb74d':'#4db6ac';
  // yard: fence + the household's cows (as many as they own, up to 3 drawn)
  s+=fence(x-176,x-82,b);
  var nc=Math.min(h.cows||0,3);
  for(var k=0;k<nc;k++) s+='<g transform="translate('+(x-100-k*30)+','+(b+4+(k%2)*3)+')">'+cowSVG(k%2===1,(i*0.7+k*1.3).toFixed(1))+'</g>';
  s+='<g transform="translate('+(x-130)+','+(b-36)+')">'+pill(0,0,'🐄 × '+(h.cows||0),'#fffde7','#5d4037')+'</g>';
  // house body
  s+='<g class="bg-house" data-h="'+h.id+'">';
  s+='<rect x="'+(x-58)+'" y="'+(b-74)+'" width="116" height="74" rx="5" fill="'+th.wall+'" stroke="'+OUT+'" stroke-width="2.5"/>';
  s+='<path d="M'+(x-50)+' '+(b-20)+' h14 M'+(x+28)+' '+(b-12)+' h16 M'+(x-44)+' '+(b-60)+' h12" stroke="#c48b52" stroke-width="2" stroke-linecap="round"/>';
  s+='<path d="M'+(x-74)+' '+(b-68)+' L'+x+' '+(b-124)+' L'+(x+74)+' '+(b-68)+' Z" fill="'+th.thatch+'" stroke="'+OUT+'" stroke-width="2.5" stroke-linejoin="round"/>';
  for(var t=-3;t<=3;t++) s+='<path d="M'+(x+t*5)+' '+(b-118)+' L'+(x+t*20)+' '+(b-70)+'" stroke="#a87a2c" stroke-width="1.4"/>';
  if(!h.digester) s+='<rect x="'+(x+30)+'" y="'+(b-114)+'" width="10" height="20" fill="#8d6e63" stroke="'+OUT+'" stroke-width="1.5"/>'+smoke(x+35,b-116);
  s+='<rect x="'+(x-14)+'" y="'+(b-48)+'" width="28" height="48" rx="12" fill="#8d6e63" stroke="'+OUT+'" stroke-width="2"/><circle cx="'+(x+8)+'" cy="'+(b-23)+'" r="2" fill="#ffca28"/>';
  s+='<rect x="'+(x+21)+'" y="'+(b-58)+'" width="28" height="25" rx="4" fill="#fff8e1" stroke="'+OUT+'" stroke-width="2"/>';
  s+='<text x="'+(x+35)+'" y="'+(b-39)+'" text-anchor="middle" font-size="16">'+h.emoji+'</text>';
  s+='<rect x="'+(x-50)+'" y="'+(b-56)+'" width="24" height="20" rx="3" fill="#4fc3f7" stroke="'+OUT+'" stroke-width="2"/>';
  s+='<rect x="'+(x-53)+'" y="'+(b-37)+'" width="30" height="6" rx="2" fill="#8d6e63" stroke="'+OUT+'" stroke-width="1.2"/>';
  s+='<circle cx="'+(x-47)+'" cy="'+(b-40)+'" r="3" fill="#ec407a"/><circle cx="'+(x-38)+'" cy="'+(b-41)+'" r="3" fill="#ffee58"/><circle cx="'+(x-30)+'" cy="'+(b-40)+'" r="3" fill="#ec407a"/>';
  // name board
  var nw=Math.max(60,h.name.length*5.4+14);
  s+='<rect x="'+(x-nw/2)+'" y="'+(b-72)+'" width="'+nw+'" height="15" rx="4" fill="#fffde7" stroke="'+OUT+'" stroke-width="1.5"/>';
  s+='<text x="'+x+'" y="'+(b-61)+'" text-anchor="middle" font-size="9" font-weight="800" fill="#4e342e">'+h.name+'</text>';
  // digester bag, gently "breathing"
  if(h.digester){
    var d1='M'+(x+64)+' '+b+' A30 17 0 0 1 '+(x+124)+' '+b+' Z', d2='M'+(x+64)+' '+b+' A30 21 0 0 1 '+(x+124)+' '+b+' Z';
    s+='<path d="M'+(x+94)+' '+(b-17)+' Q'+(x+94)+' '+(b-40)+' '+(x+58)+' '+(b-40)+'" stroke="#78909c" stroke-width="3" fill="none"/>';
    s+='<path d="'+d1+'" fill="'+bagCol+'" stroke="'+OUT+'" stroke-width="2.5"><animate attributeName="d" values="'+d1+';'+d2+';'+d1+'" dur="3s" repeatCount="indefinite"/></path>';
    s+='<text x="'+(x+94)+'" y="'+(b-4)+'" text-anchor="middle" font-size="7" font-weight="800" fill="#004d40">BIOGAS</text>';
  }
  if(h.garden)s+=gardenEl(h,x,b);
  if(h.hen)s+='<g transform="translate('+(x-66)+','+(b+12)+')">'+chickenSVG('0.6','#fff')+'</g>';
  s+=equipEl(h,x,b);
  if(h.callKey)s+=bounce('<text x="'+(x-62)+'" y="'+(b-92)+'" font-size="18">📞</text>',4,0.5);
  // status badges above the roof
  var bx=x, by=b-136, badges=[];
  if(h.trained) badges.push('🎓');
  if(h.smartMeter) badges.push('📡');
  if(badges.length) s+='<text x="'+(bx-30)+'" y="'+(by+4)+'" text-anchor="middle" font-size="12">'+badges.join('')+'</text>';
  if(h.financing==='payg') s+=pill(bx+24,by,'PAYG','#bbdefb','#0d47a1');
  else if(h.financing==='loan'&&h.loanWeeksLeft>0) s+=pill(bx+24,by,'LOAN','#ffe0b2','#bf360c');
  if(h.issues.length) s+=bounce('<circle cx="'+(x+60)+'" cy="'+(b-100)+'" r="10" fill="#e53935" stroke="'+OUT+'" stroke-width="2"/><text x="'+(x+60)+'" y="'+(b-95)+'" text-anchor="middle" font-size="13" font-weight="900" fill="white">!</text>',5,0.6);
  // "visit" marker, shown when you are standing close
  s+='<g id="bgn-'+h.id+'" style="display:none;">'+bounce(pill(x,b-150,'▼ Click to visit','#ffeb3b','#4e342e'),5,0.7)+'</g>';
  s+='</g>';
  return s;
}

function workshopEl(x){
  var b=HB;
  return '<g>'
    +'<rect x="'+(x-62)+'" y="'+(b-64)+'" width="124" height="64" rx="4" fill="#90a4ae" stroke="'+OUT+'" stroke-width="2.5"/>'
    +'<path d="M'+(x-72)+' '+(b-62)+' L'+(x-60)+' '+(b-92)+' L'+(x+60)+' '+(b-92)+' L'+(x+72)+' '+(b-62)+' Z" fill="#cfd8dc" stroke="'+OUT+'" stroke-width="2.5" stroke-linejoin="round"/>'
    +[-48,-32,-16,0,16,32,48].map(function(d){return '<line x1="'+(x+d)+'" y1="'+(b-90)+'" x2="'+(x+d*1.15)+'" y2="'+(b-64)+'" stroke="#90a4ae" stroke-width="1.5"/>';}).join('')
    +'<rect x="'+(x-50)+'" y="'+(b-86)+'" width="100" height="18" rx="4" fill="#2e7d32" stroke="'+OUT+'" stroke-width="1.5"/>'
    +'<text x="'+x+'" y="'+(b-73)+'" text-anchor="middle" font-size="9.5" font-weight="900" fill="white">⚡ YOUR WORKSHOP</text>'
    +'<rect x="'+(x-46)+'" y="'+(b-50)+'" width="40" height="50" fill="#546e7a" stroke="'+OUT+'" stroke-width="2"/>'
    +'<ellipse cx="'+(x+22)+'" cy="'+(b-10)+'" rx="22" ry="10" fill="#4db6ac" stroke="'+OUT+'" stroke-width="2"/>'
    +'<ellipse cx="'+(x+22)+'" cy="'+(b-26)+'" rx="18" ry="8" fill="#80cbc4" stroke="'+OUT+'" stroke-width="2"/>'
    +'<text x="'+(x+22)+'" y="'+(b-38)+'" text-anchor="middle" font-size="12">🔧</text>'
    +'</g>';
}
function signpost(x,txt,sub){
  var b=HB+4,w=Math.max(70,txt.length*6.2+16);
  return '<g><rect x="'+(x-3)+'" y="'+(b-48)+'" width="6" height="48" fill="#8d6e63" stroke="'+OUT+'" stroke-width="1.5"/>'
    +'<rect x="'+(x-w/2)+'" y="'+(b-62)+'" width="'+w+'" height="'+(sub?28:18)+'" rx="4" fill="#ffe082" stroke="'+OUT+'" stroke-width="2"/>'
    +'<text x="'+x+'" y="'+(b-49)+'" text-anchor="middle" font-size="10" font-weight="900" fill="#4e342e">'+txt+'</text>'
    +(sub?'<text x="'+x+'" y="'+(b-38)+'" text-anchor="middle" font-size="8" fill="#6d4c41">'+sub+'</text>':'')+'</g>';
}

function drawMap(){
  var th=THEMES[G.village]||THEMES[0];
  var r=rng(7+G.village*31);
  G.hh.forEach(function(h,i){h.x=houseX(i);});
  var vname=VILLAGES[G.village].name.split('— ')[1]||VILLAGES[G.village].name;
  var next=VILLAGES[G.village+1];
  var s='<defs><linearGradient id="bgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+th.sky[0]+'"/><stop offset="1" stop-color="'+th.sky[1]+'"/></linearGradient></defs>';
  s+='<rect width="'+VW+'" height="'+VH+'" fill="url(#bgsky)"/>';
  // sun with turning rays
  s+='<g id="bg-sun" transform="translate('+(VW-80)+',50)"><g>';
  for(var a=0;a<12;a++) s+='<rect x="-2.5" y="-46" width="5" height="13" rx="2.5" fill="'+th.sun+'" transform="rotate('+(a*30)+')"/>';
  s+='<animateTransform attributeName="transform" type="rotate" values="0;360" dur="24s" repeatCount="indefinite"/></g>'
    +'<circle r="26" fill="'+th.sun+'" stroke="#f9a825" stroke-width="2.5"/><circle cx="-8" cy="-4" r="2.5" fill="#5d4037"/><circle cx="8" cy="-4" r="2.5" fill="#5d4037"/><path d="M-8 6 q8 7 16 0" stroke="#5d4037" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>';
  s+='<g id="bg-clouds">'+[0,1,2,3].map(cloudSVG).join('')+'</g>';
  s+='<g id="bg-birds">'+[0,1,2].map(function(i){return '<g id="bgb-'+i+'"><path d="M-8 0 Q-4 -5 0 0 Q4 -5 8 0" stroke="#37474f" stroke-width="2" fill="none" stroke-linecap="round"><animate attributeName="d" values="M-8 0 Q-4 -5 0 0 Q4 -5 8 0;M-8 -3 Q-4 2 0 0 Q4 2 8 -3;M-8 0 Q-4 -5 0 0 Q4 -5 8 0" dur="0.5s" begin="'+(i*0.17).toFixed(2)+'s" repeatCount="indefinite"/></path></g>';}).join('')+'</g>';
  // far + mid hills (parallax)
  var far='',mid='';
  for(var hx=-60;hx<1300;hx+=170) far+='<ellipse cx="'+hx+'" cy="168" rx="130" ry="'+(42+r()*26)+'" fill="'+th.far+'"/>';
  for(var mx=-40;mx<1600;mx+=210){mid+='<ellipse cx="'+mx+'" cy="176" rx="150" ry="'+(30+r()*20)+'" fill="'+th.mid+'"/>';if(r()>0.4)mid+='<g opacity="0.55">'+acacia(mx+40,160,0.45)+'</g>';}
  s+='<g id="bg-far">'+far+'</g><g id="bg-mid">'+mid+'</g>';
  // world
  var w='';
  w+='<rect x="0" y="150" width="'+WORLD_W+'" height="50" fill="'+th.grass+'"/>';
  for(var gx=6;gx<WORLD_W;gx+=22+Math.floor(r()*20)){var gy=158+r()*30;w+='<path d="M'+gx+' '+gy+' l-3 -7 M'+gx+' '+gy+' l0 -9 M'+gx+' '+gy+' l3 -7" stroke="'+th.grassDk+'" stroke-width="1.6" stroke-linecap="round"/>';if(r()>0.7)w+='<circle cx="'+(gx+6)+'" cy="'+(gy-3)+'" r="2.4" fill="'+(r()>0.5?'#fff176':'#f48fb1')+'"/>';}
  [[95,'a',1],[318,'r',0.9],[612,'a',1.1],[905,'r',1],[1205,'a',0.95],[1515,'r',1.05],[1790,'a',1]].forEach(function(t){w+=t[1]==='a'?acacia(t[0],HB-30,t[2]):roundTree(t[0],HB-30,t[2]);});
  w+='<g class="bg-ws" style="cursor:pointer;">'+workshopEl(190)+(G.me&&G.me.henWs?'<g transform="translate(262,'+(HB+8)+')">'+chickenSVG('0.4','#fff')+'</g>':'')
    +'<g id="bgn-ws" style="display:none;">'+bounce(pill(190,HB-104,'▼ Click: your workshop','#ffeb3b','#4e342e'),5,0.7)+'</g></g>';
  w+=signpost(60,vname,'Village '+(G.village+1)+' of 3');
  w+=signpost(WORLD_W-60,next?'→ '+(next.name.split('— ')[1]||next.name):'End of the road',next?'Locked: keep customers happy':'');
  w+=G.hh.map(function(h,i){return houseEl(h,th,i);}).join('');
  // chickens pecking round the yards
  for(var c=0;c<6;c++){var cx=330+c*270+r()*40;w+='<g transform="translate('+cx.toFixed(0)+','+(HB+8)+')">'+chickenSVG((r()*2).toFixed(1),r()>0.5?'#fff':'#ffb74d')+'</g>';}
  for(var bb=0;bb<9;bb++)w+=bush(80+bb*215+r()*50,HB+12,r()>0.5?th.grassDk:'#8bc34a');
  // road
  w+='<rect x="0" y="196" width="'+WORLD_W+'" height="64" fill="'+th.road+'"/>';
  w+='<rect x="0" y="196" width="'+WORLD_W+'" height="4" fill="'+th.roadDk+'"/>';
  for(var px=10;px<WORLD_W;px+=30+r()*40) w+='<ellipse cx="'+px.toFixed(0)+'" cy="'+(208+r()*46).toFixed(0)+'" rx="'+(2+r()*3).toFixed(1)+'" ry="1.6" fill="'+th.roadDk+'"/>';
  // villagers
  var VL=VILLAGERS[G.village]||[],si=0;
  function vEl(v,i,anim){
    var top=v.look.carry?-110:-96;
    return '<g id="bgw-'+i+'" class="bg-villager" data-v="'+i+'" style="cursor:pointer;"><g id="bgw-'+i+'-f">'+personSVG(v,null,anim,(i*0.2))+'</g>'
      +'<g id="bgw-'+i+'-say" style="display:none;"><rect x="-34" y="'+top+'" width="68" height="20" rx="10" fill="white" stroke="'+OUT+'" stroke-width="1.5"/><path d="M-4 '+(top+19)+' l4 7 l4 -7z" fill="white" stroke="'+OUT+'" stroke-width="1.2"/><text x="0" y="'+(top+14)+'" text-anchor="middle" font-size="10" font-weight="800" fill="#4e342e">💬 Jambo!</text></g>'
      +'</g>';
  }
  VL.forEach(function(v,i){if(v.stall){v._sx=STALL_X[si++%STALL_X.length];w+=stallEl(v._sx,v.stall,vEl(v,i,false));}});
  w+=signpost((STALL_X[0]+STALL_X[1])/2,'🧺 SOKO','Market');
  w+=fieldsEl();
  w+=signpost(2660,'🌾 SHAMBA','Fields');
  VL.forEach(function(v,i){if(v.field){v._sx=v.fx;w+='<g transform="translate(0,-4)">'+vEl(v,i,false)+'</g>';}});
  w+='<g class="bg-mentor" style="cursor:pointer;" transform="translate('+MENTOR_X+','+(WLANE+4)+')"><g transform="scale(-1,1)">'+personSVG(MENTOR,null,false)+'</g>'+bounce(pill(0,-82,G.started?'💡 Mama Zuri':'👋 Mama Zuri','#fff59d','#4e342e'),3,1.2)+'</g>';
  w+='<g id="bg-props">'+(G.props||[]).map(propSVG).join('')+'</g>';
  w+='<g id="bg-walkers">'+VL.map(function(v,i){return v.stall?'':vEl(v,i,true);}).join('')+'</g>';
  w+='<g id="bg-dog">'+petSVG(ME.pet)+'</g>';
  w+='<g id="bg-hen" style="display:none;"><g id="bg-henf">'+chickenSVG('0','#fff')+'</g></g>';
  w+='<g id="bg-pl"><g id="bg-plf">'+personSVG({look:myLook()},{l1:'pl-l1',l2:'pl-l2',a1:'pl-a1',a2:'pl-a2',badge:G.me&&G.me.outfit!=='work'?0:1},false)+'</g>'
    +'<g transform="translate(0,-84)">'+pill(0,0,'YOU','#ff7043','#fff')+'</g></g>';
  w+='<g id="bg-fx"></g>';
  s+='<g id="bg-world">'+w+'</g>';
  s+='<rect id="bg-dusk" width="'+VW+'" height="'+VH+'" fill="#6d2c00" opacity="0" style="pointer-events:none;"/>';
  var svg=document.getElementById('bg-svg');
  svg.innerHTML=s;
  // clicks
  svg.querySelectorAll('.bg-house').forEach(function(el){el.addEventListener('click',function(e){e.stopPropagation();bgHouseClick(el.getAttribute('data-h'));});});
  svg.querySelectorAll('.bg-villager').forEach(function(el){el.addEventListener('click',function(e){e.stopPropagation();bgVillagerClick(+el.getAttribute('data-v'));});});
  svg.querySelectorAll('.bg-mentor').forEach(function(el){el.addEventListener('click',function(e){e.stopPropagation();bgMentor();});});
  svg.querySelectorAll('.bg-ws').forEach(function(el){el.addEventListener('click',function(e){e.stopPropagation();bgWorkshop();});});
  // (re)create ambient state once per village
  if(!WALKERS.length||WALKERS.village!==G.village){
    var wk=0;
    WALKERS=(VILLAGERS[G.village]||[]).map(function(v,i){
      if(v.stall)return {x:v._sx,y:HB+8,fixed:true,dir:-1,pause:0,wave:0};
      if(v.field)return {x:v._sx,y:HB+6,fixed:true,dir:-1,pause:0,wave:0};
      return {x:380+(wk++)*270+r()*80,y:WLANE,dir:i%2?-1:1,speed:26+r()*20,pause:0,wave:0};});
    WALKERS.village=G.village;
    CLOUDS=[0,1,2,3].map(function(i){return {x:i*210+r()*80,y:28+r()*45,s:6+r()*8};});
    BIRDS=[0,1,2].map(function(i){return {x:-60-i*28,y:62+i*9};});
  }
  renderFrame();
}

// ─── movement & camera ───
function nearestHouse(){
  var best=null,bd=1e9;
  G.hh.forEach(function(h){var d=Math.abs(h.x-P.x);if(d<bd){bd=d;best=h;}});
  return bd<=NEAR?best:null;
}
function nearestVillager(){
  var best=-1,bd=1e9;
  WALKERS.forEach(function(w,i){var d=Math.abs(w.x-P.x);if(d<bd){bd=d;best=i;}});
  return bd<=46?best:-1;
}
function setT(id,t){var e=document.getElementById(id);if(e)e.setAttribute('transform',t);}
function show(id,on){var e=document.getElementById(id);if(e)e.style.display=on?'':'none';}

function renderFrame(){
  CAM=Math.max(0,Math.min(WORLD_W-VW,P.x-VW/2));
  var zn=P.x<2060?'🏘️ Mtaa · Village street':P.x<2630?'🧺 Soko · Market':'🌾 Shamba · Fields';
  if(zn!==renderFrame._z){renderFrame._z=zn;var zl=document.getElementById('bg-zone');if(zl)zl.textContent=zn;}
  // the sun crosses the sky as the week's clock runs down
  var frac=(G&&G.started&&timerIv)?Math.max(0,Math.min(1,1-timerSecs/C.TIMER_SECS)):0.2;
  setT('bg-sun','translate('+(50+frac*(VW-100)).toFixed(1)+','+(100-Math.sin(Math.PI*frac)*62).toFixed(1)+')');
  var dk=document.getElementById('bg-dusk');if(dk)dk.setAttribute('opacity',Math.max(0,(frac-0.7)/0.3*0.32).toFixed(3));
  setT('bg-world','translate('+(-CAM).toFixed(1)+',0)');
  setT('bg-far','translate('+(-CAM*0.2).toFixed(1)+',0)');
  setT('bg-mid','translate('+(-CAM*0.45).toFixed(1)+',0)');
  CLOUDS.forEach(function(c,i){var x=((c.x-CAM*0.08)%(VW+160)+VW+160)%(VW+160)-80;setT('bgc-'+i,'translate('+x.toFixed(1)+','+c.y.toFixed(1)+')');});
  BIRDS.forEach(function(b,i){setT('bgb-'+i,'translate('+b.x.toFixed(1)+','+(b.y+Math.sin(b.x/30)*4).toFixed(1)+')');});
  // player
  var sw=P.moving?Math.sin(P.phase)*26:0, bob=P.moving?Math.abs(Math.sin(P.phase))*-2:0;
  setT('bg-pl','translate('+P.x.toFixed(1)+','+(LANE+bob).toFixed(1)+')');
  setT('bg-plf','scale('+P.dir+',1)');
  setT('pl-l1','rotate('+sw.toFixed(1)+' 0 -22)');setT('pl-l2','rotate('+(-sw).toFixed(1)+' 0 -22)');
  setT('pl-a1','rotate('+(-sw).toFixed(1)+' 0 -43)');setT('pl-a2','rotate('+sw.toFixed(1)+' 0 -43)');
  // dog
  var dsw=Math.abs(DOG.x-DOG.tx||0)>2?Math.abs(Math.sin(DOG.phase))*-2.5:0;
  setT('bg-dog','translate('+DOG.x.toFixed(1)+','+(LANE+6+dsw).toFixed(1)+')');
  setT('bg-dogf','scale('+DOG.dir+',1)');
  // villagers
  WALKERS.forEach(function(w,i){
    setT('bgw-'+i,'translate('+w.x.toFixed(1)+','+w.y+')');
    setT('bgw-'+i+'-f','scale('+w.dir+',1)');
    show('bgw-'+i+'-say',w.wave>0&&talkV!==i);
  });
  // "click to visit" markers
  var nh=nearestHouse();
  G.hh.forEach(function(h){show('bgn-'+h.id,nh&&nh.id===h.id&&G.at!==h.id);});
  extraRender();
}

function step(t){
  var dt=Math.min(0.05,(t-(lastT||t))/1000);lastT=t;
  extraStep(dt);
  var mv=0,manual=false;
  if(KEYS.l)mv-=1;if(KEYS.r)mv+=1;
  if(mv){manual=true;P.target=null;P.cb=null;P.follow=-1;}
  else if(P.follow>=0&&WALKERS[P.follow]){P.target=WALKERS[P.follow].x-28*(WALKERS[P.follow].x>P.x?1:-1);}
  if(!mv&&P.target!==null){
    var d=P.target-P.x;
    if(Math.abs(d)<5){P.target=null;P.follow=-1;var cb=P.cb;P.cb=null;if(cb)cb();}
    else mv=d>0?1:-1;
  }
  P.moving=!!mv;
  if(mv){
    P.x=Math.max(30,Math.min(WORLD_W-30,P.x+mv*SPEED*speedMul()*dt));P.dir=mv;P.phase+=dt*11;
    if(!hintGone){hintGone=true;var hn=document.getElementById('bg-hint');if(hn)hn.style.opacity='0';}
  }
  // walking away ends a conversation
  if(manual&&G.at){var h=G.hh.find(function(x){return x.id===G.at;});if(h&&Math.abs(h.x-P.x)>150)bgLeave();}
  if(manual&&talkV>=0&&WALKERS[talkV]&&Math.abs(WALKERS[talkV].x-P.x)>150)bgLeave();
  // dog trots after you
  DOG.tx=P.x-34*P.dir;
  var dd=DOG.tx-DOG.x;
  if(Math.abs(dd)>3){DOG.x+=Math.sign(dd)*Math.min(Math.abs(dd),(SPEED+30)*dt);DOG.dir=dd>0?1:-1;DOG.phase+=dt*14;}
  // villagers stroll, stop to chat, wave when you pass
  WALKERS.forEach(function(w,i){
    if(walkerSpecial(w,i,dt))return;
    var close=Math.abs(w.x-P.x)<70;
    if(talkV===i||(close&&!P.moving)){w.dir=P.x>w.x?1:-1;}
    else if(w.fixed){}
    else if(w.pause>0){w.pause-=dt;}
    else{
      w.x+=w.dir*w.speed*dt;
      if(w.x<330){w.x=330;w.dir=1;w.pause=1+Math.random()*2;}
      if(w.x>WORLD_W-120){w.x=WORLD_W-120;w.dir=-1;w.pause=1+Math.random()*2;}
      if(Math.random()<dt*0.08)w.pause=1.5+Math.random()*2.5;
    }
    if(close&&w.wave<=0&&!w.waved){w.wave=2.2;w.waved=true;}
    if(!close)w.waved=false;
    if(w.wave>0)w.wave-=dt;
    // freeze leg animation while standing
    var g=document.getElementById('bgw-'+i);
    if(g){var paused=talkV===i||(close&&!P.moving)||w.pause>0;if(g._p!==paused){g._p=paused;g.querySelectorAll('[id$="-f"] animateTransform').forEach(function(a){if(!a._v)a._v=a.getAttribute('values');a.setAttribute('values',paused?a._v.split(';')[0].replace(/^-?[0-9.]+/,'0'):a._v);});}}
  });
  CLOUDS.forEach(function(c){c.x+=c.s*dt;});
  BIRDS.forEach(function(b){b.x+=55*dt;if(b.x>VW+80)b.x=-80-Math.random()*400;});
  renderFrame();
  requestAnimationFrame(step);
}

function walkTo(x,cb){P.follow=-1;P.target=Math.max(30,Math.min(WORLD_W-30,x));P.cb=cb||null;}
function placeAt(x){P.x=x;P.target=null;P.cb=null;P.follow=-1;DOG.x=x-34;HEN.x=x-64;if(HEN.mode==='loose')HEN.mode='follow';renderFrame();}
function moveTo(x){walkTo(x);}

window.bgHouseClick=function(id){
  var h=G.hh.find(function(x){return x.id===id;});if(!h)return;
  focusScene();
  if(Math.abs(h.x-P.x)<=NEAR)bgVisit(id);
  else walkTo(h.x,function(){bgVisit(id);});
};
window.bgVillagerClick=function(i){
  focusScene();
  if(!WALKERS[i])return;
  if(Math.abs(WALKERS[i].x-P.x)<=60)bgTalk(i,'start');
  else{P.follow=i;P.target=WALKERS[i].x;P.cb=function(){bgTalk(i,'start');};}
};
function interactNearest(){
  var v=nearestVillager();
  if(v>=0){bgTalk(v,'start');return;}
  var h=nearestHouse();
  if(h)bgVisit(h.id);
  else if(Math.abs(P.x-190)<70)bgWorkshop();
}
function focusScene(){var sc=document.getElementById('bg-scene');if(sc&&document.activeElement!==sc)try{sc.focus({preventScroll:true});}catch(e){}}

// ─── villager conversations ───
function villageNews(){
  var issue=G.hh.find(function(h){return h.digester&&h.issues.length;});
  if(issue)return 'Have you heard? Something is wrong with <b>'+issue.name+'</b>\'s digester. You should go and see them soon, before they get upset!';
  var happy=G.hh.filter(function(h){return h.digester&&h.sat>=75;});
  if(happy.length)return 'Everyone is talking about <b>'+happy[0].name+'</b>. They cook with no smoke now, and their crops love the bio-slurry! People are starting to ask about you.';
  var cand=G.hh.filter(function(h){return !h.digester;}).sort(function(a,b){return b.cows-a.cows;})[0];
  if(cand)return '<b>'+cand.name+'</b> keeps '+cand.cows+' cow'+(cand.cows===1?'':'s')+' and spends hours every day collecting firewood. I think they would be very interested in biogas.';
  return 'Every house in the village has biogas now. You have done something special here!';
}
function leadName(){
  var c=G.hh.filter(function(h){return !h.digester;}).sort(function(a,b){return b.cows-a.cows;})[0];
  return c?c.name:'your customers';
}
function vNode(v,i,node){
  var kid=v.kind==='kid';
  var opts=[
    {label:'👋 Hello! How\'s your day going?',cls:'dlg-neutral',fn:'bgTalk('+i+',"hello")'},
    {label:'🔥 Have you ever thought about getting a biogas digester?',fn:'bgTalk('+i+',"buy")'},
    {label:'📰 What\'s the news in the village?',cls:'dlg-neutral',fn:'bgTalk('+i+',"news")'},
    {label:'👋 Nice to meet you. See you around!',cls:'dlg-neutral',fn:'bgLeave()'}
  ];
  var t={
    start:{text:v.hello,opts:opts},
    menu:{text:kid?'What else? What else?':'Anything else, my friend?',opts:opts},
    hello:{text:v.day||'Very well, thank you!',opts:opts},
    news:{text:villageNews(),opts:opts}
  };
  if(v.kind==='nocows'){
    t.buy={text:'I would love one, but I don\'t have any cows yet. What would I feed it?',opts:[
      {label:'You could collect dung from neighbours, or use food waste',fn:'bgTalk('+i+',"nocows2")'},
      {label:'Fair point. No feedstock, no gas!',fn:'bgTalk('+i+',"nocows3")'}]};
    t.nocows2={text:'Carry buckets from other farms every single day? Hmm… that is hard work. If I miss days, the gas stops, yes? Maybe one day, when I buy a cow.',opts:opts};
    t.nocows3={text:'Exactly! Go and talk to the families with cows. They have the dung, and they are the ones who need you.',opts:opts};
  } else if(v.kind==='later'){
    t.buy={text:'I have '+v.cows+' cows, so plenty of dung! But I cannot pay hundreds of dollars all at once.',opts:[
      {label:'💬 We offer pay-as-you-go: small weekly payments while it works.',say:'We offer pay-as-you-go: small weekly payments while it works.',fn:'bgTalk('+i+',"later2")'},
      {label:'💬 You could take a loan and pay it back weekly.',say:'You could take a loan and pay it back weekly.',fn:'bgTalk('+i+',"later2")'},
      {label:'💬 Sorry, it\'s cash only.',say:'Sorry, it\'s cash only.',fn:'bgTalk('+i+',"later3")'}]};
    t.later2={text:'Weekly payments? That I could manage! But first I want to see one working. Make your customers happy and I will tell everyone about you.',opts:opts};
    t.later3={text:'Then I am sorry, it is not for me. Most families here cannot find that much money at once, you know.',opts:opts};
  } else if(v.kind==='gossip'){
    t.buy={text:'Me? Ha! I am too old to be feeding a digester every morning. But I hear everything that goes on…',opts:[{label:'📰 What are people saying?',fn:'bgTalk('+i+',"news")'}]};
  } else if(kid){
    t.buy={text:'I can\'t buy a digester, I\'m only little! But my family has cows… go and ask the grown-ups in <b>'+leadName()+'</b>\'s house!',opts:opts};
  } else {
    t.buy={text:(v.buy||'Maybe one day!').replace('{lead}','<b>'+leadName()+'</b>'),opts:opts};
  }
  return t[node]||t.start;
}
window.bgTalk=function(i,node){
  var v=(VILLAGERS[G.village]||[])[i];if(!v)return;
  if(talkV!==i)G.chat=[];
  G.at=null;talkV=i;
  var tid='v:'+i,t=tgt(tid),n=vNode(v,i,node);
  if(node==='start'){var oc=outfitSay(v,vstOf(i));if(oc)chatPush('them',oc);}
  if(n.text)chatPush('them',n.text);
  chatRender(t,n.opts);
  if(node==='start'&&v.ch&&!t.store[v.ch])chAsk(tid,v.ch,'menu',kidOr(v,'Ooh, are you the biogas person? I have a question! ','Ah, you\'re the biogas expert! Tell me something… '));
};
function kidOr(v,a,b){return v.kind==='kid'?a:v.kind==='prank'?'':b;}

// ─── input ───
function gameVisible(){var r=document.getElementById('bg-root');if(!r)return false;var b=r.getBoundingClientRect();return b.bottom>0&&b.top<(window.innerHeight||800);}
document.addEventListener('keydown',function(e){
  var tg=e.target&&e.target.tagName;
  if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
  if(!gameVisible())return;
  var k=e.key;
  if(k==='ArrowLeft'||k==='a'||k==='A'){KEYS.l=true;e.preventDefault();}
  else if(k==='ArrowRight'||k==='d'||k==='D'){KEYS.r=true;e.preventDefault();}
  else if((k==='Enter'||k===' '||k==='ArrowUp')&&tg!=='BUTTON'){interactNearest();e.preventDefault();}
});
document.addEventListener('keyup',function(e){
  var k=e.key;
  if(k==='ArrowLeft'||k==='a'||k==='A')KEYS.l=false;
  if(k==='ArrowRight'||k==='d'||k==='D')KEYS.r=false;
});
window.addEventListener('blur',function(){KEYS.l=KEYS.r=false;});
function holdBtn(id,key){
  var b=document.getElementById(id);if(!b)return;
  var on=function(e){e.preventDefault();KEYS[key]=true;focusScene();},off=function(){KEYS[key]=false;};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);
}
holdBtn('bg-left','l');holdBtn('bg-right','r');
document.getElementById('bg-scene').addEventListener('pointerdown',function(){focusScene();});
requestAnimationFrame(step);

// ═══════════════════════ CHALLENGES: people test your advice ═══════════════════
// s = course session. q = what they ask you. opts = what you could say back.
// ok:true is good advice. Bad advice shows a fast-forward of what really happens.
var SN={1:'Principles',2:'Sizing',3:'Siting',4:'Safety',5:'Digestate',6:'Productive use',7:'Building',8:'Business'};
var CH={
  // ── before installation ──
  well:{s:3,q:'Let\'s put the digester right next to our well. It\'s the flattest spot in the whole yard!',lesson:'Keep a digester at least 10 m from wells, springs and rivers.',opts:[
    {say:'Good thinking. Flat ground makes it easy to build.',ff:'⏩ Rainy season…',scene:'🌧️💧🤢',bad:'Slurry seeps through the wet soil and into the well. The whole family gets stomach bugs, and the village blames your digester.'},
    {say:'It needs to be at least 10 metres from the well, or slurry could get into your drinking water. How about behind the cow pen?',ok:true,reply:'Behind the pen? Even better, then the dung doesn\'t have far to travel!'}]},
  far:{s:3,q:'My cows graze in the far field, about 200 metres away. Shall we build the digester out there?',lesson:'Build close to the house and the animal pen, so feeding and cooking are easy every day.',opts:[
    {say:'Yes, right next to the cows makes sense.',ff:'⏩ Three weeks later…',scene:'🪣🥵🚶‍♀️',bad:'Carrying buckets of dung 200 m every morning is exhausting, and the gas pipe to the kitchen is long and leaky. They start skipping days, and the gas fades away.'},
    {say:'Too far! You\'d carry dung and pipe gas a long way. Let\'s build it close to both the house and the pen.',ok:true,reply:'True. My back would never forgive me! Near the house it is.'}]},
  tree:{s:3,q:'The big mango tree gives lovely shade. Let\'s build the digester right underneath it!',lesson:'Keep at least 5 m from tree crowns: roots damage the bag, and the sun keeps the digester warm.',opts:[
    {say:'Shade sounds nice. Under the tree it goes!',ff:'⏩ One year later…',scene:'🌳🫧😱',bad:'Mango roots push through the soil and puncture the bag. Gas hisses out, and the shade keeps the digester cold, so it makes less gas anyway.'},
    {say:'Tree roots can puncture the bag, and the digester likes the sun\'s warmth. Let\'s keep it at least 5 metres from the tree.',ok:true,reply:'Sunshine for the digester, shade for me. Deal!'}]},
  water:{s:2,q:'Our water point is a long walk away. Can I just put the dung in without mixing in water?',lesson:'Mix dung 1:1 with water so it flows. Rinse water or cow urine can help save clean water.',opts:[
    {say:'Sure, dry dung works fine.',ff:'⏩ Two weeks later…',scene:'🧱🚫🔧',bad:'The dry dung sets like cement in the inlet pipe. Nothing flows, gas stops, and someone has to dig it out by hand. Yuck.'},
    {say:'It has to be mixed about 1:1 with water so it flows. You can use rinse water or cow urine to save carrying clean water.',ok:true,reply:'Cow urine! I never thought of that. There\'s plenty of it.'}]},
  pit:{s:7,q:'My cousin is digging the pit. He says roughly the right shape is fine. Does the depth really matter?',lesson:'Dig exactly to plan: the inlet must sit higher than the outlet so slurry flows by gravity.',opts:[
    {say:'Roughly right is good enough.',ff:'⏩ First week of feeding…',scene:'⬆️💩😖',bad:'The outlet ended up higher than the inlet. Slurry backs up and pours out of the inlet onto your feet, and the bag twists in the badly shaped pit.'},
    {say:'It matters a lot! The inlet must be higher than the outlet so the slurry flows through by gravity. I\'ll mark the levels with a string line.',ok:true,reply:'A string line, eh? My cousin will be impressed.'}]},
  leaktest:{s:7,q:'Can we fill the new bag with slurry straight away? I\'m excited to start cooking!',lesson:'Inflate the bag with air and test it with soapy water before filling it.',opts:[
    {say:'Let\'s fill it straight away!',ff:'⏩ A month later…',scene:'🫧💨😞',bad:'There was a tiny leak in a seam. Now the bag is full of slurry and nobody can reach the hole. The gas never builds up.'},
    {say:'First we inflate it with air and brush soapy water over the seams. Bubbles show any leak while it\'s still easy to fix.',ok:true,reply:'Bubbles! Ha, the children will love helping with that.'}]},
  trust:{s:8,q:'My neighbour says technicians take your money and disappear. How do I know you\'ll come back?',lesson:'Good after-sales service and quick repairs build the reputation your business depends on.',opts:[
    {say:'Once it\'s installed, it\'s your job to look after it.',ff:'⏩ Word gets around…',scene:'🗣️👎📉',bad:'Your words travel from house to house. Families decide biogas is a risk, and nobody else wants to sign up.'},
    {say:'I\'ll check on you every week and fix problems fast. Happy customers are how my business grows.',ok:true,reply:'Weekly visits? Now that is a promise I can hold you to!'}]},
  // ── after installation ──
  match:{s:4,q:'If I ever smell gas in the kitchen, should I light a match to find where it\'s leaking?',lesson:'Never use a flame to find a leak. Turn the valve off, open doors and windows, get everyone out, then call the technician.',opts:[
    {say:'Yes, the flame will show you exactly where it is.',ff:'⏩ That evening…',scene:'💥🔥😵',bad:'WHOOMPH! A fireball scorches the kitchen curtains. Luckily nobody is badly hurt, this time.'},
    {say:'Never! No flames. Turn off the valve, open the doors and windows, get everyone outside and call me.',ok:true,reply:'No flames, valve off, doors open, everyone out. I\'ll teach the whole family.'}]},
  kids:{s:4,q:'The children LOVE bouncing on the gas bag. It\'s like a trampoline! That\'s fine, isn\'t it?',lesson:'Keep children and animals away from the digester. A fence protects both.',opts:[
    {say:'Ha! Let them have fun, it\'s tough.',ff:'⏩ Saturday afternoon…',scene:'🤸💥🫧',bad:'POP! The bag splits along a seam. Gas whooshes out right next to the children, and the family has no gas for cooking for a week.'},
    {say:'Please keep them off! It could tear, and the gas is dangerous. Let\'s put a little fence round it.',ok:true,reply:'A fence it is. I\'ll tell them it\'s for the cows!'}]},
  river:{s:5,q:'What should I do with the slurry that comes out of the outlet? Tip it in the river?',lesson:'Bio-slurry is a valuable fertiliser: put it on crops or compost it, never in rivers.',opts:[
    {say:'The river will wash it away, no problem.',ff:'⏩ Downstream…',scene:'🐟☠️😠',bad:'The slurry pollutes the river, fish die, and the neighbours downstream are furious. Meanwhile you\'re still paying for fertiliser at the market.'},
    {say:'That\'s free fertiliser! Spread it on your crops or add it to your compost heap.',ok:true,reply:'Free fertiliser? My maize will grow as tall as a giraffe!'}]},
  double:{s:1,q:'If I put DOUBLE the dung in every day, I\'ll get double the gas, right?',lesson:'Overfeeding shortens retention time: material leaves before it\'s fully digested. Feed the same amount every day.',opts:[
    {say:'Exactly! More in, more out.',ff:'⏩ A month later…',scene:'🌊💩🤢',bad:'Half-digested slurry gushes out of the outlet, smelling terrible, and the gas actually goes down. The microbes didn\'t have time to do their job.'},
    {say:'No. Too much pushes material out before the microbes finish with it. Stick to the same amount every day.',ok:true,reply:'Slow and steady wins the race. Like my grandmother always said!'}]},
  sawdust:{s:1,q:'My brother has sacks of free sawdust from his workshop. Can I feed it to the digester?',lesson:'Sawdust is very high in carbon (C/N 200–500). Microbes need nitrogen too, so keep the C/N ratio around 20–30.',opts:[
    {say:'Free feed? Pile it in!',ff:'⏩ Six weeks later…',scene:'🪵😴📉',bad:'The sawdust barely rots. A thick crust forms on top and gas production almost stops. The microbes are starving for nitrogen.'},
    {say:'Sawdust is far too high in carbon. The microbes would starve of nitrogen. Stick with dung, which is nicely balanced.',ok:true,reply:'So my cows make the perfect recipe. Clever cows!'}]},
  valve:{s:4,q:'Can we leave the stove valve open at night, so it\'s ready to cook in the morning?',lesson:'Always close the gas valve after cooking. Gas can leak and build up indoors.',opts:[
    {say:'Sure, saves time in the morning.',ff:'⏩ Next morning…',scene:'😮‍💨🏠⚠️',bad:'Gas leaked into the kitchen all night. The family wakes with headaches, and the bag is empty, so there\'s no gas for breakfast.'},
    {say:'Always close it after cooking. Gas can leak overnight and build up inside the house.',ok:true,reply:'Valve off every time. I\'ll put a sign by the stove.'}]},
  cold:{s:1,q:'It gets really cold here at night in the cold season. Will the digester still work?',lesson:'Microbes like it warm (30–40°C ideal). Below about 10°C gas production stops.',opts:[
    {say:'Temperature doesn\'t matter to a digester.',ff:'⏩ Cold season…',scene:'🥶📉🔥',bad:'Gas production drops by half. Cooking takes forever and the family goes back to collecting firewood.'},
    {say:'It slows down when it\'s cold. Being underground helps, and a clear plastic cover over it works like a little greenhouse.',ok:true,reply:'A greenhouse for my digester! Very fancy.'}]},
  surplus:{s:6,q:'Some afternoons we have more gas than we can use. Should we just let it go?',lesson:'Surplus gas can power productive uses: milling, pumping water, cooking food to sell.',opts:[
    {say:'Yes, just let the spare gas vent.',ff:'⏩ Over the year…',scene:'💨🌍💸',bad:'All that methane escapes into the air (20 times worse for the climate than CO₂), and so does the money it could have earned.'},
    {say:'Use it to earn money! You could run a grain mill, pump water, or cook mandazi to sell.',ok:true,reply:'Mandazi made with biogas? I\'ll be rich!'}]},
  pinhole:{s:1,q:'There\'s a teeny tiny hole in the bag. It\'s only small, so I can patch it next month, yes?',lesson:'Biogas microbes need no oxygen at all. Even a pinhole lets gas out and air in. Patch it straight away.',opts:[
    {say:'It\'s tiny, no rush.',ff:'⏩ Two weeks later…',scene:'🕳️💨📉',bad:'Gas escapes all day and air creeps in. The microbes hate oxygen, so production drops, and the kitchen smells of gas.'},
    {say:'Let\'s patch it today. Even a pinhole lets gas out and air in, and the microbes need it airtight.',ok:true,reply:'Today it is. I\'ll fetch the patch kit!'}]},
  discount:{s:8,q:'My cousin wants a digester too. Will you give me something for sending her to you?',lesson:'Referrals are the cheapest way to grow a business. Reward happy customers who recommend you.',opts:[
    {say:'No. Customers find me, not the other way round.',ff:'⏩ Next month…',scene:'🤷📵📉',bad:'Your customer\'s cousin goes to a cheaper competitor instead. So do her friends.'},
    {say:'Yes! A free check-up for every friend who signs up. Happy customers are my best advertising.',ok:true,reply:'Then I have many cousins. Get ready!'}]},
  // ── villagers ──
  smoke:{s:4,q:'Is cooking on biogas really better than firewood? A bit of smoke never hurt my grandmother!',lesson:'Wood smoke indoors damages lungs and eyes, especially for women and children. A biogas flame is clean.',opts:[
    {say:'You\'re right, a bit of smoke never hurt anyone.',ff:'⏩ Years later…',scene:'😷🏥🪵',bad:'The children keep coughing every winter. The clinic nurse says the smoky kitchen is to blame.'},
    {say:'Smoke in the kitchen harms lungs and eyes, especially for children. A biogas flame is clean, with no smoke at all.',ok:true,reply:'No smoke… and no three-hour walk for firewood? Tell me more!'}]},
  scraps:{s:1,q:'I throw away buckets of rotten fruit and peels. Could a digester run on fruit instead of dung?',lesson:'Food waste is great in small amounts mixed with dung, but on its own it turns sour (acidic) and gas stops.',opts:[
    {say:'Yes, fruit alone works perfectly!',ff:'⏩ Two weeks later…',scene:'🍌🧪😖',bad:'The digester turns sour. Gas stops completely and it smells awful. The microbes can\'t cope with only fruit.'},
    {say:'Small amounts mixed with dung are great. Chop them up! But on their own they turn the digester sour.',ok:true,reply:'So my rotten mangoes can help, just not alone. I\'ll tell my customers!'}]},
  chicken:{s:1,q:'My hens make heaps of droppings. Can I feed a digester ONLY chicken manure?',lesson:'Chicken manure is very high in nitrogen (C/N 7–10). On its own it makes ammonia that poisons the microbes. Mix it with straw or cow dung.',opts:[
    {say:'Perfect, chicken manure is the best feed there is!',ff:'⏩ A month later…',scene:'🐔☠️📉',bad:'Too much nitrogen turns into ammonia. It poisons the microbes and gas production crashes.'},
    {say:'It\'s very high in nitrogen, so on its own it poisons the microbes. Mix it with straw or cow dung to balance it.',ok:true,reply:'Balance, balance. Like carrying eggs on my head!'}]},
  onecow:{s:2,q:'If I buy ONE cow, could a digester cook all our meals?',lesson:'1 cow ≈ 6 kg of dung you can collect a day ≈ 0.24 m³ gas ≈ about 45 minutes of cooking. Size from the daily dung available.',opts:[
    {say:'One cow is plenty!',ff:'⏩ Dinner time…',scene:'🐄🔥⏱️',bad:'The gas runs out halfway through cooking breakfast. Dinner is cooked on firewood again, and you have one disappointed customer.'},
    {say:'You can collect about 6 kg of dung a day from one cow, enough for about 45 minutes of cooking. For all your meals you\'d need two or three cows.',ok:true,reply:'Three cows? Then I need to start saving!'}]},
  elder:{s:8,q:'In my day, men like you sold something shiny and vanished. Why should this village trust you?',lesson:'Trust is earned by keeping promises, fair prices and fixing problems quickly.',opts:[
    {say:'Because biogas is amazing, that\'s why.',ff:'⏩ Over chai at the market…',scene:'☕🗣️🤨',bad:'The elders aren\'t impressed by a sales pitch. "All talk," they say, and people hold off.'},
    {say:'Visit my customers and ask them yourself. I come back every week and fix problems fast.',ok:true,reply:'Hmm. Proof, not promises. I like you, young one.'}]},
  drink:{s:5,q:'The slurry looks like chocolate milkshake! Can I taste it? Pleeeease?',lesson:'Slurry contains germs: great for plants, not for people. Always wash your hands after touching it.',opts:[
    {say:'Haha, go on then!',ff:'⏩ That night…',scene:'🤢🚑😬',bad:'Tummy ache! The clinic nurse is NOT impressed with you, and neither is the child\'s mother.'},
    {say:'NO WAY! It\'s full of germs. It\'s food for plants, not people. And always wash your hands after touching it.',ok:true,reply:'Eww! OK, OK. Plant milkshake only.'}]},
  charcoal:{s:8,q:'Charcoal is cheap. Why would anyone pay all that money for biogas?',lesson:'Compare lifetime costs: a digester replaces years of fuel spending and gives free fertiliser too.',opts:[
    {say:'You\'re right, it\'s not really worth it.',ff:'⏩ Back at the market…',scene:'🤝📉😶',bad:'The charcoal seller tells everyone the biogas technician himself said it isn\'t worth it.'},
    {say:'Add up what a family spends on charcoal in a year. The digester pays for itself, and the slurry is free fertiliser.',ok:true,reply:'Hmm… don\'t tell my customers you said that!'}]}
};
CH.slurryveg={s:5,q:'If I use bio-slurry on my vegetables, will they be safe to sell and eat?',lesson:'Apply bio-slurry to the soil (or compost it first), not on leaves, and wash vegetables before eating.',opts:[
    {say:'Pour it all over the leaves just before you harvest. Extra fresh!',ff:'⏩ Market day…',scene:'🥬🤢📉',bad:'Customers get tummy bugs from unwashed spinach. Word spreads, and nobody buys from your stall for weeks.'},
    {say:'Yes, if you put it on the soil, not the leaves, and wash the vegetables. Composting it first is even safer.',ok:true,reply:'Soil not leaves, and wash everything. My cabbages will be famous!'}]};
var PRE_CH=['well','far','tree','water','pit','leaktest','trust'];
var POST_CH=['match','double','river','kids','sawdust','valve','cold','surplus','pinhole','discount'];

function recSize(h){var kg=h.cows*C.DUNG_PER_COW_KG;return SIZES.find(function(s){return s.dung>=kg;})||SIZES[SIZES.length-1];}
function sizeCh(h){
  var rec=recSize(h),kg=h.cows*C.DUNG_PER_COW_KG;
  var right={say:'With your '+h.cows+' cows you\'ll have about '+kg+' kg of dung a day. The '+rec.label+' is the right size for that.',ok:true,reply:'So the right size depends on my cows, not on showing off. That makes sense!'};
  var huge={say:'Sure! The biggest digester in the village!',ff:'⏩ Six months later…',scene:'💸🫧😩',bad:'With only '+h.cows+' cows there is nowhere near enough dung for a giant digester. They paid far more than they needed to, the extra space is wasted, and any gas they can\'t use vents as methane.'};
  var tiny={say:'Let\'s go for the smallest, cheapest one.',ff:'⏩ Dinner time…',scene:'🍲🔥⏱️',bad:'The gas runs out halfway through cooking dinner, every single night. The family goes back to firewood and feels cheated.'};
  var opts,q;
  if(h.gi%2===0){
    q='My neighbour says bigger is always better. Can I have a 30 m³ digester?';
    opts=[huge,right];
    if(rec!==SIZES[0])opts.push(tiny);
  } else {
    q='Can\'t we just get the tiniest digester? It\'s the cheapest!';
    if(rec===SIZES[0])opts=[{say:'Yes, with your '+h.cows+' cows the smallest one is exactly right.',ok:true,reply:'Cheap AND right? My lucky day!'},huge];
    else opts=[tiny,right,huge];
  }
  return {s:2,q:q,lesson:'Size the digester from the dung you have each day. Too big wastes money and vents methane; too small runs out of gas.',opts:opts};
}
function getCh(t,key){return key==='size'?sizeCh(t.h):key==='eq'?eqCh(t.h):CH[key];}

// ═══════════════════════════ CHAT (two-way conversation) ══════════════════════
var CUR={opts:[]};
function chatPush(who,html){if(!G.chat)G.chat=[];G.chat.push({who:who,html:html});if(G.chat.length>40)G.chat.shift();}
function villagerFace(v){return '<svg width="64" height="80" viewBox="-20 -80 42 56" style="display:block;">'+personSVG(v,null,false)+'</svg>';}
function tgt(tid){
  var p=tid.split(':');
  if(p[0]==='h'){
    var h=G.hh.find(function(x){return x.id===p[1];});if(!h)return null;
    return {kind:'h',h:h,name:h.name,sub:h.digester?'Customer · '+h.digester.label:'Household · '+h.cows+' cows',store:h.ch,
      face:PORTRAITS[h.id]||'<span style="font-size:2.2rem;">'+h.emoji+'</span>',back:'bgDlg("'+h.id+'","menu")'};
  }
  var i=+p[1],v=(VILLAGERS[G.village]||[])[i];if(!v)return null;
  G.vst[G.village]=G.vst[G.village]||{};
  var st=G.vst[G.village][i]=G.vst[G.village][i]||{ch:{}};
  return {kind:'v',i:i,v:v,name:v.name,sub:v.role||'Villager',store:st.ch,face:villagerFace(v),back:'bgTalk('+i+',"menu")'};
}
function chatRender(t,opts){
  CUR.opts=opts||[];
  var log=(G.chat||[]).slice(-12).map(function(m){
    if(m.who==='you')return '<div class="cb-row you"><div class="cb you">'+m.html+'</div></div>';
    if(m.who==='them')return '<div class="cb-row"><div class="cb them">'+m.html+'</div></div>';
    if(m.who==='ff')return '<div class="cb-ff">'+m.html+'</div>';
    return '<div class="cb-toast">'+m.html+'</div>';
  }).join('');
  var btns=CUR.opts.map(function(o,i){
    return '<button class="dlg-opt '+(o.cls||'dlg-ok')+'"'+(o.disabled?' disabled':'')+' onclick="bgPick('+i+')">'+o.label+'</button>';
  }).join('');
  panel('<div style="display:flex;gap:0.7rem;align-items:flex-start;">'
    +'<div style="flex-shrink:0;width:68px;text-align:center;">'
    +'<div style="background:#fff3e0;border:2px solid #3e2723;border-radius:12px;overflow:hidden;line-height:0;">'+t.face+'</div>'
    +'<div style="font-size:0.7rem;font-weight:800;color:#4e342e;margin-top:3px;line-height:1.2;">'+t.name+'</div>'
    +'<div style="font-size:0.62rem;color:#888;line-height:1.2;">'+t.sub+'</div></div>'
    +'<div style="flex:1;min-width:0;"><div class="chat-log" id="bg-chatlog">'+log+'</div>'+btns+'</div></div>');
  var el=document.getElementById('bg-chatlog');if(el)el.scrollTop=el.scrollHeight;
}
function cleanLabel(l){
  return String(l).replace(/\s*(discuss\s*)?→\s*$/,'').replace(/^["“](.*)["”]$/,'$1').replace(/^"/,'').replace(/"\s*(\(\$\d+\))?$/,'');
}
window.bgPick=function(i){
  var o=CUR.opts[i];if(!o||o.disabled||!o.fn)return;
  var isBack=/^(←\s*)?Back\b/i.test(o.label);
  if(!o.silent&&!isBack)chatPush('you',o.say||cleanLabel(o.label));
  (new Function(o.fn))();
};

// ─── asking & answering a challenge ───
function chOrder(n,seed){var a=[],r=rng(seed+11);for(var i=0;i<n;i++)a.push(i);for(i=n-1;i>0;i--){var j=Math.floor(r()*(i+1));var tmp=a[i];a[i]=a[j];a[j]=tmp;}return a;}
function chAsk(tid,key,next,intro){
  var t=tgt(tid);if(!t)return;
  var ch=getCh(t,key);
  chatPush('them',(intro||'')+ch.q);
  var seed=key.length*17+tid.length*7+(t.h?t.h.gi:t.i);
  chatRender(t,chOrder(ch.opts.length,seed).map(function(j){
    return {label:'💬 '+ch.opts[j].say,say:ch.opts[j].say,cls:'dlg-ask',fn:'bgChAns("'+tid+'","'+key+'",'+j+',"'+next+'")'};
  }));
}
function wordOfMouth(n){
  G.hh.forEach(function(h){if(h.digester)h.sat=Math.max(5,Math.min(100,h.sat+Math.round(n/2)));else h.trust=Math.max(0,Math.min(100,h.trust+n));});
}
window.bgChAns=function(tid,key,j,next){
  var t=tgt(tid);if(!t)return;
  var ch=getCh(t,key),o=ch.opts[j];
  var cont=next&&next.charAt(0)==='@'?next.slice(1):t.kind==='h'?'bgDlg("'+t.h.id+'","'+(next||'menu')+'")':t.back;
  var fk=tid+'|'+key;if(!(fk in G.first)){G.first[fk]=!!o.ok;logAns(ch,!!o.ok);}
  if(o.ok){
    var first=t.store[key]!=='bad'&&t.store[key]!=='ok';
    t.store[key]='ok';
    if(o.act)(new Function('h','t',o.act))(t.h,t);
    var newBadge=!G.know[ch.s];G.know[ch.s]=true;
    var extra='';
    if(t.kind==='h'){
      if(t.h.digester)t.h.sat=Math.min(100,t.h.sat+(first?6:3));
      else t.h.trust=Math.min(100,t.h.trust+(first?12:6));
      extra=first?' '+t.h.name.split(' ')[0]+' trusts you more.':'';
    } else {wordOfMouth(first?4:2);extra=' 🗣️ Word spreads: the village trusts you a bit more.';}
    chatPush('them',o.reply);
    chatPush('toast',(o.lucky?'🍀 <b>Phew, lucky!</b> You didn\'t check the gas first, but there was enough this time.':'🎉 <b>Great advice!</b>'+extra)+(newBadge?'<br>📚 <b>Session '+ch.s+' badge earned: '+SN[ch.s]+'!</b>':'')+'<br>💡 '+ch.lesson);
    chatRender(t,[{label:'Continue →',silent:true,cls:'dlg-ok',fn:cont}]);
  } else {
    if(!t.store[key])t.store[key]='bad';
    var hit='';
    if(t.kind==='h'){
      t.h.risk=(t.h.risk||0)+0.03;
      if(t.h.digester){t.h.sat=Math.max(5,t.h.sat-8);hit='😟 Satisfaction −8, and problems are now more likely.';}
      else {t.h.trust=Math.max(0,t.h.trust-12);hit='😟 '+t.h.name.split(' ')[0]+' trusts you less, and this digester will be more likely to have problems.';}
    } else {wordOfMouth(-4);hit='🗣️ Word spreads… people are less sure about your advice.';}
    chatPush('ff','<div class="ff-title">'+o.ff+'</div><div class="ff-scene">'+o.scene+'</div>'+o.bad
      +'<div class="ff-hit">'+hit+'</div><div class="ff-lesson">📘 <b>Session '+ch.s+' · '+SN[ch.s]+':</b> '+ch.lesson+'</div>');
    chatRender(t,[
      {label:'⏪ Rewind time: let me give better advice',silent:true,cls:'dlg-warn',fn:'bgChRewind("'+tid+'","'+key+'","'+next+'")'},
      {label:'😬 Carry on anyway',silent:true,cls:'dlg-neutral',fn:cont}]);
  }
  updateDash();
};
window.bgChRewind=function(tid,key,next){
  chatPush('toast','⏪ <i>Whirrrr… time rewinds…</i>');
  chAsk(tid,key,next,'Let me ask you again. ');
};
function pendingCh(h){
  if(h.callKey){var ck=h.callKey;h.callKey=null;if(!h.ch[ck])return ck;}
  if(!h.digester)return h.ch[h.preKey]?null:h.preKey;
  if(G.week>(h.chWeek||0)){for(var i=0;i<h.postKeys.length;i++)if(!h.ch[h.postKeys[i]])return h.postKeys[i];}
  return null;
}
window.bgPropose=function(id){
  var h=G.hh.find(function(x){return x.id===id;});if(!h)return;
  if(!h.ch.size)chAsk('h:'+id,'size','proposal','Before you show me anything… ');
  else bgDlg(id,'proposal');
};

// ═══════════════════════ PRODUCTIVE-USE EQUIPMENT (Session 6) ═══════════════════
// m3d = biogas needed per day. The brooder's 0.3 m³/hour and ~$220 price come from
// Session 6. The other gas figures are typical estimates: edit here to tune.
var EQUIP=[
  {id:'lamp',emoji:'💡',name:'Biogas lamp',m3d:0.3,cost:15,price:25,fee:1,
   use:'3 hours of light every evening (about 0.1 m³ an hour)',
   ask:'I want a biogas lamp so the children can study in the evenings. Can you sell me one?',
   ok:'lit up the evenings, so the children could do their homework',
   fail:'The lamp keeps sputtering out. The children are doing homework by torchlight again.'},
  {id:'chopper',emoji:'🌿',name:'Fodder chopper (converted to biogas)',m3d:0.5,cost:40,price:70,fee:2,
   use:'about 30 minutes of chopping a day with no petrol (a gas carburettor swap)',
   ask:'Chopping fodder by hand takes me hours, and petrol costs a fortune. Can you make my chopper run on biogas?',
   ok:'chopped the cows\' fodder with zero petrol',
   fail:'The chopper coughs and stalls halfway through. The cows go hungry and out comes the petrol can.'},
  {id:'brooder',emoji:'🐣',name:'Chicken brooder',m3d:1.2,cost:150,price:220,fee:4,
   use:'keeps day-old chicks warm: 0.3 m³ an hour for about 4 hours a day',
   ask:'I want to start raising chicks to sell! Can you sell me a chicken brooder?',
   ok:'kept 200 fluffy chicks toasty warm',
   fail:'The brooder ran out of gas in the night. The chicks got cold, and 30 of them died.'},
  {id:'dryer',emoji:'☀️',name:'Solar-biogas crop dryer',m3d:1.5,cost:600,price:900,fee:8,
   use:'dries maize and coffee in 1–2 days instead of 3–5 (sun by day, biogas at night)',
   ask:'My coffee takes five days to dry in the sun, and some always goes mouldy. Can I get one of those biogas crop dryers?',
   ok:'dried a batch of coffee to perfection',
   fail:'The dryer went cold overnight and a whole batch of coffee went mouldy. Ouch.'}
];
function eqById(id){return EQUIP.find(function(e){return e.id===id;});}
// A digester can only take so much dung: each standard size is built for a set daily dung feed (Session 2 sizing chart).
function capDung(sz){return sz.dung;}
function gasMade(h){var d=h.cows*C.DUNG_PER_COW_KG;if(h.digester)d=Math.min(d,capDung(h.digester));return +(d*C.GAS_PER_KG).toFixed(2);}
function eqUse(h){return +((h.equip||[]).reduce(function(a,id){return a+eqById(id).m3d;},0)).toFixed(2);}
function spareGas(h){return +(gasMade(h)-h.cook-eqUse(h)).toFixed(2);}
function gasLine(h){
  var sp=spareGas(h);
  return '<div class="gasbox">🔥 Makes <b>'+gasMade(h)+' m³/day</b> · 🍲 Cooking uses <b>'+h.cook+'</b>'
    +(eqUse(h)?' · 🛠️ Equipment uses <b>'+eqUse(h)+'</b>':'')
    +' → <b style="color:'+(sp>0?'#2e7d32':'#c62828')+';">'+(sp>0?sp+' m³/day spare':'no spare gas')+'</b></div>';
}
function gasFix(h){
  var sz=h.digester,i=SIZES.indexOf(sz);
  if(sz&&h.cows*C.DUNG_PER_COW_KG>capDung(sz)&&SIZES[i+1])return 'your digester is too small for all your cows\' dung. Upgrading to the '+SIZES[i+1].label+' would let you use it all';
  return 'you need more dung (more cows) to make more gas. A bigger digester alone won\'t help';
}
function eqCh(h){
  var e=eqById(h.wantEq),sp=spareGas(h),made=gasMade(h),enough=sp>=e.m3d;
  var check={say:'Let me check your gas first. You make about '+made+' m³ a day and cooking uses '+h.cook+', leaving '+Math.max(0,sp)+' m³ spare. A '+e.name.toLowerCase()+' needs '+e.m3d+' m³ a day'+(enough?', so yes, you have enough!':'. So not yet: '+gasFix(h)+'.'),ok:true,
    reply:enough?'You actually did the sums! Show me what you\'ve got.':'I\'m glad you told me BEFORE I spent my money. Let\'s see what would fit.'};
  var yes={say:'Of course! I\'ll bring one round tomorrow.'};
  if(enough){yes.ok=true;yes.lucky=true;yes.reply='Wonderful! Let\'s look at the equipment.';}
  else{yes.ff='⏩ Two weeks later…';yes.scene=e.emoji+'💨😠';yes.bad=e.fail+' They only had '+Math.max(0,sp)+' m³ of spare gas a day, but it needs '+e.m3d+'. Now they want their money back.';}
  var water={say:'Just add extra water to the digester. More water means more gas!',ff:'⏩ A week later…',scene:'💧📉🤦',bad:'The watery slurry rushes through too fast and the microbes get washed out. Gas production actually DROPS.'};
  return {s:6,q:e.ask,lesson:'Before selling equipment, do the sums: gas made − cooking = spare gas. The equipment has to fit in the spare.',opts:[yes,check,water]};
}
function shopNode(h){
  var id=h.id,opts=[],sp=spareGas(h);
  EQUIP.forEach(function(e){
    if((h.equip||[]).indexOf(e.id)>=0)return;
    var fits=sp>=e.m3d;
    opts.push({label:e.emoji+' '+e.name+' · $'+e.price+' · needs '+e.m3d+' m³/day '+(fits?'✅':'❌ (only '+Math.max(0,sp)+' spare)'),
      say:'How about a '+e.name.toLowerCase()+'?',cls:fits?'dlg-ok':'dlg-warn',fn:'bgDlg("'+id+'","eq_'+e.id+'")'});
  });
  var i=SIZES.indexOf(h.digester),nx=SIZES[i+1];
  if(nx&&h.cows*C.DUNG_PER_COW_KG>capDung(h.digester))
    opts.push({label:'⬆️ Upgrade to the '+nx.label+' · they pay $'+(nx.sell-h.digester.sell)+' over 4 weeks',say:'Your digester is too small for all your dung. Let\'s upgrade it!',cls:'dlg-ok',fn:'bgUpgrade("'+id+'")'});
  opts.push({label:'← Back',cls:'dlg-neutral',fn:'bgDlg("'+id+'","menu")'});
  return {speaker:'owner',text:'Ooh, what can you offer me?'+gasLine(h),opts:opts};
}
function eqNode(h,e){
  var id=h.id,inst=Math.ceil(e.price/5),fits=spareGas(h)>=e.m3d;
  return {speaker:'owner',text:'The '+e.name.toLowerCase()+' '+e.emoji+': '+e.use+'. It needs <b>'+e.m3d+' m³ of gas a day</b>. How would I pay for it?',
    opts:[
      h.budget>=e.price
        ?{label:'💰 Cash: they pay $'+e.price+' now (+$'+(e.price-e.cost)+' profit)',say:'You can pay $'+e.price+' now and I\'ll fit it this week.',cls:fits?'dlg-ok':'dlg-warn',fn:'bgBuyEq("'+id+'","'+e.id+'","cash")'}
        :{label:'💰 Cash: over their budget',cls:'dlg-dim',disabled:true},
      G.fund>=e.cost
        ?{label:'💳 Instalments: $'+inst+' a week for 5 weeks ($'+e.cost+' from your loan fund)',say:'You can pay $'+inst+' a week for 5 weeks.',cls:fits?'dlg-ok':'dlg-warn',fn:'bgBuyEq("'+id+'","'+e.id+'","inst")'}
        :{label:'💳 Instalments: your loan fund needs $'+e.cost,cls:'dlg-dim',disabled:true},
      {label:'← Back to the equipment',cls:'dlg-neutral',fn:'bgDlg("'+id+'","shop")'}]};
}
window.bgBuyEq=function(id,eid,mode){
  var h=G.hh.find(function(x){return x.id===id;}),e=eqById(eid);
  if(!h||!e||(mode!=='cash'&&G.fund<e.cost))return;
  if(mode==='cash'){G.capital+=e.price-e.cost;G.earned+=e.price-e.cost;}
  else{G.fund-=e.cost;h.pay.push(mkPay(e.price,e.cost,5,e.name.toLowerCase()));}
  h.equip.push(eid);
  G.log.unshift(e.emoji+' Sold a '+e.name.toLowerCase()+' to '+h.name+' ('+(mode==='cash'?'cash':'5 weekly instalments')+')');
  chatPush('them','Let\'s switch it on! '+e.emoji+' I can\'t wait to show the neighbours.');
  drawMap();updateDash();showLog();
  bgDlg(id,'menu');
};
window.bgUpgrade=function(id){
  var h=G.hh.find(function(x){return x.id===id;});if(!h||!h.digester)return;
  var i=SIZES.indexOf(h.digester),nx=SIZES[i+1];if(!nx)return;
  var c=nx.cost-h.digester.cost,p=nx.sell-h.digester.sell;
  if(G.fund<c){chatPush('toast','💸 You need $'+c+' from your loan fund for the bigger bag, but it only has $'+G.fund+'. Top it up in your workshop.');bgDlg(id,'menu');return;}
  G.fund-=c;h.pay.push(mkPay(p,c,4,'digester upgrade'));
  h.digester=nx;
  G.log.unshift('⬆️ Upgraded '+h.name+' to the '+nx.label);
  chatPush('them','A bigger digester! Now none of our dung goes to waste.');
  chatPush('toast','⬆️ <b>Upgraded!</b> Their digester can now take '+capDung(nx)+' kg of dung a day.');
  drawMap();updateDash();showLog();
  bgDlg(id,'menu');
};

// ═══════════════════════ REPAIRS: work out what's wrong ═══════════════════
var REPAIR={
  puncture:{s:7,sym:'Our bag keeps going flat even though we feed it every day. And there\'s a funny hissing sound…',lesson:'Find leaks with soapy water (bubbles!), then patch and re-test.',opts:[
    {say:'Brush soapy water over the bag to find the hole, then patch it and test again.',ok:true,reply:'Bubbles! There it is. And now it\'s holding gas again!'},
    {say:'It\'s just hungry. Feed it double for a week.',scene:'🍽️🫧😑',bad:'Double the dung, same hiss. The gas still leaks out of the hole you didn\'t look for.'},
    {say:'Buy them a new stove burner.',scene:'🔥❓🫧',bad:'A shiny new burner… attached to a leaking bag. The flame is still weak.'}]},
  pipe_joint:{s:4,sym:'There\'s a gas smell by the kitchen wall, and the flame is weak and wobbly.',lesson:'Never use a flame to find a leak. Use soapy water on the joints, then re-seal.',opts:[
    {say:'Check every joint with soapy water and re-seal the loose one.',ok:true,reply:'No smell, strong blue flame. You\'re a magician!'},
    {say:'Light a match near the pipe to find the leak.',scene:'💥🔥😱',bad:'FWOOMPH! A burst of flame singes your eyebrows. That\'s exactly why we NEVER use a flame to find a leak.',hurt:12},
    {say:'Pour some water into the inlet.',scene:'💧🤷',bad:'The inlet has nothing to do with a leaky pipe. The smell is still there.'}]},
  valve_on:{s:4,sym:'Someone left the valve open all night! The kitchen smelled of gas and now the bag is empty.',lesson:'Air the house, check the valve, and make "valve OFF after cooking" a family rule.',opts:[
    {say:'Open the doors and windows, check the valve works, and teach everyone: valve OFF after cooking.',ok:true,reply:'I\'ve stuck a big sign on the stove: VALVE OFF!'},
    {say:'Don\'t worry, it\'ll refill. Nothing to do.',scene:'😮‍💨🔁😟',bad:'Two nights later it happens again. This time the grandmother wakes up with a headache.'},
    {say:'Tighten the bag inlet.',scene:'🔩❓',bad:'The inlet was fine. Nobody learned anything about the valve.'}]},
  children:{s:4,sym:'The children were playing on the digester and pulled a fitting loose!',lesson:'Fix the fitting, leak-test it, and fence the digester off.',opts:[
    {say:'Replace the fitting, test it for leaks, and build a little fence round the digester.',ok:true,reply:'A fence! The goats will be annoyed too. Good.'},
    {say:'Just tell them to play more gently.',scene:'🤸🫧💥',bad:'"Gently" lasts about one day. The fitting comes loose again.'},
    {say:'Throw a tarpaulin over it so they can\'t see it.',scene:'🙈⛺😬',bad:'Now it\'s a secret den. The children love it even more.'}]},
  h2s:{s:4,sym:'There\'s a rotten egg smell in the kitchen, and the metal on the stove is going rusty.',lesson:'That smell is hydrogen sulphide (H₂S). Replace the H₂S filter and air the kitchen.',opts:[
    {say:'Air the kitchen and replace the H₂S filter. That smell is hydrogen sulphide.',ok:true,reply:'The smell\'s gone! I thought my husband\'s cooking had gone off.'},
    {say:'Rotten egg smell is normal. Ignore it.',scene:'🥚🤢😵',bad:'H₂S is toxic. The family gets headaches and the stove keeps corroding.',hurt:10},
    {say:'Add sugar to the digester to make it smell sweeter.',scene:'🍬🦠😕',bad:'The microbes have a sugar party. The smell doesn\'t change one bit.'}]},
  overpressure:{s:4,sym:'The bag is HUGE and tight as a drum! Is it going to burst?',lesson:'Release pressure by using or safely venting gas, and check the outlet isn\'t blocked.',opts:[
    {say:'Use some gas or release a little through the valve, and check the outlet isn\'t blocked.',ok:true,reply:'Phew. It\'s a happy, squishy bag again.'},
    {say:'Tie it down tighter with rope.',scene:'🪢🎈💥',bad:'The pressure has nowhere to go. A seam splits with a loud POP.'},
    {say:'Stop feeding it for a month.',scene:'📅😴',bad:'The bag is still over-full today. And in a month the gas will run dry.'}]},
  filter:{s:4,sym:'The flame smells of sulphur and the filter has gone black.',lesson:'H₂S filters wear out. Swap them regularly.',opts:[
    {say:'Swap the H₂S filter for a fresh one.',ok:true,reply:'Clean blue flame, no smell. Lovely.'},
    {say:'Rinse the burner with water.',scene:'🚿🔥❓',bad:'A clean burner, but the black filter is still doing nothing.'},
    {say:'Add more water to the slurry.',scene:'💧🤷',bad:'Wetter slurry doesn\'t clean the gas. The smell stays.'}]},
  goat:{s:7,sym:'Our goat chewed through the gas pipe! There\'s a goat-shaped bite in it.',lesson:'Cut out damaged pipe, fit a proper joint, leak-test, and protect pipes from animals.',opts:[
    {say:'Cut out the chewed section, fit a new joint, test it with soapy water, and cover the pipe.',ok:true,reply:'Ha! Let\'s see the goat chew through THAT.'},
    {say:'Wrap it in a plastic bag and some string.',scene:'🛍️💨🐐',bad:'The bag flaps, the gas leaks, and the goat eats the string.'},
    {say:'Get rid of the goat.',scene:'🐐😢',bad:'The family loves that goat. And the pipe is still broken.'}]},
  flood:{s:3,sym:'The heavy rain flooded the inlet with muddy water and now the gas is weak.',lesson:'Clear the inlet and raise a lip or mound around it so rainwater runs away.',opts:[
    {say:'Clear out the inlet and build a little raised lip round it so rainwater runs away.',ok:true,reply:'Next time it rains, the water can go and bother someone else!'},
    {say:'Wait for the dry season.',scene:'🌧️⏳📉',bad:'It rains again… and again. Weeks of weak gas.'},
    {say:'Add extra dung to soak up the water.',scene:'💩💧😖',bad:'Now the inlet is full of muddy dung soup.'}]},
  tap:{s:4,sym:'Someone stole the brass gas tap from our stove! Gas is hissing out of the pipe!',lesson:'Close the main valve first, fit a new tap, then leak-test the connection.',opts:[
    {say:'Close the main valve first, then fit a new tap and leak-test it.',ok:true,reply:'Valve first, then fix. You stay so calm!'},
    {say:'Stuff a cloth in the pipe for now.',scene:'🧦💨😬',bad:'Gas seeps through the cloth all night. The house smells of gas.',hurt:8},
    {say:'Report it to the chief and leave it.',scene:'👮⏳💨',bad:'The chief is very sympathetic. Meanwhile, the gas keeps hissing.'}]},
  rats:{s:7,sym:'Rats have nibbled the gas pipe in our kitchen. There are little teeth marks everywhere!',lesson:'Replace damaged pipe, leak-test, and run pipes where rodents can\'t reach.',opts:[
    {say:'Replace the damaged pipe, leak-test it, and run it higher up the wall away from the rats.',ok:true,reply:'Up high! The rats will need a ladder.'},
    {say:'Put cheese next to the pipe so the rats eat that instead.',scene:'🧀🐀🐀🐀',bad:'You\'ve invited every rat in the village to dinner. They nibble the pipe for dessert.'},
    {say:'Wrap it in tape.',scene:'🩹🐀',bad:'Rats LOVE tape. Gone in a day.'}]}
};
function repairOf(iss){
  return REPAIR[iss.id]||{s:7,sym:iss.desc+'. Can you fix it?',lesson:'Inspect carefully, repair properly, and always leak-test with soapy water.',opts:[
    {say:'Inspect it carefully, repair it properly and leak-test with soapy water.',ok:true,reply:'Working perfectly again. Thank you!'},
    {say:'Give it a good whack with a spanner.',scene:'🔧💢',bad:'It makes a satisfying clang. Nothing is fixed.'}]};
}
window.bgRepair=function(id){
  var h=G.hh.find(function(x){return x.id===id;});
  if(!h||!h.issues.length){bgDlg(id,'menu');return;}
  var iss=h.issues[0],R=repairOf(iss);
  chatPush('them',iss.emoji+' '+R.sym);
  chatRender(tgt('h:'+id),chOrder(R.opts.length,(iss.id||'x').length*5+h.gi).map(function(j){
    return {label:'🔧 '+R.opts[j].say,say:R.opts[j].say,cls:'dlg-ask',fn:'bgRepairAns("'+id+'",'+j+')'};
  }).concat([{label:'I\'ll come back later with the right parts',cls:'dlg-neutral',fn:'bgDlg("'+id+'","menu")'}]));
};
window.bgRepairAns=function(id,j){
  var h=G.hh.find(function(x){return x.id===id;});if(!h||!h.issues.length)return;
  var iss=h.issues[0],R=repairOf(iss),o=R.opts[j],t=tgt('h:'+id),first=h.name.split(' ')[0];
  if(o.ok){
    if(G.capital<iss.cost){
      chatPush('toast','💸 That\'s the right fix, but the parts cost $'+iss.cost+' and you only have $'+G.capital+'. Earn some money and come back!');
      chatRender(t,[{label:'Continue →',silent:true,cls:'dlg-neutral',fn:'bgDlg("'+id+'","menu")'}]);return;
    }
    var cost=iss.cost;
    bgFix(id);
    var nb=!G.know[R.s];G.know[R.s]=true;
    chatPush('them',o.reply);
    chatPush('toast','🔧 <b>Fixed!</b> (−$'+cost+' for parts) '+first+' is happier.'+(nb?'<br>📚 <b>Session '+R.s+' badge earned: '+SN[R.s]+'!</b>':'')+'<br>💡 '+R.lesson);
    chatRender(t,[{label:'Continue →',silent:true,cls:'dlg-ok',fn:'bgDlg("'+id+'","menu")'}]);
  } else {
    var waste=Math.min(10,G.capital);G.capital-=waste;
    h.sat=Math.max(5,h.sat-(o.hurt||5));
    chatPush('ff','<div class="ff-title">🔧 That didn\'t work…</div><div class="ff-scene">'+o.scene+'</div>'+o.bad
      +'<div class="ff-hit">−$'+waste+' of wasted parts and time. '+first+' is getting impatient.</div>');
    chatRender(t,[
      {label:'🔍 Let me take another look',silent:true,cls:'dlg-warn',fn:'bgRepair("'+id+'")'},
      {label:'I\'ll come back later',silent:true,cls:'dlg-neutral',fn:'bgDlg("'+id+'","menu")'}]);
  }
  updateDash();drawMap();
};

// ═══════════════════════ CHANCE CARDS (one after every week) ═══════════════════
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function addIssue(h,id,emoji,desc,cost,note){h.issues.push({id:id,emoji:emoji,desc:desc,note:note||'',cost:cost});h.issueAge=0;}
function nm(h){return '<b>'+h.name+'</b>';}
var CHANCE=[
  // ── good ──
  {tone:'good',need:'inst',f:function(c){var h=pick(c.inst);h.sat=Math.min(100,h.sat+15);G.capital+=20;G.earned+=20;
    return {e:'🎉',t:'Delighted customer!',x:nm(h)+' cooked dinner for twelve relatives without a single puff of smoke. They\'re so proud they gave you a $20 tip!'};}},
  {tone:'good',need:'inst',f:function(c){var h=pick(c.inst),nx=VILLAGES[G.village+1];
    if(nx){G.capital+=50;G.earned+=50;G.refBonus=(G.refBonus||0)+15;
      return {e:'📣',t:'Referral from another village!',x:nm(h)+'\'s cousin in '+(nx.name.split('— ')[1]||nx.name)+' saw their digester. Two families there have already paid you a $25 deposit each! (+$50, and the next village will trust you more.)'};}
    G.capital+=120;G.earned+=120;
    return {e:'📣',t:'Big order from town!',x:'A school in town heard about '+nm(h)+'\'s digester and ordered one for their kitchen. +$120 profit!'};}},
  {tone:'good',f:function(c){c.un.forEach(function(h){h.trust=Math.min(100,h.trust+10);});
    return {e:'📻',t:'You\'re on the radio!',x:'Radio Jamii interviews you about biogas. Families who haven\'t bought yet now trust you more.'};}},
  {tone:'good',f:function(){G.capital+=80;
    return {e:'🤝',t:'NGO grant',x:'A local NGO gives you a small grant to help poorer families get biogas. +$80!'};}},
  {tone:'good',need:'inst',f:function(c){c.inst.forEach(function(h){h.sat=Math.min(100,h.sat+5);});
    return {e:'🌧️',t:'Perfect rains',x:'The rains came on time, and crops fed with bio-slurry are the greenest in the village. Every customer is happier.'};}},
  {tone:'good',need:'inst',f:function(c){var h=pick(c.inst);G.capital+=30;G.earned+=30;
    return {e:'🌽',t:'Bumper harvest',x:nm(h)+'\'s bio-slurry maize grew so tall the neighbours needed a ladder to see over it. They sold the extra and paid you $30 for a check-up.'};}},
  {tone:'good',f:function(c){c.un.forEach(function(h){h.trust=Math.min(100,h.trust+6);});
    return {e:'🏫',t:'School trip',x:'A teacher brings 40 pupils to see how biogas works. Tonight 40 children will tell their parents ALL about cow-poo power.'};}},
  {tone:'good',f:function(c){c.un.forEach(function(h){h.trust=Math.min(100,h.trust+8);});c.inst.forEach(function(h){h.sat=Math.min(100,h.sat+3);});
    return {e:'👑',t:'The chief speaks',x:'At the village meeting, the chief says biogas is "the best thing to happen here since the borehole". Everyone listens to the chief.'};}},
  {tone:'good',need:'inst',f:function(c){c.inst.forEach(function(h){h.sat=Math.min(100,h.sat+5);});c.un.forEach(function(h){h.trust=Math.min(100,h.trust+5);});
    return {e:'🩺',t:'Fewer coughs',x:'The clinic nurse reports fewer children with coughs in homes that cook on biogas. No smoke, healthier lungs.'};}},
  {tone:'good',f:function(){G.capital+=40;
    return {e:'🏪',t:'Hardware shop deal',x:'The hardware shop gives you a bulk discount on pipes and fittings. You save $40.'};}},
  {tone:'good',f:function(c){c.un.forEach(function(h){h.trust=Math.min(100,h.trust+6);});
    return {e:'🚪',t:'Rival leaves town',x:'A "technician" who sold leaky bags and vanished has been chased out of town. People now see the difference between him and you.'};}},
  {tone:'good',need:'equip',f:function(c){var h=pick(c.eq);G.capital+=25;G.earned+=25;h.sat=Math.min(100,h.sat+8);
    return {e:'🐣',t:'Productive use pays off',x:nm(h)+'\'s new equipment is making them money, and they\'re telling everyone at the market. They paid you $25 for a service visit.'};}},
  {tone:'good',f:function(c){c.un.forEach(function(h){h.trust=Math.min(100,h.trust+10);});
    return {e:'👩‍👩‍👧',t:'Women\'s savings group',x:'The women\'s savings group votes to save together for digesters. "No more three-hour walks for firewood!" Families without biogas trust you more.'};}},
  {tone:'good',need:'lamp',f:function(c){c.lamp.forEach(function(h){h.sat=Math.min(100,h.sat+10);});c.un.forEach(function(h){h.trust=Math.min(100,h.trust+4);});
    return {e:'🔦',t:'Power cut!',x:'The whole area loses electricity for three days, but houses with biogas lamps glow like lighthouses. Everyone wants one now.'};}},
  // ── bad ──
  {tone:'bad',need:'inst',w:3,f:function(c){var pool=c.inst.filter(function(h){return !h.issues.length;});var h=pick(pool.length?pool:c.inst);
    var ev=pick([{id:'puncture',e:'💨',d:'Bag puncture: gas escaping',c:25},{id:'pipe_joint',e:'🔧',d:'Gas pipe joint has come loose',c:12},{id:'filter',e:'🪜',d:'H₂S filter needs replacing',c:8},{id:'overpressure',e:'💥',d:'Bag dangerously over-inflated',c:20}]);
    addIssue(h,ev.id,ev.e,ev.d,ev.c);
    return {e:'🔧',t:'Something broke!',x:nm(h)+' sends a message: <i>'+ev.d+'</i>. Walk over and fix it before they get upset!'};}},
  {tone:'bad',need:'inst',f:function(c){var h=pick(c.inst);addIssue(h,'goat','🐐','Goat chewed the gas pipe',12);
    return {e:'🐐',t:'Hungry goat',x:'A goat at '+nm(h)+'\'s decided the gas pipe looked delicious. Go and fix it (and maybe keep an eye on that goat).'};}},
  {tone:'bad',need:'inst',f:function(c){c.inst.forEach(function(h){h.sat=Math.max(5,h.sat-5);});
    return {e:'🥶',t:'Cold snap',x:'A week of chilly nights. Digesters slow down when they\'re cold (Session 1), so every customer notices weaker flames.'};}},
  {tone:'bad',f:function(){var l=Math.min(30,G.capital);G.capital-=l;
    return {e:'📈',t:'Prices go up',x:'Cement and pipe prices jump at the hardware shop. Restocking costs you an extra $'+l+'.'};}},
  {tone:'bad',f:function(c){c.un.forEach(function(h){h.trust=Math.max(0,h.trust-8);});
    return {e:'🗣️',t:'Silly rumour',x:'Someone is telling everyone that food cooked on biogas tastes of dung! It doesn\'t, of course. Chat to villagers and give good advice to win them back.'};}},
  {tone:'bad',need:'inst',f:function(c){var u=c.inst.filter(function(h){return !h.trained;});(u.length?u:c.inst).forEach(function(h){h.sat=Math.max(5,h.sat-(h.trained?2:8));});
    return {e:'🏜️',t:'Dry season',x:'Water is hard to find, so families mix less water with their dung. Untrained customers suffer most: trained ones know they can use rinse water or cow urine.'};}},
  {tone:'bad',need:'inst',f:function(c){var pool=c.inst.filter(function(h){return h.cows>1;});if(!pool.length)pool=c.inst;var h=pick(pool);h.cows=Math.max(1,h.cows-1);
    return {e:'🐄',t:'A cow is sold',x:nm(h)+' sold a cow to pay school fees. Less dung means less gas. Does their equipment still fit their spare gas? Better check!'};}},
  {tone:'bad',need:'inst',f:function(c){var h=pick(c.inst);addIssue(h,'flood','🌊','Rainwater flooded the inlet',15);
    return {e:'🌊',t:'Flash flood',x:'A huge storm sends muddy water rushing into '+nm(h)+'\'s inlet. The gas has gone weak. Time for a visit!'};}},
  {tone:'bad',need:'inst',f:function(c){var h=pick(c.inst);addIssue(h,'tap','🚰','Gas tap stolen from the stove',10);
    return {e:'🦹',t:'Thief in the night',x:'Someone stole the brass gas tap from '+nm(h)+'\'s stove! Gas is hissing out. Get there fast.'};}},
  {tone:'bad',need:'inst',f:function(c){var h=pick(c.inst);addIssue(h,'rats','🐀','Rats nibbled the gas pipe',10);
    return {e:'🐀',t:'Rats!',x:'Rats have been nibbling the gas pipe in '+nm(h)+'\'s kitchen. Little teeth, big problem.'};}},
  {tone:'bad',need:'inst',f:function(){var l=Math.min(20,G.capital);G.capital-=l;
    return {e:'⏳',t:'Late wages',x:'Wages at the tea estate are late this week, so some customers ask you to wait for their payments. You\'re $'+l+' short.'};}},
  // ── mixed ──
  {tone:'mixed',need:'inst',f:function(c){var h=pick(c.inst);h.sat=Math.max(5,h.sat-4);c.un.forEach(function(x){x.trust=Math.min(100,x.trust+4);});
    return {e:'💒',t:'Big wedding!',x:nm(h)+' cooked for 100 wedding guests and the gas ran out by lunchtime. They\'re a bit grumpy, but the guests loved the smoke-free kitchen and are asking about you!'};}},
  {tone:'mixed',f:function(){G.refBonus=(G.refBonus||0)+5;G.capital+=15;G.earned+=15;
    return {e:'📰',t:'In the newspaper',x:'A journalist photographs one of your digesters for the regional paper. You sell $15 of spare parts to curious readers, and your fame spreads.'};}},
  // ── calls for advice ──
  {tone:'call',need:'inst',w:2,f:function(c){var h=pick(c.inst);var k=POST_CH.filter(function(x){return !h.ch[x];});if(!k.length)k=POST_CH;h.callKey=pick(k);
    return {e:'📞',t:'A customer is calling!',x:nm(h)+' phones you: "Bio-Gaz, I need your advice about something!" Walk over to their house to help.'};}},
  {tone:'call',need:'un',f:function(c){var h=pick(c.un);var k=PRE_CH.filter(function(x){return !h.ch[x];});if(!k.length)k=PRE_CH;h.callKey=pick(k);
    return {e:'✉️',t:'A note under your door',x:'A note from '+nm(h)+': "We are thinking about biogas, but we have a question first. Please visit!"'};}},
  {tone:'call',need:'inst',f:function(c){var h=pick(c.inst);var k=POST_CH.filter(function(x){return !h.ch[x];});if(!k.length)k=POST_CH;h.callKey=pick(k);
    return {e:'🏃',t:'A child runs up, out of breath',x:'"Mum says come quickly, she has a question about the digester!" It\'s '+nm(h)+'\'s youngest.'};}}
];
function drawChance(){
  var c={inst:G.hh.filter(function(h){return h.digester;}),un:G.hh.filter(function(h){return !h.digester;})};
  c.eq=c.inst.filter(function(h){return (h.equip||[]).length;});
  c.lamp=c.inst.filter(function(h){return (h.equip||[]).indexOf('lamp')>=0;});
  c.nosick=c.inst.filter(function(h){return !h.sick&&!h.holiday;});
  c.hen=(HEN.own&&HEN.mode==='follow')?[1]:[];
  c.debteq=c.inst.filter(function(h){return (h.equip||[]).length&&(h.pay||[]).some(function(p){return p.n>0;});});
  c.debt=c.inst.filter(function(h){return owedOf(h)>0;});
  c.garden=c.inst.filter(function(h){return h.garden;});
  c.issue=c.inst.filter(function(h){return h.issues.length;});
  c.ok=c.inst.filter(function(h){return !h.issues.length;});
  var pool=CHANCE.filter(function(k){return !k.need||(c[k.need]&&c[k.need].length);});
  G.drawn=G.drawn||{};
  var fresh=pool.filter(function(k){return !G.drawn[k.id];});if(fresh.length)pool=fresh;
  var seen=seenCards();
  function wt(k){return (k.w||1)*(seen[k.id]?0.3:1);}
  var tot=pool.reduce(function(a,k){return a+wt(k);},0),r=Math.random()*tot,card=pool[0];
  for(var i=0;i<pool.length;i++){r-=wt(pool[i]);if(r<=0){card=pool[i];break;}}
  G.drawn[card.id]=1;seen[card.id]=1;
  if(Object.keys(seen).length>=CHANCE.length*0.8)seen={};
  try{localStorage.setItem('biogaz-seen-cards',JSON.stringify(seen));}catch(e){}
  var res=card.f(c);res.tone=card.tone;return res;
}
function seenCards(){try{return JSON.parse(localStorage.getItem('biogaz-seen-cards')||'{}')||{};}catch(e){return {};}}
function chanceHtml(){
  var cd=G._card;if(!cd)return '';
  return '<div class="ch-card"><div class="ch-inner"><div class="ch-back">🎴<br>CHANCE CARD</div>'
    +'<div class="ch-front '+cd.tone+'"><div style="font-size:2rem;line-height:1;">'+cd.e+'</div><div style="font-weight:900;font-size:0.95rem;margin:0.15rem 0;">'+cd.t+'</div><div style="font-size:0.78rem;line-height:1.45;">'+cd.x+'</div></div></div></div>';
}

// ═══════════════════════ FIELDS (Shamba) ═══════════════════
function fieldsEl(){
  var s='',x0=2700,x1=3500,b=HB;
  s+='<rect x="'+x0+'" y="154" width="'+(x1-x0)+'" height="38" rx="6" fill="#8d6e63"/>';
  for(var fy=160;fy<190;fy+=7)s+='<path d="M'+(x0+6)+' '+fy+' H'+(x1-6)+'" stroke="#6d4c41" stroke-width="1.6" stroke-dasharray="16 6"/>';
  var maize='';
  for(var mx=x0+20;mx<x0+250;mx+=17)maize+='<g transform="translate('+mx+','+(b-2)+')"><path d="M0 0 V-58" stroke="#558b2f" stroke-width="3"/><path d="M0 -20 q-12 -6 -16 -2 M0 -32 q12 -8 16 -4 M0 -44 q-10 -8 -14 -4" stroke="#7cb342" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="4" cy="-38" rx="3" ry="7" fill="#fdd835" stroke="'+OUT+'" stroke-width="1"/><path d="M0 -58 l-3 -8 M0 -58 l3 -8" stroke="#c0a000" stroke-width="2"/></g>';
  s+='<g>'+maize+'<animateTransform attributeName="transform" type="skewX" values="0;1.6;0;-1.2;0" dur="4s" repeatCount="indefinite"/></g>';
  s+='<g transform="translate('+(x0+130)+','+(b-74)+')">'+pill(0,0,'🌽 Maize','#fffde7','#33691e')+'</g>';
  for(var k=0;k<4;k++){var bx=x0+290+k*46;
    s+='<rect x="'+bx+'" y="'+(b-12)+'" width="40" height="12" rx="3" fill="#6d4c41" stroke="'+OUT+'" stroke-width="1.5"/>';
    for(var c2=0;c2<3;c2++)s+='<circle cx="'+(bx+8+c2*12)+'" cy="'+(b-16)+'" r="6" fill="'+(k%2?'#81c784':'#aed581')+'" stroke="'+OUT+'" stroke-width="1.2"/>';}
  s+='<g transform="translate('+(x0+500)+','+b+')"><path d="M0 0 V-72" stroke="#6d4c41" stroke-width="4"/>'
    +'<g><path d="M-24 -54 H24" stroke="#6d4c41" stroke-width="4"/><rect x="-12" y="-62" width="24" height="28" rx="4" fill="#e53935" stroke="'+OUT+'" stroke-width="2"/>'
    +'<animateTransform attributeName="transform" type="rotate" values="-4 0 -54;4 0 -54;-4 0 -54" dur="2.5s" repeatCount="indefinite"/></g>'
    +'<circle cy="-78" r="9" fill="#ffe0b2" stroke="'+OUT+'" stroke-width="2"/><circle cx="3" cy="-80" r="1.5" fill="#212121"/><path d="M-14 -84 h28 l-14 -12 z" fill="#fbc02d" stroke="'+OUT+'" stroke-width="1.5"/></g>';
  var rx=x0+580,beans='';
  for(var bb=0;bb<26;bb++)beans+='<circle cx="'+(rx-26+(bb%13)*4.3)+'" cy="'+(b-31-Math.floor(bb/13)*3)+'" r="1.8" fill="'+(bb%3?'#795548':'#a1887f')+'"/>';
  s+='<g><path d="M'+(rx-30)+' '+b+' v-28 M'+(rx+30)+' '+b+' v-28" stroke="#6d4c41" stroke-width="3"/><rect x="'+(rx-34)+'" y="'+(b-30)+'" width="68" height="5" fill="#a1887f" stroke="'+OUT+'" stroke-width="1.5"/>'+beans
    +'<g transform="translate('+rx+','+(b-48)+')">'+pill(0,0,'☕ Sun-drying: 3–5 days','#fffde7','#4e342e')+'</g></g>';
  s+=fence(x0+650,x1-10,b);
  [[x0+690,false],[x0+730,true],[x0+770,false]].forEach(function(cw,i){s+='<g transform="translate('+cw[0]+','+(b+4)+')">'+cowSVG(cw[1],(i*1.1).toFixed(1))+'</g>';});
  return s;
}


// ═══════════════════════ MORE QUESTIONS (fields + slurry gardening) ═══════════════════
CH.spread={s:5,q:'My cabbage seedlings are only two weeks old. Can I pour fresh slurry straight onto them? Stronger is better!',lesson:'Never put undiluted slurry on seedlings: dilute it 1 part slurry to 3 parts water and pour it along the furrow.',opts:[
  {say:'Yes, full strength makes them grow faster!',ff:'⏩ Three days later…',scene:'🌱🔥🥀',bad:'The seedlings are scorched yellow and brown. Too much ammonium all at once burns young roots. Half the bed has to be replanted.'},
  {say:'Not on seedlings! Dilute it 1 to 3 with water and pour it along the furrow, not on the plants.',ok:true,reply:'Weak tea for babies, strong tea for grown-ups. Got it!'}]};
CH.fodder={s:6,q:'Chopping fodder for this herd takes me hours, and my petrol chopper drinks money. Any ideas?',lesson:'Petrol fodder choppers can be converted to run on biogas with a gas carburettor and a simple gas-cleaning filter.',opts:[
  {say:'Petrol is the only way. Just keep buying it.',ff:'⏩ End of the season…',scene:'⛽💸😩',bad:'Petrol prices go up again. The herder spends more on fuel than on vet bills.'},
  {say:'Your chopper can be converted to run on biogas with a gas carburettor and a gas-cleaning filter. Livestock make dung, dung makes gas, gas chops fodder!',ok:true,reply:'The cows feed the chopper that feeds the cows? Ha! I love it.'}]};
CH.g1={s:5,q:'My tomato plants are well grown now. How should I put the slurry on them?',lesson:'Method 1: dilute 1:1 with water, pour in a ring about 30 cm from the plant, and cover with soil straight away to keep the nitrogen in.',opts:[
  {say:'Dilute it 1:1 with water, pour it in a ring about 30 cm from each plant, then cover it with a little soil.',ok:true,reply:'A ring, not on the stem, and tuck it in with soil. Easy!'},
  {say:'Pour it straight onto the stems and leaves. Undiluted is strongest!',ff:'⏩ A week later…',scene:'🍅🔥😢',bad:'Scorched leaves and burnt stems. Neat slurry is too strong to touch the plants.'},
  {say:'Splash it on top of the soil and leave it to dry in the sun.',ff:'⏩ A week later…',scene:'☀️💨🥀',bad:'Most of the nitrogen escapes into the air as ammonia. The soil gets a crust and the plants barely notice.'}]};
CH.g2={s:5,q:'And my brand-new seedlings, same again?',lesson:'Seedlings get it much weaker: 1 part slurry to 3 parts water, by watering can or along the furrow. Never undiluted, and not through drip pipes.',opts:[
  {say:'Much weaker for seedlings: 1 part slurry to 3 parts water, along the furrow with a watering can.',ok:true,reply:'Gentle for the little ones. Like a baby\'s porridge!'},
  {say:'Yes, same as the tomatoes, full strength.',ff:'⏩ Three days later…',scene:'🌱🔥🥀',bad:'The seedlings shrivel and turn brown. Young roots can\'t handle that much ammonium.'},
  {say:'Run it through the drip irrigation pipes. Less work!',ff:'⏩ Next morning…',scene:'🚿🧱😫',bad:'The slurry solids clog every tiny drip hole. Hours of unblocking pipes, and the plants get nothing.'}]};
CH.g3={s:5,q:'We get about 30 tonnes of slurry a year. That only fertilises around one acre. What do I do with the rest?',lesson:'Compost it! Well-composted slurry can fertilise up to 3 hectares: three times as much land (SNV, 2023).',opts:[
  {say:'Compost it with crop waste. Composted slurry can fertilise up to three times as much land!',ok:true,reply:'Three times! My neighbours will want to buy it.'},
  {say:'Pour the extra into the ditch behind the house.',ff:'⏩ A month later…',scene:'🪰🤢🐟',bad:'Flies, smell, and slurry trickling towards the stream. A valuable fertiliser, wasted and polluting.'}]};

// Farmers in the fields (one hoeing the vegetable beds, one herding cattle)
[[{name:'Mzee Kilimo',hello:'Hujambo! Weeding the cabbages. Hot work!',day:'My back hurts, but my cabbages are the biggest in Mwanzo.',skin:'#5d4037',shirt:'#8bc34a',pants:'#6d4c41',hair:'hat'},
  {name:'Lesiamon',hello:'Jambo! These are my cows. Twelve of them! Well, eleven and one very stubborn one.',day:'Long day walking them to water. They drink more than my whole family!',skin:'#4e342e',shirt:'#c62828',pants:'#c62828',hair:'short'}],
 [{name:'Mama Shamba',hello:'Karibu to my shamba! Mind the beans!',day:'The beans are flowering. If the rain holds, it will be a good year.',skin:'#6d4c41',shirt:'#ffb300',pants:'#ffb300',hair:'wrap',wrap:'#6d4c41',dress:true},
  {name:'Kipchoge',hello:'Hey! Have you seen a brown cow with one white ear? No? She always wanders off.',day:'Found her! She was eating Mama Shamba\'s beans. Oops.',skin:'#4e342e',shirt:'#1e88e5',pants:'#1e88e5',hair:'short'}],
 [{name:'Bwana Mavuno',hello:'Habari! Harvest time is nearly here.',day:'The maize is drying, the goats are fat, and my wife is happy. A good day!',skin:'#5d4037',shirt:'#6d4c41',pants:'#455a64',hair:'hat'},
  {name:'Saning\'o',hello:'Greetings! My father, my grandfather and his father all herded cattle on this land.',day:'The grass is green after the rain. The cattle are smiling. Well, I think they are.',skin:'#4e342e',shirt:'#8e24aa',pants:'#8e24aa',hair:'short'}]
].forEach(function(pair,vi){
  var a=pair[0],b=pair[1];
  VILLAGERS[vi].push({name:a.name,role:'Farmer',kind:'farmer',ch:'spread',field:true,fx:3075,hello:a.hello,day:a.day,
    buy:'I keep only two goats, not enough dung for a digester. But I would buy bio-slurry from your customers for my fields!',
    look:{skin:a.skin,shirt:a.shirt,pants:a.pants,hair:a.hair,wrap:a.wrap,dress:a.dress,tool:'hoe'}});
  VILLAGERS[vi].push({name:b.name,role:'Cattle herder',kind:'herder',ch:'fodder',field:true,fx:3340,hello:b.hello,day:b.day,
    buy:'Plenty of cows means plenty of dung! But I move with the herd in the dry season. A digester can\'t walk… can it?',
    look:{skin:b.skin,shirt:b.shirt,pants:b.pants,hair:b.hair}});
});

// ═══════════════════════ SLURRY GARDENING TRAINING ═══════════════════
var GARDEN_COST=20;
function gardenPitch(h){
  return {speaker:'bg',text:'Your bio-slurry is a powerful free fertiliser. Up to 81% of its nitrogen is in a form plants can use straight away, compared with 15–30% in raw manure. In field trials, about 10 tonnes per hectare on maize, split over 2–3 applications, increased yields. But used the wrong way it can burn plants or waste the nitrogen. For <b>$'+GARDEN_COST+'</b> I\'ll show your family how to use it properly.',
    opts:[{label:'🥬 "Yes please, teach us!"',say:'Let\'s start!',cls:'dlg-ok',fn:'bgGarden("'+h.id+'")'},
          {label:'Maybe another time',cls:'dlg-neutral',fn:'bgDlg("'+h.id+'","menu")'}]};
}
window.bgGarden=function(id){
  var h=G.hh.find(function(x){return x.id===id;});if(!h)return;
  if(G.capital<GARDEN_COST){chatPush('toast','💸 You need $'+GARDEN_COST+' for the training materials.');bgDlg(id,'menu');return;}
  G.capital-=GARDEN_COST;
  ['g1','g2','g3'].forEach(function(k){delete h.ch[k];delete G.first['h:'+id+'|'+k];});
  updateDash();
  chatPush('toast','🥬 <b>Slurry gardening lesson!</b> '+h.name.split(' ')[0]+' will ask you three questions. Your answers decide how their vegetables grow.');
  chAsk('h:'+id,'g1',"@bgGardenNext('"+id+"',1)",'Right, teacher! ');
};
window.bgGardenNext=function(id,step){
  var h=G.hh.find(function(x){return x.id===id;});if(!h)return;
  if(step<3){chAsk('h:'+id,'g'+(step+1),"@bgGardenNext('"+id+"',"+(step+1)+")",'Next question! ');return;}
  var score=['g1','g2','g3'].filter(function(k){return G.first['h:'+id+'|'+k];}).length;
  h.garden=score>=2?'good':'poor';h.gweeks=0;
  h.sat=Math.min(100,h.sat+(score>=2?10:3));
  G.log.unshift('🥬 Slurry gardening training at '+h.name+'\'s: '+score+'/3 right first time');
  chatPush('them',score>=2?'I\'m going to plant a vegetable patch right now! Watch this space!':'Hmm… I think I\'ve got it. Mostly. Let\'s see what grows.');
  chatPush('toast','🥬 <b>Training done: '+score+'/3 right first time.</b> '+(score>=2
    ?'Their veg patch should thrive. Watch it grow week by week!'
    :'They picked up some bad habits from your mistakes, so their plants may struggle. You can run the training again later.'));
  drawMap();updateDash();showLog();
  chatRender(tgt('h:'+id),[{label:'Continue →',silent:true,cls:'dlg-ok',fn:'bgDlg("'+id+'","menu")'}]);
};
function gardenEl(h,x,b){
  var good=h.garden==='good',g=Math.min(1,0.45+0.11*(h.gweeks||0)),s='';
  var gx=x+150;
  s+='<rect x="'+(gx-26)+'" y="'+(b-6)+'" width="56" height="10" rx="3" fill="#6d4c41" stroke="'+OUT+'" stroke-width="1.5"/>';
  for(var p=0;p<4;p++){
    var px=gx-18+p*13,sz=(good?7:4.5)*g;
    s+='<circle cx="'+px+'" cy="'+(b-6-sz)+'" r="'+sz.toFixed(1)+'" fill="'+(good?(p%2?'#66bb6a':'#9ccc65'):(p%2?'#d4b04a':'#bfa046'))+'" stroke="'+OUT+'" stroke-width="1"/>';
    if(good&&p%2&&g>0.7)s+='<circle cx="'+(px+3)+'" cy="'+(b-10-sz)+'" r="2.6" fill="#e53935"/>';
  }
  // a family member pouring slurry from a watering can
  var gl={skin:'#6d4c41',shirt:'#ffb74d',pants:'#ffb74d',hair:'wrap',wrap:'#7cb342',dress:true,kid:true};
  s+='<g transform="translate('+(gx+32)+','+(b+6)+') scale(-1,1)">'+personSVG({look:gl},null,false)
    +'<g><rect x="6" y="-36" width="12" height="9" rx="2" fill="#78909c" stroke="'+OUT+'" stroke-width="1.2"/><path d="M18 -34 l8 -5" stroke="#78909c" stroke-width="2.5"/>'
    +'<circle cx="28" cy="-36" r="1.6" fill="#8d6e63"><animate attributeName="cy" values="-36;-14" dur="0.8s" repeatCount="indefinite"/></circle>'
    +'<circle cx="30" cy="-36" r="1.4" fill="#8d6e63"><animate attributeName="cy" values="-36;-14" dur="0.8s" begin="0.4s" repeatCount="indefinite"/></circle>'
    +'<animateTransform attributeName="transform" type="rotate" values="0 6 -30;14 6 -30;0 6 -30" dur="2.4s" repeatCount="indefinite"/></g></g>';
  s+='<g transform="translate('+gx+','+(b-36)+')">'+pill(0,0,good?'🥬 Thriving':'🥀 Struggling',good?'#e8f5e9':'#fff3e0',good?'#1b5e20':'#bf360c')+'</g>';
  return s;
}
function equipEl(h,x,b){
  var s='',slot=0;
  (h.equip||[]).forEach(function(id){
    var ex=x+24+(slot++)*17,ey=b+8;
    if(id==='lamp')s+='<g transform="translate('+ex+','+ey+')"><path d="M0 0 V-22" stroke="#455a64" stroke-width="2"/><circle cy="-25" r="4" fill="#ffeb3b" stroke="'+OUT+'" stroke-width="1"><animate attributeName="opacity" values="1;0.55;1" dur="1.6s" repeatCount="indefinite"/></circle><circle cy="-25" r="9" fill="#fff59d" opacity="0.35"/></g>';
    else if(id==='brooder')s+='<g transform="translate('+ex+','+ey+')"><path d="M-8 0 v-11 l8 -6 l8 6 v11 z" fill="#ffcc80" stroke="'+OUT+'" stroke-width="1.2"/><circle cx="-3" cy="-4" r="2.4" fill="#fff176"><animate attributeName="cy" values="-4;-6;-4" dur="0.7s" repeatCount="indefinite"/></circle><circle cx="3" cy="-4" r="2.4" fill="#fff176"><animate attributeName="cy" values="-4;-6;-4" dur="0.7s" begin="0.35s" repeatCount="indefinite"/></circle></g>';
    else if(id==='chopper')s+='<g transform="translate('+ex+','+ey+')"><rect x="-8" y="-12" width="14" height="10" rx="2" fill="#ef5350" stroke="'+OUT+'" stroke-width="1.2"/><g><path d="M2 -7 h6 M5 -10 v6" stroke="#37474f" stroke-width="1.8"/><animateTransform attributeName="transform" type="rotate" values="0 5 -7;360 5 -7" dur="0.6s" repeatCount="indefinite"/></g><ellipse cx="-12" cy="-1" rx="5" ry="2.5" fill="#7cb342"/></g>';
    else if(id==='dryer')s+='<g transform="translate('+ex+','+ey+')"><path d="M-8 0 v-12 l16 -6 v18 z" fill="#90a4ae" stroke="'+OUT+'" stroke-width="1.2"/><path d="M-6 -13 l12 -4.5" stroke="#4fc3f7" stroke-width="3"/></g>';
  });
  return s;
}

// ═══════════════════════════════════ DASHBOARD ══════════════════════════════

function $s(id,html){var e=document.getElementById(id);if(e)e.innerHTML=html;}
function panel(html){$s('bg-panel',html);}

function updateDash(){
  var inst=G.hh.filter(function(h){return h.digester;});
  var sat=inst.length?Math.round(inst.reduce(function(a,h){return a+h.sat;},0)/inst.length):'—';
  var satCol=sat==='—'?'#2e7d32':sat>=70?'#2e7d32':sat>=40?'#e65100':'#b71c1c';
  $s('m-cap','💵 Cash: <b style="color:'+(G.capital<50?'#b71c1c':'#2e7d32')+';">$'+G.capital+'</b>');
  $s('m-fund','🏦 Loan fund: <b style="color:#1565c0;">$'+G.fund+'</b> · 📒 Owed to you: <b style="color:#e65100;">$'+owedTotal()+'</b> <span style="color:#1565c0;text-decoration:underline;font-size:0.72rem;">loan book</span>');
  updateHud();
  if(G.me)$s('m-wear','<span style="background:#e3f2fd;border:1.5px solid #1565c0;border-radius:8px;padding:0 0.4rem;color:#1565c0;font-weight:800;">'+OUTFITS[G.me.outfit].emoji+' Clothes</span>');
  $s('m-earn','📈 Earned: <b style="color:#2e7d32;">$'+G.earned+'</b>');
  $s('m-inst','🔧 Installed: <b style="color:#2e7d32;">'+inst.length+'/5</b>');
  $s('m-sat','😊 Avg sat: <b style="color:'+satCol+';">'+(sat==='—'?'—':sat+'%')+'</b>');
  $s('m-co2','🌱 CO₂ saved: <b style="color:#2e7d32;">'+G.co2+' kg</b>');
  $s('m-vent','💨 CH₄ vented: <b style="color:'+(G.vented>0?'#e65100':'#2e7d32')+';">'+G.vented.toFixed(1)+' m³</b>');
  $s('bg-nw',G.week+1);
  $s('m-know','📚 Course badges: '+[1,2,3,4,5,6,7,8].map(function(n){return '<span class="kb'+(G.know&&G.know[n]?' on':'')+'" title="Session '+n+': '+SN[n]+'">'+n+'</span>';}).join(''));
  var vdots=['⬜','⬜','⬜'];
  for(var i=0;i<G.village;i++)vdots[i]='✅';
  vdots[G.village]='🟩';
  $s('bg-vdots',vdots.join(''));
  $s('bg-sub',VILLAGES[G.village].name+' · Week '+Math.min(G.week+1,C.VILLAGE_WEEKS)+' of '+C.VILLAGE_WEEKS+' · '+goalLine());
  $s('m-dots',G.hh.map(function(h){
    if(!h.digester)return'';
    return'<span title="'+h.name+' — '+h.sat+'%" style="font-size:0.88rem;cursor:pointer;" onclick="bgVisit(\''+h.id+'\')">'
      +h.emoji+(h.issues.length?'🔴':'')+'</span>';
  }).join(' '));
  if(inst.length>0)document.getElementById('bg-wkwrap').style.display='block';
}

function showLog(){
  var el=document.getElementById('bg-log');
  if(!G.log.length){el.style.display='none';return;}
  el.style.display='block';
  el.innerHTML=G.log.slice(0,60).map(function(l){
    return'<div style="padding:0.1rem 0;border-bottom:1px solid #f0f0f0;">'+l+'</div>';
  }).join('');
  el.scrollTop=0;
}

// ═══════════════════════════════════ TIMER ══════════════════════════════════

var timerIv=null,timerSecs=0;

function startTimer(){
  if(!G.started||G.phase==='gameover'||G.phase==='won')return;
  clearInterval(timerIv);
  timerSecs=C.TIMER_SECS;
  updateTimerUI();
  timerIv=setInterval(function(){
    timerSecs--;
    updateTimerUI();
    if(timerSecs<=0){clearInterval(timerIv);timerIv=null;bgWeek();}
  },1000);
}

function stopTimer(){
  clearInterval(timerIv);timerIv=null;
  var el=document.getElementById('bg-timer');
  if(el)el.innerHTML='';
}

function updateTimerUI(){
  var el=document.getElementById('bg-timer');
  if(!el)return;
  var pct=Math.max(0,(timerSecs/C.TIMER_SECS)*100);
  var col=timerSecs>40?'rgba(255,255,255,0.9)':timerSecs>15?'#ffcc80':'#ef9a9a';
  var anim=timerSecs<=10?' style="animation:bg-pulse 0.5s infinite alternate;"':'';
  el.innerHTML='<div style="font-size:0.68rem;margin-bottom:3px;text-align:right;color:rgba(255,255,255,0.85);">⏱ '+timerSecs+'s</div>'
    +'<div style="background:rgba(255,255,255,0.25);border-radius:3px;height:5px;overflow:hidden;">'
    +'<div'+anim+' style="background:'+col+';height:5px;width:'+pct+'%;transition:width 1s linear;border-radius:3px;"></div>'
    +'</div>';
}

// ═══════════════════════════════════ MODAL ══════════════════════════════════

function showWeekModal(lines,weekNum){
  var modal=document.getElementById('bg-modal');
  var inner=document.getElementById('bg-modal-inner');
  if(!modal||!inner)return;
  var inst=G.hh.filter(function(h){return h.digester;});
  var avg=inst.length?Math.round(inst.reduce(function(a,h){return a+h.sat;},0)/inst.length):null;
  var delta=G.capital-(G._wkCap==null?G.capital:G._wkCap);
  var BAD=/🚨|⚠️|❌|🔔|💨/;
  var bad=lines.filter(function(l){return BAD.test(l)||l.indexOf('&nbsp;&nbsp;→')===0;});
  var good=lines.filter(function(l){return bad.indexOf(l)<0;});
  var crit=lines.some(function(l){return l.indexOf('🚨')>=0;});
  var probs=G.hh.filter(function(h){return h.issues.length;}).length;
  var stars=inst.length?(delta>0?1:0)+(avg>=70?1:0)+(!crit&&probs===0?1:0):0;
  var tip;
  if(probs)tip='Visit the houses with a red <b>!</b> and fix their problems before they get worse (and more expensive).';
  else if(inst.some(function(h){return !h.trained;}))tip='Train your customers. Trained families feed every day and have far fewer problems.';
  else if(lines.some(function(l){return l.indexOf('💨')>=0;}))tip='Gas is being wasted. Offer <b>productive use</b> so spare gas earns money instead of venting.';
  else if(G.fund<250&&G.hh.some(function(h){return !h.digester;}))tip='Your loan fund is low. Move spare cash into it in your workshop (📒 loan book) so you can lend to more families.';
  else if(G.hh.some(function(h){return !h.digester;}))tip='Some families still cook on firewood. Go and meet them, and chat to villagers for tips!';
  else tip='Brilliant week! Keep checking in on your customers.';
  function row(l){
    var bg='#fafafa',col='#555';
    if(l.indexOf('🚨')>=0){bg='#ffebee';col='#b71c1c';}
    else if(BAD.test(l)){bg='#fff8e1';col='#e65100';}
    else if(/✅|⚡|🎉/.test(l)){bg='#f1f8e9';col='#2e7d32';}
    else if(/💳|💰/.test(l)){bg='#e3f2fd';col='#1565c0';}
    return '<div style="background:'+bg+';color:'+col+';font-size:0.76rem;padding:0.2rem 0.55rem;border-radius:5px;margin:0.12rem 0;line-height:1.45;">'+l+'</div>';
  }
  function stat(icon,big,small,col){return '<div class="wk-stat"><div style="font-size:1.25rem;">'+icon+'</div><div style="font-size:1.1rem;font-weight:900;color:'+col+';">'+big+'</div><div style="font-size:0.66rem;color:#777;">'+small+'</div></div>';}
  function face(s){return s>=75?'😄':s>=50?'🙂':s>=30?'😟':'😡';}
  var html='<div style="display:flex;align-items:center;gap:0.7rem;margin-bottom:0.6rem;">'
    +'<div style="font-size:2.3rem;">🌙</div><div style="flex:1;"><div style="font-size:1.15rem;font-weight:900;color:#1a237e;">Week '+weekNum+' of '+C.VILLAGE_WEEKS+' is over!</div>'
    +'<div style="font-size:1.35rem;letter-spacing:3px;">'+'⭐'.repeat(stars)+'<span style="opacity:0.25;">'+'⭐'.repeat(3-stars)+'</span></div></div></div>'
    +chanceHtml()
    +'<div class="wk-stats">'
    +stat('💵','$'+G.capital,'cash · '+(delta>=0?'+':'−')+'$'+Math.abs(delta)+' this week',delta>=0?'#2e7d32':'#c62828')
    +stat('🏦','$'+G.fund,'loan fund · +$'+((G.wk&&G.wk.fund)||0)+' repaid','#1565c0')
    +stat('😊',avg===null?'—':avg+'%','customer happiness',avg===null||avg>=70?'#2e7d32':avg>=40?'#e65100':'#c62828')
    +stat('🔧',''+probs,probs===1?'open problem':'open problems',probs?'#c62828':'#2e7d32')
    +'</div>';
  if(inst.length)html+='<div class="wk-sec">Your customers</div>'+inst.map(function(h){
    return '<div class="wk-c"><span style="font-size:1.1rem;">'+face(h.sat)+'</span><b style="min-width:92px;">'+h.name+'</b>'
      +'<div class="wk-bar"><div style="width:'+h.sat+'%;background:'+(h.sat>=70?'#43a047':h.sat>=40?'#fb8c00':'#e53935')+';"></div></div>'
      +(h.issues.length?'<span style="color:#c62828;font-weight:800;font-size:0.72rem;">! '+h.issues[0].desc+'</span>':'')+'</div>';
  }).join('');
  else html+='<div class="wk-sec">No customers yet</div><div style="font-size:0.8rem;color:#555;">Nobody has a digester yet, so nobody paid you this week. Walk the street, meet families and make your first sale!</div>';
  if(bad.length)html+='<div class="wk-sec">⚠️ What went wrong</div>'+bad.map(row).join('');
  if(good.length)html+='<div class="wk-sec">✅ What went well</div>'+good.map(row).join('');
  html+='<div class="wk-tip">💡 <b>Tip for next week:</b> '+tip+'</div>'
    +'<button onclick="bgCloseModal()" class="wk-go">☀️ Start Week '+(weekNum+1)+' →</button>';
  inner.innerHTML=html;
  inner.scrollTop=0;
  modal.classList.add('active');
}

window.bgCloseModal=function(){
  var modal=document.getElementById('bg-modal');
  if(modal)modal.classList.remove('active');
  if(G.at)bgVisit(G.at);
  else panel('<p style="color:#555;font-size:0.875rem;margin:0;">Week '+G.week+' complete — check log for issues. Timer running for next week.</p>');
  startTimer();
};

// ═══════════════════════════════ DIALOGUE SYSTEM ════════════════════════════

function dlgRender(h,nodeId){
  var nodes=dlgTree(h);
  var node=nodes[nodeId];
  if(!node){bgLeave();return;}
  if(node.text)chatPush(node.speaker==='bg'?'you':'them',node.text);
  chatRender(tgt('h:'+h.id),node.opts);
}

window.bgDlg=function(id,nodeId){
  var h=G.hh.find(function(x){return x.id===id;});
  if(h)dlgRender(h,nodeId);
};

function prefLabel(pref){
  if(pref==='cash')return'pay outright if possible';
  if(pref==='loan')return'prefer to pay in instalments';
  return'prefer pay-as-you-go (weekly)';
}

function dlgTree(h){
  var id=h.id;
  var gd=+(h.cows*C.DUNG_PER_COW_KG*C.GAS_PER_KG).toFixed(2);
  var surplus=+(gd-h.cook).toFixed(1);
  var matchLabel=gd>=h.cook*0.88&&gd<=h.cook*1.45
    ?'✅ Good balance — production meets cooking need'
    :gd>h.cook*1.45
      ?'⚠️ Large surplus — extra gas can power equipment'
      :'❌ Gas deficit — will need to supplement. Manage expectations!';

  // ── PRE-INSTALLATION ───────────────────────────────────────────────────
  if(!h.digester){
    var installNodes={};

    SIZES.forEach(function(sz){
      var canCash=h.budget>=sz.sell;
      var canLoan=G.fund>=sz.cost;
      var profit=sz.sell-sz.cost;
      var gasOut=+(h.cows*C.DUNG_PER_COW_KG*C.GAS_PER_KG).toFixed(2);
      var meetsNeed=gasOut>=h.cook*0.88;
      var sur2=+(gasOut-h.cook).toFixed(1);
      var lw=Math.round(sz.sell/C.LOAN_WEEKS);
      var pw=Math.round(sz.fee*C.PAYG_FEE_MULT);

      installNodes['confirm_'+sz.m3]={
        speaker:'owner',
        text:'The '+sz.label+'? OK… and how would we pay for it?<br><br><b>'+sz.label+' — '+sz.goodFor+'</b><br>'
          +'Gas: <b>'+gasOut+' m³/day</b> | Cooking need: <b>'+h.cook+' m³/day</b> — '
          +(meetsNeed?'<b style="color:#2e7d32;">✅ meets need</b>':'<b style="color:#e65100;">⚠️ deficit</b>')
          +(sur2>0?' | ⚡ '+sur2+' m³/day surplus available':'')
          +'<br><br><b>Payment options — '+h.name.split(' ')[0]+' prefers to '+prefLabel(h.payPref)+':</b>'
          +'<table style="width:100%;font-size:0.73rem;margin:0.4rem 0;border-collapse:collapse;">'
          +'<tr style="background:#f0f0f0;"><th style="padding:3px 6px;text-align:left;border:1px solid #ddd;">Model</th><th style="padding:3px;border:1px solid #ddd;">You get now</th><th style="padding:3px;border:1px solid #ddd;">Weekly from customer</th></tr>'
          +'<tr style="'+(h.payPref==='cash'?'background:#f1f8e9;font-weight:700;':'')+'"><td style="padding:3px 6px;border:1px solid #ddd;">💰 Cash</td><td style="padding:3px 6px;border:1px solid #ddd;color:#2e7d32;">+$'+profit+'</td><td style="padding:3px 6px;border:1px solid #ddd;">$'+sz.fee+'/wk maint</td></tr>'
          +'<tr style="background:#fff8e1;'+(h.payPref==='loan'?'font-weight:700;':'')+'"><td style="padding:3px 6px;border:1px solid #ddd;">💳 Loan</td><td style="padding:3px 6px;border:1px solid #ddd;color:#e65100;">−$'+sz.cost+' from your loan fund</td><td style="padding:3px 6px;border:1px solid #ddd;">$'+(lw+sz.fee)+'/wk × '+C.LOAN_WEEKS+', then $'+sz.fee+'</td></tr>'
          +'<tr style="background:#e3f2fd;'+(h.payPref==='payg'?'font-weight:700;':'')+'"><td style="padding:3px 6px;border:1px solid #ddd;">⚡ PAYG</td><td style="padding:3px 6px;border:1px solid #ddd;color:#e65100;">−$'+sz.cost+' from your loan fund</td><td style="padding:3px 6px;border:1px solid #ddd;">$'+pw+'/wk (if sat ≥50%)</td></tr>'
          +'</table>',
        opts:[
          canCash
            ?{label:'💰 Cash — '+h.name.split(' ')[0]+' pays $'+sz.sell+' now (+$'+profit+' profit)',say:'You can pay the full $'+sz.sell+' today, and I\'ll start building this week.',cls:'dlg-ok',
              fn:'bgInstall("'+id+'",'+sz.m3+',"cash");bgDlg("'+id+'","installed_welcome")'}
            :{label:'💰 Cash — over their $'+h.budget+' budget',cls:'dlg-dim',disabled:true},
          canLoan
            ?{label:'💳 Loan — they pay $'+lw+'/wk for 12 weeks',say:'You could take a loan and pay $'+lw+' a week for 12 weeks.',cls:'dlg-warn',
              fn:'bgInstall("'+id+'",'+sz.m3+',"loan");bgDlg("'+id+'","installed_loan_welcome")'}
            :{label:'💳 Loan — your loan fund needs $'+(sz.cost-G.fund)+' more (top it up in your workshop)',cls:'dlg-dim',disabled:true},
          canLoan
            ?{label:'⚡ PAYG — you own it, they pay $'+pw+'/wk',say:'Pay as you go: I own the system, and you pay $'+pw+' a week while it works well.',cls:'dlg-warn',
              fn:'bgInstall("'+id+'",'+sz.m3+',"payg");bgDlg("'+id+'","installed_payg_welcome")'}
            :{label:'⚡ PAYG — your loan fund needs $'+(sz.cost-G.fund)+' more',cls:'dlg-dim',disabled:true},
          {label:'← Back to size options',cls:'dlg-neutral',fn:'bgDlg("'+id+'","proposal")'},
        ]
      };
    });

    var preNodes=Object.assign({
      'start':{
        speaker:'owner',text:h.greeting,
        opts:[
          {label:'🐄 How many cows do you keep?',cls:'dlg-neutral',fn:'bgDlg("'+id+'","cows")'},
          {label:'🍲 Tell me about your cooking. How long is the fire burning each day?',cls:'dlg-neutral',fn:'bgDlg("'+id+'","cooking")'},
          {label:'💰 What could you afford, and how would you like to pay?',cls:'dlg-neutral',fn:'bgDlg("'+id+'","budget")'},
          {label:'🔥 I think biogas could really help you. Let me suggest a digester.',cls:'dlg-ok',fn:'bgPropose("'+id+'")'},
          {label:'👋 I\'ll let you get on. See you soon!',cls:'dlg-neutral',fn:'bgLeave()'},
        ]
      },
      'cooking':{
        speaker:'owner',text:h.cookingText,
        opts:[
          {label:'🧮 Let me work out how much gas your cows could make.',cls:'dlg-neutral',fn:'bgDlg("'+id+'","sizing")'},
          {label:'🔥 I know just the thing. Let me suggest a digester.',cls:'dlg-ok',fn:'bgPropose("'+id+'")'},
          {label:'Back',cls:'dlg-neutral',fn:'bgDlg("'+id+'","start")'},
        ]
      },
      'cows':{
        speaker:'owner',
        text:'I have <b>'+h.cows+' cows</b>. I can collect about '+C.DUNG_PER_COW_KG+' kg of dung a day from each — '+h.cows*C.DUNG_PER_COW_KG+' kg daily. You say that produces gas?',
        opts:[
          {label:'"Yes — at 40 litres per kg, that\'s '+gd+' m³/day. Let me explain..." →',cls:'dlg-neutral',fn:'bgDlg("'+id+'","sizing")'},
          {label:'Back',cls:'dlg-neutral',fn:'bgDlg("'+id+'","start")'},
        ]
      },
      'sizing':{
        speaker:'bg',
        text:'<b>Course formula:</b> 1 cow = '+C.DUNG_PER_COW_KG+' kg dung collected/day × '+C.GAS_PER_KG+' m³/kg = '+(C.DUNG_PER_COW_KG*C.GAS_PER_KG).toFixed(2)+' m³ gas/day<br>'
          +'<b>'+h.cows+' cows → '+h.cows*C.DUNG_PER_COW_KG+' kg dung/day → '+gd+' m³ gas/day</b><br>'
          +'Daily feed: '+h.cows*C.DUNG_PER_COW_KG+' kg dung + '+h.cows*C.DUNG_PER_COW_KG+' kg water = '+h.cows*C.DUNG_PER_COW_KG*2+' kg slurry<br>'
          +'Cooking demand: '+h.cook+' m³/day ('+(h.cook/C.STOVE_M3_PER_HR).toFixed(1)+' hrs × '+C.STOVE_M3_PER_HR+' m³/hr)<br>'
          +'<b>'+matchLabel+'</b><br>'
          +'<span style="font-size:0.74rem;color:#888;">⚠️ Untrained households feed inconsistently — real output varies 65–100% of expected.</span>',
        opts:[
          {label:'🔥 So, shall we pick the right size?',cls:'dlg-ok',fn:'bgPropose("'+id+'")'},
          {label:'Back',cls:'dlg-neutral',fn:'bgDlg("'+id+'","start")'},
        ]
      },
      'budget':{
        speaker:'owner',
        text:'My budget is <b>$'+h.budget+'</b>. I would prefer to <b>'+prefLabel(h.payPref)+'</b>. Is that workable?',
        opts:[
          {label:'💬 That\'s workable. I can offer cash, a loan, or pay-as-you-go.',say:'That\'s workable. I can offer cash, a loan, or pay-as-you-go.',cls:'dlg-ok',fn:'bgPropose("'+id+'")'},
          {label:'Back',cls:'dlg-neutral',fn:'bgDlg("'+id+'","start")'},
        ]
      },
      'proposal':{
        speaker:'owner',
        text:'Alright, what would you recommend for us?<br><span style="font-size:0.74rem;color:#666;">('+h.cows+' cows · budget $'+h.budget+' · cooking need '+h.cook+' m³/day · prefers to '+prefLabel(h.payPref)+')</span>',
        opts:SIZES.map(function(sz){
          var canCash2=h.budget>=sz.sell;
          var canLoan2=G.fund>=sz.cost;
          var gasMatch=Math.abs(+(h.cows*C.DUNG_PER_COW_KG*C.GAS_PER_KG).toFixed(2)-h.cook)<=0.18?'✅':
                       (+(h.cows*C.DUNG_PER_COW_KG*C.GAS_PER_KG).toFixed(2))>h.cook*1.4?'⚡':'⚠️';
          var label='💬 I\'d recommend the '+sz.label+': $'+sz.sell+' (good for '+sz.goodFor+')';
          var say='I\'d recommend the '+sz.label+'. It costs $'+sz.sell+'.';
          if(!canLoan2&&!canCash2)return{label:label+' · your loan fund needs $'+(sz.cost-G.fund)+' more',cls:'dlg-dim',disabled:true};
          if(!canCash2)return{label:label+' · over their budget, so loan or PAYG',say:say,cls:'dlg-ask',fn:'bgDlg("'+id+'","confirm_'+sz.m3+'")'};
          return{label:label,say:say,cls:'dlg-ask',fn:'bgDlg("'+id+'","confirm_'+sz.m3+'")'};
        }).concat([{label:'Not today — I\'ll think about it',cls:'dlg-neutral',fn:'bgLeave()'}])
      },
    },installNodes);
    preNodes.menu={speaker:'owner',text:'So, where were we?',opts:preNodes.start.opts};
    return preNodes;
  }

  // ── POST-INSTALLATION ──────────────────────────────────────────────────
  var satText=h.sat>=75?h.satHigh:h.sat>=45?'The system is working, but there have been some issues lately.':h.satLow;
  var greeting2=h.sat>=70?'Bio-Gaz! Welcome back. Things are going well!':h.sat>=40?'Ah Bio-Gaz. Glad you came — we\'ve had some difficulties.':'Bio-Gaz. We need to talk. I\'m not happy.';

  var mainOpts=[{label:'📊 How is the digester working for you?',cls:'dlg-neutral',fn:'bgDlg("'+id+'","status")'}];
  if(h.issues.length)mainOpts.unshift({label:'🔧 I can see something\'s wrong. Tell me what\'s happening.',cls:'dlg-warn',fn:'bgRepair("'+id+'")'});
  if(!h.trained)mainOpts.push({label:'🎓 Can I spend an hour training your family?',cls:'dlg-warn',fn:'bgDlg("'+id+'","train_pitch")'});
  if(!h.smartMeter)mainOpts.push({label:'📡 I\'ve got a smart meter that could really help you.',cls:'dlg-neutral',fn:'bgDlg("'+id+'","meter_pitch")'});
  if(!h.garden)mainOpts.push({label:'🥬 Shall I teach you to grow vegetables with your slurry?',cls:'dlg-ok',fn:'bgDlg("'+id+'","garden")'});
  else if(h.garden==='poor')mainOpts.push({label:'🥀 Your plants look unhappy. Shall we redo the gardening lesson?',cls:'dlg-warn',fn:'bgDlg("'+id+'","garden")'});
  mainOpts.push({label:'🛠️ Want to see equipment that could earn you money?',cls:'dlg-ok',fn:'bgDlg("'+id+'","shop")'});
  mainOpts.push({label:'👋 Goodbye, see you next week!',cls:'dlg-neutral',fn:'bgLeave()'});

  var payInfo='';
  if(h.financing==='loan'&&h.loanWeeksLeft>0)payInfo=' | 💳 Loan: '+h.loanWeeksLeft+' wks left ($'+h.loanWeekly+'/wk)';
  else if(h.financing==='payg')payInfo=' | ⚡ PAYG: $'+h.paygWeekly+'/wk (halves at sat<50%, stops at sat<30%)';

  var nodes={
    'installed_welcome':{
      speaker:'owner',
      text:'Wonderful! I\'m so glad we did this. When will the gas start flowing?',
      opts:[{label:'"Gas starts in 2–4 weeks as microbes establish. Here\'s what you need to do daily..." →',cls:'dlg-neutral',fn:'bgDlg("'+id+'","post_start")'}]
    },
    'installed_loan_welcome':{
      speaker:'owner',
      text:'A loan — perfect! I could not afford the full amount upfront. $'+h.loanWeekly+'/week for 12 weeks is manageable. When does the gas start?',
      opts:[{label:'"2–4 weeks. Keep the daily feeding up and your payments will be easy." →',cls:'dlg-ok',fn:'bgDlg("'+id+'","post_start")'}]
    },
    'installed_payg_welcome':{
      speaker:'owner',
      text:'PAYG — so you own the equipment and I pay $'+h.paygWeekly+'/week? No big upfront cost. That suits me! But please make sure it works well.',
      opts:[{label:'"My weekly income depends on it working — you\'ll be in good hands." →',cls:'dlg-ok',fn:'bgDlg("'+id+'","post_start")'}]
    },
    'post_start':{
      speaker:'bg',
      text:'Feed the digester every day with '+h.cows*C.DUNG_PER_COW_KG+' kg of dung mixed 1:1 with water. Keep the inlet and outlet clear. Check the bag is inflating. <b>Always turn the gas valve off after cooking.</b> I\'ll come back to train your household properly.'
        +(h.financing==='loan'?'<br><br>💳 <b>Loan:</b> $'+h.loanWeekly+'/week for '+h.loanWeeksLeft+' weeks. If satisfaction drops below 30% your payment pauses that week.':'')
        +(h.financing==='payg'?'<br><br>⚡ <b>PAYG:</b> I charge $'+h.paygWeekly+'/week. If you\'re unhappy (sat<50%) I get half. Below 30% — nothing that week. If things get very bad you can demand I remove the system.':''),
      opts:[{label:'"Understood. Thank you!"',cls:'dlg-ok',fn:'bgDlg("'+id+'","start2")'}]
    },
    'start2':{speaker:'owner',text:greeting2,opts:mainOpts},
    'start':{speaker:'owner',text:greeting2,opts:mainOpts},
    'status':{
      speaker:'owner',
      text:satText+'<br><br>'
        +'<div style="background:#f5f5f5;border-radius:6px;padding:0.4rem 0.6rem;font-size:0.75rem;color:#555;line-height:1.8;">'
        +'<b>Expected:</b> '+h.cows*C.DUNG_PER_COW_KG+' kg dung/day → '+gd+' m³/day gas | Stove need: '+h.cook+' m³/day ('+(h.cook/C.STOVE_M3_PER_HR).toFixed(1)+'hrs)<br>'
        +(h.lastProdDay?'<b>Last week actual:</b> fed '+h.lastFeedPct+'% → '+h.lastProdDay+' m³/day produced | cooked '+h.lastCookDay+' m³/day':'<i>No data yet — advance a week first</i>')
        +'<br>Sat: <b>'+h.sat+'%</b>'
        +(h.trained?' | 🎓 Trained':'')+(h.smartMeter?' | 📡 Smart meter':'')
        +((h.equip||[]).length?' | 🛠️ '+h.equip.map(function(e){return eqById(e).emoji;}).join(''):'')+(h.garden?' | 🥬 Veg patch ('+(h.garden==='good'?'thriving':'struggling')+')':'')
        +gasLine(h)
        
        +payInfo
        +'</div>',
      opts:[{label:'Back',cls:'dlg-neutral',fn:'bgDlg("'+id+'","start")'}]
    },
  };

  if(h.issues.length){
    nodes['fix_pitch']={
      speaker:'owner',
      text:'Yes — <b>'+h.issues[0].emoji+' '+h.issues[0].desc+'</b>. It\'s affecting us.<br>'
        +'<span style="font-size:0.78rem;color:#777;">'+h.issues[0].note+'</span>',
      opts:[
        {label:'I\'ll fix it now — $'+h.issues[0].cost,cls:'dlg-red',fn:'bgFix("'+id+'");bgDlg("'+id+'","start")'},
        {label:'I need to come back with funds',cls:'dlg-neutral',fn:'bgDlg("'+id+'","start")'},
      ]
    };
  }

  if(!h.trained){
    nodes['train_pitch']={
      speaker:'bg',
      text:'I\'d like to spend an hour with your household covering:<br>'
        +'1. <b>Daily feeding</b> — the right amount, every day, no skipping<br>'
        +'2. <b>Safety</b> — valve off after cooking, what to do if you smell gas<br>'
        +'3. <b>Checks</b> — how to spot a puncture or pressure drop early<br><br>'
        +'This prevents most of the costly incidents I see. Cost: <b>$'+C.TRAIN_COST+'</b>.',
      opts:[
        {label:'"Yes — that sounds essential." ($'+C.TRAIN_COST+')',cls:'dlg-ok',fn:'bgTrain("'+id+'");bgDlg("'+id+'","train_done")'},
        {label:'Let me think about it',cls:'dlg-neutral',fn:'bgDlg("'+id+'","start")'},
      ]
    };
    nodes['train_done']={
      speaker:'owner',
      text:'That was very useful. I didn\'t realise how important daily feeding consistency was. And I\'ll make sure everyone knows the valve must be closed after cooking.',
      opts:[{label:'Good. I\'ll check back soon.',cls:'dlg-ok',fn:'bgDlg("'+id+'","start")'}]
    };
  }

  if(!h.smartMeter){
    nodes['meter_pitch']={
      speaker:'bg',
      text:'A smart meter monitors your gas pressure 24/7 and sends me an instant alert if anything goes wrong — a pressure drop, a blockage, anything unusual.<br><br>'
        +'Without it, problems go undetected for days. <b>With it, I can often direct a fix before you\'ve even noticed.</b> Cost: <b>$'+C.METER_COST+'</b>.',
      opts:[
        {label:'"That would give me real peace of mind." ($'+C.METER_COST+')',cls:'dlg-ok',fn:'bgSmartMeter("'+id+'");bgDlg("'+id+'","meter_done")'},
        {label:'Not right now',cls:'dlg-neutral',fn:'bgDlg("'+id+'","start")'},
      ]
    };
    nodes['meter_done']={
      speaker:'owner',
      text:'Installed already? So now you\'ll know before I do if something goes wrong?',
      opts:[{label:'"Exactly. You\'re in good hands."',cls:'dlg-ok',fn:'bgDlg("'+id+'","start")'}]
    };
  }

  nodes.shop=shopNode(h);
  EQUIP.forEach(function(e){nodes['eq_'+e.id]=eqNode(h,e);});
  nodes.garden=gardenPitch(h);
  nodes.menu={speaker:'owner',text:'What else can I help you with?',opts:mainOpts};
  return nodes;
}

// ═══════════════════════════════════ VISIT ══════════════════════════════════

window.bgVisit=function(id){
  var h=G.hh.find(function(x){return x.id===id;});
  if(!h)return;
  if(G.at!==id||talkV!==-1)G.chat=[];
  G.at=id;talkV=-1;
  if(Math.abs(h.x-P.x)>NEAR)walkTo(h.x);
  dlgRender(h,'start');
  var k=pendingCh(h);
  if(k){
    if(h.digester)h.chWeek=G.week;
    chAsk('h:'+id,k,k==='eq'?'shop':'menu',h.digester?'Oh, Bio-Gaz, I\'ve been wondering something. ':'Oh, and before we start, a question for the expert! ');
  }
};

window.bgLeave=function(){
  G.at=null;talkV=-1;G.chat=[];
  panel('<p style="color:#888;font-size:0.875rem;margin:0;">Walk along the street with ← → and click a house to visit, or click a villager to chat.</p>');
};

// ═══════════════════════════════════ ACTIONS ════════════════════════════════

window.bgInstall=function(id,m3,mode){
  mode=mode||'cash';
  var h=G.hh.find(function(x){return x.id===id;});
  var sz=SIZES.find(function(x){return x.m3===m3;});
  if(!h||!sz)return;
  var profit=sz.sell-sz.cost;
  var lw=Math.round(sz.sell/C.LOAN_WEEKS);
  var pw=Math.round(sz.fee*C.PAYG_FEE_MULT);

  if(mode==='cash'){
    if(h.budget<sz.sell)return;
    G.capital+=profit;G.earned+=profit;
    h.financing='cash';
    G.log.unshift('🔧 '+sz.label+' at '+h.name+'\'s — Cash +$'+profit+' | $'+sz.fee+'/wk maintenance');
  } else if(mode==='loan'){
    if(G.fund<sz.cost)return;
    G.fund-=sz.cost;
    h.financing='loan';h.loanWeeksLeft=C.LOAN_WEEKS;h.loanWeekly=lw;h.loanLent=sz.cost;h.loanPrLeft=sz.cost;h.loanPr=Math.round(sz.cost/C.LOAN_WEEKS);h.loanPaid=0;
    G.log.unshift('🔧 '+sz.label+' at '+h.name+'\'s — Loan: $'+lw+'/wk × 12 + $'+sz.fee+'/wk maintenance');
  } else if(mode==='payg'){
    if(G.fund<sz.cost)return;
    G.fund-=sz.cost;
    h.financing='payg';h.paygWeekly=pw;h.paygOwed=sz.cost;h.paygLent=sz.cost;h.paygPaid=0;
    G.log.unshift('🔧 '+sz.label+' at '+h.name+'\'s — PAYG: $'+pw+'/wk (you own system)');
  }
  h.digester=sz;
  h.chWeek=G.week;
  h.sat=Math.max(30,Math.min(100,80+Math.round((h.trust-50)/2)));
  drawMap();updateDash();showLog();
};

window.bgFix=function(id){
  var h=G.hh.find(function(x){return x.id===id;});
  if(!h||!h.issues.length)return;
  var c=h.issues[0].cost;
  if(G.capital<c){
    panel(document.getElementById('bg-panel').innerHTML
      +'<p style="color:#b71c1c;font-size:0.79rem;margin:0.3rem 0;">⚠️ Not enough capital ($'+G.capital+' available, need $'+c+'). Earn more first.</p>');
    return;
  }
  G.capital-=c;
  G.log.unshift('✅ Fixed: '+h.issues[0].emoji+' '+h.issues[0].desc+' at '+h.name+'\'s — $'+c);
  h.issues.shift();h.issueAge=0;h.sat=Math.min(100,h.sat+8);
  drawMap();updateDash();showLog();
};

window.bgTrain=function(id){
  var h=G.hh.find(function(x){return x.id===id;});
  if(!h||h.trained||G.capital<C.TRAIN_COST)return;
  G.capital-=C.TRAIN_COST;h.trained=true;
  G.log.unshift('🎓 Trained '+h.name+'\'s household — event risk reduced. Cost: $'+C.TRAIN_COST);
  drawMap();updateDash();showLog();
};

window.bgSmartMeter=function(id){
  var h=G.hh.find(function(x){return x.id===id;});
  if(!h||h.smartMeter||G.capital<C.METER_COST)return;
  G.capital-=C.METER_COST;h.smartMeter=true;
  G.log.unshift('📡 Smart meter at '+h.name+'\'s — instant alerts. Cost: $'+C.METER_COST);
  drawMap();updateDash();showLog();
};

window.bgProdInstall=function(id,mode){
  var h=G.hh.find(function(x){return x.id===id;});
  if(!h||h.prod)return;
  mode=mode||'payg';
  var canDo=G.capital>=C.PROD_COST;
  var canCash=canDo&&h.budget>=C.PROD_SELL;
  var profit=C.PROD_SELL-C.PROD_COST;
  if(mode==='cash'){
    if(!canCash)return;
    G.capital+=profit;G.earned+=profit;
    h.prodFinancing='cash';
    G.log.unshift('⚡ Prod use at '+h.name+'\'s — Cash +$'+profit);
  } else if(mode==='loan'){
    if(!canDo)return;
    G.capital-=C.PROD_COST;
    h.prodFinancing='loan';h.prodLoanWeeksLeft=C.PROD_LOAN_WEEKS;h.prodLoanWeekly=C.PROD_LOAN_WEEKLY;
    G.log.unshift('⚡ Prod use at '+h.name+'\'s — Loan $'+C.PROD_LOAN_WEEKLY+'/wk × '+C.PROD_LOAN_WEEKS);
  } else {
    if(!canDo)return;
    G.capital-=C.PROD_COST;
    h.prodFinancing='payg';
    G.log.unshift('⚡ Prod use at '+h.name+'\'s — PAYG (earn surplus income weekly)');
  }
  h.prod=true;
  drawMap();updateDash();showLog();
};

// ═══════════════════════════════════ WEEK ═══════════════════════════════════

window.bgWeek=function(){
  if(G.phase==='gameover'||G.phase==='won')return;
  G.week++;G.totalWeeks++;
  stopTimer();
  G._wkCap=G.capital;
  var wl=['<b style="color:#1b5e20;">━━ Week '+G.week+' ━━</b>'];
  var paygRemovals=[];

  G.hh.forEach(function(h){
    if(!h.digester)return;

    // ── GAS PRODUCTION ───────────────────────────────────────────────────
    // Course formula: cows × C.DUNG_PER_COW_KG × C.GAS_PER_KG = cows × 0.24 m³/day
    var feedPct = h.trained
      ? Math.round(C.FEED_TRAINED_MIN   + Math.random()*(C.FEED_TRAINED_MAX   - C.FEED_TRAINED_MIN))
      : Math.round(C.FEED_UNTRAINED_MIN + Math.random()*(C.FEED_UNTRAINED_MAX - C.FEED_UNTRAINED_MIN));
    feedPct = Math.min(100, feedPct);
    if(h.sick>0)feedPct=20;   // the family was ill and couldn't feed it
    var dungAll  = h.cows * C.DUNG_PER_COW_KG;
    var dungDay  = Math.min(dungAll, capDung(h.digester));
    if(dungAll>dungDay) wl.push('⚠️ '+h.name+': the digester is too small for all '+h.cows+' cows. Only '+dungDay+' of '+dungAll+' kg of dung a day fits, so the rest is wasted. An upgrade would help.');
    var prodDay  = dungDay * feedPct/100 * C.GAS_PER_KG;
    var gw = +(prodDay * 7).toFixed(2);      // m³/week produced
    h.lastFeedPct = feedPct;
    h.lastProdDay = +prodDay.toFixed(2);

    // ── COOKING DEMAND ───────────────────────────────────────────────────
    // Stove: C.STOVE_M3_PER_HR. h.cook = baseline m³/day.
    var cookVar = h.trained
      ? (C.COOK_TRAINED_MIN   + Math.random()*(C.COOK_TRAINED_MAX   - C.COOK_TRAINED_MIN))
      : (C.COOK_UNTRAINED_MIN + Math.random()*(C.COOK_UNTRAINED_MAX - C.COOK_UNTRAINED_MIN));
    cookVar = Math.max(0.5, Math.min(1.5, cookVar));
    var cookDay  = +(h.cook * cookVar).toFixed(2); // m³/day actually needed this week
    var cw = +(cookDay * 7).toFixed(2);      // m³/week cooking demand
    h.lastCookDay = cookDay;

    var used = Math.min(gw, cw);
    var surp = +(gw - cw).toFixed(2);
    var fewCooking = cookVar < 0.65;  // they forgot / barely used it

    // CO2 savings
    G.co2 += Math.round(used * C.CO2_PER_M3);

    // Smart meter alerts on anomalies
    if(h.smartMeter){
      if(fewCooking && surp > 0.18)
        wl.push('📡 Smart meter at '+h.name+'\'s: very low gas use ('+cookDay+' m³/day) — they may have forgotten to cook. Visit to retrain or offer productive use!');
      else if(feedPct < 75)
        wl.push('📡 Smart meter at '+h.name+'\'s: low pressure — only feeding '+feedPct+'% of needed dung ('+Math.round(dungDay*feedPct/100)+' kg/day). Visit to retrain!');
      else if(surp > 0.5 && !(h.equip||[]).length)
        wl.push('📡 Smart meter at '+h.name+'\'s: consistent surplus '+surp.toFixed(2)+' m³/wk — productive use could earn $'+Math.round(surp*5)+'/week!');
    }

    // Productive-use equipment runs on spare gas and earns the family money; whatever is left over vents
    var spareDay=(gw-cw)/7,inc=0;
    (h.equip||[]).forEach(function(eid){
      var e=eqById(eid),fr=spareDay>0?Math.min(1,spareDay/e.m3d):0;
      if(fr>=0.999){
        spareDay-=e.m3d;G.capital+=e.fee;G.earned+=e.fee;G.wk.profit+=e.fee;h.sat=Math.min(100,h.sat+2);inc+=e.inc;
        wl.push('✅ '+e.emoji+' '+h.name+'\'s '+e.name.toLowerCase()+' '+e.ok+'. The family earned $'+e.inc+' (+$'+e.fee+' service fee for you)');
      } else if(fr>=0.5){
        var pi=Math.round(e.inc*fr);spareDay=0;inc+=pi;G.capital+=e.fee;G.earned+=e.fee;G.wk.profit+=e.fee;h.sat=Math.max(5,h.sat-2);
        wl.push('⚠️ '+e.emoji+' '+h.name+'\'s '+e.name.toLowerCase()+' only got '+Math.round(fr*100)+'% of the gas it needs'+(feedPct<85?' (they only fed '+feedPct+'% of their dung)':'')+', so the family earned $'+pi+' instead of $'+e.inc+'.');
      } else {
        h.sat=Math.max(5,h.sat-6);
        wl.push('❌ '+e.emoji+' '+h.name+': '+e.fail+' (it needs '+e.m3d+' m³/day but only '+Math.max(0,spareDay).toFixed(2)+' was spare)');
        spareDay=0;
      }
    });
    h.wallet=(h.wallet||0)+inc;
    var ventW=+(Math.max(0,spareDay)*7).toFixed(2);
    if(ventW>0.05){
      G.vented=+(G.vented+ventW).toFixed(2);
      wl.push('💨 '+h.name+': '+ventW.toFixed(2)+' m³ of spare gas vented'+(fewCooking?' (they forgot to cook!)':'')+'. Productive-use equipment could put it to work.');
    }
    // the slurry veg patch
    if(h.garden){
      h.gweeks=(h.gweeks||0)+1;
      if(h.garden==='good'){h.sat=Math.min(100,h.sat+3);wl.push('✅ 🥬 '+h.name+'\'s veg patch is thriving on bio-slurry. Fat cabbages and no fertiliser bill!');}
      else {h.sat=Math.max(5,h.sat-2);wl.push('⚠️ 🥀 '+h.name+'\'s vegetables have yellow, scorched leaves. The slurry is being used the wrong way. Retrain them!');}
    }

    // Satisfaction from gas supply
    if(used >= cw * 0.98){
      h.sat = Math.min(100, h.sat + 4);
      wl.push('✅ '+h.name+': cooking met — '+prodDay.toFixed(2)+' m³/day produced, '+cookDay+' m³/day used.');
    } else {
      var def = +(cw - used).toFixed(2);
      var causeNote = h.sick>0 ? 'the family was ill and couldn\'t feed it' : feedPct < 78 ? 'underfeeding ('+feedPct+'% of '+dungDay+' kg/day)' : 'digester may be undersized';
      h.sat = Math.max(5, h.sat + (h.sick>0 ? -4 : h.trained ? -10 : -16));
      wl.push('❌ '+h.name+': deficit '+def+' m³ ('+causeNote+'; made '+prodDay.toFixed(2)+', need '+cookDay+' m³/day) — '+(h.sick>0?'they know it\'s because they were ill':h.trained?'supplements with wood':'frustrated, blames you'));
    }

    // Payment collection: the loan part goes back to your loan fund, the profit to your cash
    if(collectPayments(h,wl)==='remove'){paygRemovals.push(h);wl.push('🚨 '+h.name+': demands the PAYG system is REMOVED (happiness '+h.sat+'%)!');}

    // Issue ageing
    if(h.issues.length){
      h.issueAge=(h.issueAge||0)+1;
      h.sat=Math.max(5,h.sat+(h.smartMeter?-4:-10));
      if(h.issueAge>=3&&!h.smartMeter){
        h.issues[0].cost=Math.round(h.issues[0].cost*1.8);
        wl.push('🚨 CRITICAL at '+h.name+'\'s — ignored 3+ weeks! Repair now $'+h.issues[0].cost);
      }
    } else {
      h.issueAge=0;
      if(Math.random()<(h.trained?C.EVENT_PROB_TRAINED:C.EVENT_PROB_UNTRAINED)+(h.risk||0)){
        var ev=pickEvent(h);
        var out=ev.outcome(h);
        h.sat=Math.max(5,h.sat+out.sat);
        if(out.cost>0){h.issues.push({id:ev.id,emoji:ev.emoji,desc:ev.title,note:out.note,cost:out.cost});h.issueAge=0;}
        wl.push((out.sat<=-30?'🚨':out.sat<=-15?'⚠️':'🔔')+' '+ev.emoji+' '+h.name+': <b>'+ev.title+'</b>');
        wl.push('&nbsp;&nbsp;→ '+out.note);
      }
    }
    if(h.holiday>0)h.holiday--;
    if(h.sick>0)h.sick--;
  });

  // PAYG removals
  paygRemovals.forEach(function(h){
    var lost=Math.max(0,h.paygOwed||0);
    G.capital-=40;
    wl.push('🚨 PAYG system at '+h.name+'\'s REMOVED. The $'+lost+' they still owed is lost from your loan fund, and taking it out cost you $40.');
    h.digester=null;h.financing=null;h.paygWeekly=0;h.paygOwed=0;h.paygLent=0;
  });
  if(G.capital<0&&G.fund>0){var cover=Math.min(G.fund,-G.capital);G.fund-=cover;G.capital+=cover;wl.push('⚠️ 🏦 Your cash ran out, so $'+cover+' was taken from your loan fund to cover it.');}
  if(G.wk.fund>0||G.wk.profit>0)wl.push('💰 Loan book: $'+G.wk.fund+' of loan money came back into your loan fund, and $'+G.wk.profit+' of fees and profit went to your cash.');

  G.log=wl.concat(G.log);
  G._card=drawChance();
  G.log.unshift('🎴 Chance card: '+G._card.e+' '+G._card.t+'. '+G._card.x);
  drawMap();updateDash();showLog();

  var go=checkGameOver();
  if(go){triggerGameOver(go);return;}
  if(checkVillageUnlock())return;

  showWeekModal(wl.slice(1),G.week);
};

// ═══════════════════════════════ GAME OVER / WIN ═════════════════════════════

function checkGameOver(){
  if(G.capital<0||(G.capital<=0&&G.fund<=0&&owedTotal()<=0))return'bankrupt';
  var inst=G.hh.filter(function(h){return h.digester;});
  if(!inst.length)return null;
  var lost=inst.find(function(h){return h.sat<=5;});
  if(lost)return'lost:'+lost.name;
  var avg=inst.reduce(function(a,h){return a+h.sat;},0)/inst.length;
  if(avg<=22){G.critLowWeeks=(G.critLowWeeks||0)+1;if(G.critLowWeeks>=2)return'reputation';}
  else G.critLowWeeks=0;
  return null;
}

function checkVillageUnlock(){
  var vd=VILLAGES[G.village];
  if(!vd.unlockTarget)return false;
  var inst=G.hh.filter(function(h){return h.digester;});
  if(!inst.length)return false;
  var avg=inst.reduce(function(a,h){return a+h.sat;},0)/inst.length;
  if(inst.length>=vd.unlockTarget.installed&&avg>=vd.unlockTarget.sat){
    stopTimer();
    document.getElementById('bg-wkwrap').style.display='none';
    var nextV=G.village+1;
    panel('<div style="text-align:center;padding:0.5rem;">'
      +'<div style="font-size:1.5rem;margin-bottom:0.3rem;">🌍 Village '+(G.village+1)+' Completed!</div>'
      +'<div style="font-size:0.83rem;color:#555;line-height:1.8;">Word of your work has spread to <b>'+VILLAGES[nextV].name+'</b>.<br>Your capital carries over. Let\'s go!</div>'
      +'<button onclick="bgNextVillage()" style="margin-top:0.65rem;background:#1b5e20;color:white;border:none;padding:0.45rem 1.3rem;border-radius:7px;font-size:0.875rem;font-weight:700;cursor:pointer;">Go to '+VILLAGES[nextV].name+' →</button>'
      +'</div>');
    return true;
  }
  return false;
}

window.bgNextVillage=function(){
  stopTimer();
  G.village++;G.week=0;G.phase='setup';G.at=null;G.critLowWeeks=0;
  G.hh=VILLAGES[G.village].hh.map(function(t,i){return newHH(t,i,G.village);});
  G.hh.forEach(function(h){h.trust=Math.min(100,h.trust+(G.refBonus||0));});G.refBonus=0;
  drawMap();updateDash();showLog();
  document.getElementById('bg-wkwrap').style.display='none';
  placeAt(240);
  panel('<div style="color:#555;font-size:0.875rem;line-height:1.7;">'
    +'<b style="color:#1b5e20;">Welcome to '+VILLAGES[G.village].name+'!</b> Capital: $'+G.capital+'.<br>'
    +'New households, same principles — size correctly, train customers, respond fast.<br>'
    +'👆 <em>Walk along the street and click a house to start. Timer is running!</em></div>');
  startTimer();
};

function triggerGameOver(reason){
  stopTimer();
  G.phase='gameover';
  document.getElementById('bg-wkwrap').style.display='none';
  var inst=G.hh.filter(function(h){return h.digester;});
  var avg=inst.length?Math.round(inst.reduce(function(a,h){return a+h.sat;},0)/inst.length):0;
  var score=Math.round(G.earned*0.4+avg*5+G.co2*0.3-G.vented*10+G.totalWeeks*8);
  var reasonHtml='',tips='';
  if(reason==='bankrupt'){
    reasonHtml='<div style="background:#ffebee;border:1px solid #ef9a9a;border-radius:6px;padding:0.45rem 0.7rem;margin:0.4rem 0;font-size:0.8rem;color:#b71c1c;">💸 <b>You ran out of money.</b> Repair costs mounted faster than income.</div>';
    tips='PAYG customers who refuse payment drain you fast. Fix issues early, train customers (reduces events 60%), and balance cash vs loan vs PAYG installs.';
  } else if(reason.startsWith('lost:')){
    var nm=reason.split(':')[1];
    reasonHtml='<div style="background:#ffebee;border:1px solid #ef9a9a;border-radius:6px;padding:0.45rem 0.7rem;margin:0.4rem 0;font-size:0.8rem;color:#b71c1c;">😡 <b>'+nm+' removed their digester</b> and warned the whole village. Your reputation is gone.</div>';
    tips='Train customers before advancing weeks — untrained households lose satisfaction fast. PAYG customers can demand removal at 10% sat.';
  } else {
    reasonHtml='<div style="background:#ffebee;border:1px solid #ef9a9a;border-radius:6px;padding:0.45rem 0.7rem;margin:0.4rem 0;font-size:0.8rem;color:#b71c1c;">📉 <b>Reputation collapsed.</b> Average satisfaction below 20% for 2 weeks.</div>';
    tips='Match digester size to cow count carefully — a gas deficit tanks satisfaction every week (Session 2 sizing formula).';
  }
  var grade=score>=1500?'🌟 Entrepreneur!':score>=900?'👍 Solid effort!':score>=400?'📖 Still learning...':'🔁 Try again!';
  panel('<div style="padding:0.2rem;">'
    +'<div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.3rem;">'
    +'<span style="font-size:1.4rem;">'+grade+'</span>'
    +'<div style="font-size:1.1rem;font-weight:800;color:#1b5e20;">Score: '+score+' | '+G.totalWeeks+' weeks</div>'
    +'</div>'+reasonHtml
    +'<div style="font-size:0.79rem;color:#555;line-height:1.8;">💰 $'+G.earned+' earned &nbsp;|&nbsp; 😊 '+avg+'% sat &nbsp;|&nbsp; 🌱 '+G.co2+' kg CO₂ &nbsp;|&nbsp; 💨 '+G.vented.toFixed(1)+' m³ vented</div>'
    +'<div style="background:#fff8e1;border:1px solid #ffe082;border-radius:6px;padding:0.35rem 0.6rem;margin:0.35rem 0;font-size:0.77rem;color:#555;">💡 '+tips+'</div>'
    +'<button onclick="bgReset()" style="background:#1b5e20;color:white;border:none;padding:0.42rem 1.2rem;border-radius:7px;font-size:0.84rem;font-weight:700;cursor:pointer;margin-top:0.15rem;">▶ Play Again</button>'
    +'</div>');
}

// ═══════════════════════════════════ RESET ══════════════════════════════════

function showStartPanel(){
  panel(
    '<div style="text-align:center;padding:0.8rem 0.5rem;">'
    +'<div style="font-size:2.2rem;margin-bottom:0.3rem;">🌿⚡🌿</div>'
    +'<div style="font-size:1rem;font-weight:800;color:#1b5e20;margin-bottom:0.4rem;">Bio-Gaz: Village Energy Entrepreneur</div>'
    +'<div style="font-size:0.82rem;color:#555;line-height:1.7;margin-bottom:0.75rem;">'
    +'You have <b>$'+C.START_CAPITAL+' cash</b> and a <b>$'+C.START_FUND+' loan fund</b>. Five households need biogas: visit them, negotiate <b>Cash / Loan / PAYG</b>, train them, and keep them happy.<br>'
    +'<b>⏱ A clock counts down each week</b> (2 minutes, or set your own on the next screen). When the sun sets, the week ends!'
    +'</div>'
    +'<button onclick="bgBoard()" style="background:#fff;color:#1b5e20;border:2px solid #1b5e20;padding:0.6rem 1.2rem;border-radius:9px;font-size:0.95rem;font-weight:800;cursor:pointer;margin-right:0.5rem;">🏆 Leaderboard</button>'
    +'<button onclick="bgIntro(0)" style="background:#1b5e20;color:white;border:none;padding:0.65rem 2.2rem;border-radius:9px;font-size:1rem;font-weight:800;cursor:pointer;box-shadow:0 3px 10px rgba(27,94,32,0.35);">▶ Start Game</button>'
    +'</div>'
  );
}

window.bgStartGame=function(){
  G.started=true;
  panel('<div style="color:#555;font-size:0.875rem;line-height:1.75;">'
    +'<b style="color:#1b5e20;">Welcome, Bio-Gaz!</b> The clock is running — you have '+fmtSecs(C.TIMER_SECS)+' before the week ends!<br>'
    +'<b>Walk</b> along the street with ← → and <b>click a house</b> to talk to the family. Chat to villagers on the way, as they know who needs biogas!<br>'
    +'Ask about their cows, cooking, and budget — then choose the right system and payment model.<br>'
    +'🏠 <b>Click your workshop</b> to see your loan book, change clothes or make a cup of chai. Hungry? Eat at the market! 🍲</div>');
  startTimer();
};

window.bgReset=function(){
  initState();drawMap();updateDash();showLog();
  document.getElementById('bg-wkwrap').style.display='none';
  placeAt(240);
  showStartPanel();
};


// ═══════════════════════ YOU: character, pet, outfits, food and a chicken ═══════════════════
// ME stays the same when you press Play Again. G.me resets every game.
var ME={skin:'#8d5524',hair:'cap',shirt:'#f57f17',pet:'dog'};
var SKINS=['#f1c27d','#c68642','#8d5524','#5d4037'];
var HAIRS=[['cap','🧢 Cap'],['short','✂️ Short hair'],['wrap','🧣 Head wrap'],['hat','👒 Sun hat']];
var SHIRTS=['#f57f17','#2e7d32','#1565c0','#c62828','#6a1b9a','#00838f'];
var PETS=[['dog','🐕 Dog'],['cat','🐈 Cat'],['goat','🐐 Goat'],['duck','🦆 Duck']];
var PETNAME={dog:'dog',cat:'cat',goat:'goat',duck:'duck'};
var OUTFITS={
  work:{name:'Bio-Gaz work shirt',emoji:'👕',price:0,desc:'Your trusty work shirt.',look:function(){return {shirt:ME.shirt,pants:'#1565c0'};}},
  kitenge:{name:'Kitenge shirt',emoji:'🌺',price:12,desc:'Bright and local. People love it.',look:function(){return {shirt:'#ff7043',pants:'#3e2723',pat:'kitenge'};}},
  suit:{name:'Smart shirt and tie',emoji:'👔',price:20,desc:'Looks professional: new families trust you a little more. Not for messy repairs!',look:function(){return {shirt:'#eceff1',pants:'#263238',pat:'tie'};}},
  football:{name:'Football shirt',emoji:'⚽',price:10,desc:'The kids think you are very cool.',look:function(){return {shirt:'#e53935',pants:'#fafafa',pat:'ball'};}},
  safety:{name:'Safety overalls, boots and gloves',emoji:'🦺',price:18,desc:'Keeps slurry germs off you when you do repairs (Session 4).',look:function(){return {shirt:'#ff9800',pants:'#ff9800',pat:'vis'};}}
};
var OUTFIT_SAY={
  kitenge:{kid:'Ooh, your shirt is SO colourful! Like a parrot!',old:'Ah, a kitenge! Now you look like one of us.',any:'Nice kitenge! Who is your tailor? It suits you.'},
  suit:{kid:'Why are you so smart today? Are you going to a wedding?',old:'A tie! Very professional. My grandson should dress like you.',any:'Wow, a shirt and tie! Are you a bank manager now?',farm:'A tie? In the fields? You will get slurry on it, my friend!'},
  football:{kid:'Cool shirt!! Do you support Gor Mahia or Simba? Let\'s play football later!',old:'Football? At your age? Heh heh.',any:'Nice shirt! Did you watch the match on Saturday?'},
  safety:{kid:'You look like an astronaut! Are you going to the moon?',old:'Boots and gloves. Good. A careful technician lives long.',any:'All that orange! Nobody will lose you in the dark.'}
};
var FOOD=[
  {id:'chai',e:'☕',n:'Chai and a mandazi',p:2,en:25},
  {id:'chapati',e:'🫓',n:'Chapati and beans',p:3,en:40},
  {id:'ugali',e:'🍲',n:'Ugali and sukuma wiki',p:3,en:50},
  {id:'rolex',e:'🌯',n:'A rolex (chapati rolled round an omelette)',p:4,en:60}
];
var SNACK={banana:{e:'🍌',n:'a banana',p:1,en:12,say:'One banana, please!'},egg:{e:'🥚',n:'a boiled egg',p:1,en:10,say:'A boiled egg, please!'},carrot:{e:'🥕',n:'a carrot',p:1,en:8,say:'Just one carrot to munch, please!'}};

var HEN={own:false,mode:'follow',x:0,dir:1,t:0};
var LEAD=null,RACE=null,FOLLOWER=null,FXS=[],fxN=0,PETFX=0;
P.jump=0;

function myLook(){
  var me=(G&&G.me)||{outfit:'work'};
  var o=(OUTFITS[me.outfit]||OUTFITS.work).look();
  return Object.assign({skin:ME.skin,hair:ME.hair,wrap:'#7e57c2',toolbox:!me.noTools},o);
}
function speedMul(){var e=G&&G.me?G.me.energy:100;return e<=0?0.45:e<20?0.6:1;}
function vstOf(i){G.vst[G.village]=G.vst[G.village]||{};return G.vst[G.village][i]=G.vst[G.village][i]||{ch:{}};}
function vOf(i){return (VILLAGERS[G.village]||[])[i];}
function hOf(id){return G.hh.find(function(x){return x.id===id;});}
function eat(n){G.me.energy=Math.max(0,Math.min(100,G.me.energy+n));}
function hint(msg){var hn=document.getElementById('bg-hint');if(!hn)return;hn.textContent=msg;hn.style.opacity='1';clearTimeout(hint._t);hint._t=setTimeout(function(){hn.style.opacity='0';},3800);}

// ─── pets ───
function petSVG(k,noid){
  var fid=noid?'':' id="bg-dogf"';
  if(k==='cat')return '<g'+fid+'>'
    +'<g><path d="M-13 -12 q-10 -4 -9 -20" stroke="#ef6c00" stroke-width="3.5" fill="none" stroke-linecap="round"/><animateTransform attributeName="transform" type="rotate" values="-12 -13 -12;14 -13 -12;-12 -13 -12" dur="1.6s" repeatCount="indefinite"/></g>'
    +[-10,-5,5,9].map(function(x){return '<rect x="'+x+'" y="-9" width="4" height="9" rx="2" fill="#ffb74d" stroke="'+OUT+'" stroke-width="1.3"/>';}).join('')
    +'<rect x="-14" y="-19" width="27" height="12" rx="6" fill="#ffb74d" stroke="'+OUT+'" stroke-width="2"/>'
    +'<path d="M-8 -18 v9 M-2 -18 v9" stroke="#ef6c00" stroke-width="2"/>'
    +'<circle cx="14" cy="-21" r="7" fill="#ffb74d" stroke="'+OUT+'" stroke-width="2"/>'
    +'<path d="M9 -26 l1 -7 l5 5 z M15 -27 l4 -6 l2 7 z" fill="#ffb74d" stroke="'+OUT+'" stroke-width="1.5" stroke-linejoin="round"/>'
    +'<circle cx="16.5" cy="-22" r="1.4" fill="#212121"/><path d="M19 -19 h6 M19 -18 l5 2" stroke="#5d4037" stroke-width="0.8"/></g>';
  if(k==='goat')return '<g'+fid+'>'
    +'<path d="M-15 -22 l-4 -5" stroke="'+OUT+'" stroke-width="2.5" stroke-linecap="round"/>'
    +[-11,-5,5,10].map(function(x){return '<rect x="'+x+'" y="-12" width="4" height="12" rx="1.5" fill="#eeeeee" stroke="'+OUT+'" stroke-width="1.3"/>';}).join('')
    +'<rect x="-15" y="-25" width="30" height="15" rx="7" fill="#eeeeee" stroke="'+OUT+'" stroke-width="2"/>'
    +'<ellipse cx="-4" cy="-19" rx="5" ry="3.5" fill="#bdbdbd"/>'
    +'<rect x="11" y="-33" width="11" height="13" rx="5" fill="#eeeeee" stroke="'+OUT+'" stroke-width="2"/>'
    +'<path d="M13 -33 q-3 -8 -8 -8 M18 -33 q0 -8 -5 -10" stroke="#8d6e63" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    +'<path d="M19 -21 l1 6 l2 -6" fill="#bdbdbd" stroke="'+OUT+'" stroke-width="1"/>'
    +'<circle cx="18" cy="-28" r="1.4" fill="#212121"/><ellipse cx="9" cy="-29" rx="4" ry="2" fill="#bdbdbd" stroke="'+OUT+'" stroke-width="1"/></g>';
  if(k==='duck')return '<g'+fid+'>'
    +'<path d="M-3 -6 v6 h-4 M3 -6 v6 h4" stroke="#ff8f00" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
    +'<g><ellipse cx="0" cy="-12" rx="12" ry="8" fill="#fff176" stroke="'+OUT+'" stroke-width="2"/><path d="M-11 -14 l-6 -4 l1 7z" fill="#fff176" stroke="'+OUT+'" stroke-width="1.5"/>'
    +'<ellipse cx="-2" cy="-12" rx="6" ry="4" fill="#fdd835" stroke="'+OUT+'" stroke-width="1"/>'
    +'<circle cx="9" cy="-23" r="6.5" fill="#fff176" stroke="'+OUT+'" stroke-width="2"/><path d="M14 -23 l8 1 l-8 3 z" fill="#ff8f00" stroke="'+OUT+'" stroke-width="1"/><circle cx="11" cy="-25" r="1.4" fill="#212121"/>'
    +'<animateTransform attributeName="transform" type="rotate" values="-5 0 0;5 0 0;-5 0 0" dur="0.5s" repeatCount="indefinite"/></g></g>';
  return noid?dogSVG().replace(' id="bg-dogf"','').replace(' id="bg-dogl"',''):dogSVG();
}

// ─── outfits on the body ───
function outfitBits(L){
  var s='';
  if(L.pat==='kitenge')s+=[[-5,-40],[4,-37],[-3,-29],[5,-27],[0,-33]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.3" fill="#ffeb3b" stroke="#4e342e" stroke-width="0.6"/>';}).join('');
  else if(L.pat==='tie')s+='<path d="M-5 -46 l5 5 l5 -5" fill="#fff" stroke="'+OUT+'" stroke-width="1"/><path d="M0 -41 l-2.6 3 l2.6 15 l2.6 -15 z" fill="#c62828" stroke="'+OUT+'" stroke-width="0.8"/>';
  else if(L.pat==='ball')s+='<rect x="-10" y="-39" width="20" height="3.5" fill="#fff"/><text x="0" y="-24" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">10</text>';
  else if(L.pat==='vis')s+='<rect x="-10" y="-37" width="20" height="3" fill="#fff59d"/><rect x="-10" y="-28" width="20" height="3" fill="#fff59d"/>';
  return s;
}
function toolboxSVG(){return '<g transform="translate(6,-23)"><rect x="-6" y="0" width="13" height="9" rx="1.5" fill="#d32f2f" stroke="'+OUT+'" stroke-width="1.2"/><path d="M-2 0 v-3 h5 v3" stroke="'+OUT+'" stroke-width="1.2" fill="none"/></g>';}

// ─── floating words and emoji ───
function fx(x,y,txt){
  var g=document.getElementById('bg-fx');if(!g)return;
  var id='bgfx'+(fxN++);
  g.insertAdjacentHTML('beforeend','<text id="'+id+'" x="'+x+'" y="'+y+'" text-anchor="middle" font-size="15" font-weight="900" fill="#3e2723" stroke="#fff" stroke-width="3" paint-order="stroke">'+txt+'</text>');
  FXS.push({id:id,y:y,t:0});
}

// ─── props that appear when someone shows you something ───
function propSVG(p){
  var x=p.x,b=HB+20,s='<g>';
  if(p.t==='coop'){
    s+='<path d="M'+(x-22)+' '+b+' v-22 l22 -14 l22 14 v22 z" fill="#bcaaa4" stroke="'+OUT+'" stroke-width="2"/><rect x="'+(x-7)+'" y="'+(b-14)+'" width="14" height="14" fill="#5d4037"/>'
      +'<g transform="translate('+(x+32)+','+(b+2)+')">'+chickenSVG('0.2','#ffb74d')+'</g>'
      +'<ellipse cx="'+(x+50)+'" cy="'+(b-2)+'" rx="3.5" ry="4.5" fill="#fff8e1" stroke="'+OUT+'" stroke-width="1"/>'
      +'<ellipse cx="'+(x-34)+'" cy="'+(b-2)+'" rx="11" ry="4" fill="#8d6e63" stroke="'+OUT+'" stroke-width="1"/>'
      +'<g transform="translate('+(x)+','+(b-44)+')">'+pill(0,0,'🐔 Mpira\'s house','#fffde7','#4e342e')+'</g>';
  } else if(p.t==='fruitpile'){
    s+='<path d="M'+(x-30)+' '+b+' q30 -36 60 0 z" fill="#6d4c41" stroke="'+OUT+'" stroke-width="1.5"/>';
    for(var k=0;k<9;k++)s+='<circle cx="'+(x-20+(k%5)*10)+'" cy="'+(b-6-Math.floor(k/5)*9)+'" r="5" fill="'+['#8d6e63','#a1887f','#827717','#6d4c41'][k%4]+'" stroke="'+OUT+'" stroke-width="0.8"/>';
    for(var f=0;f<3;f++)s+='<circle cx="'+(x-8+f*9)+'" cy="'+(b-28)+'" r="1.6" fill="#212121"><animate attributeName="cy" values="'+(b-28)+';'+(b-36)+';'+(b-26)+';'+(b-28)+'" dur="'+(0.6+f*0.2)+'s" repeatCount="indefinite"/><animate attributeName="cx" values="'+(x-8+f*9)+';'+(x-2+f*9)+';'+(x-12+f*9)+';'+(x-8+f*9)+'" dur="'+(0.9+f*0.15)+'s" repeatCount="indefinite"/></circle>';
    s+='<g transform="translate('+x+','+(b-46)+')">'+pill(0,0,'🪰 Rotten fruit','#fffde7','#4e342e')+'</g>';
  } else if(p.t==='science'){
    s+='<rect x="'+(x-24)+'" y="'+(b-20)+'" width="48" height="5" fill="#a1887f" stroke="'+OUT+'" stroke-width="1.3"/><path d="M'+(x-20)+' '+(b-15)+' v15 M'+(x+20)+' '+(b-15)+' v15" stroke="#6d4c41" stroke-width="3"/>'
      +'<rect x="'+(x-7)+'" y="'+(b-40)+'" width="14" height="20" rx="4" fill="#b3e5fc" stroke="'+OUT+'" stroke-width="1.5" opacity="0.9"/><rect x="'+(x-6)+'" y="'+(b-30)+'" width="12" height="9" fill="#6d4c41"/>'
      +'<circle cx="'+x+'" cy="'+(b-50)+'" r="8" fill="#ec407a" stroke="'+OUT+'" stroke-width="1.5"><animate attributeName="r" values="6;11;6" dur="4s" repeatCount="indefinite"/><animate attributeName="cy" values="'+(b-47)+';'+(b-52)+';'+(b-47)+'" dur="4s" repeatCount="indefinite"/></circle>'
      +'<g transform="translate('+x+','+(b-70)+')">'+pill(0,0,'🔬 Zawadi\'s experiment','#fffde7','#4e342e')+'</g>';
  } else if(p.t==='yellowmaize'){
    for(var m=0;m<4;m++){var mx=x-24+m*16;s+='<g transform="translate('+mx+','+b+')"><path d="M0 0 V-30" stroke="#9e9d24" stroke-width="3"/><path d="M0 -10 q-10 -2 -12 4 M0 -18 q10 -4 12 0 M0 -25 q-8 -6 -10 -2" stroke="#d4b04a" stroke-width="3" fill="none" stroke-linecap="round"/></g>';}
    s+='<g transform="translate('+x+','+(b-44)+')">'+pill(0,0,'🍂 Yellow leaves','#fffde7','#bf360c')+'</g>';
  } else if(p.t==='flag'){
    s+='<path d="M'+x+' '+b+' V'+(b-54)+'" stroke="#5d4037" stroke-width="3"/><path d="M'+x+' '+(b-54)+' h22 l-6 7 l6 7 h-22 z" fill="#e53935" stroke="'+OUT+'" stroke-width="1.5"><animate attributeName="d" values="M'+x+' '+(b-54)+' h22 l-6 7 l6 7 h-22 z;M'+x+' '+(b-54)+' h20 l-4 7 l4 7 h-20 z;M'+x+' '+(b-54)+' h22 l-6 7 l6 7 h-22 z" dur="0.6s" repeatCount="indefinite"/></path>'
      +'<g transform="translate('+x+','+(b-64)+')">'+pill(0,0,'🏁 FINISH','#fffde7','#b71c1c')+'</g>';
  }
  return s+'</g>';
}
function addProp(t,x){G.props=(G.props||[]).filter(function(p){return p.t!==t;});G.props.push({t:t,x:Math.round(x)});drawMap();}
function dropProp(t){G.props=(G.props||[]).filter(function(p){return p.t!==t;});drawMap();}

// ═══════════════════════ MORE PEOPLE: kiosks, clothes stalls and cheeky kids ═══════════════════
[[{name:'Mama Ntilie',hello:'Karibu! Chai, chapati, ugali… sit, sit! You look hungry!',day:'Busy busy! Lunchtime is my rush hour.',look:{skin:'#6d4c41',shirt:'#fdd835',pants:'#fdd835',hair:'wrap',wrap:'#e53935',dress:true}},
  {name:'Mama Mitumba',role:'Clothes stall',hello:'Karibu! The finest second-hand clothes in Mwanzo. Try something on!',day:'A new bale came today. Very exciting!',look:{skin:'#5d4037',shirt:'#1e88e5',pants:'#1e88e5',hair:'wrap',wrap:'#fdd835',dress:true}},
  {name:'Tumaini',prank:'scare',look:{skin:'#5d4037',shirt:'#ff7043',pants:'#5d4037',hair:'short',kid:true}}],
 [{name:'Mama Lishe',hello:'Chapati! Hot chapati! Come, come, before it is all gone!',day:'I have made 200 chapatis since sunrise. My arms are like a wrestler\'s!',look:{skin:'#795548',shirt:'#43a047',pants:'#43a047',hair:'wrap',wrap:'#ff7043',dress:true}},
  {name:'Fundi Ali',role:'Tailor',hello:'Jambo! I can sew anything. ANYTHING. A shirt, a dress, a Bio-Gaz badge…',day:'Three wedding outfits to finish by Saturday. No sleep for Ali!',look:{skin:'#4e342e',shirt:'#5c6bc0',pants:'#37474f',hair:'cap2'}},
  {name:'Jabali',prank:'tools',look:{skin:'#4e342e',shirt:'#26a69a',pants:'#37474f',hair:'short',kid:true}}],
 [{name:'Mama Chakula',hello:'Welcome, welcome! Today: beans, ugali and the best rolex in Mwisho!',day:'The cattle market brought lots of hungry customers today.',look:{skin:'#5d4037',shirt:'#ef5350',pants:'#ef5350',hair:'wrap',wrap:'#ffee58',dress:true}},
  {name:'Bi Kitenge',role:'Clothes stall',hello:'Look at these colours! Kitenge from the coast, the brightest in the country!',day:'Business is good. Everyone wants to look smart for the harvest festival.',look:{skin:'#6d4c41',shirt:'#ab47bc',pants:'#ab47bc',hair:'wrap',wrap:'#26c6da',dress:true}},
  {name:'Makena',prank:'valve',look:{skin:'#795548',shirt:'#ec407a',pants:'#ec407a',hair:'short',dress:true,kid:true}}]
].forEach(function(t,vi){
  VILLAGERS[vi].push({name:t[0].name,role:'Food kiosk',kind:'food',ch:'kiosk',stall:'food',hello:t[0].hello,day:t[0].day,
    buy:'A digester for my kiosk? Maybe! But I have no cows, and I cook all day. Let us talk properly some time.',look:t[0].look});
  VILLAGERS[vi].push({name:t[1].name,role:t[1].role,kind:'clothes',ch:'gloves',stall:'clothes',hello:t[1].hello,day:t[1].day,
    buy:'A digester? I have no cows, only clothes! But I can make you look like a proper businessperson.',look:t[1].look});
  VILLAGERS[vi].push({name:t[2].name,role:'Cheeky kid',kind:'prank',prank:t[2].prank,ch:null,hello:'Hee hee hee! 😜',day:'I am having the BEST day. Hee hee.',
    buy:'Me? Buy a digester? Hee hee, I only have 20 shillings and a frog.',look:t[2].look});
});
// who shows you what (see FOLLOW)
VILLAGERS[0][5].follow='hen';VILLAGERS[0][1].follow='fruit';
VILLAGERS[1][5].follow='race';VILLAGERS[1][7].follow='fruit';
VILLAGERS[2][5].follow='science';VILLAGERS[2][1].follow='fruit';
VILLAGERS.forEach(function(vl){vl.forEach(function(v){if(v.kind==='farmer')v.follow='maize';v.orig={hello:v.hello,ch:v.ch,look:Object.assign({},v.look)};});});
function resetVillagers(){VILLAGERS.forEach(function(vl){vl.forEach(function(v){v.hello=v.orig.hello;v.ch=v.orig.ch;v.look=Object.assign({},v.orig.look);});});}

// ─── "Follow me!" scenes ───
var FOLLOW={
  hen:{btn:'🐔 You have a chicken? Can I meet her?',go:'YES! Follow me! Mpira lives in front of our house!',x:function(){return houseX(1)+195;},prop:'coop',ch:'f_hen',
    arrive:'This is Mpira! 🐔 And look at that pile of chicken poo. I have to sweep it up EVERY day. Grandpa says it is useless. ',next:function(i){return '@bgFollowGift('+i+')';}},
  fruit:{btn:'🍌 Show me this rotten fruit!',go:'Come, come! It is round the back of the market. Hold your nose!',x:function(){return STALL_X[3]+72;},prop:'fruitpile',ch:'f_fruit',
    arrive:'Here! 🪰 Look at it all. Every week, a whole pile like this. '},
  science:{btn:'🔬 What are you learning at school?',go:'Come and see my science project! It is outside our house. Follow me!',x:function(){return houseX(3)+195;},prop:'science',ch:'f_balloon',
    arrive:'Ta-da! 🎈 I put cow dung and water in a bottle and tied a balloon on top. And look, the balloon is blowing up all by itself! ',next:function(i){return "@bgFollowNext("+i+",'f_light')";}},
  maize:{btn:'🌽 How are your crops doing?',go:'Not so good… Come, let me show you my maize.',x:function(){return 2800;},prop:'yellowmaize',ch:'f_maize',
    arrive:'Look at these leaves 🍂. Yellow from the bottom up, and the plants are short. '},
  race:{btn:'🏃 A race? You\'re on!',race:true}
};
window.bgFollow=function(i){
  var v=vOf(i),w=WALKERS[i];if(!v||!w)return;
  var f=FOLLOW[v.follow];if(!f)return;
  var st=vstOf(i);st.fol=1;
  if(f.race){startRace(i);return;}
  var dest=f.x();
  addProp(f.prop,dest);
  chatPush('them',f.go);
  chatRender(tgt('v:'+i),[{label:'🚶 Following '+v.name+'…',cls:'dlg-dim',disabled:true}]);
  if(w.fixed&&w.home==null)w.home=w.x;
  var stand=dest+(dest>w.x?-40:40);
  LEAD={i:i,x:stand,sp:110,cb:function(){
    chAsk('v:'+i,f.ch,f.next?f.next(i):'menu',f.arrive);
  }};
};
window.bgFollowNext=function(i,key){chAsk('v:'+i,key,'menu','');};
window.bgFollowGift=function(i){
  eat(10);updateHud();
  chatPush('them','Oh! Mpira laid an egg! 🥚 Here, it is for you, Bio-Gaz.');
  chatPush('toast','🥚 A fresh egg! <b>+10 energy</b>');
  chatRender(tgt('v:'+i),vNode(vOf(i),i,'menu').opts);
};

// ─── race ───
function startRace(i){
  var v=vOf(i),w=WALKERS[i];
  var dir=P.x+440<WORLD_W-130?1:-1,goal=P.x+dir*420;
  w.x=P.x+dir*6;w.dir=dir;
  addProp('flag',goal);
  talkV=-1;
  chatPush('them','To the red flag! Ready… steady… GO! 🏁');
  chatRender(tgt('v:'+i),[{label:'🏃 Hold '+(dir>0?'→':'←')+' to run!',cls:'dlg-dim',disabled:true}]);
  hint('🏃 RACE! Hold '+(dir>0?'→':'←')+' as fast as you can!');
  RACE={i:i,goal:goal,dir:dir,sp:165};
}
function finishRace(win){
  var i=RACE.i,v=vOf(i);RACE=null;
  if(WALKERS[i]){WALKERS[i].pause=5;WALKERS[i].tag=2.5;}
  dropProp('flag');
  talkV=i;
  if(win){
    eat(15);wordOfMouth(1);
    chatPush('them','Nooo! You\'re so FAST! OK, OK, you win. Here, have my mango 🥭');
    chatPush('toast','🏆 <b>You won the race!</b> 🥭 +15 energy. The kids think you\'re great.');
  } else {
    chatPush('them',G.me.energy<20?'Ha ha! I WIN! You were SO slow… are you hungry? Go and eat something!':'Ha ha ha! I WIN! Biogas engineers are slow!');
    chatPush('toast',G.me.energy<20?'🥱 You were too hungry to run fast. Eat at the market kiosk!':'Kito wins! Want a rematch?');
  }
  var opts=vNode(v,i,'menu').opts.filter(function(o){return o.fn!=='bgFollow('+i+')';});
  opts.unshift({label:'🔁 Rematch!',say:'Rematch! Best of three!',cls:'dlg-ok',fn:'bgFollow('+i+')'});
  chatRender(tgt('v:'+i),opts);
}

// ─── a villager walks with you to see a working digester ───
function showcase(){
  return G.hh.filter(function(h){return h.digester&&!h.issues.length;}).sort(function(a,b){return b.sat-a.sat;})[0]||null;
}
window.bgWalkWith=function(i,kind){
  var v=vOf(i),h=showcase();if(!v||!h)return;
  if(kind==='popcorn'){
    if(G.capital<2){chatPush('toast','💸 You need $2 for a bag of popcorn maize.');chatRender(tgt('v:'+i),vNode(v,i,'menu').opts);return;}
    G.capital-=2;updateDash();
  }
  FOLLOWER={i:i,kind:kind,h:h.id};
  chatPush('them',kind==='popcorn'?'POPCORN?! Everybody, come on! 🏃🏃🏃':'Now? Yes! Lead the way!');
  chatRender(tgt('v:'+i),[{label:'🚶 Walking to '+h.name+'\'s house…',cls:'dlg-dim',disabled:true}]);
  walkTo(h.x-26,function(){arriveWith(i);});
};
function arriveWith(i){
  var F=FOLLOWER;FOLLOWER=null;if(!F)return;
  var v=vOf(i),h=hOf(F.h),st=vstOf(i),w=WALKERS[i];if(w)w.pause=8;
  talkV=i;
  if(F.kind==='popcorn'){
    fx(h.x,HB-60,'🍿 POP!');setTimeout(function(){fx(h.x+20,HB-70,'🍿🍿 POP POP!');},500);setTimeout(function(){fx(h.x-20,HB-80,'🍿🍿🍿');},1000);
    h.sat=Math.min(100,h.sat+4);wordOfMouth(2);
    chatPush('them','POP! POP! POP! Popcorn cooked on COW POO GAS! I\'m telling EVERYONE!');
    chatPush('toast','🍿 <b>Biogas popcorn party at '+h.name+'\'s!</b> Half the street came to watch the blue flame. Seeing biogas working is the best advert there is (Session 8). '+h.name.split(' ')[0]+' is proud (+4 happiness).');
  } else {
    st.conv=1;G.capital+=30;G.earned+=30;G.orders=(G.orders||0)+1;wordOfMouth(3);h.sat=Math.min(100,h.sat+3);
    var nb=!G.know[8];G.know[8]=true;
    chatPush('toast','🏠 '+h.name+' lights the stove and shows '+v.name+' the clean blue flame, the full gas bag and the bio-slurry garden.');
    chatPush('them','I have seen it with my own eyes! No smoke at all! Here is a <b>$30 deposit</b>. Put me on your list for after the harvest.');
    chatPush('toast','📒 <b>New order: +$30 deposit.</b> A working digester next door is the most convincing sales pitch there is (Session 8).'+(nb?'<br>📚 <b>Session 8 badge earned: '+SN[8]+'!</b>':''));
  }
  updateDash();
  chatRender(tgt('v:'+i),vNode(v,i,'menu').opts);
}

// ─── tricks for the kids ───
window.bgTrick=function(i,k){
  var v=vOf(i),t=tgt('v:'+i);
  if(k==='pet'){
    PETFX=0.8;
    var say={dog:['🐕💫 WOOF!','He rolled over! Good boy! Can I keep him? Pleeeease?'],
      cat:['😼 …','Your cat… is just sitting there licking its paw. Is that the trick?'],
      goat:['🐐📄 CRUNCH','NOOO! Your goat ate my homework! Now I have to tell the teacher a GOAT ate it. She will NEVER believe me!'],
      duck:['🦆🎶 QUACK!','It\'s dancing! Quack quack quack! Ha ha ha!']}[ME.pet];
    fx(DOG.x,LANE-44,say[0]);
    chatPush('them',say[1]);
    if(ME.pet==='cat')chatPush('you','That IS the trick.');
    wordOfMouth(1);
    chatRender(t,vNode(v,i,'menu').opts);
  } else if(k==='balloon'){
    fx(P.x+10,LANE-96,'🎈');
    chatPush('toast','🎈 You fill a balloon with biogas from your demo bottle. It floats up a little… biogas is lighter than air!');
    chAsk('v:'+i,'f_light','menu','Wooow! Gas from cow poo! ');
  }
};

// ═══════════════════════ NEW QUESTIONS ═══════════════════
CH.f_hen={s:1,q:'Is chicken poo good for ANYTHING?',lesson:'Chicken droppings make good biogas and are rich in nitrogen, but mix them with cow dung: on their own they can upset the digester (Session 1: the C/N ratio).',opts:[
  {say:'It\'s treasure! Chicken droppings make lots of biogas and they\'re full of nitrogen. Mix a little with the cow dung in your family\'s digester.',ok:true,reply:'TREASURE? I\'m going to tell Grandpa he\'s been sweeping up treasure!'},
  {say:'It\'s useless. Throw it in the river.',ff:'⏩ A month later…',scene:'🏞️🐟🤢',bad:'The droppings wash downstream. The river smells, the fish die, and the village downstream is NOT happy.'},
  {say:'Put LOADS of it in the digester, just chicken poo, no dung!',ff:'⏩ Two weeks later…',scene:'🐔💩📉',bad:'Far too much nitrogen. Ammonia builds up, poisons the microbes and the gas almost stops. Chicken droppings have to be mixed with cow dung.'}]};
CH.f_fruit={s:1,q:'Can I put ALL this rotten fruit in a digester?',lesson:'Fruit and food waste make biogas, but add them gradually, chopped up and mixed with dung. Too much sour waste at once turns the digester acidic (Session 1).',opts:[
  {say:'Yes, but a little at a time, chopped up and mixed with dung. Tip in too much sour fruit at once and the digester turns acidic and the microbes stop.',ok:true,reply:'A little at a time, like feeding a baby. Not a whole mountain! Got it.'},
  {say:'Yes! Tip the whole pile in at once!',ff:'⏩ Three days later…',scene:'🍌🍍📉😵',bad:'The digester turns sour (acidic). The methane microbes give up and the gas stops for weeks. It has to be emptied and started again.'},
  {say:'No. Fruit can never make biogas.',ff:'⏩ Next year…',scene:'🗑️🪰💸',bad:'Another technician builds a fruit-waste digester behind the market and sells the gas to the food kiosks. That could have been you!'}]};
CH.f_balloon={s:1,q:'Why is my balloon getting bigger all by itself?',lesson:'Biogas is made by microbes digesting dung without air: anaerobic digestion (Session 1).',opts:[
  {say:'Tiny microbes in the dung are eating it and making biogas, with no air in the bottle. That gas is filling your balloon!',ok:true,reply:'MICROBES! I KNEW it! I\'m going to get 10 out of 10!'},
  {say:'The sun is warming up the air in the bottle.',ff:'⏩ At school…',scene:'🧑‍🏫🌥️😳',bad:'Zawadi tells the class it\'s the sun. The teacher puts the bottle in the shade… and the balloon keeps growing. Oops.'},
  {say:'The cow poo is still alive and breathing!',ff:'⏩ That evening…',scene:'💩😱🏠',bad:'Zawadi tells her little brother the dung is alive. He refuses to go near the cows ever again.'}]};
CH.f_light={s:4,q:'Can I light the balloon gas? Pleeeeease?',lesson:'Biogas burns. Keep flames away from gas, and children should never play with it (Session 4).',opts:[
  {say:'No! Biogas burns. Only grown-ups light it, and only at a proper stove. Let\'s let it out outside, far from any flame.',ok:true,reply:'OK… safety first. But can I show my teacher? Without the fire part?'},
  {say:'Sure, hold a match to it!',ff:'⏩ Three seconds later…',scene:'🎈🔥😱',bad:'WHOOMPH! A ball of flame singes a fringe. A furious mother marches over to find out who said it was OK.'}]};
CH.f_maize={s:5,q:'What is wrong with my maize? Do I need expensive fertiliser?',lesson:'Yellow lower leaves are a classic sign of nitrogen shortage. Bio-slurry is a nitrogen-rich fertiliser: apply it to the soil and cover it (Session 5).',opts:[
  {say:'Yellow lower leaves usually mean it\'s short of nitrogen. Bio-slurry is full of nitrogen plants can use: put it on the soil around the plants and dig it in.',ok:true,reply:'Free fertiliser from my neighbour\'s digester? I\'ll go and ask them today!'},
  {say:'It needs more water. Flood it.',ff:'⏩ Two weeks later…',scene:'💧🌽🍂',bad:'The roots sit in water and the leaves get even yellower. It was hungry, not thirsty.'},
  {say:'Pour fresh slurry right on top of the leaves.',ff:'⏩ A week later…',scene:'🌽🔥🥀',bad:'Scorched leaves. Slurry goes on the soil round the plants and gets covered, not on the leaves.'}]};
CH.kiosk={s:2,q:'I spend $10 every week on charcoal for this kiosk! Could biogas cook for all my customers?',lesson:'Size a digester from the cooking hours it must cover. A kiosk needs far more gas than a family (Session 2).',opts:[
  {say:'Maybe! A kiosk cooks for hours, so you\'d need a big digester and lots of dung every day. With no cows, you could team up with a dairy farmer. Let\'s add up your cooking hours first.',ok:true,reply:'About six hours a day… that IS a lot of gas. A partnership with a dairy farmer, maybe!'},
  {say:'Sure, a small family digester will do it.',ff:'⏩ Opening day…',scene:'🍳⏱️😩',bad:'The gas runs out by nine o\'clock in the morning. Forty hungry customers, and out comes the charcoal.'}]};
CH.gloves={s:4,q:'Why do you biogas people wear boots and gloves? It\'s only cow poo!',lesson:'Dung and slurry carry germs. Wear gloves and boots, and wash with soap afterwards (Session 4).',opts:[
  {say:'Dung and slurry carry germs. Gloves and boots keep them off your skin, and we always wash with soap afterwards.',ok:true,reply:'Clean hands, healthy technician. And I have some lovely safety gear right here… 😉'},
  {say:'You\'re right. Bare hands are fine.',ff:'⏩ A week later…',scene:'🦠🤒🛌',bad:'A small cut on your hand gets infected. You spend three days in bed instead of fixing digesters.'}]};
CH.p_scare={s:4,q:'BOOOOM!! 💥 Ha ha ha, you jumped SO high! Hey… can digesters really explode?',lesson:'Digesters hold gas at low pressure and don\'t just blow up. The real danger is leaked gas building up near a flame (Session 4).',opts:[
  {say:'You got me! But no: a digester holds gas at low pressure, so it won\'t just blow up. The danger is gas leaking into a closed room near a flame. That\'s why we find leaks with soapy water.',ok:true,reply:'Soapy water? Not BOOM? Boring… OK, that\'s actually a bit cool.'},
  {say:'YES! They can blow up any minute! RUN!',ff:'⏩ That evening…',scene:'😱🗣️🏃',bad:'Tumaini runs home shouting that digesters explode. Half the street is now scared of biogas.'},
  {say:'Go away, you naughty boy!',ff:'⏩ Ten minutes later…',scene:'👩‍👦😠',bad:'His mother hears all about the "shouting biogas man". Now she won\'t let you near her house.'}]};
CH.p_tools={s:4,q:'OK, OK, here\'s your toolbox! Hee hee. Can I be a biogas engineer too? I want my own toolbox!',lesson:'Children should never play with digesters or gas fittings, but they make great safety helpers: valve OFF after cooking (Session 4).',opts:[
  {say:'Deal! You can be my Junior Safety Inspector. Your job: every night, check the gas valve at home is turned OFF after cooking.',ok:true,act:'G.junior=true;',reply:'A real job! I\'m going to check EVERY valve on the street! (Only looking, not touching!)'},
  {say:'No! Tools are not toys. Go home!',ff:'⏩ Next week…',scene:'😤🔧🙈',bad:'Jabali hides your spanner instead. You lose an hour looking for it.'},
  {say:'Here, keep the spanner. Go and fix your dad\'s gas pipe!',ff:'⏩ That night…',scene:'🔧💨😨',bad:'Jabali loosens a gas joint at home "to fix it". The kitchen smells of gas and his dad is NOT pleased with you.'}]};
CH.p_valve={s:4,q:'Psst! Bio-Gaz! Hee hee… I turned the gas tap OFF at one of your customers\' houses. Now they think their digester is BROKEN! Funny, right?',lesson:'Gas valves are not toys. An open valve with no flame lit fills a room with gas (Session 4).',opts:[
  {say:'Ha, very sneaky! But gas taps are not toys. If someone opens one when the stove isn\'t lit, gas fills the kitchen. Promise me: no touching gas taps.',ok:true,reply:'OK… I promise. Can I still play tricks on my big brother?'},
  {say:'Ha ha! Brilliant! Do it again tomorrow!',ff:'⏩ Next day…',scene:'🚰💨😵',bad:'This time Makena turns a tap ON with no flame lit. The kitchen fills with gas and the family has to run outside.'}]};
CH.sick={s:8,q:'Bio-Gaz… we\'ve all had malaria this week. Nobody could feed the digester, the gas has nearly gone, and we can\'t make this week\'s payment. What do we do?',lesson:'Customers have hard weeks. A short payment holiday keeps their trust, and a digester restarts with steady daily feeding, never one huge load (Session 8, Session 1).',opts:[
  {say:'Get well first! I\'ll give you a two-week payment holiday. When you\'re better, go back to feeding the normal amount every day and the microbes will wake up again.',ok:true,act:'h.holiday=2;',reply:'Asante sana. You\'re not just a businessperson, you\'re a friend. We\'ll pay you back, every shilling.'},
  {say:'Rules are rules. Pay this week or I take the digester back.',ff:'⏩ The next month…',scene:'😠🗣️📉',bad:'The family is ill AND frightened. They stop answering the door, and the whole village hears how you treated them.'},
  {say:'Make up for it: tip in a whole week of dung at once!',ff:'⏩ A week later…',scene:'💩💩💩📉',bad:'Seven days of dung in one go overloads the digester. It turns acidic and the gas stops for weeks. Feed steadily, every day.'}]};
// kids' questions
[['q0',1,'What makes the gas? Is it the cows?','Tiny microbes eat the dung inside the digester, where there\'s no air, and breathe out biogas.','Microbes! Billions of them! In our yard! That\'s amazing… and a bit creepy.',
   'Magic!','⏩ At school…','🪄🧑‍🏫🤨','The teacher asks how biogas works. "MAGIC!" says the whole class. Extra homework for everyone.','Biogas is made by microbes breaking down dung without air (Session 1).'],
 ['q1',1,'Why does the digester have to be shut tight? Can\'t we leave the lid open?','The gas-making microbes can\'t work with air around. Air in means no methane, and the gas would escape too!','So it has to be airtight. Like my lunchbox. Mum says it\'s airtight.',
   'An open lid lets the microbes breathe.','⏩ A week later…','🌬️📉😕','Air gets in, the methane-making microbes stop working, and what little gas is made floats away.','A digester must be airtight: the methane microbes only work without oxygen (Session 1).'],
 ['q2',4,'Which bit of biogas burns? Is it the stinky bit?','Methane burns with a blue flame. The stinky bit is a tiny bit of hydrogen sulphide, and a filter cleans it out.','Methane = fire, stinky = filter. I\'m writing it on my hand.',
   'The stink is what burns! More stink, more fire!','⏩ Next day…','🥚👃😵','The kids try to make the gas stinkier by adding rotten eggs to the inlet. Nobody is happy.','Methane is the part that burns. Hydrogen sulphide is the smelly, harmful part, cleaned out by the filter (Session 4).'],
 ['q3',7,'Can we put plastic bags in the digester? We have LOADS.','No! Microbes can\'t eat plastic. It just blocks the pipes. Only things that rot: dung, food scraps, leaves.','No plastic. Only rotty things. Got it!',
   'Sure, anything goes in!','⏩ A month later…','🛍️🚫🔧','The inlet is clogged solid with plastic bags. Someone (you) has to fish them out by hand. Yuck.','Only biodegradable material goes into a digester. Plastic, sand and stones block it (Session 7).'],
 ['q4',5,'Is the slurry that comes out poisonous?','No, it\'s a brilliant fertiliser for the garden! Just wash your hands after touching it.','Fertiliser! I\'ll tell Mum to put it on the sukuma.',
   'Yes, it\'s poison. Keep it away from the garden!','⏩ Harvest time…','🥬❌💸','The family throws all their slurry away and buys expensive fertiliser instead.','Bio-slurry is a valuable fertiliser. Use it on crops, and wash your hands after handling it (Session 5).'],
 ['q5',2,'If we get MORE cows, do we get more gas?','Yes! More dung means more gas, as long as the digester is big enough to hold it all.','Then I want a HUNDRED cows!',
   'No, the gas comes from the water, not the cows.','⏩ A week later…','🪣💧📉','The family pours in buckets of water and no dung. The gas fades away.','Gas comes from the dung: more animals, more dung, more gas, if the digester is sized for it (Session 2).'],
 ["q6", 2, "How much poo does ONE cow make in a day?", "About 10 kilograms! That's a whole bucketful, every day.", "A whole bucket?! Every day?! What a hard-working cow.", "About a spoonful.", "⏩ At the digester…", "🥄🐄😂", "The family feeds the digester one spoonful a day. The microbes go hungry and the gas never comes.", "A cow makes about 10 kg of dung a day, enough for about 0.4 m³ of biogas (Session 2)."],
 ["q7", 2, "Do you mix the poo with anything before it goes in?", "Yes, with about the same amount of water. Half dung, half water, like a thick soup.", "Poo soup! Yuck! …Actually, cool.", "No, just push the dry poo in.", "⏩ A week later…", "🧱🚫😩", "Dry dung clogs the inlet like cement. Nothing flows, and the gas slows right down.", "Mix dung about 1:1 with water so the slurry flows through the digester (Session 2)."],
 ["q8", 1, "Does a digester work better when it's hot or cold?", "Warm! The microbes are like us: they slow right down when it's cold.", "So in the cold season the gas gets lazy? Ha ha!", "Cold! Microbes love ice.", "⏩ Cold season…", "🥶📉🍲", "When the gas drops in the cold months, the family thinks the digester is broken and stops feeding it.", "Digesters make more gas when warm and less when cold (Session 1)."],
 ["q9", 1, "How long does the poo stay inside before it comes out the other end?", "A long time, about 40 days! The microbes need time to eat it all up.", "40 days?! That's longer than our school holiday!", "Just one night.", "⏩ Next morning…", "🌙💩❓", "The family expects gas the very next morning and thinks it's broken. One night is far too short for the microbes.", "Slurry stays in the digester for weeks (around 40 days) so the microbes can break it down (Session 1)."],
 ["q10", 4, "If you smell gas in the kitchen, what should you do?", "Don't light anything! Turn off the valve, open the doors and windows, go outside and tell a grown-up.", "No fire, valve off, windows open, get out! I'll teach my little brother.", "Light a match to see where it's coming from.", "⏩ One second later…", "🔥💥😱", "WHOOMPH! Never, ever use a flame near a gas smell.", "Smell gas? No flames, close the valve, air the room, get out and tell an adult (Session 4)."],
 ["q11", 4, "Can we play on the big gas bag? It's like a bouncy castle!", "No! You could tear it or pull a pipe loose. That's why digesters have a fence round them.", "Awww. OK. The goats aren't allowed either, right?", "Sure, jump as high as you like!", "⏩ Ten minutes later…", "🤸🎈💥", "A seam splits, the gas whooshes out, and the family has no gas for a week.", "Children and animals must stay off digesters: keep them fenced (Session 4)."],
 ["q12", 3, "Why don't you build the digester right next to the well?", "Slurry could seep into the drinking water and make people sick. It must be at least 10 metres away.", "10 metres… that's about 15 of my steps. I'm going to measure ours!", "Because wells are ugly.", "⏩ Rainy season…", "🌧️💧🤢", "A digester next to a well leaks slurry into the water. The whole family gets tummy bugs.", "Build digesters at least 10 m from wells and water sources (Session 3)."],
 ["q13", 3, "Is it better to build the digester near the cows or far away?", "Near the cows AND near the kitchen! Less carrying dung, and a shorter gas pipe.", "Short walk for the poo, short walk for the gas. Clever!", "As far away as possible. It's smelly!", "⏩ A month later…", "🪣🥵🚶", "Carrying heavy buckets a long way every day is so tiring that the family stops feeding it.", "Site the digester close to the animals and the kitchen (Session 3)."],
 ["q14", 5, "Why is your customer's veg patch so green? Is it magic slurry?", "Slurry is full of nutrients plants love, like nitrogen. It's like vitamins for the soil!", "Vitamins for soil! I'm going to feed my bean plant.", "They painted it green.", "⏩ At home…", "🎨🌱😂", "The kids try painting their bean plant green. Strangely, it does not grow.", "Bio-slurry is rich in nutrients like nitrogen that help crops grow (Session 5)."],
 ["q15", 5, "Can I water my baby seedlings with slurry straight from the digester?", "Only if you water it down a LOT: 1 part slurry to 3 parts water. Strong slurry burns little plants.", "Weak slurry for babies. Like weak tea!", "Yes, full strength!", "⏩ Three days later…", "🌱🔥🥀", "The seedlings turn yellow and crispy.", "Dilute slurry about 1:3 with water for seedlings (Session 5)."],
 ["q16", 6, "What else can biogas do, apart from cooking?", "Lots! Light a lamp, keep baby chicks warm, run a chopper for cow food, even help dry crops.", "Chicks AND lamps?! Biogas is a superhero!", "Nothing. Only cooking.", "⏩ Next year…", "💨💸😕", "Families with spare gas let it go to waste, when it could have been earning them money.", "Spare biogas can power productive equipment like lamps, brooders and choppers (Session 6)."],
 ["q17", 6, "Can we run a lamp AND a brooder AND a chopper all at the same time?", "Only if the digester makes enough spare gas! You add up what everything needs first.", "So you do sums first. Maths is EVERYWHERE!", "Yes! Biogas never runs out!", "⏩ That night…", "🐣🥶💨", "The gas runs out at midnight and the chicks get cold.", "Equipment must fit inside the spare gas: gas made minus cooking (Session 6)."],
 ["q18", 7, "How do you check a pipe for leaks? Do you listen to it?", "I brush soapy water on the joints. If bubbles grow, there's a leak!", "BUBBLES! Can I do the bubbles next time?", "I sniff each pipe really hard.", "⏩ An hour later…", "👃😵🤢", "Lots of sniffing, one headache, and the tiny leak is still there.", "Leak-test pipes and joints with soapy water (Session 7)."],
 ["q19", 8, "Why do some families pay you a little bit every week?", "A digester costs a lot, so they pay in small amounts each week, with a loan or pay-as-you-go.", "Like my mum's savings group! Small, small, every week.", "Because I forgot how much it costs.", "⏩ End of the month…", "🧾🤔😬", "Without a proper plan nobody knows who owes what, and the business runs out of money.", "Loans and pay-as-you-go spread the cost into small weekly payments (Session 8)."],
 ["q20", 1, "Why is biogas better than burning wood?", "No smoke in the kitchen, no long walks for firewood, and the trees get to stay.", "And no more coughing! My grandma coughs ALL the time.", "It isn't. Wood is better.", "⏩ A year later…", "🌳🪓😷", "More trees cut down, more smoke in the kitchen, more coughing.", "Biogas replaces firewood: cleaner air indoors and fewer trees cut (Session 1)."],
 ["q21", 1, "What if the gas just leaks out into the sky? Is that bad?", "Yes! Methane is a strong greenhouse gas that warms the planet. It's much better to burn it for cooking.", "So burning it is better than letting it escape. Weird… but OK!", "No, it just floats away. No problem.", "⏩ Years later…", "💨🌍🌡️", "Methane let out into the air traps far more heat than carbon dioxide does.", "Vented methane is a powerful greenhouse gas, so use the gas rather than release it (Session 1)."]
].forEach(function(q){
  CH[q[0]]={s:q[1],q:q[2],lesson:q[9],opts:[{say:q[3],ok:true,reply:q[4]},{say:q[5],ff:q[6],scene:q[7],bad:q[8]}]};
});
var QUIZ=[];for(var qn=0;qn<22;qn++)QUIZ.push('q'+qn);
window.bgQuiz=function(i){
  var st=vstOf(i),off=(i*7+G.village*5)%QUIZ.length,ord=QUIZ.slice(off).concat(QUIZ.slice(0,off)),k=ord.find(function(x){return !st.ch[x];});
  if(!k){chatPush('them','You know EVERYTHING! When I grow up I\'m going to be a biogas engineer, just like you.');chatRender(tgt('v:'+i),vNode(vOf(i),i,'menu').opts);return;}
  chAsk('v:'+i,k,'menu',['Ooh! Question! ','OK, a hard one: ','Next question! ','Quiz time! ','I bet you don\'t know this one: '][QUIZ.indexOf(k)%5]);
};

REPAIR.prank_valve={s:7,sym:'There\'s NO gas at the stove! But the bag outside is fat and full. Is the digester broken?!',lesson:'Full bag but no gas at the stove? Check the valves and pipe for blockages before replacing anything (Session 7).',opts:[
  {say:'If the bag is full but no gas reaches the stove, check the valves first. Look, someone has turned off the main valve!',ok:true,reply:'Turned OFF? …The children! I heard giggling by the pipe this morning!'},
  {say:'The bag must be broken. I\'ll fit a new one.',scene:'🎈💸🤦',bad:'A brand-new bag… and still no gas. The valve was closed all along.'},
  {say:'It needs more dung.',scene:'💩💩📉',bad:'The bag gets even fatter. Still no gas at the stove.'}]};
REPAIR.hen_pipe={s:4,sym:'Your CHICKEN flapped round the kitchen and pulled the gas pipe off the stove! There\'s a smell of gas!',lesson:'Close the valve and air the room first. Keep animals away from gas pipes, clip pipes on, and always leak-test (Session 4).',opts:[
  {say:'Close the valve, open the doors to air the kitchen, then refit the pipe with a proper clip and leak-test it with soapy water.',ok:true,reply:'Valve, air, clip, soap. And NO MORE CHICKENS IN MY KITCHEN.'},
  {say:'Just push the pipe back on.',scene:'🐔💨😬',bad:'It pops off again at dinner time. Pipes need a proper clip, and a leak test.'},
  {say:'Light the stove to check it works.',scene:'💥🔥😱',bad:'FWOOMPH! Never light a flame when you can smell gas. Air the room first.',hurt:12}]};

// ═══════════════════════ CHAT TOPICS: more to talk about ═══════════════════
// q = what they say. a = [what you say, what they say back, (energy they give you)]
var TALK={
 wood:[
  {q:'Nobody knows how many trees were cut down this year. But I walk further every month to find wood.',a:[['That\'s why biogas matters: every family that switches saves a lot of trees.','Then hurry up and sell lots of digesters! My feet will thank you.'],['Maybe plant some trees near the village?','We tried! The goats ate them. Goats eat EVERYTHING.']]},
  {q:'I have carried wood on my head since I was eight. My mother did it, and her mother too.',a:[['With biogas, your daughter might never have to.','…That would be something. She could go to school every day instead.'],['You must be very strong!','Strong neck, sore back! Ha!']]},
  {q:'The smoke in my kitchen makes my eyes red every evening. The baby coughs all night.',a:[['Kitchen smoke is really bad for lungs. Biogas burns clean, with no smoke.','No smoke… I can\'t even imagine my kitchen without smoke.'],['Open a window?','There is one window, and it is very small!']]}],
 fruit:[
  {q:'Do you like mangoes? These come from my auntie\'s trees, the sweetest in the district!',a:[['I love mangoes!','Then take one! Free, because you smile so nicely. 🥭',12],['I prefer bananas.','Bananas?! Pah! OK, OK, I have those too.']]},
  {q:'The flies love my fruit even more than my customers do. Shoo! Shoo!',a:[['Keep the old fruit covered, away from the good fruit.','Good idea. The flies will be SO disappointed.'],['Old fruit can make biogas, mixed with dung, a little at a time.','Fruit into gas? You biogas people are full of surprises.']]}],
 eggs:[
  {q:'Do you know why my hens are so happy? I play them the radio every morning!',a:[['What kind of music?','Bongo flava, of course! They dance. Well… they flap.'],['Happy hens, happy eggs!','Exactly! You understand business!']]},
  {q:'Chicken droppings everywhere! My wife says I should sell them. Who buys chicken poo?',a:[['Farmers! It\'s a great fertiliser, and it can go in a digester mixed with dung.','Money from poo… I\'m in the wrong business!'],['Nobody, sorry.','Then I\'ll keep shovelling. Ugh.']]}],
 nocows:[
  {q:'My cousin in town cooks on gas from a big metal bottle. Is that the same as biogas?',a:[['That\'s LPG, a fossil gas you have to keep buying. Biogas is made fresh every day from dung, for free.','Free gas from dung? Then I really need that cow!'],['Pretty much the same.','Hmm. My cousin pays a lot for his. Does biogas cost a lot too?']]},
  {q:'I am saving 50 shillings every week for my first cow. 23 weeks so far!',a:[['Keep going! Start with one cow, and with a few more you could have a digester.','Two cows, then four, then biogas! A big dream, heh heh.'],['Why not a goat? Cheaper.','A goat? My wife would laugh at me. A COW, my friend.']]}],
 later:[
  {q:'My neighbour asked if biogas makes the food taste of dung. Does it?',a:[['Not at all! The gas burns clean. Food tastes just like it does on any gas stove.','Ha! I knew it was nonsense. I\'ll tell her.'],['A little bit, but you get used to it.','WHAT?! Then no thank you!']]},
  {q:'If I get a digester, what do I do with the slurry that comes out?',a:[['It\'s a brilliant fertiliser! Use it on your crops and vegetables, diluted for seedlings.','Free gas AND free fertiliser? You\'re making this very hard to say no to.'],['Just throw it away.','Throw it away? My father would turn in his grave. Everything is useful!']]},
  {q:'How long after you build it does the gas start?',a:[['About 2 to 4 weeks while the microbes get going. Then gas every day.','Two weeks? I waited longer for my wedding cake!'],['Straight away!','Really? My cousin said it took weeks… now I don\'t know who to believe.']]}],
 gossip:[
  {q:'In my day we cooked on three stones and walked ten miles for water. And we were HAPPY! …Well, mostly tired.',a:[['Times change. Biogas means less walking and less smoke.','Hmm. My knees agree with you, even if my pride does not.'],['Those were the good old days!','Good old days? Ha! You didn\'t have to carry the water.']]},
  {q:'Do you know why the chief\'s cow is so fat? She eats the best grass in the village. And the chief\'s wife\'s cabbages.',a:[['Ha! A cow with expensive taste!','Exactly! Her dung must be the finest dung in the district.'],['I should sell the chief a digester.','He\'ll want the biggest one, of course. Make sure it\'s the RIGHT one.']]}],
 kid:[
  {q:'What\'s your favourite animal? Mine is the cow, because cows make poo, and poo makes GAS! Ha ha!',a:[['Cows are my favourite too, for exactly that reason!','Then we\'re best friends now. That\'s the rule.'],['I like lions.','Lions don\'t make biogas. Well, they make poo… but you can\'t collect it. Too dangerous!']]},
  {q:'My teacher says there are tiny creatures called microbes that you can\'t even see. Are they real?',a:[['Very real! Billions of them live in a digester, eating dung and making gas.','Billions?! In OUR digester? Do they have names?'],['No, it\'s just a story.','My teacher says you are WRONG. She is very strict.']]},
  {q:'Why is that {pet} following you? Is it a biogas {pet}?',a:[['Yes! It\'s my assistant. It sniffs out leaks.','A leak-sniffing assistant! I want one!'],['It just follows me everywhere.','Like me! I\'ll follow you everywhere too. Wait for me!']]}],
 veg:[
  {q:'These tomatoes cost me so much fertiliser. One bag costs more than I earn in a week!',a:[['Bio-slurry is a free fertiliser, and some biogas families sell it.','If your customers sell it, I\'ll buy it. Tell them!'],['Grow fewer tomatoes?','Fewer tomatoes, less money. No no no.']]},
  {q:'Do you know what "sukuma wiki" means? "Push the week"! Because it\'s cheap and gets you to the end of the week.',a:[['Ha! I love that.','Eat sukuma, push the week, buy biogas. That\'s the plan!'],['I thought it was just kale.','It IS kale. But with a story!']]}],
 charcoal:[
  {q:'Every bag of charcoal I sell, the trees get further away. I know it. But I have children to feed.',a:[['You know everyone. Why not be my sales agent and sell biogas lamps and parts?','An agent… selling the future instead of the past. Let me think about it.'],['Sell more charcoal!','The forest is already crying. No.']]},
  {q:'The charcoal price went up again. People complain to ME, like I control the forest!',a:[['That\'s why people want biogas: no fuel to buy, ever.','No fuel to buy… you\'re a dangerous person for my business, ha!'],['Raise your prices then.','Then they\'ll complain even louder!']]}],
 farmer:[
  {q:'My grandfather taught me: feed the soil, not the plant. Do you know what that means?',a:[['Healthy soil grows healthy plants. Bio-slurry feeds the soil with nutrients and organic matter.','You understand! You\'re not just a gas person.'],['Use lots of chemical fertiliser?','Hmm. My grandfather would not agree, I think.']]},
  {q:'The rains are coming. You can smell them. Can you smell them?',a:[['I can! Time to dig the slurry into the soil before planting.','Yes! Before planting, dug in. You know farming.'],['I can only smell cows.','Ha! That too. That\'s the smell of money, my friend.']]}],
 herder:[
  {q:'Twelve cows, ten kilos of dung each every day. That\'s a mountain of dung! How much is it?',a:[['120 kilograms a day! Enough for a big digester and lots of spare gas.','120! Ha! You\'re quick with numbers.'],['About 20 kilograms?','20?! My smallest calf makes more than that!']]},
  {q:'In the dry season I take the herd far away for grass. The dung stays out there.',a:[['Then a digester at home only gets dung when the cows are home. Size it for what you can really collect.','Sensible. A digester is only as good as the dung you put in it.'],['Just carry the dung back every day!','Twenty kilometres with a bucket of dung? YOU carry it!']]}],
 food:[
  {q:'My chapati is famous! People come from three villages. Do you know the secret?',a:[['Love and a hot pan?','Love, a hot pan and a little extra oil. Shh!'],['Cooking on biogas?','Ha! Not yet. Charcoal. But if biogas were cheaper than charcoal…']]},
  {q:'Charcoal costs me more every month. My profit goes up in smoke. Literally!',a:[['A kiosk needs a lot of gas: a big digester and a steady dung supply. Worth working out!','Work it out for me and I\'ll listen.'],['Just use less charcoal.','And serve cold chapati? My customers would riot!']]}],
 clothes:[
  {q:'These clothes come in big bales from overseas. Every bale is a surprise! Once I found a wedding dress.',a:[['Did you sell it?','To Halima\'s daughter. She looked like a queen!'],['Any biogas overalls?','Ha! No. But I can sew a Bio-Gaz badge on anything.']]},
  {q:'A good technician must look smart AND practical. What do you wear for repairs?',a:[['Overalls, boots and gloves. Slurry is messy!','Wise. I have the perfect set for you, by the way.'],['My best suit!','In the slurry?! I\'ll sell you a suit, but please don\'t do that.']]}],
 prank:[
  {q:'I am NOT planning anything. Nothing at all. Why are you looking at me like that? Hee hee.',a:[['Because last time you said that, something happened!','Hee hee hee! Who, me?'],['OK, I believe you.','Big mistake! Hee hee… just kidding. Maybe.']]},
  {q:'Want to hear a joke? Why did the cow sit on the digester? Because she wanted to make GAS! Ha ha ha!',a:[['Ha! Good one!','I have a hundred more. All about poo.'],['That\'s terrible.','You\'re laughing though! I can see you!']]}]
};
function talkPool(v){return TALK[v.kind]||TALK.gossip;}
window.bgTalkR=function(i,k,j){
  var v=vOf(i),it=talkPool(v)[k],a=it.a[j];
  chatPush('them',a[1]);
  if(a[2]){eat(a[2]);updateHud();chatPush('toast','😋 +'+a[2]+' energy');}
  chatRender(tgt('v:'+i),vNode(v,i,'menu').opts);
};

// ─── buying things at the market ───
window.bgEat=function(i,id){
  var v=vOf(i),f=FOOD.find(function(x){return x.id===id;});if(!f)return;
  if(G.capital<f.p){chatPush('them','Hmm, you need $'+f.p+'. Come back when business is better!');chatRender(tgt('v:'+i),vNode(v,i,'menu').opts);return;}
  G.capital-=f.p;eat(f.en);updateDash();
  fx(P.x,LANE-92,f.e+' Yum!');
  chatPush('them',pick(['Eat, eat! You need strength to fix all those digesters!','Good, yes? Tell your friends!','Cooked with love. And charcoal… for now.']));
  chatPush('toast',f.e+' <b>'+f.n+'</b> −$'+f.p+' · <b>+'+f.en+' energy</b>');
  chatRender(tgt('v:'+i),vNode(v,i,'menu').opts);
};
window.bgSnack=function(i,id){
  var v=vOf(i),f=SNACK[id];
  if(G.capital<f.p){chatPush('toast','💸 You need $'+f.p+'.');chatRender(tgt('v:'+i),vNode(v,i,'menu').opts);return;}
  G.capital-=f.p;eat(f.en);updateDash();fx(P.x,LANE-92,f.e);
  chatPush('them','Here you are! Enjoy!');
  chatPush('toast',f.e+' You bought '+f.n+' (−$'+f.p+') · <b>+'+f.en+' energy</b>');
  chatRender(tgt('v:'+i),vNode(v,i,'menu').opts);
};
window.bgBuyHen=function(i){
  var v=vOf(i);
  if(G.capital<5){chatPush('toast','💸 A live chicken costs $5.');chatRender(tgt('v:'+i),vNode(v,i,'menu').opts);return;}
  G.capital-=5;HEN.own=true;HEN.mode='follow';HEN.x=P.x-60*P.dir;HEN.dir=P.dir;
  drawMap();updateDash();fx(P.x-40,LANE-40,'🐔 BWAK!');
  chatPush('them','She is a good one! Lays an egg almost every day. Careful, she likes to run off!');
  chatPush('toast','🐔 <b>You bought a chicken! (−$5)</b> She follows you around. Give her to a family as a present… or sneak her into someone\'s kitchen as a prank. Don\'t let her escape!');
  chatRender(tgt('v:'+i),vNode(v,i,'menu').opts);
};
window.bgOutfit=function(i,key){
  var v=i>=0?vOf(i):null,o=OUTFITS[key];if(!o)return;
  if(!G.me.owned[key]){
    if(G.capital<o.price){chatPush('them','That one is $'+o.price+'. Save up and come back!');if(v)chatRender(tgt('v:'+i),vNode(v,i,'clothes').opts);return;}
    G.capital-=o.price;G.me.owned[key]=true;
    if(key==='kitenge'){wordOfMouth(2);}
  }
  G.me.outfit=key;drawMap();updateDash();
  fx(P.x,LANE-96,o.emoji+' ✨');
  if(v){
    chatPush('them',key==='work'?'Back to work clothes! Very sensible.':pick(['It fits you perfectly! Turn around… beautiful!','Wow! The whole village will be talking about you!','Ah, now THAT is style!']));
    chatPush('toast',o.emoji+' You\'re wearing your <b>'+o.name.toLowerCase()+'</b>. '+o.desc);
    chatRender(tgt('v:'+i),vNode(v,i,'clothes').opts);
  } else bgWorkshopPanel();
};
window.bgHenGiftV=function(i){
  var v=vOf(i);HEN.own=false;drawMap();wordOfMouth(2);
  chatPush('them',v.kind==='kid'||v.kind==='prank'?'For ME?! I\'m calling her Mpira Two! Asante, Bio-Gaz!':'A chicken? For me? You are too kind! She will lay me eggs every morning.');
  chatPush('toast','🐔 A kind gift. 🗣️ Word spreads that Bio-Gaz is generous.');
  chatRender(tgt('v:'+i),vNode(v,i,'menu').opts);
};

// ─── what people say about your clothes (and your chicken) ───
function outfitSay(v,st){
  var out=[],key=G.me.outfit;
  if(key!=='work'&&st.seen!==key){
    st.seen=key;var S=OUTFIT_SAY[key];
    var who=(v.kind==='kid'||v.kind==='prank')?'kid':v.kind==='gossip'?'old':(v.field&&S.farm)?'farm':'any';
    out.push(S[who]||S.any);
  }
  if(HEN.own&&HEN.mode==='follow'&&!st.henSeen){st.henSeen=1;out.push((v.kind==='kid'||v.kind==='prank')?'A CHICKEN is following you! What\'s her name? Can I hold her?':'Why is a chicken following you around? Ha!');}
  if(G.me.energy<20&&!st.hungry){st.hungry=1;out.push(v.kind==='food'?'Sit down, sit down! You look starving!':'Your tummy is rumbling louder than my cow! Go and eat at the market kiosk.');}
  return out.join(' ');
}

// ─── extra things to do in a street conversation ───
var vNodeBase=vNode;
vNode=function(v,i,node){
  var st=vstOf(i),kid=v.kind==='kid'||v.kind==='prank',back={label:'← Back',cls:'dlg-neutral',fn:'bgTalk('+i+',"menu")'};
  if(node==='chat'){
    var pool=talkPool(v),k=(st.tk||0)%pool.length;st.tk=(st.tk||0)+1;var it=pool[k];
    return {text:it.q.replace(/\{pet\}/g,PETNAME[ME.pet]),opts:it.a.map(function(a,j){return {label:'💬 '+a[0],say:a[0],cls:'dlg-ask',fn:'bgTalkR('+i+','+k+','+j+')'};})};
  }
  if(node==='tricks'){
    var o=[{label:'🐾 Watch what my '+PETNAME[ME.pet]+' can do!',say:'Watch what my '+PETNAME[ME.pet]+' can do!',fn:'bgTrick('+i+',"pet")'},
      {label:'🎈 I can fill a balloon with gas made by microbes!',say:'Watch this: a balloon full of gas made by microbes!',fn:'bgTrick('+i+',"balloon")'}];
    var sc=showcase();
    if(sc)o.push({label:'🍿 Let\'s make popcorn on '+sc.name+'\'s biogas stove! ($2)',say:'Who wants popcorn cooked on biogas?',fn:'bgWalkWith('+i+',"popcorn")'});
    o.push(back);
    return {text:'A TRICK? Yes yes yes! Show me!',opts:o};
  }
  if(node==='food'){
    return {text:'Karibu! Everything is cooked fresh. What would you like?',opts:FOOD.map(function(f){return {label:f.e+' '+f.n+' · $'+f.p+' · +'+f.en+' energy',say:f.n+', please!',fn:'bgEat('+i+',"'+f.id+'")'};}).concat([back])};
  }
  if(node==='clothes'){
    var oo=Object.keys(OUTFITS).filter(function(k){return k!=='work';}).map(function(k){var O=OUTFITS[k];
      if(G.me.outfit===k)return {label:O.emoji+' '+O.name+' (wearing it)',cls:'dlg-dim',disabled:true};
      return G.me.owned[k]?{label:O.emoji+' Put on your '+O.name.toLowerCase(),say:'I\'ll wear my '+O.name.toLowerCase()+'.',fn:'bgOutfit('+i+',"'+k+'")'}
        :{label:O.emoji+' '+O.name+' · $'+O.price+' · '+O.desc,say:'I\'ll take the '+O.name.toLowerCase()+'!',cls:k==='safety'?'dlg-ok':'dlg-ask',fn:'bgOutfit('+i+',"'+k+'")'};});
    if(G.me.outfit!=='work')oo.push({label:'👕 Change back into your Bio-Gaz work shirt',fn:'bgOutfit('+i+',"work")'});
    oo.push(back);
    return {text:'Try anything on! Everything fits, I promise. Well, almost everything.',opts:oo};
  }
  var n=vNodeBase(v,i,node);
  var add=[];
  add.push({label:'🗨️ Let\'s chat for a bit',cls:'dlg-neutral',fn:'bgTalk('+i+',"chat")'});
  if(v.follow&&FOLLOW[v.follow]&&(!st.fol||v.follow==='race'))add.push({label:FOLLOW[v.follow].btn,cls:'dlg-ok',fn:'bgFollow('+i+')'});
  if(kid){add.push({label:'🧩 Got any questions about biogas?',cls:'dlg-ask',fn:'bgQuiz('+i+')'});add.push({label:'🪄 Want to see a trick?',cls:'dlg-ok',fn:'bgTalk('+i+',"tricks")'});}
  if(v.kind==='later'&&!st.conv&&showcase())add.push({label:'👀 Come with me and see '+showcase().name+'\'s digester working!',cls:'dlg-ok',fn:'bgWalkWith('+i+',"demo")'});
  if(v.kind==='food')add.push({label:'🍽️ What\'s cooking today?',cls:'dlg-ok',fn:'bgTalk('+i+',"food")'});
  if(v.kind==='clothes')add.push({label:'👕 Can I see your clothes?',cls:'dlg-ok',fn:'bgTalk('+i+',"clothes")'});
  if(v.kind==='eggs'){add.push({label:'🥚 A boiled egg, please · $1 · +10 energy',say:SNACK.egg.say,fn:'bgSnack('+i+',"egg")'});if(!HEN.own)add.push({label:'🐔 Can I buy a live chicken? · $5',say:'Can I buy one of your chickens?',fn:'bgBuyHen('+i+')'});}
  if(v.kind==='fruit')add.push({label:'🍌 A banana, please · $1 · +12 energy',say:SNACK.banana.say,fn:'bgSnack('+i+',"banana")'});
  if(v.kind==='veg')add.push({label:'🥕 A carrot to munch on · $1 · +8 energy',say:SNACK.carrot.say,fn:'bgSnack('+i+',"carrot")'});
  if(HEN.own&&HEN.mode==='follow')add.push({label:'🐔 Here, have my chicken as a present!',say:'Here, I\'d like you to have my chicken!',fn:'bgHenGiftV('+i+')'});
  if(n&&n.opts&&n.opts.length){
    var gi=n.opts.findIndex(function(o){return /^👋 Nice to meet you/.test(o.label);});
    if(gi>=0)Array.prototype.splice.apply(n.opts,[gi,0].concat(add));
  }
  return n;
};

// ─── extra things to do in a household visit ───
var dlgTreeBase=dlgTree;
dlgTree=function(h){
  var n=dlgTreeBase(h),id=h.id;
  var add=[];
  if(HEN.own&&HEN.mode==='follow'){
    add.push({label:'🐔 Give them your chicken as a present',say:'I brought you a present!',cls:'dlg-ok',fn:'bgHenHouse("'+id+'","gift")'});
    add.push({label:'🐔 Sneak your chicken into their kitchen (prank!)',silent:true,cls:'dlg-warn',fn:'bgHenHouse("'+id+'","prank")'});
  }
  if(add.length){
    var seen=[];
    ['start','menu','start2'].forEach(function(k){var nd=n[k];if(!nd||!nd.opts||seen.indexOf(nd.opts)>=0)return;seen.push(nd.opts);
      var gi=nd.opts.findIndex(function(o){return /^(👋|Not today)/.test(o.label);});
      Array.prototype.splice.apply(nd.opts,[gi>=0?gi:nd.opts.length,0].concat(add));});
  }
  return n;
};
window.bgHenHouse=function(id,kind){
  var h=hOf(id);if(!h||!HEN.own)return;
  HEN.own=false;h.hen=true;
  var t=tgt('h:'+id),first=h.name.split(' ')[0];
  if(kind==='gift'){
    if(h.digester)h.sat=Math.min(100,h.sat+5);else h.trust=Math.min(100,h.trust+6);
    chatPush('them','A chicken! For us? Asante sana! She can lay eggs, and her droppings can go in the digester with the dung.');
    chatPush('toast','🐔 What a lovely present. '+first+' is delighted.');
  } else if(h.digester&&Math.random()<0.55){
    h.sat=Math.max(5,h.sat-6);addIssue(h,'hen_pipe','🐔','The chicken pulled the gas pipe off the stove',8);
    chatPush('ff','<div class="ff-title">🐔 SQUAWK!</div><div class="ff-scene">🐔🍲💨</div>The chicken flaps round the kitchen, knocks over the cooking pot… and pulls the gas pipe off the stove! There\'s a smell of gas.<div class="ff-hit">😟 '+first+' is not amused (−6). Now you have a repair to do!</div><div class="ff-lesson">📘 <b>Session 4 · Safety:</b> animals and gas pipes don\'t mix. That\'s why pipes are clipped on and digesters are fenced.</div>');
  } else {
    if(h.digester)h.sat=Math.min(100,h.sat+2);else h.trust=Math.min(100,h.trust+2);
    chatPush('toast','🐔 <i>You sneak the chicken in through the kitchen door…</i>');
    chatPush('them',h.digester?'AAAAH! A CHICKEN! In my… oh. She laid an egg in the cooking pot. Ha ha ha! Bio-Gaz, you rascal!':'Grandma! There\'s a chicken in the… *Grandma chases you out with a broom, then laughs so hard she has to sit down.* OK, OK, we\'ll keep her.');
  }
  drawMap();updateDash();
  chatRender(t,[{label:'Continue →',silent:true,cls:'dlg-ok',fn:'bgDlg("'+id+'","menu")'}]);
};

// ─── cheeky kids' pranks ───
function startPrank(i){
  var v=vOf(i),w=WALKERS[i];if(!v||!w)return;
  KEYS.l=KEYS.r=false;P.target=null;P.cb=null;P.follow=-1;
  if(v.prank==='scare'){
    G.prank[G.village]=1;v.ch='p_scare';
    P.jump=0.55;fx(w.x,LANE-80,'💥 BOOM!');setTimeout(function(){fx(P.x,LANE-100,'😱');},150);
    setTimeout(function(){bgTalk(i,'start');},700);
  } else if(v.prank==='tools'){
    G.prank[G.village]=1;v.ch='p_tools';
    if(G.at||talkV>=0)bgLeave();
    G.me.noTools=true;v.look.toolbox=true;drawMap();
    w.flee={t:3,n:3};fx(w.x,LANE-80,'Hee hee! 🧰');
    hint('🧰 '+v.name+' grabbed your toolbox! Chase after them!');
    panel('<p style="color:#b71c1c;font-weight:700;margin:0;">🧰 Hey! '+v.name+' just grabbed your toolbox and ran off! You can\'t fix anything without it. Chase them!</p>');
  } else if(v.prank==='valve'){
    var cust=G.hh.filter(function(h){return h.digester&&!h.issues.length;});if(!cust.length)return;
    G.prank[G.village]=1;v.ch='p_valve';
    var h=pick(cust);addIssue(h,'prank_valve','🚰','No gas at the stove, but the bag is full',0);
    drawMap();updateDash();fx(w.x,LANE-80,'Psst! 🤫');
    setTimeout(function(){bgTalk(i,'start');},400);
  }
}
function caughtKid(i){
  var v=vOf(i),w=WALKERS[i];w.flee=null;w.pause=6;
  G.me.noTools=false;v.look.toolbox=false;drawMap();
  fx(w.x,LANE-80,'Got you! 🧰');
  bgTalk(i,'start');
}
var _vClick=window.bgVillagerClick;
window.bgVillagerClick=function(i){
  var w=WALKERS[i],v=vOf(i);if(!w)return;
  if(w.flee||(v&&v.kind==='prank'&&!G.prank[G.village]&&G.started)){focusScene();P.follow=i;P.cb=null;P.target=w.x;return;}
  if((LEAD&&LEAD.i===i)||(RACE&&RACE.i===i))return;
  _vClick(i);
};

// ─── repairs: you need your toolbox, and gloves are a good idea ───
var _repair=window.bgRepair;
window.bgRepair=function(id){
  if(G.me.noTools){
    chatPush('toast','🧰 <b>Your toolbox is gone!</b> A cheeky kid ran off with it. Find them on the street and get it back first.');
    chatRender(tgt('h:'+id),[{label:'Continue →',silent:true,cls:'dlg-neutral',fn:'bgDlg("'+id+'","menu")'}]);return;
  }
  _repair(id);
};
var _repairAns=window.bgRepairAns;
window.bgRepairAns=function(id,j){
  var h=hOf(id),n=h?h.issues.length:0;
  _repairAns(id,j);
  if(!h||h.issues.length>=n)return;
  if(G.me.outfit==='suit')chatPush('toast','🤢 You did a messy repair in your smart shirt and tie. It\'s covered in slurry! Wear work clothes or safety gear for repairs.');
  else if(G.me.outfit!=='safety'&&Math.random()<0.4){eat(-25);chatPush('toast','🧤 Slurry splashed on your bare hands and you rubbed your eye. You feel unwell (<b>−25 energy</b>). Slurry carries germs: wear gloves and boots, and wash with soap (Session 4). Safety gear is sold at the clothes stall.');}
  else if(G.me.outfit==='safety'&&!G.me.safeNote){G.me.safeNote=1;chatPush('toast','🦺 Your gloves and boots kept you clean and safe. That\'s why professionals wear them (Session 4).');}
  updateHud();
  chatRender(tgt('h:'+id),CUR.opts);
};

// suit: households who haven't bought yet trust you a bit more; everyone notices your clothes
var _visit=window.bgVisit;
window.bgVisit=function(id){
  FOLLOWER=null;
  _visit(id);
  var h=hOf(id);if(!h)return;
  var c='';
  if(G.me.outfit!=='work'&&h.seen!==G.me.outfit){
    h.seen=G.me.outfit;
    if(G.me.outfit==='suit'&&!h.digester){h.trust=Math.min(100,h.trust+4);c='You look very professional today, Bio-Gaz! (They trust you a little more.)';}
    else c=OUTFIT_SAY[G.me.outfit].any;
  }
  if(HEN.own&&HEN.mode==='follow'&&!h.henSeen){h.henSeen=1;c+=(c?' ':'')+'…Is that a chicken following you?';}
  if(c){var asked=CUR.opts.length&&/^bgChAns/.test(CUR.opts[0].fn||'');G.chat.splice(Math.max(0,G.chat.length-(asked?1:0)),0,{who:'them',html:c});chatRender(tgt('h:'+id),CUR.opts);}
};

// ═══════════════════════ YOUR WORKSHOP: loan book, wardrobe, a cup of chai ═══════════════════
window.bgWorkshop=function(){
  focusScene();
  if(Math.abs(P.x-190)>70)walkTo(190,bgWorkshopPanel);else bgWorkshopPanel();
};
function btn(label,fn,cls){return '<button class="dlg-opt '+(cls||'dlg-ok')+'" onclick="'+fn+'">'+label+'</button>';}
window.bgWorkshopPanel=function(){
  G.at=null;talkV=-1;G.chat=[];
  var wr=Object.keys(OUTFITS).filter(function(k){return G.me.owned[k];}).map(function(k){var O=OUTFITS[k];
    return G.me.outfit===k?'<span style="display:inline-block;margin:2px;padding:0.2rem 0.5rem;border-radius:7px;background:#c8e6c9;font-size:0.76rem;font-weight:700;">'+O.emoji+' '+O.name+' ✓</span>'
      :'<button class="dlg-opt dlg-neutral" style="display:inline-block;width:auto;margin:2px;" onclick="bgOutfit(-1,\''+k+'\')">'+O.emoji+' '+O.name+'</button>';}).join('');
  panel('<div style="font-weight:900;color:#1b5e20;font-size:0.95rem;margin-bottom:0.3rem;">⚡ Your workshop</div>'
    +moneyRow()
    +btn('📒 Open the loan book (move money in and out of your loan fund)','bgBook()','dlg-ok')
    +(G.me.teaWeek!==G.week?btn('☕ Make yourself a cup of chai on the workshop\'s biogas stove (free, once a week, +20 energy)','bgTea()','dlg-neutral'):'')
    +btn('🐾 Give your '+PETNAME[ME.pet]+' a pat','bgPat()','dlg-neutral')
    +(HEN.own&&HEN.mode==='follow'?btn('🐔 Leave your chicken in the workshop yard','bgHenWs(1)','dlg-neutral'):'')
    +(G.me.henWs&&!HEN.own?btn('🐔 Take your chicken with you','bgHenWs(0)','dlg-neutral'):'')
    +'<div style="font-size:0.78rem;font-weight:800;color:#4e342e;margin:0.5rem 0 0.2rem;">👕 Your wardrobe</div><div>'+wr+'</div>'
    +'<div style="font-size:0.72rem;color:#888;margin-top:0.3rem;">Buy more clothes at the market clothes stall.</div>');
};
window.bgTea=function(){if(G.me.teaWeek===G.week)return;G.me.teaWeek=G.week;eat(20);updateHud();fx(190,HB-70,'☕ Ahh!');bgWorkshopPanel();};
window.bgPat=function(){PETFX=0.8;fx(DOG.x,LANE-44,{dog:'🐕 ❤️',cat:'😼 purr…',goat:'🐐 MEHHH',duck:'🦆 quack!'}[ME.pet]);};
window.bgHenWs=function(on){
  if(on){HEN.own=false;G.me.henWs=true;}else{HEN.own=true;HEN.mode='follow';HEN.x=P.x-60;G.me.henWs=false;}
  drawMap();bgWorkshopPanel();
};

// ═══════════════════════ MONEY: cash, loan fund and the loan book ═══════════════════
// Cash pays for running costs. The loan fund pays for anything customers buy on credit,
// and the loan part of each repayment flows back into it. The profit part goes to cash.
function mkPay(total,lent,n,what){return {w:Math.ceil(total/n),n:n,what:what,lent:lent,pr:Math.round(lent/n),prLeft:lent,paid:0,miss:false};}
function owedOf(h){
  var o=0;
  if(h.financing==='loan'&&h.loanWeeksLeft>0)o+=h.loanWeeksLeft*h.loanWeekly;
  if(h.financing==='payg')o+=Math.max(0,h.paygOwed||0);
  (h.pay||[]).forEach(function(p){if(p.n>0)o+=p.n*p.w;});
  return o;
}
function owedTotal(){return G.hh.reduce(function(a,h){return a+owedOf(h);},0);}
function moneyRow(){
  return '<div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin:0.2rem 0 0.4rem;">'
    +'<div class="wk-stat" style="min-width:110px;"><div>💵</div><div style="font-weight:900;color:#2e7d32;">$'+G.capital+'</div><div style="font-size:0.66rem;color:#777;">Cash: running costs</div></div>'
    +'<div class="wk-stat" style="min-width:110px;"><div>🏦</div><div style="font-weight:900;color:#1565c0;">$'+G.fund+'</div><div style="font-size:0.66rem;color:#777;">Loan fund: ready to lend</div></div>'
    +'<div class="wk-stat" style="min-width:110px;"><div>📒</div><div style="font-weight:900;color:#e65100;">$'+owedTotal()+'</div><div style="font-size:0.66rem;color:#777;">Owed to you</div></div></div>';
}
function bookRows(){
  var rows=[];
  G.hh.forEach(function(h){
    if(h.financing==='loan'&&h.loanLent){
      var left=h.loanWeeksLeft;
      rows.push([h.name,'💳 Digester loan',h.loanLent,h.loanPaid||0,left*h.loanWeekly,left?(h.loanMiss?'⚠️ missed last week':(h.earlyWk===G.week?'⚡ paying early':'✅ on track · '+left+' wks left')):'🎉 paid off']);
    }
    if(h.financing==='payg'&&h.paygLent)rows.push([h.name,'⚡ PAYG digester',h.paygLent,h.paygPaid||0,Math.max(0,h.paygOwed),h.paygOwed>0?(h.paygMiss?'⚠️ paid less last week':'✅ paying weekly'):'🎉 cost recovered: now all profit']);
    (h.pay||[]).forEach(function(p){if(!p.lent)return;rows.push([h.name,'🛠️ '+p.what.charAt(0).toUpperCase()+p.what.slice(1),p.lent,p.paid,p.n*p.w,p.n?(p.miss?'⚠️ missed last week':(h.earlyWk===G.week?'⚡ paying early':'✅ '+p.n+' payments left')):'🎉 paid off']);});
  });
  return rows;
}
window.bgBook=function(){
  G.at=null;talkV=-1;G.chat=[];
  var rows=bookRows();
  var tbl=rows.length?'<table style="width:100%;border-collapse:collapse;font-size:0.72rem;margin:0.3rem 0;">'
    +'<tr style="background:#e3f2fd;"><th style="text-align:left;padding:3px 5px;">Customer</th><th style="text-align:left;padding:3px 5px;">For</th><th style="padding:3px 5px;">You lent</th><th style="padding:3px 5px;">Paid back</th><th style="padding:3px 5px;">Still owed</th><th style="text-align:left;padding:3px 5px;">Status</th></tr>'
    +rows.map(function(r,k){return '<tr style="background:'+(k%2?'#fafafa':'#fff')+';"><td style="padding:3px 5px;font-weight:700;">'+r[0]+'</td><td style="padding:3px 5px;">'+r[1]+'</td><td style="padding:3px 5px;text-align:center;">$'+r[2]+'</td><td style="padding:3px 5px;text-align:center;color:#2e7d32;">$'+r[3]+'</td><td style="padding:3px 5px;text-align:center;color:#e65100;font-weight:700;">$'+r[4]+'</td><td style="padding:3px 5px;">'+r[5]+'</td></tr>';}).join('')+'</table>'
    :'<div style="font-size:0.78rem;color:#777;margin:0.3rem 0;">Nobody owes you anything yet. When a customer buys on a loan, PAYG or instalments, the money comes out of your loan fund and shows up here.</div>';
  var lw=G.lastWk?'<div style="font-size:0.76rem;color:#1565c0;margin:0.2rem 0;">Last week: <b>$'+G.lastWk.fund+'</b> of loan money came back into the fund, and <b>$'+G.lastWk.profit+'</b> of profit went to your cash.</div>':'';
  panel('<div style="font-weight:900;color:#1b5e20;font-size:0.95rem;margin-bottom:0.2rem;">📒 Your loan book</div>'
    +moneyRow()+lw+tbl
    +'<div style="display:flex;flex-wrap:wrap;gap:0.3rem;margin:0.3rem 0;">'
    +'<button class="dlg-opt dlg-ok" style="width:auto;" onclick="bgMove(50)"'+(G.capital<1?' disabled':'')+'>➡️ Move $50 cash → loan fund</button>'
    +'<button class="dlg-opt dlg-ok" style="width:auto;" onclick="bgMove(\'keep\')"'+(G.capital<=60?' disabled':'')+'>➡️ Move all cash above $60 → loan fund</button>'
    +'<button class="dlg-opt dlg-neutral" style="width:auto;" onclick="bgMove(-50)"'+(G.fund<1?' disabled':'')+'>⬅️ Move $50 loan fund → cash</button></div>'
    +'<div class="wk-tip" style="margin-top:0.4rem;">💡 <b>How lending works (Session 8):</b> money you lend is tied up until it\'s paid back, a little each week. Cash sales pay you straight away; loans and PAYG earn more in the end, but slowly. Keep enough cash for repairs and training! Customers whose productive-use equipment earns them money often pay back early, so your fund refills faster.</div>'
    +btn('← Back to the workshop','bgWorkshopPanel()','dlg-neutral'));
};
window.bgMove=function(a){
  var amt;
  if(a==='keep')amt=Math.max(0,G.capital-60);
  else if(a>0)amt=Math.min(a,Math.max(0,G.capital));
  else amt=-Math.min(-a,G.fund);
  G.capital-=amt;G.fund+=amt;
  updateDash();bgBook();
};
function payPart(h,amt,pr){
  pr=Math.max(0,Math.min(pr,amt));
  G.fund+=pr;G.capital+=amt-pr;G.earned+=amt-pr;
  G.wk.fund+=pr;G.wk.profit+=amt-pr;
}
function payLoan(h){
  var last=h.loanWeeksLeft===1,pr=last?h.loanPrLeft:Math.min(h.loanPr,h.loanPrLeft);
  payPart(h,h.loanWeekly,pr);h.loanPrLeft-=pr;h.loanWeeksLeft--;h.loanPaid=(h.loanPaid||0)+h.loanWeekly;h.loanMiss=false;
}
function payInst(h,p){
  var pr=p.n===1?p.prLeft:Math.min(p.pr,p.prLeft);
  payPart(h,p.w,pr);p.prLeft-=pr;p.n--;p.paid+=p.w;p.miss=false;
}
function payPayg(h,amt){
  var pr=Math.min(amt,Math.max(0,h.paygOwed||0));
  payPart(h,amt,pr);h.paygOwed-=pr;h.paygPaid=(h.paygPaid||0)+amt;
}
// returns 'remove' when a PAYG customer wants the system taken away
function collectPayments(h,wl){
  var canPay=h.sat>=C.PAYG_SAT_HALF,hol=(h.holiday||0)>0,sick=(h.sick||0)>0,res=null;
  if(hol)wl.push('🛌 '+h.name+': payment holiday while they recover. Nothing collected this week, but they\'re grateful.');
  else if(sick&&owedOf(h)>0){h.sat=Math.max(5,h.sat-5);wl.push('⚠️ '+h.name+': too ill to work, so they missed their payments. They\'re worried about the debt.');}
  if(h.financing==='payg'){
    h.paygMiss=false;
    if(h.sat<=C.PAYG_REMOVAL)res='remove';
    else if(hol||sick){}
    else if(h.sat>=C.PAYG_SAT_FULL){payPayg(h,h.paygWeekly);wl.push('💳 '+h.name+': PAYG fee +$'+h.paygWeekly+(h.paygOwed>0?' ($'+h.paygOwed+' of the system cost still to recover)':''));}
    else if(canPay){var hf=Math.round(h.paygWeekly/2);payPayg(h,hf);h.paygMiss=true;wl.push('⚠️ '+h.name+': PAYG — unhappy, paid half ($'+hf+'). Fix their problems!');}
    else{h.paygMiss=true;wl.push('❌ '+h.name+': PAYG — REFUSED to pay (happiness '+h.sat+'%)! Act now!');}
  } else {
    if(!hol&&!sick){G.capital+=h.digester.fee;G.earned+=h.digester.fee;G.wk.profit+=h.digester.fee;}
    if(h.financing==='loan'&&h.loanWeeksLeft>0&&!hol&&!sick){
      if(canPay){payLoan(h);wl.push('💳 '+h.name+': loan repayment $'+h.loanWeekly+(h.loanWeeksLeft?' ('+h.loanWeeksLeft+' weeks left)':'. 🎉 Loan PAID OFF!')+' + $'+h.digester.fee+' maintenance');}
      else{h.loanMiss=true;wl.push('⚠️ '+h.name+': skipped their loan repayment (too unhappy). Maintenance only.');}
    }
  }
  (h.pay||[]).forEach(function(p){
    if(p.n<=0||hol||sick)return;
    if(canPay){payInst(h,p);wl.push('💳 '+h.name+': $'+p.w+' instalment for the '+p.what+(p.n?' ('+p.n+' left)':'. 🎉 Paid off!'));}
    else{p.miss=true;wl.push('⚠️ '+h.name+': too unhappy to pay the '+p.what+' instalment this week.');}
  });
  // money their equipment earned lets them pay back early
  if(!hol&&!sick&&(h.wallet||0)>0){
    var early=0,tot=0;
    for(var k=0;k<2;k++){
      var amt=0;
      if(h.financing==='loan'&&h.loanWeeksLeft>0&&h.wallet>=h.loanWeekly){amt=h.loanWeekly;payLoan(h);}
      else{var p=(h.pay||[]).find(function(x){return x.n>0&&h.wallet>=x.w;});if(p){amt=p.w;payInst(h,p);}}
      if(!amt)break;h.wallet-=amt;early++;tot+=amt;
    }
    if(early){h.earlyWk=G.week;wl.push('⚡ '+h.name+' paid '+(early>1?early+' extra instalments':'an extra instalment')+' early ($'+tot+') with money their '+(h.equip||[]).map(function(e){return eqById(e).name.toLowerCase();}).join(' and ')+' earned!');}
  }
  return res;
}
// The family's own income from productive-use equipment (on top of your weekly service fee)
var EQ_INC={lamp:2,chopper:5,brooder:14,dryer:22};
EQUIP.forEach(function(e){e.inc=EQ_INC[e.id]||0;});

function pickEvent(h){
  var ev=EVENTS[Math.floor(Math.random()*EVENTS.length)];
  if(G.junior&&(ev.id==='valve_on'||ev.id==='children'))ev=EVENTS[Math.floor(Math.random()*EVENTS.length)];
  return ev;
}

// ═══════════════════════ MORE CHANCE CARDS ═══════════════════
CHANCE.push(
  {tone:'call',need:'nosick',w:2,f:function(c){var h=pick(c.nosick);h.sick=1;delete h.ch.sick;delete G.first['h:'+h.id+'|sick'];h.callKey='sick';
    return {e:'🤒',t:'A family falls ill',x:'The whole '+nm(h)+' family has malaria. Nobody can feed the digester this week, and they\'re worried about their payments. Visit them and decide what to do.'};}},
  {tone:'bad',need:'inst',f:function(c){var pool=c.inst.filter(function(h){return !h.issues.length;});var h=pick(pool.length?pool:c.inst);addIssue(h,'prank_valve','🚰','No gas at the stove, but the bag is full',0);
    return {e:'🤫',t:'Giggling by the gas pipe',x:'Children were seen giggling near '+nm(h)+'\'s gas pipe. Now the family says there\'s "no gas at all". Go and work out what happened.'};}},
  {tone:'good',f:function(){G.fund+=100;
    return {e:'🏦',t:'Savings group backs you',x:'The village savings group (SACCO) likes how carefully you lend. They put <b>$100 into your loan fund</b> so you can help more families.'};}},
  {tone:'good',need:'debteq',f:function(c){var h=pick(c.debteq),tot=0;(h.pay||[]).forEach(function(p){while(p.n>0){tot+=p.w;payInst(h,p);}});
    return {e:'🐣',t:'Paid off early!',x:nm(h)+'\'s equipment earned them so much this month that they paid off ALL their instalments at once: <b>$'+tot+'</b>. The loan part goes back into your loan fund.'};}},
  {tone:'mixed',need:'hen',f:function(){HEN.mode='loose';HEN.t=0;HEN.x=400+Math.random()*(WORLD_W-800);
    return {e:'🐔',t:'Chicken on the run!',x:'Your chicken squeezed out of her basket in the night. Someone saw her near the '+(HEN.x<2060?'street':HEN.x<2630?'market':'fields')+'. Go and catch her!'};}},
  {tone:'good',need:'inst',f:function(c){
    var h=pick(c.inst);
    if(ME.pet==='dog'){h.sat=Math.min(100,h.sat+6);return {e:'🐕',t:'Good dog!',x:'Your dog barked and barked outside '+nm(h)+'\'s kitchen. A pipe clip had come loose and gas was leaking! You fixed it in two minutes. The family thinks your dog is a hero.'};}
    if(ME.pet==='cat'){c.un.forEach(function(x){x.trust=Math.min(100,x.trust+4);});return {e:'🐈',t:'The market cat',x:'Your cat moved into the market for a week and the rats moved out. The stall holders are telling everyone about "Bio-Gaz\'s cat".'};}
    if(ME.pet==='goat'){var l=Math.min(3,G.capital);G.capital-=l;return {e:'🐐',t:'Your goat strikes again',x:'Your goat ate three of Mama Mboga\'s cabbages. You pay her $'+l+' and apologise. Goats: always hungry!'};}
    c.un.forEach(function(x){x.trust=Math.min(100,x.trust+5);});return {e:'🦆',t:'Class mascot',x:'Your duck waddled into the school and became the class mascot. Now the children beg their parents for biogas so the duck will visit.'};}}
);
CHANCE.forEach(function(card){
  var src=card.f.toString();
  if(src.indexOf("'goat'")>=0&&src.indexOf('Hungry goat')>=0){var g0=card.f;card.f=function(c){if(ME.pet==='dog'){c.inst.forEach(function(h){h.sat=Math.min(100,h.sat+2);});return {e:'🐕',t:'Goat patrol',x:'A hungry goat was sniffing round a customer\'s gas pipe, but your dog chased it off. Woof!'};}return g0(c);};}
  if(src.indexOf("'rats'")>=0){var r0=card.f;card.f=function(c){if(ME.pet==='cat'){return {e:'🐈',t:'Rat catcher',x:'Rats were after a customer\'s gas pipe, but your cat got there first. No damage!'};}return r0(c);};}
});

// ═══════════════════════ EVEN MORE CHANCE CARDS ═══════════════════
function happier(list,n){list.forEach(function(h){h.sat=Math.max(5,Math.min(100,h.sat+n));});}
function trustier(list,n){list.forEach(function(h){h.trust=Math.max(0,Math.min(100,h.trust+n));});}
CHANCE.push(
  // ── good ──
  {tone:'good',need:'inst',f:function(c){happier(c.inst,4);trustier(c.un,5);
    return {e:'🧑‍🔧',t:'The inspector calls',x:'An engineer from the national biogas programme inspects your digesters. "Neat pipework, proper fencing, well-trained families." Everyone is a bit happier, and word gets round.'};}},
  {tone:'good',need:'inst',f:function(c){var h=pick(c.inst);trustier(c.un,6);h.sat=Math.min(100,h.sat+5);
    return {e:'🏆',t:'Cooking champion',x:nm(h)+' wins the village cooking competition. "The secret? A steady blue flame and no smoke in my eyes!" Families without biogas are suddenly very interested.'};}},
  {tone:'good',need:'inst',f:function(c){var n=c.inst.length*5;G.capital+=n;G.earned+=n;
    return {e:'🌍',t:'Carbon credits',x:'A climate project pays $5 for every working digester, because each one cuts methane and saves trees. You get <b>$'+n+'</b>.'};}},
  {tone:'good',f:function(){G.fund+=60;
    return {e:'🏛️',t:'Microfinance partner',x:'A microfinance bank agrees to share some of your customer loans. <b>+$60</b> goes into your loan fund.'};}},
  {tone:'good',f:function(){G.capital+=25;G.earned+=25;
    return {e:'🛒',t:'Big market day',x:'You set up a little table on market day and sell gas taps, pipe clips and H₂S filters. <b>+$25</b>.'};}},
  {tone:'good',need:'garden',f:function(c){happier(c.garden,6);trustier(c.un,4);
    return {e:'📈',t:'Fertiliser prices double',x:'Chemical fertiliser prices double overnight. Families growing vegetables with bio-slurry just smile. Everyone else starts asking how it works.'};}},
  {tone:'good',need:'lamp',f:function(c){var h=pick(c.lamp);h.sat=Math.min(100,h.sat+8);trustier(c.un,3);
    return {e:'🎓',t:'Top of the class',x:nm(h)+'\'s eldest passed her exams with top marks. "I studied every night under our biogas lamp!" The whole family is beaming.'};}},
  {tone:'good',need:'eq',f:function(c){var h=pick(c.eq);h.wallet=(h.wallet||0)+20;h.sat=Math.min(100,h.sat+5);
    return {e:'💵',t:'Good prices at market',x:nm(h)+' got great prices for what their '+eqById(h.equip[0]).name.toLowerCase()+' helped them make. They have $20 put aside, so they may pay you back early next week.'};}},
  {tone:'good',f:function(c){trustier(c.un,6);
    return {e:'🩺',t:'Health worker\'s visit',x:'The community health worker tells every family that kitchen smoke damages children\'s lungs, and that biogas burns clean. Families without biogas trust you more.'};}},
  {tone:'good',f:function(c){var h=c.issue.length?pick(c.issue):null;
    if(h){var d=h.issues[0].desc;h.issues.shift();h.issueAge=0;h.sat=Math.min(100,h.sat+6);
      return {e:'🧑‍🎓',t:'Keen apprentice',x:'A school-leaver asks to learn from you for a week, and fixes the problem at '+nm(h)+'\'s ('+d.toLowerCase()+') all by themselves, exactly as you showed them. Free repair!'};}
    G.capital+=10;G.earned+=10;return {e:'🧑‍🎓',t:'Keen apprentice',x:'A school-leaver works with you for a week and sells $10 of spare parts while you\'re out. You might have a future employee!'};}},
  {tone:'good',need:'inst',f:function(c){var h=pick(c.inst);eat(40);
    return {e:'🍗',t:'Thank-you feast',x:nm(h)+' invites you to a feast cooked entirely on biogas. You eat until you can barely walk. <b>+40 energy</b>.'};}},
  {tone:'good',need:'inst',f:function(c){var h=c.inst.slice().sort(function(a,b){return b.sat-a.sat;})[0];h.sat=Math.min(100,h.sat+4);trustier(c.un,4);
    return {e:'🚌',t:'Exchange visit',x:'A bus full of farmers from another district comes to see '+nm(h)+'\'s digester. They\'re proud as anything, and your name is on everyone\'s lips.'};}},
  // ── bad ──
  {tone:'bad',need:'ok',w:2,f:function(c){var h=pick(c.ok);addIssue(h,'outlet','🚧','Outlet blocked with dried slurry',10);
    return {e:'🚧',t:'Backed up!',x:'Dried slurry has blocked the outlet at '+nm(h)+'\'s, and now it\'s backing up into the inlet. Go and sort it out.'};}},
  {tone:'bad',need:'ok',f:function(c){var h=pick(c.ok);addIssue(h,'overfeed','🛒','Relatives tipped in a huge load of dung at once',5);h.sat=Math.max(5,h.sat-4);
    return {e:'🛒',t:'Too much help',x:'Visiting relatives at '+nm(h)+'\'s "helped" by tipping five wheelbarrows of dung into the digester at once. Now the gas is weak and smells sour.'};}},
  {tone:'bad',need:'ok',f:function(c){var h=pick(c.ok);addIssue(h,'soap','🧼','Soapy washing water poured into the inlet',5);
    return {e:'🧼',t:'Laundry day',x:'Someone at '+nm(h)+'\'s emptied a big tub of soapy washing water into the digester inlet. The gas is fading fast.'};}},
  {tone:'bad',need:'ok',f:function(c){var h=pick(c.ok);addIssue(h,'uv','☀️','Bag cracking in the hot sun',15);
    return {e:'☀️',t:'Heatwave',x:'Weeks of fierce sun have made the bag at '+nm(h)+'\'s brittle. Little cracks are appearing. Better have a look.'};}},
  {tone:'bad',need:'inst',f:function(c){var h=pick(c.inst);h.sat=Math.max(5,h.sat-5);
    return {e:'💊',t:'Medicine in the dung',x:'The vet gave '+nm(h)+'\'s cows a strong course of antibiotics. Some of it ends up in the dung and slows the microbes down for a while, so the gas is weaker this week.'};}},
  {tone:'bad',f:function(){var l=Math.min(15,G.capital);G.capital-=l;
    return {e:'🔩',t:'Fake parts',x:'A batch of cheap gas valves you bought turns out to be fake: they leak straight out of the box. You throw them away and lose <b>$'+l+'</b>. Buy from a trusted supplier!'};}},
  {tone:'bad',f:function(){eat(-30);
    return {e:'🌧️',t:'Muddy roads',x:'Heavy rain turns every path into thick mud. Walking around the village is exhausting. <b>−30 energy</b>.'};}},
  {tone:'bad',f:function(){var l=Math.min(20,G.capital);G.capital-=l;
    return {e:'🚲',t:'Stolen bicycle',x:'Your trusty work bicycle was stolen from outside the market. A second-hand one costs you <b>$'+l+'</b>.'};}},
  {tone:'bad',need:'debt',f:function(c){var h=pick(c.debt);h.sat=Math.max(5,h.sat-6);
    return {e:'🗣️',t:'A bad rumour',x:'Someone is telling '+nm(h)+' that "nobody really has to pay back biogas loans". They\'re wavering. A friendly visit would help.'};}},
  {tone:'bad',need:'inst',f:function(c){var h=pick(c.inst);h.sat=Math.max(5,h.sat-4);
    return {e:'🐄',t:'Sick cow',x:'One of '+nm(h)+'\'s cows is poorly and off her food, so there\'s less dung this week. They\'re worried about her, and about the gas.'};}},
  // ── mixed ──
  {tone:'mixed',need:'inst',f:function(c){var h=pick(c.inst);h.cook=+(h.cook+0.2).toFixed(2);h.sat=Math.min(100,h.sat+6);
    return {e:'👶👶',t:'Twins!',x:nm(h)+'\'s family has twins! Lots of joy, and lots more cooking: they now need about 0.2 m³ more gas a day. Is there still enough spare gas for their equipment?'};}},
  {tone:'mixed',need:'inst',f:function(c){var h=pick(c.inst);h.cows++;h.sat=Math.min(100,h.sat+3);
    return {e:'🐮',t:'A new cow',x:nm(h)+' bought another cow! More dung means more gas… as long as their digester is big enough to take it all.'};}},
  {tone:'mixed',f:function(c){var m=G.hh.filter(function(h){return h.smartMeter;});
    if(m.length){G.capital+=40;G.earned+=40;return {e:'📊',t:'Researchers want data',x:'University researchers pay <b>$40</b> for the gas data from your smart meters. Data is valuable!'};}
    return {e:'📊',t:'Researchers want data',x:'University researchers want gas-use data, but none of your customers has a smart meter. A missed opportunity!'};}},
  {tone:'mixed',need:'inst',f:function(c){var h=pick(c.inst);
    if(h.trained)return {e:'🐆',t:'Night visitor',x:'A wild animal knocked down the fence round '+nm(h)+'\'s digester in the night. Because they\'re trained, they fixed it at sunrise and checked for leaks. Well done, them!'};
    addIssue(h,'children','👶','Fence down: children playing on the digester',20);return {e:'🐆',t:'Night visitor',x:'A wild animal knocked down the fence round '+nm(h)+'\'s digester, and now the children are climbing all over the bag. Untrained families don\'t know to fix the fence straight away.'};}},
  // ── calls for advice ──
  {tone:'call',need:'inst',f:function(c){var h=pick(c.inst);h.callKey=pick(['valve','kids','match','river']);delete h.ch[h.callKey];
    return {e:'👵',t:'Grandma is worried',x:''+nm(h)+'\'s grandmother has heard scary stories about gas. She wants you to come and explain how to stay safe.'};}},
  {tone:'call',need:'un',f:function(c){var h=pick(c.un);h.callKey=pick(PRE_CH);delete h.ch[h.callKey];
    return {e:'📻',t:'Heard you on the radio',x:nm(h)+' heard about biogas on the radio and has a question before they decide. Pay them a visit!'};}}
);
CHANCE.forEach(function(k,i){if(!k.id)k.id='c'+i;});
// new breakdowns to diagnose
REPAIR.outlet={s:7,sym:'Slurry is coming back up the inlet, and the gas is weak! What\'s going on?',lesson:'If slurry backs up, check the outlet first. It must stay clear so digested slurry can flow out (Session 7).',opts:[
  {say:'The outlet is blocked with dried slurry. Let\'s dig it out and keep it clear so the slurry can flow out.',ok:true,reply:'It\'s flowing again! And look at all this lovely fertiliser.'},
  {say:'Add more water to push it through.',scene:'💧💧🌊',bad:'Now watery slurry overflows all over the yard. The outlet is still blocked.'},
  {say:'Build the inlet higher.',scene:'🧱❓',bad:'A taller inlet doesn\'t unblock an outlet. Slurry still has nowhere to go.'}]};
REPAIR.overfeed={s:1,sym:'My relatives tipped five wheelbarrows of dung in at once to "help". Now the gas is weak and smells sour!',lesson:'Too much feed at once makes a digester acidic. Pause, then go back to the normal amount every day (Session 1).',opts:[
  {say:'It\'s been overfed and turned acidic. Stop feeding for a few days, then go back to the normal amount every day.',ok:true,reply:'Steady feeding, every day. I\'ll make a sign for my relatives!'},
  {say:'Add even more dung to balance it out.',scene:'💩💩💩📉',bad:'More food for microbes that are already overwhelmed. The gas stops completely.'},
  {say:'Add some sugar to sweeten it.',scene:'🍬🦠😵',bad:'Sugar makes it even MORE acidic. The microbes give up.'}]};
REPAIR.soap={s:1,sym:'Somebody poured the washing water into the digester, and now there\'s hardly any gas!',lesson:'Soap, detergent and chemicals harm the microbes. Only dung, water and suitable organic waste go in (Session 1).',opts:[
  {say:'Soap harms the microbes. No more washing water in there! Keep feeding the normal dung and water every day and they\'ll recover.',ok:true,reply:'Only dung and water. I\'ll tell everyone, especially my teenage son.'},
  {say:'Pour in more soap to clean it out.',scene:'🧼🫧💀',bad:'Bubbles everywhere, and the microbes are wiped out. The digester has to be restarted.'},
  {say:'It\'s fine, soap is natural.',scene:'🧼📉😕',bad:'More washing water goes in every week, and the gas never comes back properly.'}]};
REPAIR.uv={s:7,sym:'The bag is going stiff and there are little cracks in it. Is it old already?',lesson:'Strong sun damages plastic bags. Patch any cracks and give the bag a shade cover (Session 7).',opts:[
  {say:'The sun is damaging the plastic. Let\'s patch the cracks, leak-test them, and build a shade roof over the bag.',ok:true,reply:'A little roof for our digester! It looks like a tiny house.'},
  {say:'Paint it black so it looks new.',scene:'🎨☀️🔥',bad:'Black paint soaks up even more heat. The cracks get worse.'},
  {say:'Pour water on it every hour to cool it down.',scene:'🪣⏰😩',bad:'The family can\'t spend all day pouring water. The cracks keep growing.'}]};

// ═══════════════════════ CHARACTER CREATOR ═══════════════════
window.bgMe=function(k,v){ME[k]=v;drawMap();bgCreator();};
window.bgCreator=function(){
  var prev='<svg viewBox="-55 -100 110 106" width="150" height="145" style="display:block;margin:0 auto;"><g transform="translate(-12,0)">'+personSVG({look:myLook()},{badge:1},false)+'</g><g transform="translate(30,2)">'+petSVG(ME.pet,true)+'</g></svg>';
  function sw(k,cols){return cols.map(function(c){return '<button onclick="bgMe(\''+k+'\',\''+c+'\')" aria-label="colour" style="width:28px;height:28px;border-radius:50%;margin:2px;cursor:pointer;background:'+c+';border:3px solid '+(ME[k]===c?'#3e2723':'#fff')+';box-shadow:0 0 0 1px #bbb;"></button>';}).join('');}
  function ch(k,list){return list.map(function(o){return '<button onclick="bgMe(\''+k+'\',\''+o[0]+'\')" style="margin:2px;padding:0.3rem 0.6rem;border-radius:8px;cursor:pointer;font-size:0.78rem;font-weight:700;border:2px solid '+(ME[k]===o[0]?'#3e2723':'#ddd')+';background:'+(ME[k]===o[0]?'#fff59d':'#fff')+';">'+o[1]+'</button>';}).join('');}
  function row(t,c){return '<div style="margin:0.25rem 0;"><div style="font-size:0.72rem;font-weight:800;color:#4e342e;">'+t+'</div>'+c+'</div>';}
  panel('<div style="display:flex;gap:0.8rem;flex-wrap:wrap;align-items:center;">'
    +'<div style="flex:0 0 160px;text-align:center;background:#e1f5fe;border:2px solid #3e2723;border-radius:14px;padding:0.3rem;">'+prev+'<div style="font-weight:900;color:#1b5e20;font-size:0.85rem;">Bio-Gaz</div></div>'
    +'<div style="flex:1;min-width:220px;"><div style="font-weight:900;color:#1b5e20;font-size:1rem;">Make your Bio-Gaz</div>'
    +row('Skin',sw('skin',SKINS))+row('Hair or hat',ch('hair',HAIRS))+row('Work shirt',sw('shirt',SHIRTS))+row('Your pet (it follows you everywhere)',ch('pet',PETS))
    +'</div></div>'
    +'<button onclick="bgStartGame()" style="display:block;margin:0.6rem auto 0;background:#1b5e20;color:white;border:none;padding:0.6rem 2rem;border-radius:9px;font-size:1rem;font-weight:800;cursor:pointer;box-shadow:0 3px 10px rgba(27,94,32,0.35);">✅ Let\'s go!</button>');
};


// ═══════════════════════ YOUR MENTOR: Mama Zuri ═══════════════════
var MENTOR={name:'Mama Zuri',look:{skin:'#5d4037',shirt:'#2e7d32',pants:'#2e7d32',hair:'wrap',wrap:'#fdd835',dress:true}};
var MENTOR_X=285,mentorSaid='';
var INTRO=[
  ['👋','Karibu, karibu! I\'m <b>Mama Zuri</b>. I\'ve been building biogas digesters in these villages for twenty years, and now my back says it\'s time for an apprentice. That\'s <b>YOU</b>!'],
  ['🔥','Here\'s the problem. Families here cook on firewood. Women walk for hours to collect it, kitchens fill with smoke, and the forest gets further away every year. But most families keep cows… and <b>cow dung makes biogas!</b> 🐄 ➡️ 💩 ➡️ 🔥'],
  ['🏠','Your job: walk the village, meet the families and sell them the <b>right</b> digester. Ask how many cows they have and how much they cook, then pick the size. Then agree how they\'ll pay: <b>cash</b>, a <b>loan</b>, or <b>pay-as-you-go</b>.'],
  ['💰','Your money is in two pots. <b>💵 $'+C.START_CAPITAL+' cash</b> pays the running costs: food, training, repairs. The <b>🏦 $'+C.START_FUND+' loan fund</b> pays for anything customers buy on credit, and fills up again as they pay you back. Click our workshop any time to see your <b>loan book</b>.'],
  ['🧐','People <b>will</b> test you. "Can I have a giant 30 m³ digester?" "Let\'s build it next to the well!" Give bad advice and you\'ll see what really happens a few months later… then you can rewind and try again. Good advice earns a <b>badge</b> for each course session.'],
  ['😊','Keep your customers happy: train them, fix their breakdowns, teach them to grow vegetables with the slurry, and sell equipment that runs on their spare gas (<b>if</b> there\'s enough!). Happy customers pay. Unhappy ones don\'t.'],
  ['☀️','Watch the sun: when it sets, the week is over and you get a report card and a chance card. Keep an eye on the cheeky kids, and don\'t forget to eat! Now… let me have a look at you.']
];
var MENTOR_REACT={
  pet:{dog:'A dog! Loyal, and a good nose for gas leaks.',cat:'A cat. It will ignore you completely, but the rats will stay away from the gas pipes.',goat:'A GOAT?! Keep it away from the gas pipes. Goats eat everything.',duck:'A duck! Ha! The children are going to love you.'},
  hair:{cap:'A cap. Practical. I like it.',short:'Neat and tidy. Very professional.',wrap:'Beautiful! Now you look like me.',hat:'A sun hat. Wise: it gets hot out there.'},
  shirt:'Good colour. It will look even better with a bit of slurry on it. Ha!',
  skin:'Looking good, apprentice!'
};
function mentorFace(){return '<svg width="64" height="80" viewBox="-20 -80 42 56" style="display:block;">'+personSVG(MENTOR,null,false)+'</svg>';}
function mentorBox(text,body){
  return '<div style="display:flex;gap:0.7rem;align-items:flex-start;">'
    +'<div style="flex-shrink:0;width:68px;text-align:center;"><div style="background:#fff3e0;border:2px solid #3e2723;border-radius:12px;overflow:hidden;line-height:0;">'+mentorFace()+'</div>'
    +'<div style="font-size:0.7rem;font-weight:800;color:#4e342e;margin-top:3px;line-height:1.2;">Mama Zuri</div><div style="font-size:0.62rem;color:#888;line-height:1.2;">Your mentor</div></div>'
    +'<div style="flex:1;min-width:0;"><div class="cb them" style="max-width:100%;">'+text+'</div>'+(body||'')+'</div></div>';
}
window.bgIntro=function(n){
  var it=INTRO[n];if(!it){bgCreator();return;}
  if(n===INTRO.length-1)G.heard=1;
  var dots=INTRO.map(function(x,k){return '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 2px;background:'+(k===n?'#1b5e20':'#c8e6c9')+';"></span>';}).join('');
  fx(MENTOR_X,LANE-96,it[0]);
  panel(mentorBox(it[1],'<div style="display:flex;align-items:center;gap:0.4rem;margin-top:0.55rem;flex-wrap:wrap;">'
    +(n?'<button class="dlg-opt dlg-neutral" style="width:auto;" onclick="bgIntro('+(n-1)+')">← Back</button>':'')
    +(n<INTRO.length-1?'<button class="dlg-opt dlg-ok" style="width:auto;" onclick="bgIntro('+(n+1)+')">Next →</button>'
      :'<button class="dlg-opt dlg-ok" style="width:auto;" onclick="'+(G.started?'bgMentor()">Got it!':'bgCreator()">🧑 Make my Bio-Gaz →')+'</button>')
    +'<span style="flex:1;text-align:center;">'+dots+'</span>'
    +(G.started?'<button class="dlg-opt dlg-neutral" style="width:auto;" onclick="bgMentor()">Done</button>':'<button class="dlg-opt dlg-neutral" style="width:auto;" onclick="bgCreator()" title="Go straight to making your character">Skip the story ⏭</button>')+'</div>'));
};
var _bgMe=window.bgMe;
window.bgMe=function(k,v){var R=MENTOR_REACT[k];mentorSaid=typeof R==='string'?R:(R&&R[v])||'';_bgMe(k,v);};
// The start screen: pick your look, your clothes and your pet, read the aim, then GO
var CRE_TAB='look';
var OUTFIT_REACT={work:'The classic Bio-Gaz work shirt. Everyone will know who you are.',kitenge:'A kitenge! Beautiful. The village will love it.',suit:'Very smart! New customers will trust you. Just don\'t wear it for messy repairs…',football:'Ha! The children will follow you everywhere in that.',safety:'Overalls, boots and gloves. A careful technician! Slurry germs won\'t get you.'};
window.bgCreTab=function(t){CRE_TAB=t;mentorSaid=t==='clothes'?'Pick one outfit to start with. You can buy more at the market clothes stall, and change any time with the 👕 Clothes button.':'';bgCreator();};
window.bgStartOutfit=function(k){G.me.owned={work:true};G.me.owned[k]=true;G.me.outfit=k;mentorSaid=OUTFIT_REACT[k];drawMap();bgCreator();};
window.bgCreator=function(){
  var prev='<svg viewBox="-55 -100 110 106" width="140" height="135" style="display:block;margin:0 auto;"><g transform="translate(-12,0)">'+personSVG({look:myLook()},{badge:G.me.outfit==='work'?1:0},false)+'</g><g transform="translate(30,2)">'+petSVG(ME.pet,true)+'</g></svg>';
  function sw(k,cols){return cols.map(function(c){return '<button onclick="bgMe(\''+k+'\',\''+c+'\')" aria-label="colour" style="width:26px;height:26px;border-radius:50%;margin:2px;cursor:pointer;background:'+c+';border:3px solid '+(ME[k]===c?'#3e2723':'#fff')+';box-shadow:0 0 0 1px #bbb;"></button>';}).join('');}
  function chip(on,label,fn){return '<button onclick="'+fn+'" style="margin:2px;padding:0.28rem 0.55rem;border-radius:8px;cursor:pointer;font-size:0.76rem;font-weight:700;border:2px solid '+(on?'#3e2723':'#ddd')+';background:'+(on?'#fff59d':'#fff')+';">'+label+'</button>';}
  function ch(k,list){return list.map(function(o){return chip(ME[k]===o[0],o[1],'bgMe(\''+k+'\',\''+o[0]+'\')');}).join('');}
  function row(t,c){return '<div style="margin:0.2rem 0;"><div style="font-size:0.7rem;font-weight:800;color:#4e342e;">'+t+'</div>'+c+'</div>';}
  function tab(t,label){var on=CRE_TAB===t;return '<button onclick="bgCreTab(\''+t+'\')" style="flex:1;padding:0.35rem;border:2px solid #3e2723;border-radius:9px;cursor:pointer;font-weight:900;font-size:0.8rem;background:'+(on?'#1b5e20':'#fff')+';color:'+(on?'#fff':'#1b5e20')+';">'+label+'</button>';}
  var body=CRE_TAB==='clothes'
    ?row('Pick a starting outfit',Object.keys(OUTFITS).map(function(k){var O=OUTFITS[k];return '<button onclick="bgStartOutfit(\''+k+'\')" style="display:block;width:100%;text-align:left;margin:3px 0;padding:0.3rem 0.5rem;border-radius:8px;cursor:pointer;font-size:0.75rem;border:2px solid '+(G.me.outfit===k?'#3e2723':'#ddd')+';background:'+(G.me.outfit===k?'#fff59d':'#fff')+';"><b>'+O.emoji+' '+O.name+'</b><br><span style="color:#666;">'+O.desc+'</span></button>';}).join(''))
    :row('Skin',sw('skin',SKINS))+row('Hair or hat',ch('hair',HAIRS))+row('Work shirt colour',sw('shirt',SHIRTS))+row('Your pet (it follows you everywhere)',ch('pet',PETS));
  var DO=[['🏠','Visit families and sell the right-sized digester'],['💬','Chat to villagers, follow them and answer their questions'],['💰','Agree cash, loan or pay-as-you-go, and track it in your loan book'],['🔧','Train customers and fix breakdowns'],['🥬','Teach slurry gardening and sell equipment that runs on spare gas'],['🍲','Eat, shop and change clothes at the market'],['🎴','Draw a chance card every week'],['📚','Earn a badge for each course session']];
  panel(mentorBox(mentorSaid||(G.heard?'Now, let me have a look at you, apprentice! Choose your look, your clothes and a companion.':'You skipped my story! It only takes a minute, and it explains everything you need to know. Or choose your look, your clothes and a companion, then press GO.'),
      G.heard?'':'<button onclick="bgIntro(0)" style="margin-top:0.45rem;background:#fff59d;color:#4e342e;border:3px solid #3e2723;border-radius:10px;padding:0.45rem 0.9rem;font-size:0.88rem;font-weight:900;cursor:pointer;box-shadow:0 3px 0 #3e2723;animation:bg-wiggle 2.4s ease-in-out infinite;">📖 Hear Mama Zuri\'s story first (recommended)</button>')
    +'<div style="display:flex;gap:0.7rem;flex-wrap:wrap;margin-top:0.55rem;">'
    +'<div style="flex:0 0 150px;text-align:center;background:#e1f5fe;border:2px solid #3e2723;border-radius:14px;padding:0.3rem;align-self:flex-start;">'+prev+'<div style="font-weight:900;color:#1b5e20;font-size:0.85rem;">Bio-Gaz</div><div style="font-size:0.68rem;color:#555;">'+OUTFITS[G.me.outfit].emoji+' '+OUTFITS[G.me.outfit].name+'</div></div>'
    +'<div style="flex:1;min-width:220px;"><div style="display:flex;gap:0.35rem;margin-bottom:0.3rem;">'+tab('look','🧑 Look and pet')+tab('clothes','👕 Change clothes')+'</div>'+body+'</div></div>'
    +'<div style="background:#f1f8e9;border:2px solid #a5d6a7;border-radius:12px;padding:0.5rem 0.7rem;margin-top:0.55rem;">'
    +'<div style="font-weight:900;color:#1b5e20;font-size:0.86rem;">🎯 The aim of the game</div>'
    +'<div style="font-size:0.78rem;color:#333;line-height:1.5;margin:0.15rem 0 0.35rem;">Build a biogas business across <b>three villages</b>. Help families swap smoky firewood for clean biogas, keep your customers happy, and don\'t run out of money. You have <b>'+C.VILLAGE_WEEKS+' weeks in each village</b>, and each village has a goal. Reach it early for bonus points! After village 3 you get your final score for the 🏆 leaderboard.</div>'
    +'<div style="font-weight:900;color:#1b5e20;font-size:0.8rem;">Things you can do</div>'
    +'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:0.15rem 0.6rem;font-size:0.74rem;color:#444;margin-top:0.15rem;">'
    +DO.map(function(d){return '<div>'+d[0]+' '+d[1]+'</div>';}).join('')+'</div>'
    +'<div style="font-size:0.72rem;color:#777;margin-top:0.35rem;">⬅️ ➡️ Walk with the arrow keys · Click people and houses to talk · You start with <b>$'+C.START_CAPITAL+' cash</b> and a <b>$'+C.START_FUND+' loan fund</b> · ☀️ When the sun sets, the week ends</div></div>'
    +'<div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;margin-top:0.55rem;background:#fff8e1;border:2px solid #ffe082;border-radius:12px;padding:0.4rem 0.7rem;">'
    +'<label for="bg-secs" style="font-size:0.8rem;font-weight:900;color:#4e342e;">⏱ How long is each week?</label>'
    +'<input id="bg-secs" type="range" min="60" max="300" step="30" value="'+C.TIMER_SECS+'" oninput="bgSetSecs(this.value)" style="flex:1;min-width:140px;accent-color:#1b5e20;">'
    +'<b id="bg-secs-l" style="min-width:92px;font-size:0.85rem;color:#1b5e20;">'+fmtSecs(C.TIMER_SECS)+'</b>'
    +'<div style="flex-basis:100%;font-size:0.7rem;color:#777;">More time means more chatting and exploring each week. Less time is a bigger challenge!</div></div>'
    +'<div style="display:flex;align-items:center;gap:0.5rem;margin-top:0.6rem;flex-wrap:wrap;">'
    +'<button class="dlg-opt dlg-neutral" style="width:auto;" onclick="bgIntro(0)">📖 Hear Mama Zuri\'s story '+(G.heard?'again':'')+'</button>'
    +'<button onclick="bgStartGame()" style="flex:1;min-width:160px;background:#1b5e20;color:white;border:none;padding:0.65rem 1.5rem;border-radius:10px;font-size:1.05rem;font-weight:900;cursor:pointer;box-shadow:0 3px 0 #0d3b10;">▶ GO!</button></div>');
};
function fmtSecs(n){n=+n;var m=Math.floor(n/60),r=n%60;return (m?m+' min':'')+(m&&r?' ':'')+(r?r+' s':'')+(n===120?' (normal)':'');}
window.bgSetSecs=function(v){C.TIMER_SECS=+v;var l=document.getElementById('bg-secs-l');if(l)l.textContent=fmtSecs(v);};
// change clothes any time (dashboard button)
window.bgWardrobe=function(){
  G.at=null;talkV=-1;G.chat=[];
  var keys=Object.keys(OUTFITS);
  panel('<div style="font-weight:900;color:#1b5e20;font-size:0.95rem;margin-bottom:0.3rem;">👕 Your clothes</div>'
    +keys.map(function(k){var O=OUTFITS[k],own=G.me.owned[k];
      if(G.me.outfit===k)return '<button class="dlg-opt dlg-dim" disabled>'+O.emoji+' '+O.name+' · wearing it ✓</button>';
      if(own)return '<button class="dlg-opt dlg-ok" onclick="bgWear(\''+k+'\')">'+O.emoji+' Put on your '+O.name.toLowerCase()+' <span style="font-weight:400;color:#555;">· '+O.desc+'</span></button>';
      return '<button class="dlg-opt dlg-dim" disabled>'+O.emoji+' '+O.name+' · $'+O.price+' at the market clothes stall (👕 MITUMBA)</button>';}).join('')
    +'<button class="dlg-opt dlg-neutral" onclick="bgLeave()">← Done</button>');
};
window.bgWear=function(k){if(!G.me.owned[k])return;G.me.outfit=k;drawMap();updateDash();fx(P.x,LANE-96,OUTFITS[k].emoji+' ✨');bgWardrobe();};
var _startGame=window.bgStartGame;
window.bgStartGame=function(){
  _startGame();drawMap();
  panel(mentorBox('Off you go! The first families live just along the street. Remember: <b>ask before you sell</b>. How many cows? How much cooking? What can they afford? I\'ll be by the workshop if you need me.',
    '<div style="font-size:0.78rem;color:#555;line-height:1.6;margin-top:0.4rem;">⬅️ ➡️ <b>Walk</b> with the arrow keys · 🏠 <b>Click a house</b> to visit · 💬 <b>Click a villager</b> to chat · 🔧 <b>Click the workshop</b> for your loan book and clothes · 👩🏾 <b>Click Mama Zuri</b> for advice</div>'));
};
// later in the game, click Mama Zuri for a tip
function mentorTip(){
  var inst=G.hh.filter(function(h){return h.digester;});
  if(G.me.noTools)return 'Where is your toolbox?! One of those cheeky children ran off with it. Go and catch them!';
  if(G.me.energy<25)return 'You look exhausted! Go and eat something at the market kiosk. A hungry technician walks slowly.';
  var prob=G.hh.find(function(h){return h.issues.length;});
  if(prob)return '<b>'+prob.name+'</b> has a problem (look for the red <b>!</b>). Go and listen carefully to what they tell you before you start fixing.';
  var call=G.hh.find(function(h){return h.callKey;});
  if(call)return '<b>'+call.name+'</b> has been asking for you. Go and see what they need.';
  if(!inst.length)return 'Start with the family who keeps the most cows. Ask about their cows and their cooking first, then suggest a size. Don\'t just sell them the biggest one!';
  var un=inst.find(function(h){return !h.trained;});
  if(un)return '<b>'+un.name+'</b> hasn\'t been trained yet. Trained families feed every day and have far fewer accidents. It\'s worth the $'+C.TRAIN_COST+'.';
  if(G.fund<250&&G.hh.some(function(h){return !h.digester;}))return 'Your loan fund is getting low. If you have spare cash, move some into the fund in your loan book so you can lend to the next family.';
  var sp=inst.find(function(h){return spareGas(h)>0.4&&!(h.equip||[]).length;});
  if(sp)return '<b>'+sp.name+'</b> has spare gas going to waste. Do the sums and see if some equipment would fit: then it earns them money too.';
  var ng=inst.find(function(h){return !h.garden;});
  if(ng)return 'Have you shown <b>'+ng.name+'</b> how to grow vegetables with their slurry? Free fertiliser makes families very happy.';
  return 'You\'re doing well, apprentice! Keep visiting your customers, and talk to people on the street: word of mouth is everything.';
}
window.bgMentor=function(){
  focusScene();
  if(Math.abs(P.x-MENTOR_X)>80&&G.started){walkTo(MENTOR_X+40,bgMentor);return;}
  G.at=null;talkV=-1;G.chat=[];
  if(!G.started){bgIntro(0);return;}
  panel(mentorBox(mentorTip(),'<div style="margin-top:0.5rem;">'
    +'<button class="dlg-opt dlg-neutral" onclick="bgIntro(0)">📖 Remind me how it all works</button>'
    +'<button class="dlg-opt dlg-neutral" onclick="bgLeave()">👋 Thanks, Mama Zuri!</button></div>'));
};

// ═══════════════════════ EVERY FRAME ═══════════════════
function legs(i,paused){
  var g=document.getElementById('bgw-'+i);if(!g||g._p===paused)return;g._p=paused;
  g.querySelectorAll('[id$="-f"] animateTransform').forEach(function(a){if(!a._v)a._v=a.getAttribute('values');a.setAttribute('values',paused?a._v.split(';')[0].replace(/^-?[0-9.]+/,'0'):a._v);});
}
function walkerSpecial(w,i,dt){var r=wsp(w,i,dt);if(r)legs(i,r==='stand');return !!r;}
function wsp(w,i,dt){
  if(LEAD&&LEAD.i===i){var d=LEAD.x-w.x;if(Math.abs(d)>3){w.dir=d>0?1:-1;w.x+=w.dir*Math.min(Math.abs(d),LEAD.sp*dt);return 'move';}w.dir=P.x>w.x?1:-1;return 'stand';}
  if(RACE&&RACE.i===i){w.dir=RACE.dir;w.x+=RACE.dir*RACE.sp*dt;return 'move';}
  if(w.tag>0){w.tag-=dt;var tt=P.x+30*P.dir,dt2=tt-w.x;if(Math.abs(dt2)>4){w.dir=dt2>0?1:-1;w.x+=w.dir*Math.min(Math.abs(dt2),(SPEED+60)*dt);return 'move';}w.dir=P.x>w.x?1:-1;return 'stand';}
  if(FOLLOWER&&FOLLOWER.i===i){var tx=P.x-46*P.dir,d2=tx-w.x;if(Math.abs(d2)>4){w.dir=d2>0?1:-1;w.x+=w.dir*Math.min(Math.abs(d2),(SPEED+30)*dt);return 'move';}w.dir=P.dir;return 'stand';}
  if(w.flee){
    var away=w.x>=P.x?1:-1,close=Math.abs(w.x-P.x);
    if(w.flee.t<=0&&close<55&&w.flee.n>0){w.flee.t=1.6;w.flee.n--;fx(w.x,LANE-80,pick(['Hee hee! Catch me!','Too slow!','Nyah nyah!']));}
    var sp=w.flee.t>0?195:70;w.flee.t-=dt;
    w.dir=away;w.x=Math.max(330,Math.min(WORLD_W-120,w.x+away*sp*dt));
    return 'move';
  }
  if(w.home!=null&&talkV!==i&&!(LEAD&&LEAD.i===i)&&Math.abs(w.home-w.x)>2){var d3=w.home-w.x;w.dir=d3>0?1:-1;w.x+=w.dir*Math.min(Math.abs(d3),60*dt);return 'move';}
  return false;
}
// wrappers that tidy up special states
var _nextV=window.bgNextVillage;
window.bgNextVillage=function(){G.props=[];LEAD=null;RACE=null;FOLLOWER=null;_nextV();};
var _week=window.bgWeek;
window.bgWeek=function(){
  if(G.phase==='gameover'||G.phase==='won')return;
  G.wk={fund:0,profit:0};
  _week();
  G.lastWk={fund:G.wk.fund,profit:G.wk.profit};
  G.me.energy=Math.max(0,G.me.energy-15);updateDash();
};
function extraStep(dt){
  if(!G)return;
  if(P.jump>0)P.jump-=dt;
  if(PETFX>0)PETFX-=dt;
  // leading you somewhere
  if(LEAD){
    var w=WALKERS[LEAD.i];
    if(!w)LEAD=null;
    else{
      var go=LEAD.x>=w.x?1:-1;
      if(!KEYS.l&&!KEYS.r){P.target=w.x-34*go;P.cb=null;P.follow=-1;}
      if(Math.abs(w.x-LEAD.x)<=3&&Math.abs(P.x-w.x)<90){var cb=LEAD.cb;LEAD=null;P.target=null;w.pause=8;cb();}
    }
  }
  // race
  if(RACE){
    var rw=WALKERS[RACE.i];
    if((P.x-RACE.goal)*RACE.dir>=-4)finishRace(true);
    else if(rw&&(rw.x-RACE.goal)*RACE.dir>=0){rw.x=RACE.goal;finishRace(false);}
  }
  // someone walking with you gives up if you wander off
  if(FOLLOWER&&(KEYS.l||KEYS.r)){
    var fi=FOLLOWER.i;FOLLOWER=null;
    if(talkV===fi){chatPush('them','Oh, we\'re not going? OK, another time!');chatRender(tgt('v:'+fi),vNode(vOf(fi),fi,'menu').opts);}
  }
  // catching a kid who ran off with your toolbox
  WALKERS.forEach(function(w,i){if(w.flee&&Math.abs(w.x-P.x)<30)caughtKid(i);});
  // cheeky kids pull their prank when you walk past
  if(G.started&&!LEAD&&!RACE&&!FOLLOWER&&talkV<0){
    var VL=VILLAGERS[G.village]||[];
    WALKERS.forEach(function(w,i){var v=VL[i];
      if(v&&v.kind==='prank'&&!G.prank[G.village]&&Math.abs(w.x-P.x)<75&&(v.prank!=='valve'||G.hh.some(function(h){return h.digester&&!h.issues.length;})))startPrank(i);});
  }
  // the chicken
  if(HEN.own){
    if(HEN.mode==='follow'){
      var tx=P.x-64*P.dir,d=tx-HEN.x;
      if(Math.abs(d)>3){HEN.dir=d>0?1:-1;HEN.x+=HEN.dir*Math.min(Math.abs(d),(SPEED+40)*dt);}
      if(P.moving&&G.started&&!RACE&&Math.random()<dt/45){HEN.mode='loose';HEN.t=2.2;HEN.dir=Math.random()<0.5?-1:1;fx(HEN.x,LANE-30,'BWAK! 🪶');hint('🐔 Your chicken has escaped! Chase her!');}
    } else {
      var dd=HEN.x-P.x;
      if(Math.abs(dd)<80&&HEN.t<=0&&Math.random()<dt*1.6){HEN.t=0.9;HEN.dir=dd>=0?1:-1;}
      if(HEN.t>0){HEN.t-=dt;HEN.x+=HEN.dir*140*dt;}
      if(HEN.x<40){HEN.x=40;HEN.dir=1;}if(HEN.x>WORLD_W-40){HEN.x=WORLD_W-40;HEN.dir=-1;}
      if(Math.abs(HEN.x-P.x)<24){HEN.mode='follow';fx(HEN.x,LANE-30,'🐔 Got her!');}
    }
  }
  // energy: walking makes you hungry
  if(P.moving&&G.started&&G.me){
    var before=G.me.energy;
    G.me.energy=Math.max(0,G.me.energy-SPEED*speedMul()*dt/110);
    if(before>=20&&G.me.energy<20)hint('🥱 You\'re hungry and slowing down! Eat something at the market kiosk.');
  }
  // floating words
  FXS=FXS.filter(function(f){f.t+=dt;var e=document.getElementById(f.id);if(!e)return false;
    if(f.t>1.8){e.remove();return false;}
    e.setAttribute('y',(f.y-f.t*24).toFixed(1));e.setAttribute('opacity',Math.max(0,1-Math.max(0,f.t-1)/0.8).toFixed(2));return true;});
}
function updateHud(){
  var el=document.getElementById('bg-hud');if(!el||!G||!G.me)return;
  var e=Math.round(G.me.energy),col=e>=50?'#43a047':e>=20?'#fb8c00':'#e53935';
  var key=e+'|'+HEN.own+HEN.mode+'|'+G.me.noTools;if(el._k===key)return;el._k=key;
  el.innerHTML='<span title="Energy">'+(e<20?'🥱':'🍽️')+'</span><span style="display:inline-block;width:54px;height:8px;background:#eee;border-radius:4px;overflow:hidden;vertical-align:middle;margin:0 4px;"><span style="display:block;height:100%;width:'+e+'%;background:'+col+';"></span></span>'
    +(G.me.noTools?'<span title="Your toolbox was stolen">🧰❌</span>':'<span title="Toolbox">🧰</span>')
    +(HEN.own?'<span title="Your chicken">'+(HEN.mode==='loose'?' 🐔❗':' 🐔')+'</span>':'');
}
function extraRender(){
  if(!G)return;
  show('bg-hen',HEN.own);
  if(HEN.own){var hop=HEN.mode==='loose'&&HEN.t>0?-Math.abs(Math.sin(HEN.x/8))*6:0;setT('bg-hen','translate('+HEN.x.toFixed(1)+','+(LANE+6+hop).toFixed(1)+')');setT('bg-henf','scale('+HEN.dir+',1)');}
  if(P.jump>0)setT('bg-pl','translate('+P.x.toFixed(1)+','+(LANE-Math.sin((0.55-P.jump)/0.55*Math.PI)*24).toFixed(1)+')');
  if(PETFX>0)setT('bg-dogf','scale('+DOG.dir+',1) rotate('+((0.8-PETFX)/0.8*360).toFixed(0)+' 0 -14)');
  show('bgn-ws',Math.abs(P.x-190)<70&&!G.at&&talkV<0);
  updateHud();
}


// ═══════════════════════ VILLAGE GOALS, THE ENDING AND THE LEADERBOARD ═══════════════════
// Each village lasts C.VILLAGE_WEEKS weeks. Reach its goal early to move on with bonus points.
VILLAGES[2].unlockTarget={installed:4,sat:80};
function vGoal(){return VILLAGES[G.village].unlockTarget;}
function vStats(){
  var inst=G.hh.filter(function(h){return h.digester;});
  var avg=inst.length?Math.round(inst.reduce(function(a,h){return a+h.sat;},0)/inst.length):0,g=vGoal();
  return {inst:inst.length,avg:avg,met:inst.length>=g.installed&&avg>=g.sat,left:Math.max(0,C.VILLAGE_WEEKS-G.week)};
}
function goalLine(){
  var g=vGoal(),st=vStats();
  return '🎯 Goal: '+(st.inst>=g.installed?'✅':'')+st.inst+'/'+g.installed+' digesters · '+(st.inst&&st.avg>=g.sat?'✅':'')+'avg happiness '+(st.inst?st.avg+'%':'—')+' (need '+g.sat+'%)';
}
function goalText(){var g=vGoal();return 'install <b>'+g.installed+' digesters</b> and keep your customers at least <b>'+g.sat+'% happy</b> on average';}
function vPoints(st){return st.inst*60+st.avg*2+(st.met?150+st.left*20:0);}
checkVillageUnlock=function(){
  var st=vStats();
  if(st.met||G.week>=C.VILLAGE_WEEKS){G.pendingEnd=st;stopTimer();document.getElementById('bg-wkwrap').style.display='none';}
  return false;
};
var _closeModal=window.bgCloseModal;
window.bgCloseModal=function(){if(G.pendingEnd){showVillageEnd();return;}_closeModal();};
function modalHtml(html){var m=document.getElementById('bg-modal'),inner=document.getElementById('bg-modal-inner');inner.innerHTML=html;inner.scrollTop=0;m.classList.add('active');}
window.closeModal=function(){document.getElementById('bg-modal').classList.remove('active');};
function zuriLine(t){return '<div style="display:flex;gap:0.5rem;align-items:flex-start;margin:0.5rem 0;"><div style="flex-shrink:0;width:48px;background:#fff3e0;border:2px solid #3e2723;border-radius:10px;overflow:hidden;line-height:0;">'+mentorFace().replace('width="64" height="80"','width="48" height="60"')+'</div><div class="cb them" style="max-width:100%;">'+t+'</div></div>';}
function recordVillage(st){
  G.vres=G.vres||[];var pts=vPoints(st);
  G.vres.push({name:VILLAGES[G.village].name.split('— ')[1]||VILLAGES[G.village].name,inst:st.inst,avg:st.avg,met:st.met,weeks:G.week,pts:pts});
  G.vscore=(G.vscore||0)+pts;return pts;
}
function showVillageEnd(){
  var st=G.pendingEnd;G.pendingEnd=null;
  var pts=recordVillage(st),last=!VILLAGES[G.village+1],vn=G.vres[G.vres.length-1].name;
  var nextName=last?'':(VILLAGES[G.village+1].name.split('— ')[1]);
  modalHtml('<div style="text-align:center;font-size:2.4rem;">'+(st.met?'🎉':'⌛')+'</div>'
    +'<div style="text-align:center;font-size:1.2rem;font-weight:900;color:#1b5e20;">'+(st.met?vn+' goal reached!':'Time\'s up in '+vn)+'</div>'
    +'<div style="text-align:center;font-size:0.8rem;color:#666;margin-bottom:0.4rem;">'+(st.met?'You did it in '+G.week+' of '+C.VILLAGE_WEEKS+' weeks.':'All '+C.VILLAGE_WEEKS+' weeks are over.')+'</div>'
    +'<div class="wk-stats">'
    +'<div class="wk-stat"><div>🔧</div><div style="font-weight:900;">'+st.inst+'/5</div><div style="font-size:0.66rem;color:#777;">digesters</div></div>'
    +'<div class="wk-stat"><div>😊</div><div style="font-weight:900;">'+(st.inst?st.avg+'%':'—')+'</div><div style="font-size:0.66rem;color:#777;">happiness</div></div>'
    +'<div class="wk-stat"><div>⭐</div><div style="font-weight:900;color:#1b5e20;">+'+pts+'</div><div style="font-size:0.66rem;color:#777;">points</div></div></div>'
    +'<div style="font-size:0.76rem;color:#555;line-height:1.6;background:#fafafa;border-radius:8px;padding:0.35rem 0.6rem;">'
    +'🔧 '+st.inst+' digesters × 60 = '+st.inst*60+'<br>😊 happiness '+st.avg+' × 2 = '+st.avg*2
    +(st.met?'<br>🎯 Goal reached: +150<br>⏱ '+st.left+' weeks to spare × 20 = +'+st.left*20:'<br>🎯 Goal not reached: no bonus')+'</div>'
    +zuriLine(st.met?(last?'Wonderful! Three villages, and families cooking without smoke in every one. Let\'s see your final score.':'Wonderful work, apprentice! Word has reached '+nextName+'. They\'re waiting for you.')
      :(last?'The weeks went fast! Let\'s see how you did overall.':'We ran out of time here, but there are families waiting in '+nextName+'. Let\'s learn from this village first.'))
    +reviewHtml(G.village)
    +(last?'<button class="wk-go" onclick="showFinal(\'done\')">🏁 See your final score →</button>'
      :'<button class="wk-go" onclick="closeModal();bgNextVillage();">🚶 On to '+nextName+' →</button>'));
}
window.showFinal=function(reason){
  stopTimer();G.phase=reason==='done'?'won':'gameover';
  document.getElementById('bg-wkwrap').style.display='none';
  var badges=[1,2,3,4,5,6,7,8].filter(function(n){return G.know&&G.know[n];}).length;
  var parts=[['🏘️ Village points',G.vscore||0],['💰 Money earned × 0.5',Math.round(G.earned*0.5)],['📚 Course badges × 50',badges*50],['🌱 CO₂ saved × 0.2',Math.round(G.co2*0.2)],['💨 Gas vented × −5',-Math.round(G.vented*5)]];
  var score=Math.max(0,parts.reduce(function(a,p){return a+p[1];},0));
  G.final={score:score,badges:badges,reason:reason};
  var title=score>=2500?'🌟 Biogas Legend':score>=1800?'🏅 Master Entrepreneur':score>=1200?'👍 Trusted Technician':score>=600?'🌱 Promising Apprentice':'📖 Still Learning';
  var why={done:'🏁 You finished all three villages!',bankrupt:'💸 You ran out of money.',reputation:'📉 Your reputation collapsed.'}[reason]||('😡 '+String(reason).replace('lost:','')+' removed their digester and warned the whole village.');
  var vr=(G.vres||[]).map(function(v){return '<tr><td style="padding:2px 5px;">'+v.name+'</td><td style="text-align:center;">'+(v.met?'✅':'—')+'</td><td style="text-align:center;">'+v.inst+'/5</td><td style="text-align:center;">'+(v.inst?v.avg+'%':'—')+'</td><td style="text-align:center;font-weight:800;">'+v.pts+'</td></tr>';}).join('');
  modalHtml('<div style="text-align:center;font-size:0.95rem;font-weight:800;color:#555;">'+why+'</div>'
    +'<div style="text-align:center;font-size:1.5rem;font-weight:900;color:#1b5e20;margin-top:0.2rem;">'+title+'</div>'
    +'<div style="text-align:center;font-size:2.4rem;font-weight:900;color:#ef6c00;line-height:1.1;">'+score+'</div><div style="text-align:center;font-size:0.72rem;color:#777;">points · '+G.totalWeeks+' weeks played</div>'
    +'<div style="font-size:0.76rem;color:#444;background:#fafafa;border-radius:8px;padding:0.35rem 0.6rem;margin:0.5rem 0;line-height:1.6;">'+parts.map(function(p){return p[0]+': <b>'+(p[1]>=0?'+':'')+p[1]+'</b>';}).join('<br>')+'</div>'
    +(vr?'<table style="width:100%;font-size:0.74rem;border-collapse:collapse;"><tr style="background:#e8f5e9;"><th style="text-align:left;padding:2px 5px;">Village</th><th>Goal</th><th>Digesters</th><th>Happy</th><th>Points</th></tr>'+vr+'</table>':'')
    +zuriLine(reason==='done'?(score>=1800?'I couldn\'t be prouder. You\'re not my apprentice any more: you\'re a biogas entrepreneur!':'You finished! Every village has families cooking without smoke because of you. Play again and see if you can beat your score.')
      :'Every good technician has a bad season. Think about what went wrong, then try again. I know you can do it!')
    +reviewHtml('all')+sessionTable()
    +'<div class="wk-sec">🏆 Leaderboard</div><div id="bg-lb">'+lbLoading()+'</div>'
    +supportHtml()
    +'<button class="wk-go" onclick="closeModal();bgReset();">▶ Play again</button>');
  lbSubmitFinal();
};
// the end screen asks players to support CREATIVenergie's real biogas training (and, on the public game page, to take the course)
function supportHtml(){
  return '<div style="background:#f1f8e9;border:2px solid #a5d6a7;border-radius:10px;padding:0.55rem 0.7rem;margin:0.6rem 0 0.2rem;font-size:0.8rem;line-height:1.55;color:#33691e;">'
    +'<b>💚 Bio-Gaz is a game. The families are real.</b> CREATIVenergie trains people to build and look after biogas digesters like the ones in this game, so more families can cook with clean gas. '
    +'<a href="https://www.stewardship.org.uk/partners/creativenergie" target="_blank" rel="noopener" style="display:inline-block;margin-top:0.35rem;background:#1b5e20;color:#fff;font-weight:800;padding:0.3rem 0.8rem;border-radius:8px;text-decoration:none;">Support CREATIVenergie →</a>'
    +(window.BG_STANDALONE?' <a href="'+window.BG_STANDALONE.course+'" style="display:inline-block;margin-top:0.35rem;border:2px solid #1b5e20;color:#1b5e20;font-weight:800;padding:0.2rem 0.7rem;border-radius:8px;text-decoration:none;">📚 Take the free course</a>':'')
    +'</div>';
}
triggerGameOver=function(reason){
  stopTimer();G.phase='gameover';
  var st=vStats();st.met=false;st.left=0;recordVillage(st);
  showFinal(reason);
};
var LB_ADJ=["Brave", "Bright", "Clever", "Cheerful", "Gentle", "Mighty", "Swift", "Wise", "Happy", "Lucky", "Bold", "Calm", "Kind", "Proud", "Quick", "Smart", "Steady", "Sunny", "Jolly", "Noble", "Busy", "Daring", "Eager", "Fearless", "Friendly", "Golden", "Grand", "Hardy", "Honest", "Humble", "Keen", "Lively", "Loyal", "Merry", "Nimble", "Patient", "Plucky", "Quiet", "Radiant", "Royal", "Shiny", "Speedy", "Sparkly", "Strong", "Super", "Tidy", "Trusty", "Witty", "Zesty", "Mellow"];
var LB_MID=["Sunrise", "Sunset", "Baobab", "Acacia", "Mango", "Maize", "River", "Rain", "Thunder", "Valley", "Savanna", "Mountain", "Lake", "Forest", "Meadow", "Harvest", "Ember", "Flame", "Spark", "Breeze", "Desert", "Coffee", "Banana", "Cassava", "Millet", "Bean", "Lantern", "Comet", "Star", "Moon", "Cloud", "Rainbow", "Pebble", "Clay", "Bamboo", "Coral", "Jasmine", "Hibiscus", "Ginger", "Honey"];
var LB_ANI=["Antelope", "Baboon", "Buffalo", "Bushbaby", "Caracal", "Chameleon", "Cheetah", "Crane", "Crocodile", "Dikdik", "Eagle", "Egret", "Eland", "Elephant", "Flamingo", "Gazelle", "Gecko", "Giraffe", "Gorilla", "Guineafowl", "Hippo", "Hornbill", "Hyena", "Ibis", "Impala", "Jackal", "Kingfisher", "Kudu", "Leopard", "Lion", "Meerkat", "Mongoose", "Okapi", "Oryx", "Ostrich", "Pangolin", "Parrot", "Pelican", "Porcupine", "Rhino", "Serval", "Starling", "Stork", "Sunbird", "Tortoise", "Turaco", "Warthog", "Weaver", "Wildebeest", "Zebra"];
// ─── what you got right and wrong, so Mama Zuri can help you learn ───
function logAns(ch,ok){G.ans=G.ans||[];G.ans.push({s:ch.s,ok:ok,lesson:ch.lesson,v:G.village});}
var _repAns2=window.bgRepairAns;
window.bgRepairAns=function(id,j){
  var h=hOf(id);
  if(h&&h.issues.length){var R=repairOf(h.issues[0]);if(R.opts[j])logAns(R,!!R.opts[j].ok);}
  _repAns2(id,j);
};
// count what happened each week (gas wasted, equipment failures, ignored problems…)
var _week2=window.bgWeek;
window.bgWeek=function(){
  if(G.phase==='gameover'||G.phase==='won')return;
  var n0=G.log.length,v=G.village;
  _week2();
  var L=G.log.slice(0,G.log.length-n0).join('\n');
  G.wst=G.wst||{};var W=G.wst[v]=G.wst[v]||{vent:0,eqfail:0,crit:0,deficit:0,refused:0,sick:0};
  W.eqfail+=(L.match(/❌ \S+ [^\n]*it needs/g)||[]).length;
  W.crit+=(L.match(/CRITICAL/g)||[]).length;
  W.deficit+=(L.match(/: deficit /g)||[]).length;
  W.refused+=(L.match(/REFUSED|skipped their loan|too unhappy to pay/g)||[]).length;
  (L.match(/💨 [^\n]*?([0-9.]+) m³ of spare gas vented/g)||[]).forEach(function(m){W.vent+=parseFloat(m.match(/([0-9.]+) m³/)[1])||0;});
};
var SFILE={1:'session1-principles',2:'session2-sizing',3:'session3-siting',4:'session4-safety',5:'session5-digestate',6:'session6-productive-use',7:'session7-building',8:'session8-business'};
function sLink(s){return '<a href="'+SFILE[s]+'.html" target="_blank" rel="noopener" style="color:#1565c0;font-weight:800;">Session '+s+': '+SN[s]+'</a>';}
function reviewHtml(scope){
  var A=(G.ans||[]).filter(function(a){return scope==='all'||a.v===scope;});
  var W={vent:0,eqfail:0,crit:0,deficit:0,refused:0};
  Object.keys(G.wst||{}).forEach(function(k){if(scope==='all'||+k===scope){var w=G.wst[k];Object.keys(W).forEach(function(x){W[x]+=w[x]||0;});}});
  var good=[],work=[],right=A.filter(function(a){return a.ok;}).length;
  if(A.length)good.push('You gave the right advice first time in <b>'+right+' of '+A.length+'</b> conversations.');
  var bySess={};A.forEach(function(a){var b=bySess[a.s]=bySess[a.s]||{ok:0,bad:0};a.ok?b.ok++:b.bad++;});
  var stars=Object.keys(bySess).filter(function(k){return bySess[k].ok>=2&&!bySess[k].bad;});
  if(stars.length)good.push('Your answers about '+stars.map(function(k){return '<b>'+SN[k]+'</b>';}).join(', ')+' were spot on.');
  var inst=scope==='all'?[]:G.hh.filter(function(h){return h.digester;});
  if(inst.length&&inst.every(function(h){return h.trained;}))good.push('You trained every customer. That\'s why their digesters keep working.');
  if(inst.length&&W.vent<1)good.push('Hardly any gas was wasted.');
  if(inst.some(function(h){return h.garden==='good';}))good.push('Your slurry gardening lessons worked: those veg patches are thriving.');
  // mistakes: the lessons behind wrong answers (most recent first, no repeats)
  var seen={};A.filter(function(a){return !a.ok;}).reverse().forEach(function(a){if(work.length<3&&!seen[a.lesson]){seen[a.lesson]=1;work.push('📘 '+a.lesson+' '+sLink(a.s));}});
  if(W.crit)work.push('🔧 Some problems were left for 3 weeks or more and got expensive. Visit the red <b>!</b> houses quickly. '+sLink(8));
  if(W.eqfail)work.push('⚡ Equipment ran out of gas '+W.eqfail+' time'+(W.eqfail>1?'s':'')+'. Always do the sums first: gas made − cooking = spare gas. '+sLink(6));
  if(W.deficit>1)work.push('🍲 Families ran short of cooking gas '+W.deficit+' times. Check the size fits their dung, and train them to feed every day. '+sLink(2));
  if(W.vent>=5)work.push('💨 '+Math.round(W.vent)+' m³ of gas was vented. Spare gas could run equipment, and vented methane warms the planet. '+sLink(6));
  if(W.refused)work.push('💳 Unhappy customers missed payments '+W.refused+' time'+(W.refused>1?'s':'')+'. Happy customers pay! '+sLink(8));
  var untrained=inst.filter(function(h){return !h.trained;}).length;
  if(untrained)work.push('🎓 '+untrained+' customer'+(untrained>1?'s were':' was')+' never trained. Training prevents most accidents. '+sLink(4));
  if(!good.length&&!work.length)return '';
  function list(a){return '<ul style="margin:0.15rem 0 0.2rem 1.1rem;padding:0;font-size:0.76rem;line-height:1.5;color:#333;">'+a.map(function(x){return '<li style="margin:0.15rem 0;">'+x+'</li>';}).join('')+'</ul>';}
  return '<div style="background:#f3e5f5;border:2px solid #ce93d8;border-radius:12px;padding:0.45rem 0.65rem;margin:0.5rem 0;">'
    +'<div style="font-weight:900;color:#6a1b9a;font-size:0.84rem;">👩🏾‍🏫 Mama Zuri\'s notes'+(scope==='all'?' on your whole game':'')+'</div>'
    +(good.length?'<div style="font-size:0.78rem;font-weight:800;color:#2e7d32;margin-top:0.25rem;">⭐ What you did well</div>'+list(good):'')
    +(work.length?'<div style="font-size:0.78rem;font-weight:800;color:#bf360c;margin-top:0.25rem;">📚 Let\'s learn from this</div>'+list(work.slice(0,6)):'<div style="font-size:0.78rem;color:#2e7d32;">No mistakes to go over. Excellent!</div>')
    +'</div>';
}
function sessionTable(){
  var A=G.ans||[];if(!A.length)return '';
  var rows=[1,2,3,4,5,6,7,8].map(function(n){
    var a=A.filter(function(x){return x.s===n;}),ok=a.filter(function(x){return x.ok;}).length;
    var st=!a.length?'<span style="color:#aaa;">not tested</span>':ok/a.length>=0.75?'⭐ strong':ok/a.length>=0.5?'👍 getting there':'📘 worth revisiting';
    return '<tr><td style="padding:2px 5px;">'+(a.length&&ok/a.length<0.5?sLink(n):'Session '+n+': '+SN[n])+'</td><td style="text-align:center;">'+(a.length?ok+'/'+a.length:'–')+'</td><td>'+st+'</td></tr>';}).join('');
  return '<div class="wk-sec">📚 Your course sessions</div><table style="width:100%;font-size:0.74rem;border-collapse:collapse;"><tr style="background:#e3f2fd;"><th style="text-align:left;padding:2px 5px;">Session</th><th>Right first time</th><th style="text-align:left;">How you did</th></tr>'+rows+'</table>';
}

// ─── shared leaderboard (through the course's Apps Script), with a local fallback ───
// Your leaderboard name is made from three word lists: 50 × 40 × 50 = 100,000 names.
function lbName(n){n=Math.max(0,Math.min(99999,Math.floor(n)));return LB_ADJ[n%50]+' '+LB_MID[Math.floor(n/50)%40]+' '+LB_ANI[Math.floor(n/2000)%50];}
var LB_MEM={};
function lbGet(k){try{var v=localStorage.getItem(k);return v==null?LB_MEM[k]:v;}catch(e){return LB_MEM[k];}}
function lbSet(k,v){LB_MEM[k]=String(v);try{localStorage.setItem(k,v);}catch(e){}}
function lbPlayer(){var p=lbGet('biogaz-player');if(!p){p='';for(var i=0;i<14;i++)p+='abcdefghijkmnpqrstuvwxyz23456789'[Math.floor(Math.random()*32)];lbSet('biogaz-player',p);}return p;}
function lbIdx(){var n=lbGet('biogaz-name');if(n==null||isNaN(+n)){n=Math.floor(Math.random()*100000);lbSet('biogaz-name',n);}return +n;}
function myName(){return lbName(lbIdx());}
function lbUrl(){var bp=window.biogasProgress;return bp&&typeof bp.scriptUrl==='string'&&/^https:\/\//.test(bp.scriptUrl)?bp.scriptUrl:'';}
function monthKey(){var d=new Date();return d.getUTCFullYear()+'-'+('0'+(d.getUTCMonth()+1)).slice(-2);}
function lbLocalRows(){try{return JSON.parse(lbGet('biogaz-scores')||'[]')||[];}catch(e){return [];}}
// same rules as the server: best score per player, newest name shown
function lbBoards(rows,player){
  var mk=monthKey(),latest={};rows.forEach(function(r){latest[r.p]=r.n;});
  function best(list){var m={};list.forEach(function(r){if(!m[r.p]||r.s>m[r.p].s)m[r.p]=r;});return Object.keys(m).map(function(k){return m[k];}).sort(function(a,b){return b.s-a.s;});}
  function top(a){return a.slice(0,10).map(function(x){return {name:lbName(latest[x.p]),score:x.s,vill:x.v,badges:x.b,me:x.p===player};});}
  function rank(a){var i=a.findIndex(function(x){return x.p===player;});return i<0?null:i+1;}
  var ever=best(rows),month=best(rows.filter(function(r){return r.m===mk;}));
  var me=ever.find(function(x){return x.p===player;}),mm=month.find(function(x){return x.p===player;});
  return {success:true,local:true,ever:top(ever),month:top(month),everRank:rank(ever),monthRank:rank(month),everCount:ever.length,monthCount:month.length,myBest:me?me.s:null,myMonthBest:mm?mm.s:null};
}
function lbCall(params,cb){
  var url=lbUrl(),player=lbPlayer();
  function local(){
    var rows=lbLocalRows(),before=lbBoards(rows,player);
    if(params.action==='gamescore'){rows.push({p:player,n:lbIdx(),s:params.score,v:params.vill,b:params.badges,m:monthKey(),t:Date.now()});rows=rows.slice(-500);lbSet('biogaz-scores',JSON.stringify(rows));}
    var r=lbBoards(rows,player);r.prevBest=before.myBest;r.prevMonthBest=before.myMonthBest;cb(r);
  }
  if(!url){local();return;}
  var q=Object.keys(params).map(function(k){return k+'='+encodeURIComponent(params[k]);}).join('&')+'&player='+player;
  var done=false,t=setTimeout(function(){if(!done){done=true;local();}},12000);
  fetch(url+'?'+q).then(function(r){return r.json();}).then(function(d){if(done)return;done=true;clearTimeout(t);if(d&&d.success)cb(d);else local();})
    .catch(function(){if(!done){done=true;clearTimeout(t);local();}});
}
function lbLoading(){return '<div style="font-size:0.8rem;color:#777;padding:0.4rem 0;">⏳ Sending your score to the leaderboard…</div>';}
var LB_TAB='month',LB_LAST=null;
function ord(n){var s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0]);}
function lbTable(d){
  var list=LB_TAB==='month'?d.month:d.ever,rank=LB_TAB==='month'?d.monthRank:d.everRank;
  function tab(t,l){var on=LB_TAB===t;return '<button onclick="bgLbTab(\''+t+'\')" style="flex:1;padding:0.3rem;border:2px solid #f9a825;border-radius:8px;cursor:pointer;font-weight:900;font-size:0.78rem;background:'+(on?'#f9a825':'#fff')+';color:'+(on?'#fff':'#e65100')+';">'+l+'</button>';}
  var rows=list.length?list.map(function(r,k){return '<tr style="'+(r.me?'background:#c8e6c9;font-weight:800;':k%2?'background:#fafafa;':'')+'"><td style="text-align:center;padding:3px 4px;">'+(['🥇','🥈','🥉'][k]||k+1)+'</td><td>'+r.name+(r.me?' (you)':'')+'</td><td style="text-align:center;font-weight:800;">'+r.score+'</td><td style="text-align:center;">'+r.vill+'/3</td><td style="text-align:center;">'+r.badges+'/8</td></tr>';}).join('')
    :'<tr><td colspan="5" style="padding:0.4rem;color:#777;">No scores yet. Be the first!</td></tr>';
  var mine=rank&&rank>10?'<tr style="background:#c8e6c9;font-weight:800;"><td style="text-align:center;">'+rank+'</td><td>'+myName()+' (you)</td><td style="text-align:center;">'+(LB_TAB==='month'?d.myMonthBest:d.myBest)+'</td><td></td><td></td></tr>':'';
  return '<div style="display:flex;gap:0.3rem;margin:0.3rem 0;">'+tab('month','📅 Best this month')+tab('ever','🌍 Best ever')+'</div>'
    +'<table style="width:100%;font-size:0.76rem;border-collapse:collapse;"><tr style="background:#fff8e1;"><th style="padding:3px 4px;">#</th><th style="text-align:left;">Name</th><th>Score</th><th>Villages</th><th>Badges</th></tr>'+rows+mine+'</table>'
    +'<div style="font-size:0.66rem;color:#999;margin-top:0.2rem;">'+(d.local?'Scores saved on this computer only.':'Everyone on the course shares this leaderboard. Each player appears once, with their best score.')+'</div>';
}
window.bgLbTab=function(t){LB_TAB=t;if(!LB_LAST)return;var el=document.getElementById('bg-lb-t');if(el)el.innerHTML=lbTable(LB_LAST);};
function lbSubmitFinal(){
  var f=G.final;if(!f||f.sent)return;f.sent=true;
  lbCall({action:'gamescore',n:lbIdx(),score:f.score,vill:(G.vres||[]).filter(function(v){return v.met;}).length,badges:f.badges,weeks:G.totalWeeks,end:f.reason==='done'?'finished':(String(f.reason).indexOf('lost')===0?'lost':f.reason)},function(d){
    LB_LAST=d;LB_TAB='month';
    var el=document.getElementById('bg-lb');if(!el)return;
    var pb=d.prevBest==null?'🎉 Your first score on the leaderboard!':f.score>d.prevBest?'🎉 <b>New personal best!</b> (your old best was '+d.prevBest+')':'Your best is still <b>'+d.myBest+'</b>. Play again to beat it!';
    el.innerHTML='<div style="background:#fff8e1;border:2px solid #ffca28;border-radius:10px;padding:0.4rem 0.6rem;font-size:0.8rem;line-height:1.6;">'
      +'Your leaderboard name: <b>'+myName()+'</b><br>'+pb+'<br>'
      +'📅 This month you\'re <b>'+ord(d.monthRank)+'</b> out of '+d.monthCount+' player'+(d.monthCount>1?'s':'')+'<br>'
      +'🌍 Of all time you\'re <b>'+ord(d.everRank)+'</b> out of '+d.everCount+'</div><div id="bg-lb-t">'+lbTable(d)+'</div>';
  });
}
window.bgNewName=function(){lbSet('biogaz-name',Math.floor(Math.random()*100000));bgBoard();};
window.bgBoard=function(){
  modalHtml('<div style="font-size:1.3rem;font-weight:900;color:#1b5e20;text-align:center;">🏆 Leaderboard</div>'
    +'<div style="font-size:0.8rem;text-align:center;margin:0.2rem 0;">Your leaderboard name: <b>'+myName()+'</b> <button onclick="bgNewName()" style="font-size:0.72rem;border:1px solid #bbb;border-radius:6px;background:#fff;cursor:pointer;">🎲 New name</button></div>'
    +'<div id="bg-lb-t">'+lbLoading().replace('Sending your score to','Loading')+'</div>'
    +'<div style="font-size:0.74rem;color:#666;margin-top:0.5rem;line-height:1.5;">Score points by reaching each village\'s goal (with bonus points for weeks to spare), earning money, collecting course badges and saving CO₂. Wasting gas loses points.</div>'
    +'<button class="wk-go" onclick="closeModal()">Close</button>');
  lbCall({action:'leaderboard'},function(d){LB_LAST=d;var el=document.getElementById('bg-lb-t');if(el)el.innerHTML=lbTable(d);});
};
// count plays: tell the course's Apps Script each time a game starts (random player id only, no personal details)
function lbPlay(){
  var url=lbUrl();if(!url)return;
  var granted=false;try{granted=localStorage.getItem('biogas_access_granted')==='true';}catch(e){}
  var from=window.BG_STANDALONE||/[?&]from=link\b/.test(location.search)||!granted?'link':'course';
  var device=window.matchMedia&&window.matchMedia('(pointer:coarse)').matches?'phone':'computer';
  try{fetch(url+'?action=gameplay&player='+lbPlayer()+'&from='+from+'&device='+device,{mode:'no-cors'});}catch(e){}
}
// tell the player the goal when a village starts
var _startGame2=window.bgStartGame;
window.bgStartGame=function(){
  _startGame2();lbPlay();
  var el=document.getElementById('bg-panel');
  el.insertAdjacentHTML('afterbegin','<div style="background:#fff8e1;border:2px solid #ffca28;border-radius:10px;padding:0.4rem 0.6rem;margin-bottom:0.5rem;font-size:0.85rem;color:#4e342e;">🎯 <b>Your goal in '+(VILLAGES[0].name.split('— ')[1])+':</b> '+goalText()+'. You have <b>'+C.VILLAGE_WEEKS+' weeks</b>. The faster you do it, the more bonus points!</div>');
};
var _nextV2=window.bgNextVillage;
window.bgNextVillage=function(){
  _nextV2();
  panel(mentorBox('Karibu to <b>'+(VILLAGES[G.village].name.split('— ')[1])+'</b>! New families, same principles. Your goal here: '+goalText()+'. You have <b>'+C.VILLAGE_WEEKS+' weeks</b>. Your money comes with you.'+(G.village===2?' This is the last village, so make it count!':'')));
  updateDash();
};

initState();drawMap();placeAt(240);
showStartPanel();
updateDash();

})();
</script>
```

---

```{raw} html
<div style="border:2px solid #a5d6a7;border-radius:10px;padding:1rem 1.2rem;background:#f1f8e9;margin-top:1rem;">
  <div style="font-weight:700;color:#1b5e20;margin-bottom:0.65rem;font-size:0.95rem;">📚 What Each Mechanic Teaches</div>
  <table style="width:100%;border-collapse:collapse;font-size:0.84rem;">
    <tr style="background:#c8e6c9;">
      <th style="padding:0.4rem 0.75rem;text-align:left;border:1px solid #a5d6a7;">Game mechanic</th>
      <th style="padding:0.4rem 0.75rem;text-align:left;border:1px solid #a5d6a7;">Course lesson</th>
    </tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Ask about cows → sizing formula</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 2 — Sizing (cows × 6 kg × 0.04 = 0.24 m³/day)</td></tr>
    <tr style="background:#fafafa;"><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Cash / Loan / PAYG payment negotiation</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 8 — Biogas as a business, financial models</td></tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">PAYG customers stop paying when unhappy</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 8 — Long-term customer relationship management</td></tr>
    <tr style="background:#fafafa;"><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Loan repayment tracked week by week</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 8 — Cash flow and recurring income</td></tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Training pitch: daily feeding, safety, checks</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 4 — Safety &amp; EAT protocol</td></tr>
    <tr style="background:#fafafa;"><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Smart meter: faster alerts, lower repair cost</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 8 — Business efficiency tools</td></tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Productive use: surplus gas → weekly income</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 6 — Productive Use</td></tr>
    <tr style="background:#fafafa;"><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Maintenance events: trained vs untrained outcomes</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 4 — Safety consequences</td></tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Week timer (2 minutes by default, adjustable) — act or fall behind</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 8 — Running a business requires active management</td></tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Chatting to villagers on the street</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 2 — no cows means no feedstock; Session 8 — affordability, payment options and word of mouth</td></tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Equipment shop: spare gas must cover the equipment</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 6 — Productive use; Session 2 — Sizing</td></tr>
    <tr style="background:#fafafa;"><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Slurry gardening training and the veg patch</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 5 — Bio-slurry application methods</td></tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Diagnosing and fixing breakdowns</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 4 — Safety; Session 7 — Building and leak testing</td></tr>
    <tr style="background:#fafafa;"><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Village progression: reputation drives referrals</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 8 — Business growth through reputation</td></tr>
    <tr style="background:#fafafa;"><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Loan fund, loan book and moving profit into the fund</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 8 — Cash flow: lent money is tied up until it is repaid (a revolving loan fund)</td></tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">A family falls ill: payment holiday or threats?</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 8 — Customer relationships; Session 1 — restart feeding steadily, never all at once</td></tr>
    <tr style="background:#fafafa;"><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Equipment income lets customers repay early</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 6 — Productive use; Session 8 — affordability and repayment</td></tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Follow-me scenes: chicken droppings, fruit waste, the balloon bottle, yellow maize</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 1 — Feedstocks, C/N and anaerobic digestion; Session 5 — Nitrogen in bio-slurry</td></tr>
    <tr style="background:#fafafa;"><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Kids' quizzes, tricks and pranks (an explosion scare, a stolen toolbox, a closed gas valve)</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 4 — Safety; Sessions 1, 2, 5 and 7 — the basics</td></tr>
    <tr><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Repairs without gloves and boots</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 4 — Personal protection when handling dung and slurry</td></tr>
    <tr style="background:#fafafa;"><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Showing a neighbour a working digester; a biogas popcorn party</td><td style="padding:0.35rem 0.75rem;border:1px solid #dce775;color:#333;">Session 8 — Demonstration and word of mouth sell digesters</td></tr>
  </table>
</div>
```
