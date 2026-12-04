/* ═══════════════════════════════════════════════════════════════════════════
   Biogas Digester Designer — CREATIVenergie
   Reads its numbers from digester-config.yml (editable) and
   digester-build-quantities.yml (generated from the plant spreadsheet).
   Put <div id="dd-app"></div> on a page and load js-yaml + this file.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  // ─────────────────────────── the calculation engine ───────────────────────────
  // Pure functions, no page access, so they can be tested on their own.
  var DD = {};

  DD.defaults = function (cfg) {
    var feeds = {}, apps = {};
    cfg.feeds.forEach(function (f) { feeds[f.id] = 0; });
    cfg.appliances.forEach(function (a) { apps[a.id] = { n: a.default_count || 0, h: a.default_hours || 0 }; });
    feeds.cowCount = 3;
    return { feeds: feeds, apps: apps, people: 5, climate: cfg.climates[0].id, country: cfg.countries[0].id };
  };

  DD.calc = function (cfg, build, inp) {
    var r = { feeds: [], totalKg: 0, gasAvg: 0, gasMax: 0, cnSum: 0, use: 0, stoves: 0, lamps: 0, uses: [] };
    var climate = cfg.climates.find(function (c) { return c.id === inp.climate; }) || cfg.climates[0];
    var retention = climate.retention_days, retentionWhy = '';
    cfg.feeds.forEach(function (f) {
      var kg = f.animal ? (inp.feeds.cowCount || 0) * (f.per_animal_kg || 0) + (inp.feeds[f.id] || 0) : (inp.feeds[f.id] || 0);
      kg = Math.max(0, +kg || 0);
      if (!kg) return;
      r.feeds.push({ id: f.id, name: f.name, kg: kg, gas: kg * f.gas_avg, estimate: !!f.estimate });
      if (f.not_for_food_crops) (r.notForFood = r.notForFood || []).push(f.name);
      r.totalKg += kg; r.gasAvg += kg * f.gas_avg; r.gasMax += kg * f.gas_max; r.cnSum += kg * f.cn;
      if (f.min_retention_days && f.min_retention_days > retention) { retention = f.min_retention_days; retentionWhy = f.name; }
    });
    r.cn = r.totalKg ? r.cnSum / r.totalKg : null;
    r.cnStatus = r.cn === null ? null : r.cn > 30 ? 'high' : r.cn < 20 ? 'low' : 'ok';
    r.waterL = r.totalKg;                       // mixed 1:1 with water
    r.bucket = cfg.course.bucket_litres || 20;
    cfg.appliances.forEach(function (a) {
      var s = inp.apps[a.id] || { n: 0, h: 0 }, n = Math.max(0, +s.n || 0), h = Math.max(0, +s.h || 0);
      if (!n) return;
      var m3 = n * h * a.m3_per_hour;
      r.use += m3; r.uses.push({ name: a.name, n: n, h: h, m3: m3 });
      if (a.counts_as === 'stove') r.stoves += n;
      if (a.counts_as === 'lamp') r.lamps += n;
    });
    r.climate = climate; r.retention = retention; r.retentionWhy = retentionWhy;
    // the gas balance
    if (!r.use) r.balance = 'nouse';
    else if (r.use <= r.gasAvg) r.balance = 'ok';
    else if (r.use <= r.gasMax) r.balance = 'tight';
    else r.balance = 'short';
    var cow = cfg.feeds.find(function (f) { return f.id === 'cow'; });
    r.extraCows = r.use > r.gasAvg && cow ? Math.ceil((r.use - r.gasAvg) / (cow.gas_avg * cow.per_animal_kg)) : 0;
    // the size: compare the feed (allowing for climate and long-retention feeds) with the standard chart
    r.sizeFeed = r.totalKg * climate.size_factor * (retention / climate.retention_days);
    var std = cfg.standard_sizes.find(function (s) { return s.dung_kg >= r.sizeFeed - 1e-9; });
    if (!r.totalKg) r.size = null;
    else if (std) {
      r.size = { m3: std.m3, standard: std };
      r.build = (build.sizes || []).find(function (b) { return b.m3 === std.m3; }) || null;
    } else {
      // bigger than the chart: same allowance as the chart (m³ per kg of daily feed)
      var last = cfg.standard_sizes[cfg.standard_sizes.length - 1];
      var v = r.sizeFeed * last.m3 / last.dung_kg, vs = Math.max(0.1, v - r.gasAvg), d = cfg.custom_design.depth_to_diameter;
      var H = Math.pow(vs / (Math.PI / 4 * d * d), 1 / 3);
      r.size = { m3: Math.ceil(v), custom: true, H: H, D: d * H };
    }
    // costs for the chosen country
    var country = cfg.countries.find(function (c) { return c.id === inp.country; }) || cfg.countries[0];
    r.country = country;
    if (r.build) {
      r.lines = r.build.materials.map(function (m) {
        var qty = m.quantity;
        if (m.item === 'Stoves' && r.stoves) qty = r.stoves;
        if (m.item === 'Lamps') qty = r.lamps;
        var p = (country.materials || {})[m.item], line = { item: m.item, qty: qty, unit: m.unit, cost: null };
        if (p && p.price && qty > 0) { line.packs = Math.ceil(qty / (p.pack || 1) - 1e-9); line.pack = p.pack || 1; line.cost = line.packs * p.price; }
        return line;
      }).filter(function (l) { return l.qty > 0; });
      var lab = r.build.labour_days, lp = country.labour_per_day || {};
      r.labour = [
        { item: 'Skilled builder', days: lab.skilled, cost: lp.skilled ? lab.skilled * lp.skilled : null },
        { item: 'Labourer', days: lab.labourer, cost: lp.labourer ? lab.labourer * lp.labourer : null }];
      r.materialCost = r.lines.reduce(function (a, l) { return a + (l.cost || 0); }, 0);
      r.labourCost = r.labour.reduce(function (a, l) { return a + (l.cost || 0); }, 0);
      r.total = r.materialCost + r.labourCost;
      r.unpriced = r.lines.filter(function (l) { return l.cost === null && l.unit !== 'l'; }).length;
      r.gbp = country.per_gbp ? r.total / country.per_gbp : null;
    }
    return r;
  };

  // share a design in the link: #d=...
  DD.encode = function (inp) {
    var a = [];
    Object.keys(inp.feeds).forEach(function (k) { if (inp.feeds[k]) a.push('f.' + k + '=' + inp.feeds[k]); });
    Object.keys(inp.apps).forEach(function (k) { var s = inp.apps[k]; if (s.n) a.push('a.' + k + '=' + s.n + 'x' + s.h); });
    a.push('p=' + inp.people, 'c=' + inp.climate, 'k=' + inp.country);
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
      else if (k === 'p') inp.people = Math.max(0, parseInt(v, 10) || 0);
      else if (k === 'c' && cfg.climates.some(function (c) { return c.id === v; })) inp.climate = v;
      else if (k === 'k' && cfg.countries.some(function (c) { return c.id === v; })) inp.country = v;
    });
    return inp;
  };
  window.DigesterDesigner = DD;

  // ─────────────────────────────── the page ───────────────────────────────
  var root = document.getElementById('dd-app');
  if (!root) return;
  var here = (document.currentScript && document.currentScript.src) || '';
  var base = here ? here.slice(0, here.lastIndexOf('/') + 1) : '../_static/';
  var CFG, BUILD, INP;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n1(x) { return (Math.round(x * 10) / 10).toLocaleString(); }
  function n2(x) { return (Math.round(x * 100) / 100).toLocaleString(); }
  function money(x, cur) { return cur + ' ' + Math.round(x).toLocaleString(); }

  root.innerHTML = '<div class="dd-loading">Loading the designer…</div>';
  function load(name) {
    return fetch(base + name, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(name + ': ' + r.status); return r.text(); })
      .then(function (t) { return window.jsyaml.load(t); });
  }
  Promise.all([load('digester-config.yml'), load('digester-build-quantities.yml')]).then(function (res) {
    CFG = res[0]; BUILD = res[1];
    INP = DD.decode(CFG, (location.hash.match(/[#&]d=([^]*)$/) || [])[1] ? decodeURIComponent(location.hash.split('d=')[1]) : '');
    drawForm(); update();
  }).catch(function (e) {
    root.innerHTML = '<div class="dd-error">Sorry, the designer could not load its settings (' + esc(e.message) + ').</div>';
  });

  function stepper(id, val, label, sub) {
    return '<div class="dd-step"><div class="dd-step-l"><b>' + label + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>'
      + '<div class="dd-step-c"><button type="button" data-step="' + id + '" data-d="-1" aria-label="Less">−</button>'
      + '<input type="number" min="0" step="any" inputmode="decimal" id="' + id + '" value="' + val + '" aria-label="' + esc(label) + '">'
      + '<button type="button" data-step="' + id + '" data-d="1" aria-label="More">+</button></div></div>';
  }

  function drawForm() {
    var cow = CFG.feeds.find(function (f) { return f.id === 'cow'; });
    var feeds = stepper('dd-cows', INP.feeds.cowCount, '🐄 Cows', 'Each gives about ' + cow.per_animal_kg + ' kg of dung a day');
    var more = CFG.feeds.map(function (f) {
      return stepper('dd-f-' + f.id, INP.feeds[f.id], f.name, 'kg a day' + (f.id === 'cow' ? ' (on top of your cows)' : ''));
    }).join('');
    var apps = CFG.appliances.map(function (a) {
      var s = INP.apps[a.id];
      return '<div class="dd-app-row"><span>' + esc(a.name) + '</span>'
        + '<label>How many <input type="number" min="0" step="1" data-app="' + a.id + '" data-k="n" value="' + s.n + '"></label>'
        + '<label>Hours a day <input type="number" min="0" max="24" step="0.5" data-app="' + a.id + '" data-k="h" value="' + s.h + '"></label></div>';
    });
    var main = apps.slice(0, 2).join(''), rest = apps.slice(2).join('');
    root.innerHTML =
      '<div class="dd-grid"><div class="dd-form">'
      + '<section class="dd-card"><h3><span class="dd-num">1</span> Your animals and waste</h3>' + feeds
      + '<details class="dd-more"><summary>Other animals and waste (kg a day)</summary><p class="dd-hint">A ' + CFG.course.bucket_litres + '-litre bucket of dung weighs about ' + CFG.course.bucket_litres + ' kg.</p>' + more + '</details></section>'
      + '<section class="dd-card"><h3><span class="dd-num">2</span> Your cooking and gas needs</h3>'
      + stepper('dd-people', INP.people, '👪 People in the household', '')
      + '<p class="dd-hint">What will use the gas each day?</p>' + main
      + '<details class="dd-more"><summary>Lamps, fridges, engines and more</summary>' + rest + '</details></section>'
      + '<section class="dd-card"><h3><span class="dd-num">3</span> Your climate</h3><div class="dd-choices">'
      + CFG.climates.map(function (c) { return '<label class="dd-choice"><input type="radio" name="dd-cl" value="' + c.id + '"' + (INP.climate === c.id ? ' checked' : '') + '><span><b>' + esc(c.name) + '</b><small>Slurry stays ' + c.retention_days + ' days</small></span></label>'; }).join('')
      + '</div></section>'
      + '<section class="dd-card"><h3><span class="dd-num">4</span> Country, for costs</h3><select id="dd-country" aria-label="Country">'
      + CFG.countries.map(function (c) { return '<option value="' + c.id + '"' + (INP.country === c.id ? ' selected' : '') + '>' + esc(c.name) + ' (' + esc(c.currency) + ', prices from ' + esc(c.prices_from) + ')</option>'; }).join('')
      + '</select></section>'
      + '</div><div class="dd-results" id="dd-results" aria-live="polite"></div></div>';
    root.addEventListener('input', onInput);
    root.addEventListener('change', onInput);
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-step]');
      if (b) { var el = document.getElementById(b.getAttribute('data-step')); el.value = Math.max(0, (parseFloat(el.value) || 0) + (+b.getAttribute('data-d'))); onInput(); }
      if (e.target.closest('#dd-share')) share();
      if (e.target.closest('#dd-print')) window.print();
    });
  }

  function onInput() {
    INP.feeds.cowCount = Math.max(0, parseFloat(document.getElementById('dd-cows').value) || 0);
    CFG.feeds.forEach(function (f) { INP.feeds[f.id] = Math.max(0, parseFloat(document.getElementById('dd-f-' + f.id).value) || 0); });
    INP.people = Math.max(0, parseInt(document.getElementById('dd-people').value, 10) || 0);
    root.querySelectorAll('[data-app]').forEach(function (el) { INP.apps[el.getAttribute('data-app')][el.getAttribute('data-k')] = Math.max(0, parseFloat(el.value) || 0); });
    var cl = root.querySelector('input[name="dd-cl"]:checked'); if (cl) INP.climate = cl.value;
    INP.country = document.getElementById('dd-country').value;
    update();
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

  function dimensionSVG(d) {
    var dia = 2 * d['Round wall radius'], depth = d['Depth of digester'], top = d['Floor of digester – top of dome'];
    var L = d['Outlet Length (inside dim) (for 2m3 dia)'], W = d['Outlet Width (inside dim) (for 2m3 dia)'];
    return '<svg viewBox="0 0 340 190" class="dd-svg" role="img" aria-label="Cross-section of a fixed dome digester">'
      + '<rect x="0" y="40" width="340" height="150" fill="#d7ccc8"/><line x1="0" y1="40" x2="340" y2="40" stroke="#6d4c41" stroke-width="2"/>'
      + '<path d="M80 170 L80 110 Q150 20 220 110 L220 170 Z" fill="#a5d6a7" stroke="#3e2723" stroke-width="2.5"/>'
      + '<path d="M80 110 Q150 20 220 110" fill="#fff9c4" stroke="none"/><path d="M80 110 Q150 20 220 110" fill="none" stroke="#3e2723" stroke-width="2.5"/>'
      + '<text x="150" y="85" text-anchor="middle" font-size="11" fill="#5d4037">gas</text><text x="150" y="145" text-anchor="middle" font-size="11" fill="#1b5e20">slurry</text>'
      + '<path d="M40 40 L40 60 L82 150" fill="none" stroke="#795548" stroke-width="6"/><text x="30" y="32" font-size="10" fill="#4e342e">inlet</text>'
      + '<rect x="245" y="45" width="70" height="45" fill="#c8e6c9" stroke="#3e2723" stroke-width="2"/><path d="M218 150 L250 90" stroke="#795548" stroke-width="6"/><text x="280" y="32" text-anchor="middle" font-size="10" fill="#4e342e">outlet tank</text>'
      + '<line x1="80" y1="182" x2="220" y2="182" stroke="#1565c0" stroke-width="1.5" marker-start="url(#dda)" marker-end="url(#dda)"/><text x="150" y="179" text-anchor="middle" font-size="11" font-weight="700" fill="#1565c0">' + n2(dia) + ' m wide</text>'
      + '<line x1="66" y1="40" x2="66" y2="170" stroke="#1565c0" stroke-width="1.5" marker-start="url(#dda)" marker-end="url(#dda)"/><text x="62" y="108" text-anchor="end" font-size="11" font-weight="700" fill="#1565c0">' + n2(depth) + ' m</text>'
      + '<line x1="232" y1="60" x2="232" y2="170" stroke="#6a1b9a" stroke-width="1.5" marker-start="url(#dda)" marker-end="url(#dda)"/><text x="236" y="125" font-size="10" font-weight="700" fill="#6a1b9a">' + n2(top) + ' m</text>'
      + '<text x="280" y="105" text-anchor="middle" font-size="10" font-weight="700" fill="#1565c0">' + n2(L) + ' × ' + n2(W) + ' m</text>'
      + '<defs><marker id="dda" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse"><path d="M0 0 L6 3 L0 6 Z" fill="#1565c0"/></marker></defs></svg>';
  }

  function update() {
    var r = DD.calc(CFG, BUILD, INP), el = document.getElementById('dd-results'), cur = r.country.currency, h = '';
    try { history.replaceState(null, '', location.href.split('#')[0] + '#d=' + encodeURIComponent(DD.encode(INP))); } catch (e) {}
    if (!r.totalKg) { el.innerHTML = '<div class="dd-card dd-empty">👈 Tell us how many cows you have (or other waste) and your design appears here.</div>'; return; }
    var bal = { ok: ['✅', 'Enough gas', 'Your digester should make enough gas for everything you listed, with ' + n2(r.gasAvg - r.use) + ' m³ to spare each day.'],
      tight: ['⚠️', 'Only just enough', 'On a good day you\'ll have enough, but on an average day you\'ll be ' + n2(r.use - r.gasAvg) + ' m³ short. Cut cooking time a little, or add about ' + r.extraCows + ' more ' + (r.extraCows > 1 ? 'cows\'' : 'cow\'s') + ' dung.'],
      short: ['❌', 'Not enough gas', 'You\'d need ' + n2(r.use - r.gasAvg) + ' m³ more gas a day. That\'s about ' + r.extraCows + ' more ' + (r.extraCows > 1 ? 'cows\'' : 'cow\'s') + ' dung, or less time on the stove.'],
      nouse: ['ℹ️', 'Add your appliances', 'Tell us what will use the gas to check you\'ll have enough.'] }[r.balance];
    // headline
    h += '<div class="dd-card dd-hero"><div class="dd-hero-size"><small>Your digester</small><b>' + (r.size.custom ? '≈ ' + r.size.m3 : r.size.m3) + ' m³</b><span>' + (r.size.custom ? 'custom fixed dome' : 'standard fixed dome') + '</span></div>'
      + '<div class="dd-hero-gas"><small>Biogas every day</small><b>' + n2(r.gasAvg) + ' m³</b><span>up to ' + n2(r.gasMax) + ' m³ on good days</span></div></div>';
    h += '<div class="dd-card dd-bal dd-bal-' + r.balance + '"><div class="dd-bal-h">' + bal[0] + ' <b>' + bal[1] + '</b></div>' + (r.use ? bar(r.use, r.gasAvg, r.gasMax) : '') + '<p>' + bal[2] + '</p></div>';
    // feeding
    var cnTxt = { ok: '✅ ' + n1(r.cn) + ': just right (20–30).', low: '⚠️ ' + n1(r.cn) + ': too low (aim for 20–30). Too much nitrogen: add some crop or kitchen waste.', high: '⚠️ ' + n1(r.cn) + ': too high (aim for 20–30). Too much carbon: add more dung.' }[r.cnStatus];
    h += '<div class="dd-card"><h4>🪣 Feeding it every day</h4><p>Mix <b>' + n1(r.totalKg) + ' kg</b> of feed with <b>' + n1(r.waterL) + ' litres</b> of water (about ' + n1(r.totalKg / r.bucket) + ' buckets of each).</p>'
      + '<ul class="dd-list">' + r.feeds.map(function (f) { return '<li>' + esc(f.name) + ': ' + n1(f.kg) + ' kg → ' + n2(f.gas) + ' m³ gas' + (f.estimate ? ' <small>(estimated figure)</small>' : '') + '</li>'; }).join('') + '</ul>'
      + '<p class="dd-small">Carbon-to-nitrogen ratio ' + cnTxt + ' Slurry stays about ' + r.retention + ' days' + (r.retentionWhy ? ' (' + esc(r.retentionWhy.toLowerCase()) + ' needs at least ' + r.retention + ' days, so the plant is bigger)' : '') + '.</p></div>';
    if (r.notForFood) h += '<div class="dd-card dd-warn"><h4>🚫 Don\'t use this slurry on food crops</h4><p>Your digester takes ' + esc(r.notForFood.join(' and ').toLowerCase()) + '. The slurry from these can carry germs that make people ill, so <b>don\'t put it on vegetables, fruit or other food crops</b>, or on fodder for animals. Use it on trees, hedges or non-food plants instead, and follow your local health rules.</p></div>';
    // size details
    if (r.size.custom) {
      h += '<div class="dd-card"><h4>📐 A custom size</h4><p>That\'s more feed than the largest standard plant (20 m³). A custom fixed dome of about <b>' + r.size.m3 + ' m³</b> would be roughly <b>' + n2(r.size.D) + ' m</b> across and <b>' + n2(r.size.H) + ' m</b> deep for the slurry. Ask CREATIVenergie or an engineer for a full design, or consider two smaller digesters.</p></div>';
    } else {
      var s = r.size.standard;
      h += '<div class="dd-card"><h4>📐 Your ' + s.m3 + ' m³ plant</h4><p class="dd-small">Built for up to <b>' + s.dung_kg + ' kg</b> of dung a day (about ' + s.cattle + ' cattle)' + (s.people ? ', cooking for ' + s.people + ' people' : '') + '.'
        + (s.people && INP.people > parseInt(String(s.people).split('–').pop(), 10) ? ' ⚠️ You have ' + INP.people + ' people: check the gas balance above.' : '') + '</p>'
        + (r.build ? dimensionSVG(r.build.dimensions_m) + '<p class="dd-small">Not to scale. Dome radius ' + n2(r.build.dimensions_m['Dome template radius']) + ' m · mark out a circle of radius ' + n2(r.build.dimensions_m['Digester Layout Radius']) + ' m · 2 compost pits of ' + n2(r.build.dimensions_m['length compost pit']) + ' × ' + n2(r.build.dimensions_m['Width compost pit']) + ' m.</p>' : '') + '</div>';
    }
    // build list and costs
    if (r.lines) {
      h += '<div class="dd-card"><h4>🧱 What you\'ll need to build it</h4><table class="dd-table"><thead><tr><th>Item</th><th>Amount</th><th>Cost (' + esc(cur) + ')</th></tr></thead><tbody>'
        + r.lines.map(function (l) {
          var amt = l.unit === 'no.' || l.unit === 'bags' ? Math.ceil(l.qty - 1e-9).toLocaleString() + (l.unit === 'bags' ? ' bags' : '') : n1(l.qty) + ' ' + (l.unit === 'm3' ? 'm³' : l.unit === 'l' ? (Math.round(l.qty * 10) === 10 ? 'litre' : 'litres') : l.unit);
          var buy = l.packs && l.pack !== 1 ? '<small>buy ' + l.packs + ' × ' + n2(l.pack) + (l.unit === 'm3' ? ' m³' : ' ' + l.unit) + '</small>' : '';
          return '<tr><td>' + esc(l.item) + '</td><td>' + amt + buy + '</td><td>' + (l.cost === null ? (l.unit === 'l' ? '—' : '<span class="dd-np">price not set</span>') : Math.round(l.cost).toLocaleString()) + '</td></tr>';
        }).join('')
        + r.labour.map(function (l) { return '<tr><td>' + l.item + '</td><td>' + n1(l.days) + ' days</td><td>' + (l.cost === null ? '<span class="dd-np">price not set</span>' : Math.round(l.cost).toLocaleString()) + '</td></tr>'; }).join('')
        + '</tbody><tfoot><tr><td colspan="2">Estimated total</td><td>' + money(r.total, cur) + (r.gbp ? '<small>≈ £' + Math.round(r.gbp).toLocaleString() + '</small>' : '') + '</td></tr></tfoot></table>'
        + '<p class="dd-small">⚠️ Prices for ' + esc(r.country.name) + ' are from ' + esc(r.country.prices_from) + ' and need updating' + (r.unpriced ? '; ' + r.unpriced + ' item' + (r.unpriced > 1 ? 's have' : ' has') + ' no price yet' : '') + '. Quantities come from CREATIVenergie\'s plant spreadsheet. Treat this as a rough guide, not a quote.</p></div>';
    }
    h += '<div class="dd-actions"><button type="button" id="dd-share">🔗 Copy a link to this design</button><button type="button" id="dd-print">🖨️ Print</button></div><p id="dd-shared" class="dd-small"></p>';
    el.innerHTML = h;
  }
})();
