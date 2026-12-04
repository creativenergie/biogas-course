/*
 * Biogas Training Course — offline support (service worker)
 *
 * Copied to the site root by html_extra_path (_config.yml), so it can look after every page.
 *  - Every page you open, and its pictures, is saved on the phone as you go.
 *  - "Save the whole course" (from _static/offline.js) saves every page and picture in one go.
 *  - With no internet, saved pages load from the phone. Pages are always fetched fresh when online.
 * YouTube videos, sign-up, quiz results and the game leaderboard still need the internet.
 *
 * Change VERSION to make every phone throw away its old saved copy.
 */
const VERSION = 'v1';
const CACHE = 'biogas-course-' + VERSION;
const SCOPE = self.registration.scope;                       // e.g. https://learn.creativenergie.co.uk/
const EXTRA_HOSTS = ['cdnjs.cloudflare.com'];                // js-yaml for the designer and sizing calculator
const NEVER = /script\.google(usercontent)?\.com|docs\.google\.com|youtube\.com|ytimg\.com|googlevideo\.com/;
// files the pages load from JavaScript, so they don't appear in any page's HTML
const ALWAYS = ['_static/digester-config.yml', '_static/digester-build-quantities.yml'];
const ASSET = /\.(css|js|png|jpe?g|gif|svg|webp|ico|woff2?|ttf|eot|yml|json|pdf)(\?|$)/i;

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(['intro.html']).catch(function () {}); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('biogas-course-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function ours(url) {
  return url.href.indexOf(SCOPE) === 0 || EXTRA_HOSTS.indexOf(url.hostname) >= 0;
}

function fromCache(req) {
  return caches.match(req).then(function (r) { return r || caches.match(req, { ignoreSearch: true }); });
}

function offlinePage() {
  return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Offline</title><body style="font-family:system-ui,sans-serif;padding:2rem;max-width:34rem;margin:auto;color:#263238">' +
    '<h1 style="color:#1b5e20">📴 You\'re offline</h1><p>This page hasn\'t been saved on this phone yet.</p>' +
    '<p>When you\'re online again, open the course and tap <b>📥 Use offline</b>, then <b>Save the whole course</b>, so every page works without internet.</p>' +
    '<p><a href="' + SCOPE + 'intro.html">Go to the course home page</a></p></body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (NEVER.test(url.hostname) || !ours(url)) return;

  // pages, scripts, styles and settings files: fresh from the internet when possible (and saved), otherwise the saved copy,
  // so course updates show straight away
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') >= 0 || /\.(js|css|yml|json)$/i.test(url.pathname)) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return res;
      }).catch(function () {
        return fromCache(req).then(function (r) { return r || offlinePage(); });
      })
    );
    return;
  }

  // pictures and fonts: the saved copy straight away, refreshed in the background
  e.respondWith(
    fromCache(req).then(function (hit) {
      const net = fetch(req).then(function (res) {
        if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});

// ── Save the whole course ──────────────────────────────────────────────────
// Reads the course menu from the home page, then saves each page and everything it uses.

function linksIn(html, base, re) {
  const out = []; let m;
  while ((m = re.exec(html))) {
    try {
      const u = new URL(m[1].replace(/&amp;/g, '&'), base);
      u.hash = '';
      if (u.href.indexOf(SCOPE) === 0 || EXTRA_HOSTS.indexOf(u.hostname) >= 0) out.push(u.href);
    } catch (err) { /* not a URL */ }
  }
  return out;
}

async function saveAll(client) {
  const cache = await caches.open(CACHE);
  const say = function (msg) { if (client) client.postMessage(Object.assign({ type: 'offline-progress' }, msg)); };
  try {
    const home = SCOPE + 'intro.html';
    const homeHtml = await (await fetch(home, { cache: 'no-cache' })).text();
    const pages = Array.from(new Set([home].concat(linksIn(homeHtml, home, /href="([^"#]+\.html)[^"]*"/g))));
    const assets = new Set(ALWAYS.map(function (f) { return SCOPE + f; }));
    let done = 0, bytes = 0;
    const total = function () { return pages.length + assets.size; };

    for (const p of pages) {
      try {
        const res = await fetch(p, { cache: 'no-cache' });
        if (res.ok) {
          const html = await res.clone().text(); bytes += html.length;
          await cache.put(p, res);
          linksIn(html, p, /(?:src|href)="([^"]+)"/g).forEach(function (a) { if (ASSET.test(a)) assets.add(a); });
        }
      } catch (err) { /* skip this page */ }
      done++; say({ done: done, total: total(), bytes: bytes });
    }

    const list = Array.from(assets);
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      try {
        if (!(await cache.match(a))) {
          const res = await fetch(a, { mode: EXTRA_HOSTS.some(function (h) { return a.indexOf(h) >= 0; }) ? 'cors' : 'same-origin' });
          if (res.ok) {
            const buf = await res.clone().arrayBuffer(); bytes += buf.byteLength;
            // fonts and images named inside style sheets
            if (/\.css(\?|$)/i.test(a)) {
              const css = new TextDecoder().decode(buf);
              linksIn(css, a, /url\(\s*['"]?([^'")]+)['"]?\s*\)/g).forEach(function (f) { if (!assets.has(f) && ASSET.test(f)) { assets.add(f); list.push(f); } });
            }
            await cache.put(a, res);
          }
        }
      } catch (err) { /* skip this file */ }
      done++; say({ done: done, total: pages.length + list.length, bytes: bytes });
    }
    say({ finished: true, done: done, total: done, bytes: bytes, pages: pages.length });
  } catch (err) {
    say({ failed: true, error: String(err && err.message || err) });
  }
}

self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'save-all') e.waitUntil(saveAll(e.source));
});
