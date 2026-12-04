/* ═══════════════════════════════════════════════════════════════════════════
   Biogas Digester Designer — CREATIVenergie Expanding Bag Digester
   Reads its numbers from digester-config.yml (editable). The sizing follows
   CREATIVenergie's "Biogas Plant Quantities Plastic Bag Expansion Displacement"
   spreadsheet (Vutsela, Rev12, October 2024).
   Put <div id="dd-app"></div> on a page and load js-yaml + this file.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  // ─────────────────────────── the calculation engine ───────────────────────────
  // Pure functions, no page access, so they can be tested on their own.
  var DD = {};

  DD.defaults = function (cfg) {
    var feeds = {}, apps = {}, dc = cfg.dung_collection, bd = cfg.bag_design;
    cfg.feeds.forEach(function (f) { feeds[f.id] = 0; });
    cfg.appliances.forEach(function (a) { apps[a.id] = { n: a.default_count || 0, h: a.default_hours || 0 }; });
    feeds.cowCount = 10;
    return {
      feeds: feeds, apps: apps, people: 5, climate: cfg.climates[0].id,
      set: { dung: dc.dung_per_cow_kg, hours: dc.hours_penned, collect: dc.share_collected,
             water: bd.water_per_kg_feed, gas: cfg.course.gas_per_kg_dung, ret: 0, dia: 0, pipe: bd.pipe_to_house_m, roof: 'pondliner' }
    };
  };

  // kg of dung collected per cow per day
  DD.perCow = function (set) { return set.dung * set.hours / 24 * set.collect / 100; };

  // area of a circle segment of height h → solve for h given the area (Newton's method, as the spreadsheet does)
  function slurryHeight(R, area) {
    var full = Math.PI * R * R; if (area >= full) return 2 * R; if (area <= 0) return 0;
    var o = Math.PI;
    for (var i = 0; i < 30; i++) { var f = o - Math.sin(o) - 2 * area / (R * R), d = 1 - Math.cos(o); if (Math.abs(d) < 1e-12) break; o -= f / d; }
    return R - R * Math.cos(o / 2);
  }

  // the bag digester for a given total volume and bag diameter
  DD.bag = function (cfg, Vs, G, D, set) {
    var bd = cfg.bag_design, b = bd.brick.width, R = D / 2;
    var Vt = Vs + G * bd.gas_stored_share;
    var L = Vt / (Math.PI * R * R);
    var hs = slurryHeight(R, Vs / L);
    var Vsd = G * (bd.gas_stored_share - bd.longest_use_hours / 24);       // gas held for one meal
    var IOD = D - 2 * b;                                                    // chamber inside width
    var Lio = 0.96 * (Math.PI * D - 2 * IOD) / 2;                           // chamber inside length
    var head = Vsd / (2 * Lio * (D - 2 * b));                               // rise of slurry in the outlet as gas is stored
    var Ho = D - bd.outlet_below_top_m, Hi = Ho + bd.inlet_above_outlet_m;
    var Lt = L + 2 * Hi + 2 * bd.bag_end_m + 2 * bd.bag_pull_m + 2 * Lio + 2 * b;   // sheet length
    var Wt = Math.PI * D + 2 * bd.sheet_overlap_m;                          // sheet width
    return {
      D: D, R: R, Vt: Vt, Vs: Vs, L: L, hs: hs, Vsd: Vsd, IOD: IOD, Lio: Lio, head: head, Ho: Ho, Hi: Hi, Lt: Lt, Wt: Wt,
      ok: head + hs <= D && Wt <= bd.roll_width_m,
      fitsRoll: Wt <= bd.roll_width_m,
      pitL: L + 2 * (Lio + 2 * b + bd.bag_end_m),                            // PL
      archL: L + 2 * (bd.bag_end_m - b),                                     // AL
      archD: D + 0.1,                                                        // AD
      aboveGround: Ho - hs,                                                  // outlet top above the ground
      stored: (Ho - hs) * Lio * IOD * 2,                                     // gas the chambers can push back
      throat: hs - (head * Lio * IOD) / (L * D) - 0.15
    };
  };

  DD.pickDiameter = function (cfg, Vs, G) {
    var bd = cfg.bag_design, list = bd.diameters_m, best = null;
    for (var i = 0; i < list.length; i++) {
      var d = DD.bag(cfg, Vs, G, list[i]);
      if (!d.fitsRoll) break;
      best = d;
      if (d.ok && d.L / d.D <= bd.max_length_to_diameter) return d;
    }
    return best || DD.bag(cfg, Vs, G, list[0]);
  };

  // a price list: {name, currency, per_usd, items: {id: price}}. The default comes from the settings file.
  DD.defaultPrices = function (cfg) {
    var P = cfg.bag_prices, items = {};
    P.items.forEach(function (it) { items[it.id] = it.price; });
    return { id: 'default', name: P.name, currency: P.currency, per_usd: P.per_usd, date: P.prices_from, items: items };
  };

  // bricks, mortar, concrete and the priced build list, following the "Quantities" and "Costs - SA" sheets
  DD.materials = function (cfg, g, set, PL) {
    var bd = cfg.bag_design, br = bd.brick, b = br.width, P = cfg.bag_prices, mh = bd.manhole, sd = bd.slab_depth_m;
    var price = function (id) { var v = PL.items[id]; return v === '' || v === null || v === undefined || isNaN(+v) || +v <= 0 ? null : +v; };
    var perim = (g.IOD + b) * 2 + (g.Lio + b) * 2;
    var outletBrick = g.Ho * perim * b, inletBrick = g.Hi * perim * b;
    var baseConc = (g.Lio * 2 + (g.IOD + b * 2) * 2) * sd * b * 2;
    var mhBrick = (mh.size - b) * 4 * b * mh.depth, mhBase = (mh.size + 0.15) * 2 * sd, mhLid = Math.pow(mh.size + b, 2) * mh.lid_depth;
    var brickVol = outletBrick + inletBrick + mhBrick;
    var withMortar = b * (br.length + br.joint) * (br.height + br.joint), noMortar = b * br.length * br.height;
    var bricksNet = brickVol / withMortar, bricks = Math.round(bricksNet * (1 + br.wastage));
    var mortar = brickVol - bricksNet * noMortar, concrete = baseConc * 2 + mhBase + mhLid;
    var bagsPerM3 = 29.8, mDry = 1.3 * mortar, cDry = 1.55 * concrete;
    var mortarBags = mDry / 5 * bagsPerM3, concBags = cDry / 4 * bagsPerM3;
    var sandM3 = mDry * 4 / 5 + cDry * 3 / 4, cementBags = mortarBags + concBags, aggM3 = cDry * 3 / 7;
    var sandKg = sandM3 * 1500, aggKg = aggM3 * 1275, water = cementBags * 27.5;
    var pipeRun = 2 * g.R + 0.3 + 0.5 + (1.4 - 2 * b) + 0.15 + set.pipe + bd.pipe_in_house_m;
    var timber = Math.ceil((g.Lio + g.D + b) * 2 - 1e-9) * 2;
    var sheetArea = g.Lt * bd.roll_width_m, bagsBuy = Math.ceil(cementBags - 1e-9), pipeBuy = pipeRun * P.gas_pipe_runs;
    var lines = [], items = {};
    P.items.forEach(function (it) { items[it.id] = it; });
    function add(id, qty, shown) { var it = items[id], p = price(id); lines.push({ id: id, group: it.group, item: it.name, qty: shown, cost: p === null ? null : qty * p }); }
    add('sheet', sheetArea, n1(sheetArea) + ' m² (' + n2(g.Lt) + ' m off the roll)');
    add('brick', bricks, bricks.toLocaleString());
    add('cement', bagsBuy, bagsBuy + ' bags');
    add('sand', sandKg, Math.round(sandKg).toLocaleString() + ' kg');
    add('aggregate', aggKg, Math.round(aggKg).toLocaleString() + ' kg');
    add('timber', timber, timber + ' m');
    add('pipe', pipeBuy, n1(pipeBuy) + ' m');
    P.items.forEach(function (it) { if (it.qty) add(it.id, it.qty, it.qty + (it.unit === 'm' ? ' m' : '')); });
    if (set.roof === 'iron') {
      var sheets = Math.ceil((g.L + 1) * 2 / 0.6 / 5 - 1e-9), ridges = Math.ceil((g.L + 1) / 2 - 1e-9);
      add('ironsheet', sheets, sheets); add('ridge', ridges, ridges);
    } else lines.push({ id: 'arch', group: 'Cover', item: 'Arch cover from pond liner offcuts', qty: '—', cost: 0 });
    add('mason', P.labour_days.mason, P.labour_days.mason + ' days');
    add('labourer', P.labour_days.labourer, P.labour_days.labourer + ' days');
    var total = lines.reduce(function (a, l) { return a + (l.cost || 0); }, 0);
    return { lines: lines, total: total, usd: PL.per_usd ? total / PL.per_usd : null, bricks: bricks, cementBags: cementBags, mortarBags: mortarBags, concBags: concBags,
      sandKg: sandKg, aggKg: aggKg, water: water, pipeRun: pipeRun, timber: timber, sheetArea: sheetArea, mortar: mortar, concrete: concrete,
      courses: { inlet: Math.round(g.Hi / (br.height + br.joint)), outlet: Math.round(g.Ho / (br.height + br.joint)) },
      stove: price('stove'), unpriced: lines.filter(function (l) { return l.cost === null; }).length };
  };

  DD.calc = function (cfg, inp, PL) {
    PL = PL || DD.defaultPrices(cfg);
    var set = inp.set, r = { feeds: [], totalKg: 0, gasAvg: 0, gasMax: 0, cnSum: 0, use: 0, uses: [] };
    var climate = cfg.climates.find(function (c) { return c.id === inp.climate; }) || cfg.climates[0];
    var retention = set.ret || climate.retention_days, retentionWhy = '';
    r.perCow = DD.perCow(set);
    cfg.feeds.forEach(function (f) {
      var kg = f.animal ? (inp.feeds.cowCount || 0) * r.perCow + (inp.feeds[f.id] || 0) : (inp.feeds[f.id] || 0);
      kg = Math.max(0, +kg || 0);
      if (!kg) return;
      var ga = f.id === 'cow' && set.gas ? set.gas : f.gas_avg, gm = Math.max(f.gas_max, ga);   // the course uses 0.04 m³ per kg of cow dung
      r.feeds.push({ id: f.id, name: f.name, kg: kg, gas: kg * ga, estimate: !!f.estimate });
      if (f.not_for_food_crops) (r.notForFood = r.notForFood || []).push(f.name);
      r.totalKg += kg; r.gasAvg += kg * ga; r.gasMax += kg * gm; r.cnSum += kg * f.cn;
      if (f.min_retention_days && f.min_retention_days > retention) { retention = f.min_retention_days; retentionWhy = f.name; }
    });
    r.cn = r.totalKg ? r.cnSum / r.totalKg : null;
    r.cnStatus = r.cn === null ? null : r.cn > 30 ? 'high' : r.cn < 20 ? 'low' : 'ok';
    r.waterL = r.totalKg * set.water;
    r.bucket = cfg.course.bucket_litres || 20;
    cfg.appliances.forEach(function (a) {
      var s = inp.apps[a.id] || { n: 0, h: 0 }, n = Math.max(0, +s.n || 0), h = Math.max(0, +s.h || 0);
      if (!n) return;
      var m3 = n * h * a.m3_per_hour;
      r.use += m3; r.uses.push({ name: a.name, n: n, h: h, m3: m3 });
    });
    r.climate = climate; r.retention = retention; r.retentionWhy = retentionWhy;
    if (!r.use) r.balance = 'nouse';
    else if (r.use <= r.gasAvg) r.balance = 'ok';
    else if (r.use <= r.gasMax) r.balance = 'tight';
    else r.balance = 'short';
    var cow = cfg.feeds.find(function (f) { return f.id === 'cow'; });
    r.extraCows = r.use > r.gasAvg && cow && r.perCow ? Math.ceil((r.use - r.gasAvg) / ((set.gas || cow.gas_avg) * r.perCow)) : 0;
    if (!r.totalKg) return r;
    // the bag
    var Vs = retention * r.totalKg * (1 + set.water) / 1000;
    r.g = set.dia ? DD.bag(cfg, Vs, r.gasAvg, set.dia) : DD.pickDiameter(cfg, Vs, r.gasAvg);
    r.tooLong = r.g.L / r.g.D > 3;
    r.m = DD.materials(cfg, r.g, set, PL); r.PL = PL;
    return r;
  };

  // share a design in the link: #d=...
  DD.encode = function (inp) {
    var a = [];
    Object.keys(inp.feeds).forEach(function (k) { if (inp.feeds[k]) a.push('f.' + k + '=' + inp.feeds[k]); });
    Object.keys(inp.apps).forEach(function (k) { var s = inp.apps[k]; if (s.n) a.push('a.' + k + '=' + s.n + 'x' + s.h); });
    Object.keys(inp.set).forEach(function (k) { a.push('s.' + k + '=' + inp.set[k]); });
    a.push('p=' + inp.people, 'c=' + inp.climate);
    return a.join('&');
  };
  DD.decode = function (cfg, str) {
    var inp = DD.defaults(cfg);
    if (!str) return inp;
    Object.keys(inp.feeds).forEach(function (k) { inp.feeds[k] = 0; });
    Object.keys(inp.apps).forEach(function (k) { inp.apps[k] = { n: 0, h: 0 }; });
    str.split('&').forEach(function (kv) {
      var i = kv.indexOf('='), k = decodeURIComponent(kv.slice(0, i)), v = decodeURIComponent(kv.slice(i + 1));
      if (k.indexOf('f.') === 0 && k.slice(2) in inp.feeds) inp.feeds[k.slice(2)] = Math.max(0, parseFloat(v) || 0);
      else if (k.indexOf('a.') === 0 && k.slice(2) in inp.apps) { var p = v.split('x'); inp.apps[k.slice(2)] = { n: Math.max(0, parseFloat(p[0]) || 0), h: Math.max(0, parseFloat(p[1]) || 0) }; }
      else if (k.indexOf('s.') === 0 && k.slice(2) in inp.set) inp.set[k.slice(2)] = k === 's.roof' ? (v === 'iron' ? 'iron' : 'pondliner') : Math.max(0, parseFloat(v) || 0);
      else if (k === 'p') inp.people = Math.max(0, parseInt(v, 10) || 0);
      else if (k === 'c' && cfg.climates.some(function (c) { return c.id === v; })) inp.climate = v;
    });
    return inp;
  };
  window.DigesterDesigner = DD;

  function n1(x) { return (Math.round(x * 10) / 10).toLocaleString(); }
  function n2(x) { return (Math.round(x * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

  // ─────────────────────────────── drawings ───────────────────────────────
  // Dimensioned SVG drawings, labelled as in the spreadsheet (PL, AL, AD, IOD, Lio, Ho, Hi, HS, D, L).
  var DR = {};
  function dimH(x1, x2, y, label, col, below) {
    col = col || '#1565c0'; var ty = below ? y + 14 : y - 5;
    return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="' + col + '" stroke-width="1.3" marker-start="url(#ar)" marker-end="url(#ar)"/>'
      + '<line x1="' + x1 + '" y1="' + (y - 5) + '" x2="' + x1 + '" y2="' + (y + 5) + '" stroke="' + col + '" stroke-width="1"/><line x1="' + x2 + '" y1="' + (y - 5) + '" x2="' + x2 + '" y2="' + (y + 5) + '" stroke="' + col + '" stroke-width="1"/>'
      + '<text x="' + ((x1 + x2) / 2) + '" y="' + ty + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + col + '">' + label + '</text>';
  }
  function dimV(x, y1, y2, label, col, left) {
    col = col || '#1565c0'; var tx = left ? x - 5 : x + 5;
    return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="1.3" marker-start="url(#ar)" marker-end="url(#ar)"/>'
      + '<line x1="' + (x - 5) + '" y1="' + y1 + '" x2="' + (x + 5) + '" y2="' + y1 + '" stroke="' + col + '" stroke-width="1"/><line x1="' + (x - 5) + '" y1="' + y2 + '" x2="' + (x + 5) + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="1"/>'
      + '<text x="' + tx + '" y="' + ((y1 + y2) / 2 + 4) + '" text-anchor="' + (left ? 'end' : 'start') + '" font-size="11" font-weight="700" fill="' + col + '">' + label + '</text>';
  }
  var DEFS = '<defs><marker id="ar" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse"><path d="M0 0 L7 3.5 L0 7 Z" fill="context-stroke"/></marker>'
    + '<pattern id="soil" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#efe3d3"/><path d="M0 8 L8 0" stroke="#d7c2a8" stroke-width="1"/></pattern>'
    + '<pattern id="brk" width="12" height="6" patternUnits="userSpaceOnUse"><rect width="12" height="6" fill="#e0e0e0"/><path d="M0 6 H12 M6 0 V3 M0 3 H12 M0 3 V6" stroke="#9e9e9e" stroke-width="0.7" fill="none"/></pattern></defs>';
  function svg(w, h, title, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" class="dd-svg' + (w < 400 ? ' dd-svg-narrow' : '') + '" role="img" aria-label="' + title + '" font-family="Arial, sans-serif">' + DEFS
      + '<rect width="' + w + '" height="' + h + '" fill="#fff"/><text x="10" y="18" font-size="13" font-weight="700" fill="#1b5e20">' + title + '</text>' + body + '</svg>';
  }

  // 1. Long section: trench, bag, chambers and arch
  DR.long = function (g) {
    var W = 640, H = 300, m = 92, span = g.pitL, s = (W - 2 * m) / span, gy = 130, sy = Math.min(s, 120 / Math.max(g.Hi, g.D + 0.3));
    var x0 = m, b = 0.09, cIn = (g.Lio + 2 * b) * s, xb0 = x0 + cIn + 0.5 * s - 0.5 * s, xb1 = x0 + span * s - cIn;
    var floor = gy + g.hs * sy, bagTop = floor - g.D * sy;
    var o = '';
    o += '<rect x="0" y="' + gy + '" width="' + W + '" height="' + (H - gy) + '" fill="url(#soil)"/>';
    o += '<rect x="' + x0 + '" y="' + gy + '" width="' + (span * s) + '" height="' + (g.hs * sy) + '" fill="#fff"/>';
    o += '<line x1="0" y1="' + gy + '" x2="' + W + '" y2="' + gy + '" stroke="#6d4c41" stroke-width="2"/><text x="' + (W - 8) + '" y="' + (gy - 5) + '" text-anchor="end" font-size="10" fill="#6d4c41">ground</text>';
    // bag
    var bx0 = x0 + cIn, bx1 = x0 + span * s - cIn;
    o += '<rect x="' + bx0 + '" y="' + bagTop + '" width="' + (bx1 - bx0) + '" height="' + (g.D * sy) + '" rx="' + (g.D * sy / 2.2) + '" fill="#cfd8dc" stroke="#263238" stroke-width="2"/>';
    o += '<rect x="' + (bx0 + 4) + '" y="' + (floor - g.hs * sy * 0.98) + '" width="' + (bx1 - bx0 - 8) + '" height="' + (g.hs * sy * 0.96) + '" rx="8" fill="#a1887f" opacity="0.55"/>';
    o += '<text x="' + ((bx0 + bx1) / 2) + '" y="' + (bagTop + 16) + '" text-anchor="middle" font-size="11" fill="#263238">gas</text><text x="' + ((bx0 + bx1) / 2) + '" y="' + (floor - 10) + '" text-anchor="middle" font-size="11" fill="#3e2723">slurry</text>';
    // chambers
    [[x0, g.Hi, 'INLET'], [x0 + span * s - cIn, g.Ho, 'OUTLET']].forEach(function (c) {
      o += '<rect x="' + c[0] + '" y="' + (floor - c[1] * sy) + '" width="' + cIn + '" height="' + (c[1] * sy) + '" fill="url(#brk)" stroke="#424242" stroke-width="1.5"/>';
      o += '<rect x="' + (c[0] + b * s) + '" y="' + (floor - c[1] * sy) + '" width="' + (cIn - 2 * b * s) + '" height="' + (c[1] * sy - 4) + '" fill="#fff" stroke="#757575" stroke-width="0.8"/>';
      o += '<text x="' + (c[0] + cIn / 2) + '" y="' + (floor - c[1] * sy - 6) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#424242">' + c[2] + '</text>';
    });
    // arch
    var ax0 = x0 + span * s / 2 - g.archL * s / 2, ax1 = ax0 + g.archL * s;
    o += '<path d="M' + ax0 + ' ' + gy + ' L' + ax0 + ' ' + (bagTop - 8) + ' L' + ax1 + ' ' + (bagTop - 8) + ' L' + ax1 + ' ' + gy + '" fill="none" stroke="#78909c" stroke-width="2" stroke-dasharray="6 3"/>';
    o += '<text x="' + ((ax0 + ax1) / 2) + '" y="' + (bagTop - 14) + '" text-anchor="middle" font-size="10" fill="#546e7a">arch cover</text>';
    // dimensions
    o += dimH(x0, x0 + span * s, H - 16, 'PL  pit length ' + n2(g.pitL) + ' m');
    o += dimH(bx0, bx1, H - 46, 'L  bag ' + n2(g.L) + ' m', '#2e7d32');
    o += dimH(ax0, ax1, 40, 'AL  arch ' + n2(g.archL) + ' m', '#546e7a');
    o += dimV(x0 - 14, floor - g.Hi * sy, floor, 'Hi ' + n2(g.Hi) + ' m', '#6a1b9a', true);
    o += dimV(x0 + span * s + 14, floor - g.Ho * sy, floor, 'Ho ' + n2(g.Ho) + ' m', '#6a1b9a');
    o += dimV(bx0 + 30, gy, floor, 'HS ' + n2(g.hs) + ' m', '#e65100');
    return svg(W, H, '1. Long section (not to scale vertically)', o);
  };

  // 2. Cross-section through the bag and arch
  DR.cross = function (g) {
    var W = 320, H = 300, cx = 160, s = 150 / Math.max(g.archD, 1.2), gy = 120, floor = gy + g.hs * s, cy = floor - g.R * s, o = '';
    o += '<rect x="0" y="' + gy + '" width="' + W + '" height="' + (H - gy) + '" fill="url(#soil)"/>';
    o += '<rect x="' + (cx - g.R * s) + '" y="' + gy + '" width="' + (g.D * s) + '" height="' + (g.hs * s) + '" fill="#fff"/>';
    o += '<line x1="0" y1="' + gy + '" x2="' + W + '" y2="' + gy + '" stroke="#6d4c41" stroke-width="2"/>';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (g.R * s) + '" fill="#cfd8dc" stroke="#263238" stroke-width="2"/>';
    var lvl = floor - g.hs * s, half = Math.sqrt(Math.max(0, Math.pow(g.R * s, 2) - Math.pow(lvl - cy, 2)));
    o += '<path d="M' + (cx - half) + ' ' + lvl + ' A' + (g.R * s) + ' ' + (g.R * s) + ' 0 ' + (lvl < cy ? 1 : 0) + ' 0 ' + (cx + half) + ' ' + lvl + ' Z" fill="#a1887f" opacity="0.6"/>';
    o += '<path d="M' + (cx - g.archD / 2 * s) + ' ' + gy + ' A' + (g.archD / 2 * s) + ' ' + (g.archD / 2 * s) + ' 0 0 1 ' + (cx + g.archD / 2 * s) + ' ' + gy + '" fill="none" stroke="#78909c" stroke-width="2.5" stroke-dasharray="6 3"/>';
    o += '<circle cx="' + cx + '" cy="' + (cy - g.R * s) + '" r="3" fill="#0d47a1"/><text x="' + (cx + 6) + '" y="' + (cy - g.R * s - 4) + '" font-size="10" fill="#0d47a1">gas pipe on top</text>';
    o += dimH(cx - g.R * s, cx + g.R * s, H - 14, 'D  bag ' + n2(g.D) + ' m', '#2e7d32');
    o += dimH(cx - g.archD / 2 * s, cx + g.archD / 2 * s, 36, 'AD  arch ' + n2(g.archD) + ' m', '#546e7a');
    o += dimV(cx + g.R * s + 14, gy, floor, 'HS ' + n2(g.hs) + ' m', '#e65100');
    return svg(W, H, '2. Cross-section', o);
  };

  // 3. Plan of the pit, chambers and drain manhole
  DR.plan = function (g) {
    var W = 640, H = 230, m = 92, b = 0.09, s = (W - 2 * m) / g.pitL, cy = 115, cIn = (g.Lio + 2 * b) * s, cw = (g.IOD + 2 * b) * s, o = '';
    var x0 = m, x1 = m + g.pitL * s;
    o += '<rect x="0" y="24" width="' + W + '" height="' + (H - 24) + '" fill="url(#soil)"/>';
    o += '<rect x="' + (x0 + cIn) + '" y="' + (cy - g.D / 2 * s) + '" width="' + (x1 - x0 - 2 * cIn) + '" height="' + (g.D * s) + '" fill="#fff" stroke="#6d4c41" stroke-width="1.5"/>';
    [x0, x1 - cIn].forEach(function (x, i) {
      o += '<rect x="' + x + '" y="' + (cy - cw / 2) + '" width="' + cIn + '" height="' + cw + '" fill="url(#brk)" stroke="#424242" stroke-width="1.5"/>';
      o += '<rect x="' + (x + b * s) + '" y="' + (cy - cw / 2 + b * s) + '" width="' + (cIn - 2 * b * s) + '" height="' + (cw - 2 * b * s) + '" fill="#fff"/>';
      o += '<text x="' + (x + cIn / 2) + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#424242">' + (i ? 'OUTLET' : 'INLET') + '</text>';
    });
    var mx = x1 + 12, ms = 0.47 * s;
    o += '<rect x="' + mx + '" y="' + (cy - g.D / 2 * s - ms - 6) + '" width="' + ms + '" height="' + ms + '" fill="url(#brk)" stroke="#424242"/><text x="' + (mx + ms / 2) + '" y="' + (cy - g.D / 2 * s - ms - 10) + '" text-anchor="middle" font-size="9" fill="#424242">drain</text>';
    o += dimH(x0, x1, H - 14, 'PL  pit length ' + n2(g.pitL) + ' m');
    o += dimH(x0 + b * s, x0 + cIn - b * s, cy - cw / 2 - 10, 'Lio ' + n2(g.Lio) + ' m', '#6a1b9a');
    o += dimV(x0 - 12, cy - cw / 2 + b * s, cy + cw / 2 - b * s, 'IOD ' + n2(g.IOD) + ' m', '#6a1b9a', true);
    o += dimV((x0 + x1) / 2, cy - g.D / 2 * s, cy + g.D / 2 * s, 'trench ' + n2(g.D) + ' m wide', '#1565c0');
    return svg(W, H, '3. Plan of the pit (from above)', o);
  };

  // 4. Cutting the pond liner sheet
  DR.sheet = function (g, roll) {
    var W = 640, H = 260, m = 40, s = Math.min((W - 2 * m - 60) / g.Lt, 150 / roll), y0 = 46, o = '';
    o += '<rect x="' + m + '" y="' + y0 + '" width="' + (W - 2 * m) + '" height="' + (roll * s) + '" fill="#eceff1" stroke="#b0bec5" stroke-dasharray="4 3"/>';
    o += '<text x="' + (W - m) + '" y="' + (y0 - 6) + '" text-anchor="end" font-size="10" fill="#78909c">roll ' + roll + ' m wide</text>';
    o += '<rect x="' + m + '" y="' + y0 + '" width="' + (g.Lt * s) + '" height="' + (g.Wt * s) + '" fill="#37474f" stroke="#263238" stroke-width="2"/>';
    o += '<line x1="' + m + '" y1="' + (y0 + 0.1 * s) + '" x2="' + (m + g.Lt * s) + '" y2="' + (y0 + 0.1 * s) + '" stroke="#ffca28" stroke-width="2" stroke-dasharray="6 4"/>';
    o += '<line x1="' + m + '" y1="' + (y0 + (g.Wt - 0.1) * s) + '" x2="' + (m + g.Lt * s) + '" y2="' + (y0 + (g.Wt - 0.1) * s) + '" stroke="#ffca28" stroke-width="2" stroke-dasharray="6 4"/>';
    o += '<circle cx="' + (m + g.Lt * s / 2) + '" cy="' + (y0 + g.Wt * s / 2) + '" r="5" fill="#fff"/><text x="' + (m + g.Lt * s / 2) + '" y="' + (y0 + g.Wt * s / 2 + 16) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">pipe hole</text>';
    o += dimH(m, m + g.Lt * s, y0 + roll * s + 22, 'cut ' + n2(g.Lt) + ' m', '#1565c0', true);
    o += dimV(m + g.Lt * s + 14, y0, y0 + g.Wt * s, n2(g.Wt) + ' m wide', '#1565c0');
    o += '<text x="' + m + '" y="' + (H - 6) + '" font-size="10" fill="#37474f"><tspan fill="#f9a825" font-weight="700">- - -</tspan> glue these edges together (10 cm overlap) into a tube: this seam goes underneath. Pipe hole: halfway along, opposite the seam.</text>';
    return svg(W, H, '4. Cutting the pond liner', o);
  };

  // 5. One chamber, from above and from the side
  DR.chamber = function (g, which) {
    var b = 0.09, h = which === 'inlet' ? g.Hi : g.Ho, W = 320, H = 240, s = 120 / Math.max(g.Lio + 2 * b, g.IOD + 2 * b, h), o = '';
    var px = 40, py = 50, ow = (g.Lio + 2 * b) * s, od = (g.IOD + 2 * b) * s;
    o += '<rect x="' + px + '" y="' + py + '" width="' + ow + '" height="' + od + '" fill="url(#brk)" stroke="#424242" stroke-width="1.5"/>';
    o += '<rect x="' + (px + b * s) + '" y="' + (py + b * s) + '" width="' + (ow - 2 * b * s) + '" height="' + (od - 2 * b * s) + '" fill="#fff"/>';
    o += dimH(px + b * s, px + ow - b * s, py + od + 16, 'Lio ' + n2(g.Lio), '#6a1b9a', true);
    o += dimV(px - 10, py + b * s, py + od - b * s, 'IOD ' + n2(g.IOD), '#6a1b9a', true);
    var sx = 200, sb = H - 30;
    o += '<rect x="' + sx + '" y="' + (sb - h * s) + '" width="' + (b * s * 3) + '" height="' + (h * s) + '" fill="url(#brk)" stroke="#424242"/>';
    o += '<rect x="' + (sx + b * s * 3) + '" y="' + (sb - 0.4 * s) + '" width="' + 30 + '" height="' + (0.4 * s) + '" fill="#cfd8dc" stroke="#263238"/><text x="' + (sx + b * s * 3 + 34) + '" y="' + (sb - 12) + '" font-size="9" fill="#263238">throat</text><text x="' + (sx + b * s * 3 + 34) + '" y="' + (sb - 2) + '" font-size="9" fill="#263238">40 cm high</text>';
    o += dimV(sx - 8, sb - h * s, sb, (which === 'inlet' ? 'Hi ' : 'Ho ') + n2(h), '#6a1b9a', true);
    o += '<text x="' + px + '" y="' + (py - 10) + '" font-size="10" fill="#424242">from above (inside sizes, m)</text><text x="' + sx + '" y="' + (sb - h * s - 8) + '" font-size="10" fill="#424242">side</text>';
    return svg(W, H, (which === 'inlet' ? '5. Inlet' : '6. Outlet') + ' chamber (brick, ' + n2(g.IOD) + ' × ' + n2(g.Lio) + ' m inside)', o);
  };

  DD.drawings = DR;


  // ───────────────────────── the step-by-step build guide ─────────────────────────
  // Every step carries the real measurements for this design.
  function m2(x) { return n2(x) + ' m'; }
  function cm(x) { return Math.round(x * 100) + ' cm'; }
  DD.guide = function (cfg, r, set) {
    var g = r.g, m = r.m, bd = cfg.bag_design, b = bd.brick.width, sd = bd.slab_depth_m;
    var line = 0.5, work = 0.15;                       // example string height; working space round each chamber
    var chL = g.Lio + 2 * b, chW = g.IOD + 2 * b;      // chamber outside sizes
    var trenchL = g.pitL - 2 * chL;                    // the bag trench between the chambers
    var diagPit = Math.sqrt(g.pitL * g.pitL + g.D * g.D), diagIn = Math.sqrt(g.IOD * g.IOD + g.Lio * g.Lio), diagCh = Math.sqrt(chL * chL + chW * chW);
    var courseH = bd.brick.height + bd.brick.joint;
    var S = [];
    S.push({ t: 'Tools and materials', b: '<ul><li><b>Measuring:</b> 5 m (or longer) tape measure, spirit level (or a clear water-level tube, about 10 m long), string line, 2 strong posts and about 10 pegs, a hammer, chalk, flour, lime or ash to mark lines, and a straight stick marked every 10 cm (a "depth stick").</li>'
      + '<li><b>Digging:</b> spades, a pick, a wheelbarrow.</li><li><b>Building:</b> a trowel, a bucket and a shovel for mixing, a builder\'s square (or the 3-4-5 rule below), a plumb line.</li>'
      + '<li><b>Bag and pipes:</b> a sharp knife, a hacksaw, PVC cement and brush, thread tape, spanners, straps (strips of old inner tube work well).</li>'
      + '<li>Everything on the materials list, ready before you start: <b>' + m.bricks.toLocaleString() + ' bricks</b>, <b>' + Math.ceil(m.cementBags - 1e-9) + ' bags of cement</b>, ' + Math.round(m.sandKg).toLocaleString() + ' kg of sand, ' + Math.round(m.aggKg).toLocaleString() + ' kg of stone, and a <b>' + m2(g.Lt) + '</b> length of pond liner.</li></ul>' });
    S.push({ t: 'Set up a level reference line', b: '<p>Every depth on this job is measured down from one level string, so the whole digester comes out right even if the ground slopes.</p><ol>'
      + '<li>Choose the line of the digester (see Session 3: Siting). Knock in a strong post at each end, <b>1 m beyond</b> where the pit ends. The posts are <b>' + m2(g.pitL + 2) + '</b> apart.</li>'
      + '<li>Tie the string to one post about <b>' + cm(line) + '</b> above the ground, at the highest end of the site.</li>'
      + '<li>Pull the string tight to the other post and make it <b>level</b>: hang a line level on the middle of the string, or use a water-level tube (fill a clear tube with water, hold one end at each post; the water is at the same height at both ends). Mark the height on both posts so you can put the string back if it is knocked.</li>'
      + '<li>Measure from the string down to the ground at its highest point. Write this down: it is your <b>line height</b>. Here we use ' + cm(line) + ' as an example.</li>'
      + '<li><b>To measure any depth:</b> stand the depth stick on the bottom of the hole and read where the string crosses it. Depth below the string = line height + depth below the ground.</li></ol>'
      + '<p class="dd-tip">💡 Leave the string up until the chambers are built. Check it is still tight and level every morning.</p>' });
    S.push({ t: 'Mark out the pit', b: '<p>The string is the centre line of the digester.</p><ol>'
      + '<li>Mark the two ends of the pit on the ground under the string, <b>' + m2(g.pitL) + '</b> apart.</li>'
      + '<li>At each end, set out a line square to the string. Use the <b>3-4-5 rule</b>: measure 3 units along the string and 4 units across; when the diagonal between them is exactly 5 units, the corner is square (for example 0.6 m, 0.8 m and 1.0 m).</li>'
      + '<li>Measure <b>' + m2(g.D / 2) + '</b> out from the centre line on each side and knock in pegs: the pit is <b>' + m2(g.D) + '</b> wide.</li>'
      + '<li>Check the two diagonals of the whole pit: both should be <b>' + m2(diagPit) + '</b>. If they differ, move the corners until they are equal.</li>'
      + '<li>At each end, mark the chamber area: <b>' + m2(chL) + '</b> along the string. Add ' + cm(work) + ' working space on every side, so dig each chamber area <b>' + m2(chL + 2 * work) + ' × ' + m2(chW + 2 * work) + '</b>.</li>'
      + '<li>Run string between the pegs and mark the lines on the ground with flour, lime or ash.</li></ol>' });
    S.push({ t: 'Dig the pit', b: '<ol>'
      + '<li>Dig the middle part (where the bag lies, <b>' + m2(trenchL) + '</b> long and ' + m2(g.D) + ' wide) to <b>' + m2(g.hs) + '</b> below the ground. With a ' + cm(line) + ' line height that is <b>' + m2(line + g.hs) + ' below the string</b>.</li>'
      + '<li>Dig each chamber area <b>' + cm(sd) + ' deeper</b> for the concrete footing: ' + m2(g.hs + sd) + ' below the ground (' + m2(line + g.hs + sd) + ' below the string).</li>'
      + '<li>Keep the sides straight and upright, and the floor flat. Check the depth with the depth stick <b>every metre</b> along the pit.</li>'
      + '<li>Take out all stones and roots, so nothing can puncture the bag. Smooth the floor; a thin layer of sand helps.</li>'
      + '<li>Pile the soil at least 1 m back from the edge, so it can\'t fall in.</li></ol>'
      + '<p class="dd-tip">⚠️ Don\'t leave the open pit unguarded: children and animals can fall in.</p>' });
    S.push({ t: 'Pour the concrete footings', b: '<ol>'
      + '<li>Under each chamber, pour a strip of concrete where the walls will stand: <b>' + cm(2 * b) + ' wide and ' + cm(sd) + ' deep</b>, in a rectangle <b>' + m2(chL) + ' × ' + m2(chW) + '</b> on the outside.</li>'
      + '<li>Mix <b>1 part cement : 3 parts sand : 3 parts stone</b>, with just enough water to make it workable. The footings and the drain manhole need about <b>' + n1(m.concBags) + ' bags of cement</b> in all.</li>'
      + '<li>Level the top with the spirit level. Check from the string: the top of each footing should be <b>' + m2(line + g.hs) + '</b> below it.</li>'
      + '<li>Keep the concrete damp (cover it with wet sacks) for at least <b>2 days</b> before building on it.</li></ol>' });
    S.push({ t: 'Build the inlet and outlet chambers', b: '<ol>'
      + '<li>Each chamber is <b>' + m2(g.IOD) + ' wide × ' + m2(g.Lio) + ' long inside</b>, with walls one brick (' + cm(b) + ') thick. Check the inside diagonals: both <b>' + m2(diagIn) + '</b>.</li>'
      + '<li>Build the <b>inlet</b> to <b>' + m2(g.Hi) + '</b> high (about ' + m.courses.inlet + ' courses) and the <b>outlet</b> to <b>' + m2(g.Ho) + '</b> (about ' + m.courses.outlet + ' courses). The inlet must be <b>' + cm(g.Hi - g.Ho) + ' higher</b> than the outlet, so slurry flows through. Above the ground, the inlet stands ' + m2(g.Hi - g.hs) + ' and the outlet ' + m2(g.Ho - g.hs) + '.</li>'
      + '<li>In the wall that faces the pit, leave an opening (the <b>throat</b>) <b>' + cm(0.4) + ' high</b> at the bottom, the full inside width (' + m2(g.IOD) + '), for the bag to pass through. Lay the 2 rebar bars and brickforce in the mortar above it as a lintel.</li>'
      + '<li>Mortar: <b>1 part cement : 4 parts sand</b>. The walls need about ' + n1(m.mortarBags) + ' bags of cement.</li></ol>'
      + '<p><b>Brick-laying tips</b></p><ul>'
      + '<li><b>Wet the bricks</b> before you lay them, or they suck the water out of the mortar and it won\'t set strong.</li>'
      + '<li><b>Build the corners first</b>, 3 or 4 courses high, checking each with the spirit level. Then stretch a string between the corners for each course and lay the bricks to the string.</li>'
      + '<li>Each course is about <b>' + cm(courseH) + '</b> (a ' + cm(bd.brick.height) + ' brick plus a ' + Math.round(bd.brick.joint * 1000) + ' mm joint). Mark the courses on a stick and check as you go.</li>'
      + '<li><b>Stagger the joints:</b> start every other course with a half brick, so no joint sits on the one below. This makes the wall strong.</li>'
      + '<li><b>Fill every joint completely</b>, side joints too. Gaps let slurry leak out.</li>'
      + '<li>Check every course is <b>level</b> (spirit level on top) and <b>upright</b> (spirit level on the side, or a plumb line).</li>'
      + '<li>Clean off squeezed-out mortar before it sets, especially on the inside, where it could tear the bag.</li>'
      + '<li>Don\'t build much more than about a metre in a day. Keep the finished walls damp under wet sacks for 3 days.</li></ul>' });
    S.push({ t: 'Build the water drain manhole', b: '<p>Beside the outlet end, where the gas pipe will run, build a small brick box ' + cm(bd.manhole.size) + ' × ' + cm(bd.manhole.size) + ' and ' + cm(bd.manhole.depth) + ' deep on a ' + cm(sd) + ' concrete base, with a concrete or wooden lid. The water drain valve goes in here, at the lowest point of the gas pipe.</p>' });
    S.push({ t: 'Cut and glue the bag', b: '<ol>'
      + '<li>On clean, smooth ground with no stones, unroll the pond liner and cut a length of <b>' + m2(g.Lt) + '</b>. The sheet is ' + m2(bd.roll_width_m) + ' wide; you need <b>' + m2(g.Wt) + '</b> of that width (keep the offcut for the cover).</li>'
      + '<li>Fold the sheet into a tube and glue the two long edges together with a <b>' + cm(bd.sheet_overlap_m) + ' overlap</b>, making a tube ' + m2(g.D) + ' across. This seam goes <b>underneath</b>.</li>'
      + '<li>Halfway along, on the side <b>opposite the seam</b>, cut a hole for the gas pipe and fit a tank connector.</li>'
      + '<li>Test for leaks: close the ends, blow it up gently, brush soapy water over every seam and watch for bubbles (see Session 1).</li></ol>' });
    S.push({ t: 'Put the bag in and strap it', b: '<ol>'
      + '<li>Lay the bag in the pit with the <b>seam down and the pipe hole up</b>, in the middle.</li>'
      + '<li>Pleat each end, feed it through the throat and <b>pull it up inside the chamber</b>. Leave ' + cm(bd.bag_pull_m) + ' sticking out of the top.</li>'
      + '<li>Fold that ' + cm(bd.bag_pull_m) + ' down over the outside of the chamber walls (about ' + cm(bd.bag_end_m) + ' of bag goes round each chamber).</li>'
      + '<li><b>Strap it tight</b> round the outside of the chamber with 3 turns of strap, and tuck the end in.</li></ol>' });
    S.push({ t: 'Connect the gas pipe', b: '<ol>'
      + '<li>From the tank connector on top of the bag, fit the <b>main gas valve</b> close to the digester.</li>'
      + '<li>Run the 25 mm gas pipe <b>' + m2(m.pipeRun) + '</b> to the kitchen (' + m2(set.pipe) + ' from the digester, plus about ' + m2(bd.pipe_in_house_m) + ' inside).</li>'
      + '<li>Make the pipe <b>slope down to the water drain</b> in the manhole, with a tee and the drain valve at the lowest point, so water can be emptied.</li>'
      + '<li>Fit the <b>steel wool filter</b> and the <b>water bubbler</b> (water ' + cm(0.15) + ' deep), then the rubber hose to the stove.</li>'
      + '<li>Seal every thread with thread tape and check every joint with soapy water.</li></ol>' });
    S.push({ t: 'Build the arch and cover the bag', b: '<ol>'
      + '<li>Bend steel bars or strong sticks into hoops <b>' + m2(g.archD) + '</b> across, and stand them over the pit about every 60 cm, along <b>' + m2(g.archL) + '</b>.</li>'
      + '<li>' + (set.roof === 'iron' ? 'Fix the iron roof sheets on the hoops.' : 'Stretch the pond liner offcut over the hoops and tie it down.') + ' Leave a hole for the gas pipe.</li>'
      + '<li>Make lids for both chambers on the 38 × 38 mm timber frames and <b>fix each lid with a hinge</b>, so the wind can\'t blow it onto the bag.</li></ol>'
      + '<p class="dd-tip">🛡️ Never leave the bag uncovered: sun makes it brittle, and animals and falling branches can puncture it.</p>' });
    S.push({ t: 'First fill', b: '<ol>'
      + '<li>The bag holds about <b>' + n1(g.Vs) + ' m³</b> (' + Math.round(g.Vs * 1000).toLocaleString() + ' litres) of slurry. Fill it through the inlet with dung mixed with water until slurry starts to come out of the outlet.</li>'
      + '<li>After that, feed it every day: <b>' + n1(r.totalKg) + ' kg</b> of dung mixed with <b>' + n1(r.waterL) + ' litres</b> of water.</li>'
      + '<li>Gas usually starts in <b>2–4 weeks</b>. Let the first week\'s gas out: it is mostly CO₂ and won\'t burn well.</li></ol>' });
    S.push({ t: 'Fence it and hand over', b: '<p>Put a fence round the digester with a gate for feeding, and fix the biogas warning sign to it: <b>no fires or smoking, keep children and animals out</b>. Walk the family through daily feeding, the valves and the safety checks (Sessions 4 and 7).</p>' });
    return S;
  };

  // ─────────────────────────────── the page ───────────────────────────────
  var root = document.getElementById('dd-app');
  if (!root) return;
  var here = (document.currentScript && document.currentScript.src) || '';
  var base = here ? here.slice(0, here.lastIndexOf('/') + 1) : '../_static/';
  var CFG, INP, TAB = 'design', LAST = null, PL = null, LISTS = { approved: [], mine: [] };
  var LOCAL_KEY = 'biogas_designer_prices';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function usd(x) { return x == null ? '—' : '$' + Math.round(x).toLocaleString(); }
  function loc(x) { return PL.currency + ' ' + Math.round(x).toLocaleString(); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function scriptUrl() { var bp = window.biogasProgress; return bp && /^https:\/\//.test(bp.scriptUrl || '') ? bp.scriptUrl : ''; }
  function courseCode() { return store('biogas_course_code') || ''; }

  root.innerHTML = '<div class="dd-loading">Loading the designer…</div>';
  fetch(base + 'digester-config.yml', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('settings: ' + r.status); return r.text(); })
    .then(function (t) {
      CFG = window.jsyaml.load(t);
      var mm = location.hash.match(/[#&]d=(.*)$/);
      INP = DD.decode(CFG, mm ? decodeURIComponent(mm[1]) : '');
      PL = DD.defaultPrices(CFG);
      try { var saved = JSON.parse(store(LOCAL_KEY) || 'null'); if (saved && saved.items) PL = saved; } catch (e) {}
      drawForm(); update(); loadLists();
    }).catch(function (e) {
      root.innerHTML = '<div class="dd-error">Sorry, the designer could not load its settings (' + esc(e.message) + ').</div>';
    });

  function stepper(id, val, label, sub, step) {
    return '<div class="dd-step"><div class="dd-step-l"><b>' + label + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>'
      + '<div class="dd-step-c"><button type="button" data-step="' + id + '" data-d="-' + (step || 1) + '" aria-label="Less">−</button>'
      + '<input type="number" min="0" step="any" inputmode="decimal" id="' + id + '" value="' + val + '" aria-label="' + esc(label) + '">'
      + '<button type="button" data-step="' + id + '" data-d="' + (step || 1) + '" aria-label="More">+</button></div></div>';
  }

  function drawForm() {
    var more = CFG.feeds.map(function (f) { return stepper('dd-f-' + f.id, INP.feeds[f.id], f.name, 'kg a day' + (f.id === 'cow' ? ' (on top of your cows)' : '')); }).join('');
    var apps = CFG.appliances.map(function (a) {
      var s = INP.apps[a.id];
      return '<div class="dd-app-row"><span>' + esc(a.name) + '</span>'
        + '<label>How many <input type="number" min="0" step="1" data-app="' + a.id + '" data-k="n" value="' + s.n + '"></label>'
        + '<label>Hours a day <input type="number" min="0" max="24" step="0.5" data-app="' + a.id + '" data-k="h" value="' + s.h + '"></label></div>';
    });
    var S = INP.set, dias = CFG.bag_design.diameters_m;
    var quick = '<section class="dd-card dd-quick"><h3>⚡ Quick start</h3><p class="dd-hint">Tap a size for a complete design, then change anything you like.</p><div class="dd-quick-b">'
      + [1, 4, 10, 20].map(function (n) { return '<button type="button" data-quick="' + n + '">' + n + ' cow' + (n > 1 ? 's' : '') + '</button>'; }).join('') + '</div></section>';
    var design = quick + '<section class="dd-card"><h3><span class="dd-num">1</span> Your animals and waste</h3>'
      + stepper('dd-cows', INP.feeds.cowCount, '🐄 Cows', '<span id="dd-percow"></span>')
      + '<details class="dd-more"><summary>Other animals and waste (kg a day)</summary><p class="dd-hint">A ' + CFG.course.bucket_litres + '-litre bucket of dung weighs about ' + CFG.course.bucket_litres + ' kg.</p>' + more + '</details></section>'
      + '<section class="dd-card"><h3><span class="dd-num">2</span> Your cooking and gas needs</h3>'
      + stepper('dd-people', INP.people, '👪 People in the household', '')
      + '<p class="dd-hint">What will use the gas each day?</p>' + apps.slice(0, 2).join('')
      + '<details class="dd-more"><summary>Lamps, fridges, engines and more</summary>' + apps.slice(2).join('') + '</details></section>'
      + '<section class="dd-card"><h3><span class="dd-num">3</span> Your climate</h3><div class="dd-choices">'
      + CFG.climates.map(function (c) { return '<label class="dd-choice"><input type="radio" name="dd-cl" value="' + c.id + '"' + (INP.climate === c.id ? ' checked' : '') + '><span><b>' + esc(c.name) + '</b><small>Slurry stays ' + c.retention_days + ' days</small></span></label>'; }).join('')
      + '</div></section>';
    var settings = '<section class="dd-card"><h3>🐄 Dung you can collect</h3>'
      + '<p class="dd-hint">You can only collect dung while the cows are in the kraal or shed, and you won\'t collect every bit. These three numbers set how much dung each cow gives the digester.</p>'
      + stepper('dd-s-dung', S.dung, 'Dung a cow makes in a day', 'kg, over 24 hours')
      + stepper('dd-s-hours', S.hours, 'Hours the cows are kept where you can collect', 'hours a day (out of 24)')
      + stepper('dd-s-collect', S.collect, 'How much of that you actually collect', '%', 5)
      + '<p class="dd-percow-big" id="dd-percow2"></p>'
      + '<button type="button" class="dd-reset" id="dd-reset-dung">Reset to 6 kg (10 kg × 16 h ÷ 24 × 90%)</button></section>'
      + '<section class="dd-card"><h3>🔧 Design choices</h3>'
      + stepper('dd-s-gas', S.gas, 'Gas per kg of cow dung', 'm³. The course uses 0.04; the plant spreadsheet uses 0.0315 for a typical day', 0.0025)
      + stepper('dd-s-ret', S.ret, 'Retention time (days)', '0 = set by your climate (' + CFG.climates.map(function (c) { return c.retention_days; }).join(' or ') + ' days). Longer in the cold, and at least 95 days for toilet waste', 5)
      + stepper('dd-s-water', S.water, 'Water per kg of dung', 'litres (1 is the usual 1:1 mix; the spreadsheet uses 0.66)', 0.05)
      + '<div class="dd-step"><div class="dd-step-l"><b>Bag diameter</b><small>Choose, or let the designer pick</small></div><select id="dd-s-dia" class="dd-select"><option value="0"' + (!S.dia ? ' selected' : '') + '>Pick for me</option>'
      + dias.map(function (d) { return '<option value="' + d + '"' + (S.dia === d ? ' selected' : '') + '>' + n2(d) + ' m</option>'; }).join('') + '</select></div>'
      + stepper('dd-s-pipe', S.pipe, 'Distance from the digester to the kitchen', 'metres of gas pipe')
      + '<div class="dd-step"><div class="dd-step-l"><b>Cover over the bag</b><small>Always cover the bag</small></div><select id="dd-s-roof" class="dd-select"><option value="pondliner"' + (S.roof !== 'iron' ? ' selected' : '') + '>Pond liner offcuts on an arch</option><option value="iron"' + (S.roof === 'iron' ? ' selected' : '') + '>Iron roof sheets</option></select></div></section>';
    root.innerHTML = '<div class="dd-tabs" role="tablist"><button type="button" role="tab" data-tab="design" class="on">🏠 Your design</button><button type="button" role="tab" data-tab="settings">⚙️ Settings</button><button type="button" role="tab" data-tab="prices">💲 Prices</button></div>'
      + '<div class="dd-grid"><div class="dd-form"><div data-pane="design">' + design + '</div><div data-pane="settings" hidden>' + settings + '</div><div data-pane="prices" hidden id="dd-prices"></div></div>'
      + '<div class="dd-results" id="dd-results" aria-live="polite"></div></div><div id="dd-site" class="dd-site"></div>';
    drawPrices();
    showTab(TAB);
    if (root._ddBound) return;
    root._ddBound = true;
    root.addEventListener('input', onInput);
    root.addEventListener('change', onInput);
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-tab]');
      if (t) { e.preventDefault(); showTab(t.getAttribute('data-tab')); }
      var b = e.target.closest('[data-step]');
      if (b) { var el = document.getElementById(b.getAttribute('data-step')); el.value = Math.max(0, Math.round(((parseFloat(el.value) || 0) + (+b.getAttribute('data-d'))) * 100) / 100); onInput(); }
      var q = e.target.closest('[data-quick]');
      if (q) { var dq = DD.defaults(CFG); dq.feeds.cowCount = +q.getAttribute('data-quick'); INP = dq; drawForm(); update(); return; }
      if (e.target.closest('#dd-reset-dung')) { var dc = CFG.dung_collection; document.getElementById('dd-s-dung').value = dc.dung_per_cow_kg; document.getElementById('dd-s-hours').value = dc.hours_penned; document.getElementById('dd-s-collect').value = dc.share_collected; onInput(); }
      if (e.target.closest('#dd-share')) share();
      if (e.target.closest('#dd-print')) printSite();
      if (e.target.closest('#dd-svg')) downloadSvg();
      if (e.target.closest('#dd-p-save')) savePrices();
      if (e.target.closest('#dd-p-new')) { PL = { id: '', name: '', currency: '', per_usd: '', date: '', items: {} }; drawPrices(); update(); }
    });
  }
  function showTab(tab) {
    TAB = tab;
    root.querySelectorAll('.dd-tabs [data-tab]').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-tab') === tab); });
    root.querySelectorAll('[data-pane]').forEach(function (p) { p.hidden = p.getAttribute('data-pane') !== tab; });
  }

  function val(id) { var el = document.getElementById(id); return el ? Math.max(0, parseFloat(el.value) || 0) : 0; }
  function onInput(e) {
    if (e && e.target && e.target.closest && e.target.closest('#dd-prices')) { pricesInput(e); return; }
    INP.feeds.cowCount = val('dd-cows');
    CFG.feeds.forEach(function (f) { INP.feeds[f.id] = val('dd-f-' + f.id); });
    INP.people = Math.round(val('dd-people'));
    root.querySelectorAll('[data-app]').forEach(function (el) { INP.apps[el.getAttribute('data-app')][el.getAttribute('data-k')] = Math.max(0, parseFloat(el.value) || 0); });
    var cl = root.querySelector('input[name="dd-cl"]:checked'); if (cl) INP.climate = cl.value;
    var S = INP.set;
    S.dung = val('dd-s-dung'); S.hours = Math.min(24, val('dd-s-hours')); S.collect = Math.min(100, val('dd-s-collect'));
    S.gas = val('dd-s-gas'); S.ret = Math.round(val('dd-s-ret')); S.water = val('dd-s-water'); S.dia = parseFloat(document.getElementById('dd-s-dia').value) || 0; S.pipe = val('dd-s-pipe');
    S.roof = document.getElementById('dd-s-roof').value;
    update();
  }

  // ── 💲 Prices: choose a price list, edit it, save it ──
  function drawPrices() {
    var el = document.getElementById('dd-prices'); if (!el) return;
    var opts = '<option value="default">' + esc(CFG.bag_prices.name) + ' (' + esc(CFG.bag_prices.prices_from) + ')</option>'
      + LISTS.approved.map(function (l) { return '<option value="a:' + esc(l.id) + '">✅ ' + esc(l.name) + (l.date ? ' (' + esc(l.date) + ')' : '') + '</option>'; }).join('')
      + LISTS.mine.map(function (l) { return '<option value="m:' + esc(l.id) + '">✏️ Mine: ' + esc(l.name) + (l.approved ? ' (approved)' : ' (waiting for approval)') + '</option>'; }).join('');
    var groups = {}, rows = '';
    CFG.bag_prices.items.forEach(function (it) { (groups[it.group] = groups[it.group] || []).push(it); });
    Object.keys(groups).forEach(function (g) {
      rows += '<tr class="dd-grp"><td colspan="3">' + esc(g) + '</td></tr>';
      groups[g].forEach(function (it) {
        var v = PL.items[it.id];
        rows += '<tr><td>' + esc(it.name) + '</td><td>per ' + esc(it.unit) + '</td><td><input type="number" min="0" step="any" inputmode="decimal" data-price="' + it.id + '" value="' + (v == null || v === '' ? '' : v) + '" placeholder="?"></td></tr>';
      });
    });
    var code = courseCode(), online = !!scriptUrl();
    el.innerHTML = '<section class="dd-card"><h3>💲 Prices for your area</h3>'
      + '<p class="dd-hint">Start from a price list, then change any price to what things cost where you are. The cost updates as you type.</p>'
      + '<label class="dd-lbl">Start from<select id="dd-p-list" class="dd-select dd-wide">' + opts + '</select></label>'
      + '<div class="dd-p-head"><label class="dd-lbl">Place<input id="dd-p-name" value="' + esc(PL.id === 'default' ? '' : PL.name) + '" placeholder="e.g. Kenya, Nakuru"></label>'
      + '<label class="dd-lbl">Currency<input id="dd-p-cur" value="' + esc(PL.currency) + '" placeholder="e.g. KSh"></label>'
      + '<label class="dd-lbl">Local money to $1<input id="dd-p-usd" type="number" min="0" step="any" value="' + esc(PL.per_usd) + '" placeholder="e.g. 129"></label>'
      + '<label class="dd-lbl">Prices from<input id="dd-p-date" value="' + esc(PL.id === 'default' ? '' : PL.date) + '" placeholder="e.g. Dec 2026"></label></div>'
      + '<table class="dd-table dd-ptable"><thead><tr><th>Item</th><th>Unit</th><th>Price</th></tr></thead><tbody>' + rows + '</tbody></table>'
      + '<button type="button" class="dd-reset" id="dd-p-new">Start a blank price list</button></section>'
      + '<section class="dd-card"><h3>💾 Save your prices</h3>'
      + (online
        ? '<p class="dd-hint">Saved price lists are kept with your <b>email address</b>, so you\'ll see them again whenever you log in, even with a new course code. <b>Only CREATIVenergie sees them</b> until they have checked them; then they\'re shared so everyone can choose your area.</p>'
          + '<label class="dd-lbl">Your course code<input id="dd-p-code" value="' + esc(code) + '" placeholder="BG-XXXX" autocomplete="off"></label>'
          + '<button type="button" class="dd-btn" id="dd-p-save">Save to my price lists</button>'
          + (code ? '' : '<p class="dd-small">No code? <a href="' + base.replace(/_static\/$/, '') + 'intro.html#reg-form">Sign up for the free course</a>: it\'s how we know which prices are yours.</p>')
        : '<p class="dd-hint">Your prices are kept on this device. (Saving to CREATIVenergie isn\'t available on this copy of the course.)</p>')
      + '<p id="dd-p-msg" class="dd-small"></p></section>';
    var sel = document.getElementById('dd-p-list');
    sel.value = PL.id === 'default' ? 'default' : (LISTS.mine.some(function (l) { return l.id === PL.id; }) ? 'm:' + PL.id : LISTS.approved.some(function (l) { return l.id === PL.id; }) ? 'a:' + PL.id : 'default');
    sel.addEventListener('change', function () {
      var v = sel.value;
      if (v === 'default') PL = DD.defaultPrices(CFG);
      else { var l = (v[0] === 'a' ? LISTS.approved : LISTS.mine).find(function (x) { return 'a:' + x.id === v || 'm:' + x.id === v; }); if (l) PL = JSON.parse(JSON.stringify(l)); if (v[0] === 'a') PL.id = ''; }
      store(LOCAL_KEY, JSON.stringify(PL)); drawPrices(); update();
    });
  }
  function pricesInput(e) {
    if (e.target.id === 'dd-p-list' || e.target.id === 'dd-p-code') return;
    if (PL.id === 'default') { PL = JSON.parse(JSON.stringify(PL)); PL.id = ''; PL.name = ''; PL.date = ''; }
    PL.name = document.getElementById('dd-p-name').value.trim();
    PL.currency = document.getElementById('dd-p-cur').value.trim();
    PL.per_usd = parseFloat(document.getElementById('dd-p-usd').value) || '';
    PL.date = document.getElementById('dd-p-date').value.trim();
    root.querySelectorAll('[data-price]').forEach(function (i) { var v = i.value.trim(); PL.items[i.getAttribute('data-price')] = v === '' ? '' : Math.max(0, parseFloat(v) || 0); });
    store(LOCAL_KEY, JSON.stringify(PL));
    update();
  }
  function api(params, cb) {
    var url = scriptUrl(); if (!url) { cb(null); return; }
    var q = Object.keys(params).map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&');
    fetch(url + '?' + q).then(function (r) { return r.json(); }).then(cb).catch(function () { cb(null); });
  }
  function loadLists() {
    api({ action: 'pricelists', code: courseCode() }, function (d) {
      if (!d || !d.success) return;
      LISTS.approved = d.approved || []; LISTS.mine = d.mine || [];
      drawPrices();
    });
  }
  function savePrices() {
    var msg = document.getElementById('dd-p-msg'), code = (document.getElementById('dd-p-code').value || '').trim().toUpperCase();
    if (!/^BG-[A-Z2-9]{4}$/.test(code)) { msg.textContent = 'Please enter your course code (it looks like BG-7X4K).'; return; }
    if (!PL.name || !PL.currency || !PL.per_usd) { msg.textContent = 'Please fill in the place, the currency and how much local money makes $1.'; return; }
    msg.textContent = '⏳ Saving…';
    var items = {}; Object.keys(PL.items).forEach(function (k) { if (PL.items[k] !== '' && PL.items[k] != null) items[k] = +PL.items[k]; });
    api({ action: 'pricesave', code: code, id: PL.id || '', name: PL.name, currency: PL.currency, per_usd: PL.per_usd, date: PL.date || '', items: JSON.stringify(items) }, function (d) {
      if (!d || !d.success) { msg.textContent = '❌ ' + ((d && d.error) || 'Couldn\'t save: please check your internet and try again.'); return; }
      store('biogas_course_code', code);
      PL.id = d.id; store(LOCAL_KEY, JSON.stringify(PL));
      msg.innerHTML = '✅ Saved to your price lists. CREATIVenergie will check it before it\'s shared with everyone.';
      loadLists();
    });
  }

  function share() {
    var url = location.href.split('#')[0] + '#d=' + encodeURIComponent(DD.encode(INP));
    try { history.replaceState(null, '', url); } catch (e) {}
    var msg = document.getElementById('dd-shared');
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { msg.textContent = '✅ Link copied. Anyone who opens it sees this design.'; }, function () { msg.textContent = url; });
    else msg.textContent = url;
  }

  function bar(use, avg, max) {
    var top = Math.max(use, max, 0.01), w = function (x) { return Math.min(100, x / top * 100).toFixed(1) + '%'; };
    return '<div class="dd-bars"><div class="dd-bar-row"><span>Gas made</span><div class="dd-bar"><div class="dd-bar-max" style="width:' + w(max) + '"></div><div class="dd-bar-avg" style="width:' + w(avg) + '"></div></div><b>' + n2(avg) + ' m³</b></div>'
      + '<div class="dd-bar-row"><span>Gas used</span><div class="dd-bar"><div class="dd-bar-use" style="width:' + w(use) + '"></div></div><b>' + n2(use) + ' m³</b></div></div>';
  }

  function sizesTable(g) {
    var rows = [['D', 'Bag diameter', g.D], ['L', 'Bag length (between the chambers)', g.L], ['PL', 'Pit length', g.pitL], ['HS', 'Pit depth (slurry height)', g.hs],
      ['IOD', 'Chamber inside width', g.IOD], ['Lio', 'Chamber inside length', g.Lio], ['Hi', 'Inlet chamber height', g.Hi], ['Ho', 'Outlet chamber height', g.Ho],
      ['AL', 'Arch length', g.archL], ['AD', 'Arch diameter', g.archD], ['', 'Pond liner to cut', null, n2(g.Lt) + ' × ' + n2(g.Wt) + ' m']];
    return '<table class="dd-table dd-sizes"><tbody>' + rows.map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + (r[3] || n2(r[2]) + ' m') + '</td></tr>'; }).join('') + '</tbody></table>';
  }

  function costTable(m) {
    var g = null, h = '<table class="dd-table"><thead><tr><th>Item</th><th>Amount</th><th>Cost</th></tr></thead><tbody>';
    m.lines.forEach(function (l) {
      if (l.group !== g) { g = l.group; h += '<tr class="dd-grp"><td colspan="3">' + esc(g) + '</td></tr>'; }
      var c = l.cost === null ? '<span class="dd-np">price not set</span>' : l.cost ? (PL.per_usd ? usd(l.cost / PL.per_usd) + '<small>' + loc(l.cost) + '</small>' : loc(l.cost)) : '—';
      h += '<tr><td>' + esc(l.item) + '</td><td>' + esc(l.qty) + '</td><td>' + c + '</td></tr>';
    });
    return h + '</tbody><tfoot><tr><td colspan="2">Estimated total</td><td>' + (m.usd != null ? usd(m.usd) + '<small>' + loc(m.total) + '</small>' : loc(m.total)) + '</td></tr></tfoot></table>';
  }

  function guideHtml(r) {
    return DD.guide(CFG, r, INP.set).map(function (s, i) { return '<div class="dd-g-step"><h5><span>' + (i + 1) + '</span>' + esc(s.t) + '</h5>' + s.b + '</div>'; }).join('');
  }

  function update() {
    var r = DD.calc(CFG, INP, PL), el = document.getElementById('dd-results'), h = '', S = INP.set;
    LAST = r;
    document.getElementById('dd-percow').innerHTML = n1(r.perCow) + ' kg of dung each a day · <a href="#" data-tab="settings">change</a>';
    document.getElementById('dd-percow2').innerHTML = '= <b>' + n1(r.perCow) + ' kg</b> of dung per cow per day <small>(' + n1(S.dung) + ' kg × ' + n1(S.hours) + ' h ÷ 24 × ' + n1(S.collect) + '%)</small>';
    try { history.replaceState(null, '', location.href.split('#')[0] + '#d=' + encodeURIComponent(DD.encode(INP))); } catch (e) {}
    if (!r.totalKg) { el.innerHTML = '<div class="dd-card dd-empty">👈 Tell us how many cows you have (or other waste) and your design appears here.</div>'; return; }
    var g = r.g, m = r.m;
    var bal = { ok: ['✅', 'Enough gas', 'Your digester should make enough gas for everything you listed, with ' + n2(r.gasAvg - r.use) + ' m³ to spare each day.'],
      tight: ['⚠️', 'Only just enough', 'On a good day you\'ll have enough, but on an average day you\'ll be ' + n2(r.use - r.gasAvg) + ' m³ short. Cut cooking time a little, or add about ' + r.extraCows + ' more ' + (r.extraCows > 1 ? 'cows\'' : 'cow\'s') + ' dung.'],
      short: ['❌', 'Not enough gas', 'You\'d need ' + n2(r.use - r.gasAvg) + ' m³ more gas a day. That\'s about ' + r.extraCows + ' more ' + (r.extraCows > 1 ? 'cows\'' : 'cow\'s') + ' dung, or less time on the stove.'],
      nouse: ['ℹ️', 'Add your appliances', 'Tell us what will use the gas to check you\'ll have enough.'] }[r.balance];
    h += '<div class="dd-card dd-hero"><div><small>Your bag digester</small><b>' + n1(g.Vt) + ' m³</b><span>' + n2(g.D) + ' m across × ' + n2(g.L) + ' m long</span></div>'
      + '<div><small>Biogas every day</small><b>' + n2(r.gasAvg) + ' m³</b><span>' + (r.gasMax > r.gasAvg + 0.005 ? 'up to ' + n2(r.gasMax) + ' m³ on good days' : 'about ' + n1(r.gasAvg / 0.33) + ' hours on a small stove') + '</span></div>'
      + '<div class="dd-hero-cost"><small>Estimated cost</small><b>' + (m.usd != null ? usd(m.usd) : loc(m.total)) + '</b><span>' + (m.usd != null ? loc(m.total) + ', ' : '') + 'plus a stove</span></div></div>';
    h += '<div class="dd-actions dd-actions-top"><button type="button" id="dd-print">📄 Download site drawings and build guide (PDF)</button></div>';
    if (!g.ok || r.tooLong) h += '<div class="dd-card dd-warn"><h4>⚠️ Check this design</h4><p>' + (!g.fitsRoll ? 'This bag is too wide to cut from a ' + CFG.bag_design.roll_width_m + ' m roll. ' : '') + (g.head + g.hs > g.D ? 'The outlet would overflow before the bag holds a meal\'s gas: choose a <b>wider bag</b> in ⚙️ Settings. ' : '') + (r.tooLong ? 'The bag is very long for its width. For this much feed, consider <b>two digesters</b>, or ask CREATIVenergie.' : '') + '</p></div>';
    h += '<div class="dd-card dd-bal dd-bal-' + r.balance + '"><div class="dd-bal-h">' + bal[0] + ' <b>' + bal[1] + '</b></div>' + (r.use ? bar(r.use, r.gasAvg, r.gasMax) : '') + '<p>' + bal[2] + '</p></div>';
    var cnTxt = { ok: '✅ ' + n1(r.cn) + ': just right (20–30).', low: '⚠️ ' + n1(r.cn) + ': too low (aim for 20–30). Too much nitrogen: add some crop or kitchen waste.', high: '⚠️ ' + n1(r.cn) + ': too high (aim for 20–30). Too much carbon: add more dung.' }[r.cnStatus];
    h += '<div class="dd-card"><h4>🪣 Feeding it every day</h4><p>Mix <b>' + n1(r.totalKg) + ' kg</b> of feed with <b>' + n1(r.waterL) + ' litres</b> of water (about ' + n1(r.totalKg / r.bucket) + ' buckets of feed).</p>'
      + '<ul class="dd-list">' + r.feeds.map(function (f) { return '<li>' + esc(f.name) + ': ' + n1(f.kg) + ' kg → ' + n2(f.gas) + ' m³ gas' + (f.estimate ? ' <small>(estimated figure)</small>' : '') + '</li>'; }).join('') + '</ul>'
      + '<p class="dd-small">Carbon-to-nitrogen ratio ' + cnTxt + ' Slurry stays about ' + r.retention + ' days' + (r.retentionWhy ? ' (' + esc(r.retentionWhy.toLowerCase()) + ' needs at least ' + r.retention + ' days, so the bag is bigger)' : '') + '.</p></div>';
    if (r.notForFood) h += '<div class="dd-card dd-warn"><h4>🚫 Don\'t use this slurry on food crops</h4><p>Your digester takes ' + esc(r.notForFood.join(' and ').toLowerCase()) + '. The slurry from these can carry germs that make people ill, so <b>don\'t put it on vegetables, fruit or other food crops</b>, or on fodder for animals. Use it on trees, hedges or non-food plants instead, and follow your local health rules.</p></div>';
    h += '<div class="dd-card"><h4>📐 Sizes</h4>' + sizesTable(g) + '<p class="dd-small">The chambers can push back about ' + n2(g.stored) + ' m³ of gas; the outlet stands ' + n2(g.aboveGround) + ' m above the ground.</p></div>';
    h += '<div class="dd-card"><h4>📏 Drawings</h4>' + DR.long(g) + DR.cross(g) + DR.plan(g) + DR.sheet(g, CFG.bag_design.roll_width_m) + '<div class="dd-2col">' + DR.chamber(g, 'inlet') + DR.chamber(g, 'outlet') + '</div></div>';
    h += '<details class="dd-card dd-guide"><summary><h4>🔨 Step-by-step build guide (' + DD.guide(CFG, r, S).length + ' steps, with your measurements)</h4></summary>' + guideHtml(r) + '</details>';
    h += '<div class="dd-card"><h4>🧱 What you\'ll need, and the cost</h4>' + costTable(m)
      + '<p class="dd-small">' + (m.stove ? 'Plus a gas stove (' + (PL.per_usd ? usd(m.stove / PL.per_usd) + ', ' : '') + loc(m.stove) + '). ' : '') + 'Prices: ' + esc(PL.name || 'your own') + (PL.date ? ', ' + esc(PL.date) : '') + (PL.per_usd ? ', at ' + esc(PL.currency) + ' ' + n1(PL.per_usd) + ' to $1' : '') + '. Change them in 💲 Prices. ' + (m.unpriced ? m.unpriced + ' item' + (m.unpriced > 1 ? 's have' : ' has') + ' no price. ' : '') + 'Treat this as a rough guide, not a quote.</p></div>';
    h += '<div class="dd-actions"><button type="button" id="dd-print2" onclick="document.getElementById(\'dd-print\').click()">📄 Download PDF</button><button type="button" id="dd-svg">⬇️ Drawings as a picture (SVG)</button><button type="button" id="dd-share">🔗 Copy a link to this design</button></div><p id="dd-shared" class="dd-small"></p>';
    el.innerHTML = h;
  }

  // the printable site pack: drawings, sizes, the build guide and the materials, to take to site
  function siteSheet() {
    var r = LAST, g = r.g, m = r.m, d = new Date();
    return '<div class="dd-site-head"><div><b>CREATIVenergie Expanding Bag Digester: site pack</b><br>' + n1(INP.feeds.cowCount) + ' cows · ' + n1(r.totalKg) + ' kg of feed a day · ' + n1(g.Vt) + ' m³ · ' + n2(r.gasAvg) + ' m³ of gas a day</div><div>' + d.toLocaleDateString() + '</div></div>'
      + '<h3>Sizes</h3>' + sizesTable(g)
      + '<h3>Drawings</h3><div class="dd-site-grid">' + DR.long(g) + DR.cross(g) + DR.plan(g) + DR.sheet(g, CFG.bag_design.roll_width_m) + DR.chamber(g, 'inlet') + DR.chamber(g, 'outlet') + '</div>'
      + '<h3 class="dd-pb">Step-by-step build guide</h3>' + guideHtml(r)
      + '<h3 class="dd-pb">Materials and cost</h3>' + costTable(m)
      + '<p class="dd-small">Made with the CREATIVenergie Digester Designer (learn.creativenergie.co.uk), based on CREATIVenergie\'s "Biogas Plant Quantities Plastic Bag Expansion Displacement" spreadsheet (Rev12). Drawings are not to scale: build to the measurements. Check every measurement on site before you dig or build. Always cover the digester, and fence it.</p>';
  }
  function printSite() {
    var el = document.getElementById('dd-site'); el.innerHTML = siteSheet();
    var t = document.title; document.title = 'Biogas digester site pack ' + n1(LAST.g.Vt) + ' m3';
    document.documentElement.classList.add('dd-printing');
    var done = function () { document.documentElement.classList.remove('dd-printing'); document.title = t; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  }
  function downloadSvg() {
    var g = LAST.g, roll = CFG.bag_design.roll_width_m;
    var parts = [[DR.long(g), 0, 0, 640, 300], [DR.cross(g), 0, 310, 320, 300], [DR.plan(g), 330, 310, 640, 230],
      [DR.sheet(g, roll), 0, 620, 640, 260], [DR.chamber(g, 'inlet'), 0, 890, 320, 240], [DR.chamber(g, 'outlet'), 330, 890, 320, 240]];
    var W = 980, H = 1140;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '"><rect width="' + W + '" height="' + H + '" fill="#fff"/>'
      + parts.map(function (p) { return p[0].replace('<svg ', '<svg x="' + p[1] + '" y="' + p[2] + '" width="' + p[3] + '" height="' + p[4] + '" '); }).join('') + '</svg>';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' }));
    a.download = 'biogas-digester-drawings-' + n1(g.Vt) + 'm3.svg';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
})();
