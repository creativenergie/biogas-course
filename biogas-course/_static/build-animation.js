/* ═══════════════════════════════════════════════════════════════════════════
   How the CREATIVenergie Expanding Bag Digester is built: an animation.
   Isometric cut-away drawn on a canvas at the screen's frame rate.
   Steps follow the CREATIVenergie Biogas Training Manual (pages 70-77),
   updated to the current design: square block inlet and outlet chambers,
   and a simple framed cover instead of ferro-cement.
   Put <div id="ba-app"></div> on a page and load this file.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var root = document.getElementById('ba-app');
  if (!root) return;

  // ── the build, step by step ──
  // Each step has a caption and an apply(S, t) that moves the drawing state S
  // from "before" (t = 0) to "after" (t = 1).
  function seg(t, a, b) { var x = Math.max(0, Math.min(1, (t - a) / (b - a))); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  var STEPS = [
    { title: 'Gather your tools', dur: 6,
      text: 'You need tools for <b>setting out</b> (tape measure, spirit level, nylon cord, two 1.5 m sticks), for <b>digging</b> (pick, spade, shovel), for <b>cement and blockwork</b> (mason\'s trowel, finishing trowel) and for <b>pipework</b> (saw, pliers, PVC glue, sharp knife, drill with a 2 mm bit). Borrow tools if you can.',
      apply: function (S, t) { S.tools = seg(t, 0, 0.15) * (1 - seg(t, 0.85, 1)); } },
    { title: '1. Set up the reference line', dur: 5,
      text: 'Hammer in two posts and stretch a nylon cord between them. It must be <b>level</b> (check with the spirit level) and <b>longer than the whole biogas plant</b>. Every depth is measured from this line.',
      apply: function (S, t) { S.posts = seg(t, 0, 0.3); S.string = seg(t, 0.25, 0.6); S.level = seg(t, 0.55, 0.95); } },
    { title: '2. Mark out the area to dig', dur: 5,
      text: 'Mark the trench and the two square chambers on the ground. <b>Check the setting out is square by measuring the diagonals</b>: they should be the same length.',
      apply: function (S, t) { S.mark = seg(t, 0, 0.6); S.diag = seg(t, 0.55, 0.8) * (1 - seg(t, 0.9, 1)); } },
    { title: '3. Dig down to the right depth', dur: 6,
      text: 'Dig out the trench and the chamber pits. <b>Check the depth at several points by measuring down from the reference line.</b> Keep the walls straight and the floor flat.',
      apply: function (S, t) { S.level = 1 - seg(t, 0, 0.1); S.dig = seg(t, 0.05, 0.85); S.tape = seg(t, 0.6, 0.8); } },
    { title: '4. Dig the soakaway channel', dur: 4,
      text: 'Dig a narrow channel along the bottom of the trench. Filled with gravel, it lets any water that collects drain away, so the bag never sits in water.',
      apply: function (S, t) { S.tape = 1 - seg(t, 0, 0.15); S.channel = seg(t, 0.1, 0.9); } },
    { title: '5. Gravel, then a layer of sand', dur: 5,
      text: 'Fill the channel with gravel, then spread a layer of <b>sand</b> over the floor and the gravel. The sand protects the bag from sharp stones and lets water drain freely.',
      apply: function (S, t) { S.gravel = seg(t, 0, 0.45); S.sand = seg(t, 0.45, 0.95); } },
    { title: '6. Concrete bases', dur: 4,
      text: 'Lay concrete bases for the inlet, the outlet and the water drain manhole. Mix <b>1 cement : 3 sand : 3 aggregate</b> and let it set.',
      apply: function (S, t) { S.base = seg(t, 0, 0.8); } },
    { title: '7. Build the square inlet and outlet', dur: 6,
      text: 'Build the <b>square inlet and outlet chambers</b> in blocks, and the small manhole for the water drain. Mortar: <b>1 cement : 4 sand</b> (1:6 with good sand). <b>The inlet must be higher than the outlet</b> (Hi above Ho), so slurry flows through by gravity.',
      apply: function (S, t) { S.blocks = seg(t, 0, 0.75); S.hiho = seg(t, 0.75, 0.95); } },
    { title: '8. Prepare the bag', dur: 5,
      text: 'If the liner isn\'t already a tube, <b>glue it along one edge into a tube</b>. Cut a hole the size of the gas pipe on the <b>opposite side to the seam</b>. The bag must be <b>longer than the trench</b>, so each end can reach up through the inlet and outlet chambers. Test it for leaks with soapy water before it goes in.',
      apply: function (S, t) { S.hiho = 1 - seg(t, 0, 0.15); S.bagPrep = seg(t, 0.05, 0.6); S.hole = seg(t, 0.55, 0.9); } },
    { title: '9. Put the bag in the trench', dur: 11,
      text: 'Lay the bag in the trench with the <b>pipe hole facing up and the seam facing down</b>. Pleat each end and <b>pull it up through the inlet and outlet chambers</b>, fold it down over the outside of the chamber walls, and <b>strap it tightly</b> around the outside of each chamber. The bag must be wide enough to fit right round the chamber.',
      apply: function (S, t) { S.bagIn = seg(t, 0, 0.22); S.pull = seg(t, 0.22, 0.45); S.fold = seg(t, 0.45, 0.55); S.straps = seg(t, 0.55, 0.97); } },
    { title: '10. Gas pipe, main valve and water drain', dur: 6,
      text: 'Fit the tank connector into the hole on top of the bag. Connect the <b>main gas valve</b>, then a tee with a <b>water drain valve</b> in the manhole at the lowest point. Run the pipe underground to the house.',
      apply: function (S, t) { S.pipe = seg(t, 0, 0.85); S.valve = seg(t, 0.3, 0.6); } },
    { title: '11. Water bubbler and stove', dur: 6,
      text: 'At the house, fit a <b>water bubbler with 15 cm of water</b>: it stops a flame travelling back to the bag. Open the stove\'s gas nozzle to <b>2 mm</b> for biogas, widening in 0.5 mm steps if the flame is too small.',
      apply: function (S, t) { S.bubbler = seg(t, 0, 0.25) * (1 - seg(t, 0.5, 0.6)); S.nozzle = seg(t, 0.55, 0.75) * (1 - seg(t, 0.92, 1)); } },
    { title: '12. Build the arch: always cover your digester', dur: 8, cover: true,
      text: '<b>Build an arch over the bag.</b> Bend steel bars into hoops across the trench, resting on the ground either side, then fix corrugated tin sheets on top, leaving a hole for the gas pipe. (A small greenhouse over the bag works well too, and keeps it even warmer.) <b>Never leave the bag uncovered:</b> the cover protects it from sun, which makes the plastic brittle, and from animals, children and falling branches, and keeps it warm so it makes more gas. Fit tin lids on the inlet, outlet and manhole too.',
      apply: function (S, t) { S.hoops = seg(t, 0, 0.3); S.cover = seg(t, 0.28, 0.68); S.lids = seg(t, 0.62, 0.8); S.coverMsg = seg(t, 0.72, 0.85); } },
    { title: '13. Compost pit and first feed', dur: 6,
      text: 'Dig a <b>compost pit next to the outlet</b> to catch and compost the bio-slurry. Then start feeding: <b>cow dung mixed 1:1 with water</b>, through the inlet.',
      apply: function (S, t) { S.coverMsg = 1 - seg(t, 0, 0.1); S.compost = seg(t, 0.05, 0.4); S.feed = seg(t, 0.4, 0.95); } },
    { title: '14. Gas!', dur: 7,
      text: 'After 2–4 weeks the microbes are working and the bag fills with gas. Vent the first week\'s gas, then light the stove: <b>match first, then open the gas</b>. Feed the same amount every day, and turn the valve off after cooking.',
      apply: function (S, t) { S.feed = 1 - seg(t, 0, 0.1); S.gas = seg(t, 0.05, 0.65); S.flame = seg(t, 0.65, 0.85) * (1 - seg(t, 0.93, 1)); } },
    { title: '15. Put a fence around it', dur: 7,
      text: 'Finally, put a <b>strong fence</b> all the way around the digester to keep out children and animals, with a <b>gate</b> for feeding. Fix the laminated <b>biogas warning sign</b> to it. Hand over the operation and maintenance guide, and show the family how to look after their digester.',
      apply: function (S, t) { S.fence = seg(t, 0, 0.8); S.sign = seg(t, 0.75, 0.95); } }
  ];
  function initState() {
    return { tools: 0, posts: 0, string: 0, level: 0, mark: 0, diag: 0, dig: 0, tape: 0, channel: 0, gravel: 0, sand: 0, base: 0, blocks: 0, hiho: 0,
      bagPrep: 0, hole: 0, bagIn: 0, pull: 0, fold: 0, straps: 0, hoops: 0, pipe: 0, valve: 0, bubbler: 0, nozzle: 0, cover: 0, lids: 0, coverMsg: 0, compost: 0, feed: 0, gas: 0, flame: 0, fence: 0, sign: 0 };
  }
  function stateAt(i, t) {
    var S = initState();
    for (var k = 0; k < i; k++) STEPS[k].apply(S, 1);
    STEPS[i].apply(S, t);
    return S;
  }

  // ── page ──
  root.innerHTML =
    '<div class="ba-wrap"><div class="ba-stage"><canvas class="ba-canvas" aria-label="Animation of building a biogas digester"></canvas>'
    + '<div class="ba-tools" aria-hidden="true"></div><div class="ba-step-badge"></div></div>'
    + '<div class="ba-bar"><button type="button" class="ba-btn" data-a="prev" aria-label="Previous step">⏮</button>'
    + '<button type="button" class="ba-btn ba-play" data-a="play" aria-label="Play or pause">⏸</button>'
    + '<button type="button" class="ba-btn" data-a="next" aria-label="Next step">⏭</button>'
    + '<div class="ba-dots"></div><button type="button" class="ba-btn" data-a="replay" aria-label="Start again">↺</button></div>'
    + '<div class="ba-cap" aria-live="polite"><div class="ba-cap-t"></div><div class="ba-cap-x"></div></div></div>';
  var css = document.createElement('style');
  css.textContent = '.ba-wrap{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;max-width:900px;margin:1rem auto 1.5rem;border:2px solid #c8e6c9;border-radius:14px;overflow:hidden;background:#fff;}'
    + '.ba-stage{position:relative;background:linear-gradient(#cfeefd,#f1fbff);}'
    + '.ba-canvas{display:block;width:100%;aspect-ratio:16/10;}'
    + '.ba-step-badge{position:absolute;left:10px;top:10px;background:rgba(27,94,32,0.92);color:#fff;font-weight:800;font-size:0.8rem;padding:0.25rem 0.65rem;border-radius:99px;}'
    + '.ba-tools{position:absolute;inset:8% 6%;display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:0.5rem;align-content:center;pointer-events:none;opacity:0;}'
    + '.ba-tool{background:rgba(255,255,255,0.95);border:2px solid #a5d6a7;border-radius:12px;padding:0.4rem;text-align:center;font-size:0.72rem;font-weight:700;color:#33691e;box-shadow:0 3px 8px rgba(0,0,0,0.08);}'
    + '.ba-tool span{display:block;font-size:1.5rem;line-height:1.3;}.ba-tool small{display:block;font-weight:600;color:#78909c;font-size:0.64rem;}'
    + '.ba-bar{display:flex;align-items:center;gap:0.4rem;padding:0.45rem 0.6rem;background:#f1f8e9;border-top:2px solid #c8e6c9;}'
    + '.ba-btn{width:2.3rem;height:2.3rem;border-radius:50%;border:2px solid #1b5e20;background:#fff;color:#1b5e20;font-size:0.95rem;cursor:pointer;flex-shrink:0;}'
    + '.ba-btn:hover{background:#e8f5e9;}.ba-play{background:#1b5e20;color:#fff;}'
    + '.ba-dots{flex:1;display:flex;gap:3px;}.ba-dot{flex:1;height:8px;border-radius:4px;background:#dcedc8;cursor:pointer;position:relative;overflow:hidden;}'
    + '.ba-dot i{position:absolute;left:0;top:0;bottom:0;background:#43a047;border-radius:4px;}.ba-dot.cov{background:#ffe0b2;}.ba-dot.cov i{background:#ef6c00;}'
    + '.ba-cap{padding:0.65rem 0.9rem 0.8rem;min-height:5.4rem;}.ba-cap-t{font-weight:900;color:#1b5e20;font-size:1rem;margin-bottom:0.2rem;}'
    + '.ba-cap-x{font-size:0.88rem;line-height:1.5;color:#37474f;}'
    + '@media (max-width:560px){.ba-tools{grid-template-columns:repeat(3,1fr);inset:4%;gap:0.3rem;}.ba-tool{font-size:0.6rem;padding:0.2rem;}.ba-tool span{font-size:1.1rem;}.ba-cap-x{font-size:0.82rem;}}';
  document.head.appendChild(css);

  var TOOLS = [['📏', 'Tape measure', 'setting out'], ['〰️', 'Spirit level', 'setting out'], ['🧵', 'Nylon cord', 'setting out'], ['🪵', '2 × 1.5 m sticks', 'setting out'],
    ['⛏️', 'Pick', 'digging'], ['🪏', 'Spade and shovel', 'digging'], ['🧱', 'Mason\'s trowel', 'cement & blocks'], ['🔲', 'Finishing trowel', 'optional'],
    ['🪚', 'Saw', 'pipework'], ['🔧', 'Pliers or mole grips', 'pipework'], ['🧴', 'PVC glue', 'pipework'], ['🔪', 'Sharp knife', 'pipework'], ['🪛', 'Drill + 2 mm bit', 'pipework']];
  root.querySelector('.ba-tools').innerHTML = TOOLS.map(function (x, i) { return '<div class="ba-tool" data-i="' + i + '"><span>' + x[0] + '</span>' + x[1] + '<small>' + x[2] + '</small></div>'; }).join('');
  var dotsEl = root.querySelector('.ba-dots');
  dotsEl.innerHTML = STEPS.map(function (s, i) { return '<div class="ba-dot' + (s.cover ? ' cov' : '') + '" data-i="' + i + '" title="' + s.title.replace(/"/g, '') + '"><i></i></div>'; }).join('');

  var canvas = root.querySelector('.ba-canvas'), ctx = canvas.getContext('2d');
  var W = 0, H = 0, DPR = 1, SC = 1, OX = 0, OY = 0;
  function resize() {
    var r = canvas.getBoundingClientRect(); DPR = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.width * 10 / 16;
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    SC = W / 15.6; OX = W * 0.27; OY = H * 0.335;
  }
  window.addEventListener('resize', resize);

  // ── isometric drawing helpers (metres: x along the trench, y across, z up) ──
  var C30 = Math.cos(Math.PI / 6), S30 = 0.5;
  function P(x, y, z) { return [OX + (x - y) * C30 * SC, OY + (x + y) * S30 * SC - z * SC]; }
  function path(pts) { ctx.beginPath(); pts.forEach(function (p, i) { var q = P(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }
  function poly(pts, fill, stroke, lw) { path(pts); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); } }
  function line(a, b, col, lw, dash) { var p = P(a[0], a[1], a[2]), q = P(b[0], b[1], b[2]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); }
  function polyline(pts, col, lw, dash) { ctx.beginPath(); pts.forEach(function (p, i) { var q = P(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); }
  function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function f(c) { return Math.max(0, Math.min(255, Math.round(k > 0 ? c + (255 - c) * k : c * (1 + k)))); } return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')'; }
  // a box: top, the face towards the viewer (+y) and the right face (+x)
  function box(x0, x1, y0, y1, z0, z1, col, edge) {
    poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], shade(col, -0.12), edge, 1);
    poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], shade(col, -0.28), edge, 1);
    poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], shade(col, 0.12), edge, 1);
  }
  // a block wall built up to height frac with mortar lines
  function blockWall(x0, x1, y0, y1, zb, zt, frac, col) {
    var zt2 = zb + (zt - zb) * frac; if (frac <= 0) return;
    box(x0, x1, y0, y1, zb, zt2, col, 'rgba(60,60,60,0.35)');
    ctx.save(); ctx.globalAlpha = 0.35;
    for (var z = zb + 0.2; z < zt2 - 0.02; z += 0.2) { line([x0, y1, z], [x1, y1, z], '#616161', 0.8); line([x1, y0, z], [x1, y1, z], '#616161', 0.8); }
    ctx.restore();
  }
  // a hollow square chamber (four block walls), walls built up to frac
  function chamber(xc, yc, hx, hy, wall, zb, zt, frac, col, openSide, inner) {
    var x0 = xc - hx, x1 = xc + hx, y0 = yc - hy, y1 = yc + hy;
    if (frac <= 0) return;
    blockWall(x0, x1, y0, y0 + wall, zb, zt, frac, col);                       // back
    if (openSide !== 'left') blockWall(x0, x0 + wall, y0, y1, zb, zt, frac, col); // left
    if (openSide !== 'right') blockWall(x1 - wall, x1, y0, y1, zb, zt, frac, col); // right
    if (inner) inner();
    blockWall(x0, x1, y1 - wall, y1, zb, zt, frac, col);                       // front
  }
  // the bag: a cylinder along x, radius r (y) and rz (z), centred at (yc, zc)
  function bag(x0, x1, yc, zc, ry, rz, col, alpha) {
    var N = 28, quads = [];
    for (var i = 0; i < N; i++) {
      var a0 = i / N * Math.PI * 2, a1 = (i + 1) / N * Math.PI * 2, am = (a0 + a1) / 2;
      var ny = Math.cos(am), nz = Math.sin(am);
      if (ny + nz <= -0.05) continue;                    // faces away from the viewer
      quads.push({ k: ny + nz, a0: a0, a1: a1, light: 0.25 * ny + 0.8 * nz });
    }
    quads.sort(function (a, b) { return a.k - b.k; });
    ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
    quads.forEach(function (q) {
      var p = [[x0, yc + ry * Math.cos(q.a0), zc + rz * Math.sin(q.a0)], [x1, yc + ry * Math.cos(q.a0), zc + rz * Math.sin(q.a0)],
               [x1, yc + ry * Math.cos(q.a1), zc + rz * Math.sin(q.a1)], [x0, yc + ry * Math.cos(q.a1), zc + rz * Math.sin(q.a1)]];
      poly(p, shade(col, Math.max(-0.45, Math.min(0.35, q.light * 0.45))), null);
    });
    var cap = []; for (var j = 0; j <= N; j++) { var a = j / N * Math.PI * 2; cap.push([x1, yc + ry * Math.cos(a), zc + rz * Math.sin(a)]); }
    poly(cap, shade(col, -0.3), 'rgba(0,0,0,0.3)', 1);
    ctx.restore();
  }
  // labels are collected while drawing, then drawn on top of everything
  var LABELS = [];
  function label(x, y, z, txt, col, bg) { LABELS.push({ x: x, y: y, z: z, txt: txt, col: col, bg: bg, a: ctx.globalAlpha }); }
  function flushLabels() { LABELS.forEach(function (l) { ctx.save(); ctx.globalAlpha = l.a; drawLabel(l.x, l.y, l.z, l.txt, l.col, l.bg); ctx.restore(); }); LABELS = []; }
  function drawLabel(x, y, z, txt, col, bg) {
    var p = P(x, y, z); ctx.font = '700 ' + Math.max(10, SC * 0.17) + 'px system-ui,sans-serif';
    var w = ctx.measureText(txt).width + 12, h = Math.max(16, SC * 0.27);
    ctx.fillStyle = bg || 'rgba(255,255,255,0.92)'; roundRect(p[0] - w / 2, p[1] - h / 2, w, h, h / 2); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, p[0], p[1] + 0.5);
  }
  // a rubber strap wound round a chamber, turn by turn (3 turns, spiralling down), with the roll moving round
  function strapWrap(x0, x1, y0, y1, ztop, drop, f, lx, ly, showDone) {
    var corners = [[x0, y1], [x1, y1], [x1, y0], [x0, y0]], per = 2 * ((x1 - x0) + (y1 - y0)), turns = 3, total = per * turns, want = total * f;
    var zAt = function (dist) { return ztop - 0.04 - (drop - 0.12) * (dist / total); };
    var acc = 0, head = null, headHidden = false, sw = Math.max(3, SC * 0.055);
    for (var tn = 0; tn < turns && acc < want; tn++) for (var e = 0; e < 4 && acc < want; e++) {
      var a = corners[e], b = corners[(e + 1) % 4], len = Math.hypot(b[0] - a[0], b[1] - a[1]), part = Math.min(1, (want - acc) / len);
      var p0 = [a[0], a[1], zAt(acc)], p1 = [a[0] + (b[0] - a[0]) * part, a[1] + (b[1] - a[1]) * part, zAt(acc + len * part)];
      var hidden = e >= 2;   // the back and left sides are behind the chamber
      if (!hidden) { line(p0, p1, '#bf360c', sw + 1.5); line(p0, p1, '#ff7043', sw - 1); }
      head = p1; headHidden = hidden && part < 1; acc += len * part;
    }
    if (f < 1 && head) {   // the strap roll, moving round the chamber (out of sight while it's behind)
      if (!headHidden) { var hp = P(head[0], head[1], head[2]); ctx.fillStyle = '#d84315'; ctx.strokeStyle = '#4e342e'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(hp[0], hp[1], SC * 0.09, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffccbc'; ctx.beginPath(); ctx.arc(hp[0], hp[1], SC * 0.035, 0, 7); ctx.fill(); }
      label(lx, ly, ztop - drop - 0.35, 'wrap the strap round: ' + Math.min(3, Math.floor(want / per) + 1) + ' of 3 turns', '#e64a19');
    } else {
      var tp = P(x1, y1, zAt(total)); ctx.fillStyle = '#ff7043'; ctx.beginPath(); ctx.moveTo(tp[0], tp[1]); ctx.lineTo(tp[0] + SC * 0.12, tp[1] + SC * 0.14); ctx.lineTo(tp[0] + SC * 0.02, tp[1] + SC * 0.16); ctx.closePath(); ctx.fill();
      if (showDone) label(lx, ly, ztop - drop - 0.35, 'strapped tight, tucked in', '#e64a19');
    }
  }
  function vtube(x, y, z0, z1, r) {
    var b = P(x, y, z0), t = P(x, y, z1), rx = 1.2247 * r * SC, ry = 0.7071 * r * SC;
    var g = ctx.createLinearGradient(b[0] - rx, 0, b[0] + rx, 0); g.addColorStop(0, '#1c262b'); g.addColorStop(0.45, '#56656d'); g.addColorStop(1, '#1c262b');
    ctx.beginPath(); ctx.moveTo(b[0] - rx, b[1]); ctx.lineTo(t[0] - rx, t[1]); ctx.ellipse(t[0], t[1], rx, ry, 0, Math.PI, 0, false); ctx.lineTo(b[0] + rx, b[1]); ctx.ellipse(b[0], b[1], rx, ry, 0, 0, Math.PI, false); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1; for (var k = -2; k <= 2; k++) { var px = b[0] + k * rx * 0.38; ctx.beginPath(); ctx.moveTo(px, b[1] + ry * 0.6); ctx.lineTo(px, t[1] + ry * 0.6); ctx.stroke(); }
    ctx.fillStyle = '#0f1518'; ctx.beginPath(); ctx.ellipse(t[0], t[1], rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  }
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  // ── the scene ──
  var L = 6, HW = 0.6, D = 1.0;                 // trench length, half width, depth (m)
  var GX0 = -2.4, GX1 = 9.0, GY0 = -2.2, GY1 = 0.6, GZ = -1.4; // ground block
  var IN = { x: -0.45, hx: 0.45, hy: 0.45, hz: 0.5 }, OUT = { x: 6.7, hx: 0.7, hy: 0.6, hz: 0.25 }, CH = 0.6, WALL = 0.15; // chambers: a smaller square inlet, a larger rectangular outlet
  var MH = { x: 7.25, y: -1.05 };               // water drain manhole
  var HOUSE = { x0: 7.7, x1: 8.8, y0: -2.05, y1: -1.25 };
  var grass = [], rnd = 7;
  function rand() { rnd = (rnd * 9301 + 49297) % 233280; return rnd / 233280; }
  for (var g = 0; g < 160; g++) grass.push([GX0 + rand() * (GX1 - GX0), GY0 + rand() * (GY1 - GY0), rand()]);

  function draw(S, time) {
    ctx.clearRect(0, 0, W, H); LABELS = [];
    var d = D * S.dig, notchX0 = IN.x - IN.hx, notchX1 = OUT.x + OUT.hx;
    // ground top (grass), with the hole cut once digging starts
    poly([[GX0, GY0, 0], [GX1, GY0, 0], [GX1, GY1, 0], [GX0, GY1, 0]], '#8bc34a', null);
    grass.forEach(function (p) {
      var inHole = d > 0.01 && p[0] > notchX0 && p[0] < notchX1 && p[1] > -HW - 0.05;
      if (inHole) return; var q = P(p[0], p[1], 0); ctx.strokeStyle = p[2] > 0.5 ? '#7cb342' : '#9ccc65'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] - 2, q[1] - 4); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + 2, q[1] - 4); ctx.stroke(); });
    // the house and kitchen
    box(HOUSE.x0, HOUSE.x1, HOUSE.y0, HOUSE.y1, 0, 1.25, '#efc189', '#8d6e63');
    var r0 = [HOUSE.x0 - 0.12, HOUSE.y0 - 0.12, 1.25], r1 = [HOUSE.x1 + 0.12, HOUSE.y0 - 0.12, 1.25], r2 = [HOUSE.x1 + 0.12, HOUSE.y1 + 0.12, 1.25], r3 = [HOUSE.x0 - 0.12, HOUSE.y1 + 0.12, 1.25];
    var ridgeA = [HOUSE.x0 - 0.12, (HOUSE.y0 + HOUSE.y1) / 2, 1.85], ridgeB = [HOUSE.x1 + 0.12, (HOUSE.y0 + HOUSE.y1) / 2, 1.85];
    poly([r3, r2, ridgeB, ridgeA], '#c8963a', '#6d4c41', 1); poly([r1, r2, ridgeB], '#a87a2c', '#6d4c41', 1);
    poly([[HOUSE.x0 + 0.35, HOUSE.y1, 0], [HOUSE.x0 + 0.65, HOUSE.y1, 0], [HOUSE.x0 + 0.65, HOUSE.y1, 0.85], [HOUSE.x0 + 0.35, HOUSE.y1, 0.85]], '#6d4c41', null);
    if (S.fence > 0) fenceSide([FENCE.x0, FENCE.y0], [FENCE.x1, FENCE.y0], S.fence);
    // the soil heap from digging (behind the trench)
    if (S.dig > 0.01) {
      var hgt = 0.75 * S.dig * (1 - 0.6 * S.cover), cx = 3.0, cy = -1.95, rx = 2.4, ry = 0.45, pts = [];
      for (var a = 0; a <= 24; a++) { var an = Math.PI + a / 24 * Math.PI; pts.push([cx + rx * Math.cos(an), cy + ry * Math.sin(an) * 0.2, Math.max(0, Math.sin(a / 24 * Math.PI)) * hgt]); }
      pts.push([cx + rx, cy, 0], [cx - rx, cy, 0]);
      poly(pts, '#a1673d', '#7a4a2a', 1);
    }
    // marking out
    if (S.mark > 0 && S.dig < 0.05) {
      var outline = [[notchX0, -IN.hy, 0], [0, -IN.hy, 0], [0, -HW, 0], [L, -HW, 0], [L, -OUT.hy, 0], [notchX1, -OUT.hy, 0], [notchX1, OUT.hy, 0], [L, OUT.hy, 0], [L, HW, 0], [0, HW, 0], [0, IN.hy, 0], [notchX0, IN.hy, 0], [notchX0, -IN.hy, 0]];
      var n = Math.max(2, Math.ceil(outline.length * S.mark)); polyline(outline.slice(0, n), '#ffffff', 2.5, [7, 5]);
      if (S.diag > 0) { ctx.save(); ctx.globalAlpha = S.diag; line([0, -HW, 0.01], [L, HW, 0.01], '#e53935', 2, [4, 4]); line([0, HW, 0.01], [L, -HW, 0.01], '#e53935', 2, [4, 4]); label(L / 2, 0, 0.25, 'diagonals equal ✓', '#c62828'); ctx.restore(); }
    }
    // the hole: back wall, left end wall and floor of the trench and chamber pits
    if (d > 0.01) {
      var soil = '#8d5a3b';
      poly([[notchX0, -IN.hy, 0], [0, -IN.hy, 0], [0, -IN.hy, -d], [notchX0, -IN.hy, -d]], shade(soil, -0.25));
      poly([[0, -HW, 0], [L, -HW, 0], [L, -HW, -d], [0, -HW, -d]], shade(soil, -0.22));
      poly([[L, -OUT.hy, 0], [notchX1, -OUT.hy, 0], [notchX1, -OUT.hy, -d], [L, -OUT.hy, -d]], shade(soil, -0.25));
      poly([[notchX0, -IN.hy, 0], [notchX0, IN.hy, 0], [notchX0, IN.hy, -d], [notchX0, -IN.hy, -d]], shade(soil, -0.08));
      poly([[0, -HW, 0], [0, -IN.hy, 0], [0, -IN.hy, -d], [0, -HW, -d]], shade(soil, -0.08));
      poly([[notchX0, -IN.hy, -d], [0, -IN.hy, -d], [0, IN.hy, -d], [notchX0, IN.hy, -d]], shade(soil, 0.05));
      poly([[L, -OUT.hy, -d], [notchX1, -OUT.hy, -d], [notchX1, OUT.hy, -d], [L, OUT.hy, -d]], shade(soil, 0.05));
      poly([[0, -HW, -d], [L, -HW, -d], [L, HW, -d], [0, HW, -d]], shade(soil, 0.08));
      // soakaway channel, gravel and sand
      if (S.channel > 0) poly([[0.2, -0.12, -d], [0.2 + (L - 0.4) * S.channel, -0.12, -d], [0.2 + (L - 0.4) * S.channel, 0.12, -d], [0.2, 0.12, -d]], '#5d3b25');
      if (S.gravel > 0) { var gx = 0.2 + (L - 0.4) * S.gravel; for (var k = 0; k < 70; k++) { var px = 0.25 + (k * 0.0761 % 1) * (L - 0.5); if (px > gx) continue; var q = P(px, ((k * 0.37) % 0.22) - 0.11, -d + 0.01); ctx.fillStyle = k % 3 ? '#9e9e9e' : '#757575'; ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1.5, SC * 0.03), 0, 7); ctx.fill(); } }
      if (S.sand > 0) { ctx.save(); ctx.globalAlpha = 0.9 * S.sand; poly([[0, -HW, -d + 0.02], [L * S.sand, -HW, -d + 0.02], [L * S.sand, HW, -d + 0.02], [0, HW, -d + 0.02]], '#e8cf9a'); ctx.restore(); }
      // concrete bases
      if (S.base > 0 && S.blocks < 0.6) { ctx.save(); ctx.globalAlpha = Math.min(S.base, 1 - S.blocks / 0.6); var mp = [], mc = [1.6, 1.05]; for (var ma = 0; ma <= 20; ma++) { var an2 = Math.PI + ma / 20 * Math.PI; mp.push([mc[0] + 0.55 * Math.cos(an2), mc[1] + 0.05 * Math.sin(an2), Math.sin(ma / 20 * Math.PI) * 0.25]); } poly(mp.concat([[mc[0] + 0.55, mc[1], 0], [mc[0] - 0.55, mc[1], 0]]), '#9e9e9e', '#616161', 1); label(mc[0], mc[1] - 0.1, 0.55, 'mix 1 : 3 : 3', '#424242'); ctx.restore(); }
      if (S.base > 0) { ctx.save(); ctx.globalAlpha = S.base;
        box(IN.x - IN.hx, IN.x + IN.hx, -IN.hy, IN.hy, -d, -d + 0.1, '#bdbdbd', 'rgba(0,0,0,0.25)');
        box(OUT.x - OUT.hx, OUT.x + OUT.hx, -OUT.hy, OUT.hy, -d, -d + 0.1, '#bdbdbd', 'rgba(0,0,0,0.25)'); ctx.restore(); }
    }
    // the bag being prepared beside the trench
    if (S.bagPrep > 0 && S.bagIn < 0.02) {
      bag(-1.8, -1.8 + 8.8 * S.bagPrep, -1.25, 0.16, 0.5, 0.16, '#37474f', 1);
      if (S.bagPrep > 0.5) { ctx.save(); ctx.globalAlpha = (S.bagPrep - 0.5) * 2; line([-1.8, -0.75, 0.04], [-1.8 + 8.8 * S.bagPrep, -0.75, 0.04], '#ffca28', 2, [6, 4]); label(1.0, -0.75, -0.25, 'glued seam (underneath)', '#e65100'); ctx.restore(); }
      if (S.bagPrep >= 1 && S.hole > 0.5) label(-0.9, -1.25, 0.65, 'longer than the trench', '#2e7d32');
      if (S.hole > 0) { var hp = P(3.0, -1.25, 0.32); ctx.fillStyle = '#212121'; ctx.beginPath(); ctx.ellipse(hp[0], hp[1], SC * 0.09 * S.hole, SC * 0.05 * S.hole, 0, 0, 7); ctx.fill(); label(3.0, -1.25, 0.8, 'pipe hole on top', '#1565c0'); }
    }
    // the bag in the trench
    var zFloor = -d + 0.04;
    var bry = 0.5 + 0.06 * S.gas, brz = 0.32 + 0.28 * S.gas + 0.05 * S.feed;
    if (S.bagIn > 0) {
      var m = S.bagIn, byc = -1.25 * (1 - m), brz2 = 0.16 + (brz - 0.16) * m, bzc = (0.16 * (1 - m) + (zFloor + brz) * m) + Math.sin(m * Math.PI) * 0.55;
      bag(-1.8 * (1 - m), 7.0 - m, byc, bzc, bry, brz2, '#263238', 1);
    }
    // the bag ends: pleated, pulled up through each chamber, folded over the top and strapped
    function bagEnd(xc, topZ, isIn) {
      if (S.pull <= 0) return;
      var rn = isIn ? IN.hy - WALL - 0.02 : OUT.hy - WALL - 0.03, zf = -d + 0.12, zt = zf + (topZ - 0.02 - zf) * S.pull;
      if (isIn) bag(xc, 0.05, 0, zf + rn * 0.8, rn, rn * 0.8, '#263238', 1); else bag(L - 0.05, xc, 0, zf + rn * 0.8, rn, rn * 0.8, '#263238', 1);
      vtube(xc, 0, zf, zt, rn);
    }
    // the square inlet and outlet chambers, and the drain manhole
    if (S.blocks > 0) {
      var zb = -d + 0.1;
      chamber(IN.x, 0, IN.hx, IN.hy, WALL, zb, IN.hz, S.blocks, '#cfcfcf', 'right', function () { bagEnd(IN.x, IN.hz, true); });
      chamber(OUT.x, 0, OUT.hx, OUT.hy, WALL, zb, OUT.hz, S.blocks, '#cfcfcf', 'left', function () { bagEnd(OUT.x, OUT.hz, false); });
      [[IN.x, IN.hz], [OUT.x, OUT.hz]].forEach(function (c) {
        if (S.pull > 0 && S.pull < 1) { ctx.save(); ctx.globalAlpha = Math.sin(S.pull * Math.PI); var a1 = P(c[0], 0, c[1] + 0.25), b1 = P(c[0], 0, c[1] + 0.85); ctx.strokeStyle = '#1565c0'; ctx.lineWidth = SC * 0.05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(b1[0], b1[1]); ctx.moveTo(b1[0] - SC * 0.12, b1[1] + SC * 0.12); ctx.lineTo(b1[0], b1[1]); ctx.lineTo(b1[0] + SC * 0.12, b1[1] + SC * 0.12); ctx.stroke(); label(c[0], 0, c[1] + 1.15, 'pull the end up', '#1565c0'); ctx.restore(); }
        if (S.pull >= 1) { var ch = c[0] === IN.x ? IN : OUT, e = 0.03, fx0 = ch.x - ch.hx - e, fx1 = ch.x + ch.hx + e, fy0 = -ch.hy - e, fy1 = ch.hy + e, drop = 0.3 * S.fold;
          // the bag end folded down over the outside of the chamber walls
          box(fx0, fx1, fy0, fy1, c[1] - drop, c[1] + 0.03, '#2b3a42', 'rgba(0,0,0,0.4)');
          var cp = P(ch.x, 0, c[1] + 0.035), rx = 1.2247 * (ch.hy - WALL) * SC, ry = 0.7071 * (ch.hy - WALL) * SC; ctx.fillStyle = '#0f1518'; ctx.beginPath(); ctx.ellipse(cp[0], cp[1], rx, ry, 0, 0, 7); ctx.fill();
          ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1; for (var pk = 1; pk < 6; pk++) { var px2 = fx0 + (fx1 - fx0) * pk / 6; line([px2, fy1, c[1] - drop + 0.03], [px2, fy1, c[1]], 'rgba(255,255,255,0.14)', 1); } ctx.restore();
          if (S.straps > 0) strapWrap(fx0 - 0.015, fx1 + 0.015, fy0 - 0.015, fy1 + 0.015, c[1] - 0.06, drop, S.straps, ch.x, fy1, S.hoops === 0);
          if (S.fold > 0.3 && S.fold < 1 && S.straps === 0) label(ch.x, 0, c[1] + 0.6, 'fold over the walls', '#37474f'); }
      });
      blockWallBox(MH.x, MH.y, 0.25, 0.05, S.blocks);
      if (S.hiho > 0) { ctx.save(); ctx.globalAlpha = S.hiho;
        line([IN.x - IN.hx - 0.15, IN.hy, -d], [IN.x - IN.hx - 0.15, IN.hy, IN.hz], '#1565c0', 2.5); label(IN.x - IN.hx - 0.15, IN.hy, IN.hz + 0.25, 'Hi (higher)', '#1565c0');
        line([OUT.x + OUT.hx + 0.15, OUT.hy, -d], [OUT.x + OUT.hx + 0.15, OUT.hy, OUT.hz], '#6a1b9a', 2.5); label(OUT.x + OUT.hx + 0.15, OUT.hy, OUT.hz + 0.25, 'Ho (lower)', '#6a1b9a'); ctx.restore(); }
    }
    // the front of the ground block, cut away so you can see into the trench
    var front = [[GX0, GY1, 0]];
    if (d > 0.01) front.push([notchX0, GY1, 0], [notchX0, GY1, -d], [notchX1, GY1, -d], [notchX1, GY1, 0]);
    front.push([GX1, GY1, 0], [GX1, GY1, GZ], [GX0, GY1, GZ]);
    poly(front, '#8d5a3b', '#5d3b25', 1.5);
    ctx.save(); ctx.globalAlpha = 0.5; line([GX0, GY1, -0.18], d > 0.01 ? [notchX0, GY1, -0.18] : [GX1, GY1, -0.18], '#5d3b25', 1.5); if (d > 0.01) line([notchX1, GY1, -0.18], [GX1, GY1, -0.18], '#5d3b25', 1.5);
    for (var st = 0; st < 26; st++) { var sx2 = GX0 + (st * 0.437 % 1) * (GX1 - GX0), sz = -0.35 - (st * 0.618 % 1) * 1.2; if (d > 0.01 && sx2 > notchX0 - 0.1 && sx2 < notchX1 + 0.1 && sz > -d) continue; var sp = P(sx2, GY1, sz); ctx.fillStyle = '#6d4228'; ctx.beginPath(); ctx.ellipse(sp[0], sp[1], SC * 0.05, SC * 0.03, 0, 0, 7); ctx.fill(); }
    ctx.restore();
    poly([[GX1, GY0, 0], [GX1, GY1, 0], [GX1, GY1, GZ], [GX1, GY0, GZ]], '#734a30', '#5d3b25', 1.5);
    // the gas pipe: from the top of the bag, through the main valve, to the drain manhole, then to the house
    if (S.pipe > 0) {
      var top = zFloor + (0.32 + 0.28 * S.gas) * 2 + 0.05, zp = Math.max(top + 0.25, 0.85);
      var route = [[3.0, 0, top], [3.0, 0, zp], [3.0, -0.9, zp], [3.0, -0.9, 0.05], [MH.x, -0.9, 0.05], [MH.x, MH.y, 0.05], [MH.x, -1.65, 0.05], [HOUSE.x0, -1.65, 0.35]];
      var tot = 0, segs = []; for (var r = 1; r < route.length; r++) { var dl = Math.hypot(route[r][0] - route[r - 1][0], route[r][1] - route[r - 1][1], route[r][2] - route[r - 1][2]); segs.push(dl); tot += dl; }
      var want = tot * S.pipe, drawn = [route[0]], acc = 0;
      for (var r2 = 1; r2 < route.length && acc < want; r2++) { var sl = segs[r2 - 1]; if (acc + sl <= want) { drawn.push(route[r2]); acc += sl; } else { var f = (want - acc) / sl; drawn.push([route[r2 - 1][0] + (route[r2][0] - route[r2 - 1][0]) * f, route[r2 - 1][1] + (route[r2][1] - route[r2 - 1][1]) * f, route[r2 - 1][2] + (route[r2][2] - route[r2 - 1][2]) * f]); acc = want; } }
      polyline(drawn, '#0d47a1', Math.max(3, SC * 0.06)); polyline(drawn, '#42a5f5', Math.max(1.5, SC * 0.025));
      if (S.valve > 0) { ctx.save(); ctx.globalAlpha = S.valve; var vp = P(3.0, -0.5, zp); ctx.fillStyle = '#e53935'; ctx.fillRect(vp[0] - SC * 0.09, vp[1] - SC * 0.12, SC * 0.18, SC * 0.07); label(3.0, -0.5, zp + 0.45, 'main gas valve', '#c62828');
        label(MH.x, MH.y, 0.75, 'water drain valve', '#1565c0'); ctx.restore(); }
    }
    // the cover: framed panels over the trench (shown see-through once the bag is filling, so you can watch it)
    // the cover: curved corrugated tin sheets over the bag (see-through once the bag is filling, so you can watch it)
    if (S.hoops > 0) {
      for (var hp2 = 0; hp2 < 7; hp2++) { var hf = Math.max(0, Math.min(1, S.hoops * 7 - hp2)); if (hf <= 0) continue; var hx = 0.15 + hp2 * (L - 0.3) / 6, pts2 = [];
        for (var ha = 0; ha <= 20; ha++) { var an3 = ha / 20 * Math.PI; pts2.push([hx, (HW + 0.15) * Math.cos(an3), -0.02 + (1 - hf) * 1.2 + 0.62 * Math.sin(an3)]); }
        ctx.save(); ctx.globalAlpha = Math.min(1, hf * 1.5); polyline(pts2, '#37474f', Math.max(2.5, SC * 0.04)); ctx.restore(); }
      if (S.hoops > 0.5 && S.cover < 0.3) label(1.0, HW + 0.2, 0.95, 'bent steel hoops', '#37474f');
    }
    if (S.cover > 0.5 && S.compost === 0) label(3.0, 0.3, 1.2, 'gas pipe through a hole in the arch', '#0d47a1');
    if (S.cover > 0) {
      var panels = 5, see = S.feed > 0 || S.gas > 0 ? 0.42 : 0.97;
      for (var pnl = 0; pnl < panels; pnl++) {
        var pf = Math.max(0, Math.min(1, S.cover * panels - pnl)); if (pf <= 0) continue;
        var x0 = pnl * L / panels + 0.02, x1 = (pnl + 1) * L / panels - 0.02, lift = (1 - pf) * 1.8;
        ctx.save(); ctx.globalAlpha = see * Math.min(1, pf * 1.5);
        tinArch(x0, x1, HW + 0.15, 0.62, lift);
        ctx.restore();
      }
    }
    if (S.lids > 0) { ctx.save(); ctx.globalAlpha = S.lids;
      lid(IN.x, 0, IN.hx, IN.hy, IN.hz, S.lids); lid(OUT.x, 0, OUT.hx, OUT.hy, OUT.hz, S.lids); lid(MH.x, MH.y, 0.25, 0.25, 0.05, S.lids); ctx.restore(); }
    // compost pit beside the outlet
    if (S.compost > 0) { var cpx = OUT.x + OUT.hx + 0.25, cpw = 0.55 * S.compost; poly([[cpx, -0.4, 0.005], [cpx + cpw * 1.6, -0.4, 0.005], [cpx + cpw * 1.6, 0.4, 0.005], [cpx, 0.4, 0.005]], '#5d4037', '#3e2723', 1);
      if (S.compost > 0.7) label(cpx + 0.5, 0, 0.55, 'compost pit', '#4e342e'); }
    // feeding: dung and water poured into the inlet
    if (S.feed > 0) { var bp = P(IN.x, 0, IN.hz + 0.9), tilt = Math.min(1, S.feed * 2) * 0.9;
      ctx.save(); ctx.translate(bp[0], bp[1]); ctx.rotate(-tilt); ctx.font = (SC * 0.5) + 'px serif'; ctx.textAlign = 'center'; ctx.fillText('🪣', 0, 0); ctx.restore();
      if (S.feed > 0.3) { ctx.save(); ctx.globalAlpha = Math.min(1, (S.feed - 0.3) * 3); var a1 = P(IN.x + 0.05, 0, IN.hz + 0.6), b1 = P(IN.x + 0.05, 0, IN.hz - 0.1); ctx.strokeStyle = '#6d4c41'; ctx.lineWidth = SC * 0.06; ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(b1[0], b1[1]); ctx.stroke(); ctx.restore(); }
      label(IN.x, 0, IN.hz + 1.45, 'dung + water, 1:1', '#5d4037'); }
    // gas bubbles rising in the bag
    if (S.gas > 0 && S.gas < 1) { for (var bb = 0; bb < 7; bb++) { var ph = (time / 1600 + bb / 7) % 1, bx = 0.6 + bb * 0.75, bz = zFloor + 0.15 + ph * 0.6; var p3 = P(bx, 0.2, bz); ctx.fillStyle = 'rgba(178,235,242,' + (0.8 * (1 - ph)) + ')'; ctx.beginPath(); ctx.arc(p3[0], p3[1], SC * 0.035, 0, 7); ctx.fill(); } }
    // the reference line (drawn last: it's above everything)
    if (S.posts > 0 && S.cover < 1) {
      ctx.save(); ctx.globalAlpha = 1 - S.cover;   // the line comes down once the build is finished
      var pz = 1.25 * S.posts;
      box(-2.0, -1.92, -0.04, 0.04, 0, pz, '#8d6e63', '#5d4037'); box(8.2, 8.28, -0.04, 0.04, 0, pz, '#8d6e63', '#5d4037');
      if (S.string > 0) { line([-1.96, 0, 1.15], [-1.96 + (10.2) * S.string, 0, 1.15], '#d32f2f', 1.8); }
      if (S.level > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, S.level * 2); box(2.6, 3.4, -0.05, 0.05, 1.15, 1.25, '#ffd54f', '#f57f17'); var bpos = 2.75 + 0.25 * S.level; var b2 = P(bpos, 0.05, 1.21); ctx.fillStyle = '#76ff03'; ctx.beginPath(); ctx.ellipse(b2[0], b2[1], SC * 0.06, SC * 0.03, 0, 0, 7); ctx.fill(); if (S.level > 0.9) label(3.0, 0, 1.6, 'level ✓', '#2e7d32'); ctx.restore(); }
      if (S.tape > 0) { ctx.save(); ctx.globalAlpha = S.tape; line([1.2, 0, 1.15], [1.2, 0, -d + 0.05], '#fdd835', 3); label(1.2, 0, 0.1 - d / 2, 'depth from the line', '#f57f17'); ctx.restore(); }
      ctx.restore();
    }
    if (S.fence > 0) {
      fenceSide([FENCE.x0, FENCE.y0], [FENCE.x0, FENCE.y1], S.fence);
      fenceSide([FENCE.x1, FENCE.y0], [FENCE.x1, FENCE.y1], S.fence);
      fenceSide([FENCE.x0, FENCE.y1], [FENCE.x0 + 4.2, FENCE.y1], S.fence);           // the gate gap is between these two
      fenceSide([FENCE.x0 + 5.4, FENCE.y1], [FENCE.x1, FENCE.y1], S.fence);
      if (S.fence > 0.85) { var gt = (S.fence - 0.85) / 0.15; ctx.save(); ctx.globalAlpha = gt; poly([[FENCE.x0 + 4.25, FENCE.y1, 0.05], [FENCE.x0 + 5.35, FENCE.y1, 0.05], [FENCE.x0 + 5.35, FENCE.y1, 1.0], [FENCE.x0 + 4.25, FENCE.y1, 1.0]], 'rgba(120,144,156,0.25)', '#455a64', 2); label(FENCE.x0 + 4.8, FENCE.y1, 1.25, 'gate', '#455a64'); ctx.restore(); }
    }
    if (S.sign > 0) { ctx.save(); ctx.globalAlpha = S.sign; poly([[FENCE.x0 + 1.4, FENCE.y1 + 0.01, 0.55], [FENCE.x0 + 2.6, FENCE.y1 + 0.01, 0.55], [FENCE.x0 + 2.6, FENCE.y1 + 0.01, 1.05], [FENCE.x0 + 1.4, FENCE.y1 + 0.01, 1.05]], '#ffeb3b', '#212121', 2);
      var sp = P(FENCE.x0 + 2.0, FENCE.y1 + 0.01, 0.8); ctx.fillStyle = '#b71c1c'; ctx.font = '900 ' + (SC * 0.16) + 'px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 ' + (SC * 0.2) + 'px system-ui,sans-serif'; ctx.fillText('⚠ BIOGAS', sp[0], sp[1]); ctx.restore(); }
    flushLabels();
    // close-ups (drawn flat, on top of the scene)
    if (S.bubbler > 0) callout(S.bubbler, 'bubbler');
    if (S.nozzle > 0) callout(S.nozzle, 'nozzle');
    if (S.flame > 0) callout(S.flame, 'flame', time);
    if (S.coverMsg > 0) coverMessage(S.coverMsg, time);
    if (S.sign > 0) signCard(S.sign);
  }
  // a large, flat close-up of the warning sign on the fence, so its words are easy to read
  function signCard(f) {
    var w = Math.min(330, Math.max(W * 0.36, Math.min(W * 0.6, 230))), h = w * 0.78, x = W - w - W * 0.025, y = H * 0.04 + (1 - f) * 14, u = w / 10;
    ctx.save(); ctx.globalAlpha = Math.min(1, f * 1.4);
    ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 14; ctx.fillStyle = '#ffeb3b'; roundRect(x, y, w, h, u * 0.5); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#212121'; ctx.lineWidth = u * 0.22; roundRect(x + u * 0.25, y + u * 0.25, w - u * 0.5, h - u * 0.5, u * 0.35); ctx.stroke();
    ctx.fillStyle = '#b71c1c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; var fs = u * 1.0; ctx.font = '900 ' + fs + 'px system-ui,sans-serif'; var tw = ctx.measureText('⚠ DANGER: BIOGAS').width; if (tw > w - u * 1.3) { fs *= (w - u * 1.3) / tw; ctx.font = '900 ' + fs + 'px system-ui,sans-serif'; }
    ctx.fillText('⚠ DANGER: BIOGAS', x + w / 2, y + u * 1.35);
    ctx.fillStyle = '#212121'; ctx.font = '800 ' + (u * 0.68) + 'px system-ui,sans-serif'; ctx.textAlign = 'left';
    ['🚭 No fires, no smoking', '🧒 Keep children out', '🐐 Keep animals out', '🚪 Keep the gate closed'].forEach(function (t, i) { ctx.fillText(t, x + u * 0.9, y + u * (2.85 + i * 1.12)); });
    ctx.restore();
  }
  // a half-cylinder of corrugated tin over the trench, with ribs that catch the light
  function tinArch(x0, x1, ry, rz, lift) {
    var N = 16, base = -0.02 + lift;
    for (var i = 0; i < N; i++) {
      var a0 = i / N * Math.PI, a1 = (i + 1) / N * Math.PI, am = (a0 + a1) / 2, ny = Math.cos(am), nz = Math.sin(am);
      var p = [[x0, ry * Math.cos(a0), base + rz * Math.sin(a0)], [x1, ry * Math.cos(a0), base + rz * Math.sin(a0)], [x1, ry * Math.cos(a1), base + rz * Math.sin(a1)], [x0, ry * Math.cos(a1), base + rz * Math.sin(a1)]];
      poly(p, shade('#b0bec5', (i % 2 ? 0.18 : -0.05) + 0.25 * ny * 0.4 + 0.2 * nz - 0.1), null);
    }
    var cap = []; for (var j = 0; j <= N; j++) { var a = j / N * Math.PI; cap.push([x1, ry * Math.cos(a), base + rz * Math.sin(a)]); }
    polyline(cap, '#546e7a', 1.5);
  }
  // the chain-link fence: posts, then the mesh
  var FENCE = { x0: -1.35, x1: 8.0, y0: -1.45, y1: 0.55, h: 1.25 };
  function fenceSide(a, b, f, sideF) {
    var len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(len / 1.1));
    for (var i = 0; i <= n; i++) { var k = i / n; if (k > f * 1.25) break; var px = a[0] + (b[0] - a[0]) * k, py = a[1] + (b[1] - a[1]) * k; box(px - 0.03, px + 0.03, py - 0.03, py + 0.03, 0, FENCE.h, '#90a4ae', '#546e7a'); }
    var m = Math.max(0, Math.min(1, (f - 0.35) / 0.65)); if (m <= 0) return;
    ctx.save(); ctx.globalAlpha = 0.55 * m; var e = [a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m];
    poly([[a[0], a[1], 0.05], [e[0], e[1], 0.05], [e[0], e[1], FENCE.h - 0.05], [a[0], a[1], FENCE.h - 0.05]], 'rgba(176,190,197,0.15)', '#78909c', 1);
    for (var g = 0.1; g < 1; g += 0.045) { if (g > m) break; var gx = a[0] + (b[0] - a[0]) * g, gy = a[1] + (b[1] - a[1]) * g, g2 = Math.min(m, g + 0.045), hx = a[0] + (b[0] - a[0]) * g2, hy = a[1] + (b[1] - a[1]) * g2;
      line([gx, gy, 0.05], [hx, hy, FENCE.h - 0.05], 'rgba(96,125,139,0.7)', 0.7); line([hx, hy, 0.05], [gx, gy, FENCE.h - 0.05], 'rgba(96,125,139,0.7)', 0.7); }
    line([a[0], a[1], FENCE.h - 0.05], [e[0], e[1], FENCE.h - 0.05], '#607d8b', 1.5);
    ctx.restore();
  }
  function blockWallBox(x, y, half, ztop, frac) { var zb = -0.35, zt = zb + (ztop - zb) * frac; box(x - half, x + half, y - half, y + half, zb, zt, '#d7ccc8', 'rgba(60,60,60,0.35)'); }
  // a galvanised tin lid, hinged at the back
  function lid(x, y, hx, hy, z, f) { var lift = (1 - f) * 0.6, z1 = z + lift; box(x - hx - 0.04, x + hx + 0.04, y - hy - 0.04, y + hy + 0.04, z1, z1 + 0.05, '#b0bec5', '#546e7a');
    ctx.save(); ctx.globalAlpha *= 0.6; for (var c = x - hx + 0.1; c < x + hx; c += 0.12) line([c, y - hy - 0.04, z1 + 0.051], [c, y + hy + 0.04, z1 + 0.051], '#78909c', 1); ctx.restore();
    var hp = P(x - hx, y - hy, z1 + 0.05); ctx.fillStyle = '#212121'; ctx.beginPath(); ctx.arc(hp[0], hp[1], Math.max(2, SC * 0.03), 0, 7); ctx.fill(); }

  function panelBox(f, w, h) {
    var x = W - w - W * 0.025, y = H * 0.06 + (1 - f) * 20;
    ctx.save(); ctx.globalAlpha = Math.min(1, f * 1.4);
    ctx.shadowColor = 'rgba(0,0,0,0.18)'; ctx.shadowBlur = 12; ctx.fillStyle = '#ffffff'; roundRect(x, y, w, h, 14); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#1565c0'; ctx.lineWidth = 2.5; ctx.stroke();
    return { x: x, y: y, end: function () { ctx.restore(); } };
  }
  function callout(f, kind, time) {
    var w = W * 0.3, h = H * 0.42, b = panelBox(f, w, h), x = b.x, y = b.y, u = w / 10;
    ctx.fillStyle = '#0d47a1'; ctx.font = '800 ' + (u * 0.55) + 'px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    if (kind === 'bubbler') {
      ctx.fillText('Water bubbler', x + w / 2, y + u * 0.95);
      ctx.fillStyle = '#e3f2fd'; ctx.strokeStyle = '#37474f'; ctx.lineWidth = 2; roundRect(x + u * 2.5, y + u * 2, u * 5, u * 4.6, u * 0.4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#4fc3f7'; ctx.fillRect(x + u * 2.6, y + u * 3.6, u * 4.8, u * 2.9);
      ctx.strokeStyle = '#0d47a1'; ctx.lineWidth = u * 0.25; ctx.beginPath(); ctx.moveTo(x + u * 1, y + u * 1.6); ctx.lineTo(x + u * 4.2, y + u * 1.6); ctx.lineTo(x + u * 4.2, y + u * 5.8); ctx.moveTo(x + u * 5.8, y + u * 2); ctx.lineTo(x + u * 5.8, y + u * 1.6); ctx.lineTo(x + u * 9, y + u * 1.6); ctx.stroke();
      for (var i = 0; i < 4; i++) { var ph = ((time || performance.now()) / 900 + i / 4) % 1; ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(x + u * 4.4 + Math.sin(i * 2) * u * 0.3, y + u * (5.8 - ph * 2.1), u * 0.18, 0, 7); ctx.fill(); }
      ctx.strokeStyle = '#e53935'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + u * 7.7, y + u * 3.6); ctx.lineTo(x + u * 7.7, y + u * 6.5); ctx.stroke();
      ctx.fillStyle = '#c62828'; ctx.font = '800 ' + (u * 0.5) + 'px system-ui,sans-serif'; ctx.fillText('15 cm', x + u * 8.7, y + u * 5.2);
      ctx.fillStyle = '#37474f'; ctx.font = '600 ' + (u * 0.42) + 'px system-ui,sans-serif'; ctx.fillText('from the digester', x + u * 2, y + u * 1.2); ctx.fillText('to the stove', x + u * 8, y + u * 1.2);
      ctx.fillText('stops flames travelling back', x + w / 2, y + u * 7.6);
    } else if (kind === 'nozzle') {
      ctx.fillText('Stove nozzle', x + w / 2, y + u * 0.95);
      ctx.fillStyle = '#b0bec5'; roundRect(x + u * 1.5, y + u * 2.8, u * 5, u * 1.6, u * 0.3); ctx.fill();
      ctx.fillStyle = '#212121'; ctx.beginPath(); ctx.arc(x + u * 6.5, y + u * 3.6, u * 0.45, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffca28'; ctx.fillRect(x + u * 7.3, y + u * 3.45, u * 2, u * 0.3);
      ctx.fillStyle = '#c62828'; ctx.font = '800 ' + (u * 0.7) + 'px system-ui,sans-serif'; ctx.fillText('2 mm', x + u * 6.5, y + u * 5.6);
      ctx.fillStyle = '#37474f'; ctx.font = '600 ' + (u * 0.42) + 'px system-ui,sans-serif'; ctx.fillText('drill out to 2 mm for biogas', x + w / 2, y + u * 6.7); ctx.fillText('then 0.5 mm more if needed', x + w / 2, y + u * 7.4);
    } else {
      ctx.fillText('Blue flame!', x + w / 2, y + u * 0.95);
      ctx.fillStyle = '#546e7a'; ctx.fillRect(x + u * 2.5, y + u * 5.6, u * 5, u * 0.5); ctx.fillRect(x + u * 3, y + u * 6.1, u * 0.4, u * 1.2); ctx.fillRect(x + u * 6.6, y + u * 6.1, u * 0.4, u * 1.2);
      for (var k = 0; k < 7; k++) { var fx = x + u * (3 + k * 0.65), fl = u * (1.3 + 0.35 * Math.sin((time || 0) / 90 + k * 1.7)); var g = ctx.createLinearGradient(fx, y + u * 5.6, fx, y + u * 5.6 - fl); g.addColorStop(0, '#1e88e5'); g.addColorStop(1, 'rgba(129,212,250,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(fx - u * 0.25, y + u * 5.6); ctx.quadraticCurveTo(fx, y + u * 5.6 - fl * 1.2, fx + u * 0.25, y + u * 5.6); ctx.fill(); }
      ctx.fillStyle = '#37474f'; ctx.font = '600 ' + (u * 0.42) + 'px system-ui,sans-serif'; ctx.fillText('match first, then open the gas', x + w / 2, y + u * 7.9);
    }
    b.end();
  }
  function coverMessage(f, time) {
    var w = W * 0.5, h = H * 0.36, x = W / 2 - w / 2, y = H * 0.04 + (1 - f) * 16, pulse = 1 + 0.03 * Math.sin((time || 0) / 220);
    ctx.save(); ctx.globalAlpha = Math.min(1, f * 1.4);
    ctx.translate(x + w / 2, y + h / 2); ctx.scale(pulse, pulse); ctx.translate(-(x + w / 2), -(y + h / 2));
    ctx.shadowColor = 'rgba(230,81,0,0.45)'; ctx.shadowBlur = 18; ctx.fillStyle = '#fff8e1'; roundRect(x, y, w, h, 16); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#ef6c00'; ctx.lineWidth = 3; ctx.stroke();
    var u = w / 12; ctx.textAlign = 'center'; ctx.fillStyle = '#e65100'; ctx.font = '900 ' + (u * 0.72) + 'px system-ui,sans-serif'; ctx.fillText('🛡️ Always cover your digester', x + w / 2, y + u * 1.25);
    ctx.font = '700 ' + (u * 0.42) + 'px system-ui,sans-serif'; ctx.fillStyle = '#4e342e';
    ['☀️ Sun makes the bag brittle', '🐐 Keeps out animals and children', '🌳 Stops falling branches and sharp objects', '🔥 Keeps it warm: more gas'].forEach(function (t, i) { ctx.textAlign = 'left'; ctx.fillText(t, x + u * 0.9, y + u * (2.3 + i * 0.78)); });
    ctx.restore();
  }

  // ── playback ──
  var step = 0, t0 = performance.now(), paused = false, pausedAt = 0, finished = false;
  var playBtn = root.querySelector('.ba-play'), cap = root.querySelector('.ba-cap'), badge = root.querySelector('.ba-step-badge'), toolsEl = root.querySelector('.ba-tools');
  function setCaption() {
    var s = STEPS[step];
    cap.querySelector('.ba-cap-t').textContent = s.title;
    cap.querySelector('.ba-cap-x').innerHTML = s.text;
    badge.textContent = (step === 0 ? 'Tools' : 'Step ' + step + ' of ' + (STEPS.length - 1));
    cap.style.background = s.cover ? '#fff3e0' : '';
  }
  function goto(i) { step = Math.max(0, Math.min(STEPS.length - 1, i)); t0 = performance.now(); pausedAt = 0; finished = false; setCaption(); }
  function frame(now) {
    if (!W) resize();
    var s = STEPS[step], el = paused ? pausedAt : (now - t0) / 1000, t = Math.min(1, el / s.dur);
    if (!paused && t >= 1) {
      if (step < STEPS.length - 1 && el > s.dur + 0.8) goto(step + 1);
      else if (step === STEPS.length - 1) finished = true;
    }
    var S = stateAt(step, t);
    draw(S, now);
    toolsEl.style.opacity = S.tools;
    toolsEl.querySelectorAll('.ba-tool').forEach(function (e, i) { var k = Math.max(0, Math.min(1, (S.tools * 13 - i * 0.6))); e.style.transform = 'translateY(' + ((1 - k) * 10) + 'px)'; e.style.opacity = k; });
    dotsEl.querySelectorAll('.ba-dot').forEach(function (e, i) { e.firstChild.style.width = (i < step ? 100 : i === step ? t * 100 : 0) + '%'; });
    playBtn.textContent = paused || finished ? '▶' : '⏸';
    requestAnimationFrame(frame);
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'), dt = e.target.closest('.ba-dot');
    if (dt) { goto(+dt.getAttribute('data-i')); paused = false; return; }
    if (!b) return;
    var a = b.getAttribute('data-a');
    if (a === 'play') { if (finished) { goto(0); paused = false; } else if (paused) { paused = false; t0 = performance.now() - pausedAt * 1000; } else { paused = true; pausedAt = (performance.now() - t0) / 1000; } }
    if (a === 'next') { goto(step + 1); paused = false; }
    if (a === 'prev') { goto(step - 1); paused = false; }
    if (a === 'replay') { goto(0); paused = false; }
  });
  // only start playing once the animation scrolls into view
  var started = false;
  function start() { if (started) return; started = true; resize(); goto(0); requestAnimationFrame(frame); }
  if (typeof window.IntersectionObserver === 'function') new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting) { start(); ob.disconnect(); } }, { threshold: 0.3 }).observe(root);
  else start();
  window.BuildAnimation = { goto: goto, steps: STEPS.length, stateAt: stateAt, draw: function (i, t) { resize(); draw(stateAt(i, t), 0); } };
})();
