/*
 * Biogas Training Course — "Use offline" button
 * Registers the service worker (sw.js, at the site root) and lets learners save the whole course
 * on their phone, so it works with no internet. See _root/sw.js.
 */
(function () {
  if (window.__biogasOffline) return;   // the book can include this script twice
  window.__biogasOffline = true;
  if (!('serviceWorker' in navigator) || !window.caches) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;

  // sw.js sits at the site root, one level above _static/
  var me = document.currentScript && document.currentScript.src;
  var root = me ? new URL('../', me) : new URL('/', location.href);
  var swUrl = new URL('sw.js', root).href;
  var DONE_KEY = 'biogas_offline_saved';

  function saved() { try { return localStorage.getItem(DONE_KEY); } catch (e) { return null; } }
  function setSaved(v) { try { localStorage.setItem(DONE_KEY, v); } catch (e) {} }

  var css = '' +
    '#bo-pill{position:fixed;left:12px;bottom:12px;z-index:9000;font:700 0.85rem system-ui,sans-serif;border:2px solid #1b5e20;background:#fff;color:#1b5e20;border-radius:99px;padding:0.45rem 0.85rem;box-shadow:0 3px 10px rgba(0,0,0,0.15);cursor:pointer;}' +
    '#bo-pill.ok{background:#e8f5e9;}' +
    '#bo-pill.off{background:#fff3e0;border-color:#e65100;color:#e65100;}' +
    '#bo-panel{position:fixed;left:12px;bottom:60px;z-index:9001;width:min(330px,calc(100vw - 24px));font:0.9rem/1.45 system-ui,sans-serif;color:#263238;background:#fff;border:2px solid #c8e6c9;border-radius:14px;padding:0.9rem 1rem;box-shadow:0 8px 28px rgba(0,0,0,0.2);}' +
    '#bo-panel h4{margin:0 0 0.4rem;color:#1b5e20;font-size:1rem;}' +
    '#bo-panel p{margin:0.35rem 0;}' +
    '#bo-panel small{color:#607d8b;display:block;}' +
    '#bo-go{width:100%;margin-top:0.5rem;padding:0.6rem;border:0;border-radius:10px;background:#1b5e20;color:#fff;font-weight:800;font-size:0.92rem;cursor:pointer;}' +
    '#bo-go:disabled{background:#90a4ae;cursor:default;}' +
    '#bo-bar{height:10px;border-radius:5px;background:#e0e0e0;overflow:hidden;margin-top:0.5rem;display:none;}' +
    '#bo-bar i{display:block;height:100%;width:0;background:#43a047;transition:width 0.2s;}' +
    '#bo-x{position:absolute;right:8px;top:4px;border:0;background:none;font-size:1.2rem;cursor:pointer;color:#78909c;}' +
    '@media print{#bo-pill,#bo-panel{display:none!important;}}';

  function mb(n) { return (n / 1e6).toFixed(n < 1e7 ? 1 : 0) + ' MB'; }

  function ui(reg) {
    try { if (localStorage.getItem('biogas_access_granted') !== 'true') return; } catch (e) { return; }   // only for registered learners
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var pill = document.createElement('button'); pill.id = 'bo-pill'; pill.type = 'button';
    document.body.appendChild(pill);
    var panel = null, saving = false;

    function setPill() {
      if (!navigator.onLine) { pill.className = 'off'; pill.textContent = '📴 Offline: using saved copy'; return; }
      if (saving) return;
      pill.className = saved() ? 'ok' : '';
      pill.textContent = saved() ? '✓ Works offline' : '📥 Use offline';
    }
    setPill();
    window.addEventListener('online', setPill); window.addEventListener('offline', setPill);

    function open() {
      if (panel) { panel.remove(); panel = null; return; }
      panel = document.createElement('div'); panel.id = 'bo-panel';
      var when = saved();
      panel.innerHTML = '<button id="bo-x" aria-label="Close">×</button>' +
        '<h4>📥 Use the course offline</h4>' +
        '<p>Save every page, picture, quiz and tool on this phone, so the course works with <b>no internet</b>.</p>' +
        '<small>About 25 MB: best done on Wi-Fi. Videos, signing up, sending quiz results and the game leaderboard still need the internet.</small>' +
        (when ? '<p>✓ Last saved ' + new Date(+when).toLocaleDateString() + '. Save again to get the newest version.</p>' : '') +
        '<div id="bo-bar"><i></i></div><p id="bo-msg" style="font-size:0.82rem;color:#546e7a;"></p>' +
        '<button id="bo-go" type="button">' + (when ? 'Update the saved course' : 'Save the whole course') + '</button>';
      document.body.appendChild(panel);
      panel.querySelector('#bo-x').onclick = open;
      var go = panel.querySelector('#bo-go');
      if (!navigator.onLine) { go.disabled = true; panel.querySelector('#bo-msg').textContent = 'Connect to the internet to save the course.'; }
      go.onclick = function () {
        var w = reg.active || navigator.serviceWorker.controller; if (!w) { panel.querySelector('#bo-msg').textContent = 'Please reload the page and try again.'; return; }
        saving = true; go.disabled = true; go.textContent = 'Saving…';
        pill.textContent = '📥 Saving…';
        panel.querySelector('#bo-bar').style.display = 'block';
        w.postMessage({ type: 'save-all' });
      };
    }
    pill.onclick = open;

    navigator.serviceWorker.addEventListener('message', function (e) {
      var d = e.data || {}; if (d.type !== 'offline-progress') return;
      var bar = panel && panel.querySelector('#bo-bar i'), msg = panel && panel.querySelector('#bo-msg'), go = panel && panel.querySelector('#bo-go');
      if (d.failed) { saving = false; setPill(); if (msg) msg.textContent = 'Couldn\'t save: please check your internet and try again.'; if (go) { go.disabled = false; go.textContent = 'Try again'; } return; }
      var pct = d.total ? Math.round(100 * d.done / d.total) : 0;
      if (bar) bar.style.width = pct + '%';
      if (!d.finished) { pill.textContent = '📥 Saving… ' + pct + '%'; if (msg) msg.textContent = 'Saving ' + d.done + ' of ' + d.total + ' files (' + mb(d.bytes) + ')…'; return; }
      saving = false; setSaved(String(Date.now())); setPill();
      if (msg) msg.innerHTML = '<b style="color:#1b5e20">✓ Done! All ' + d.pages + ' pages are saved on this phone.</b> You can now use the course with no internet.';
      if (go) { go.disabled = false; go.textContent = 'Update the saved course'; }
    });
  }

  window.addEventListener('load', function () {
    navigator.serviceWorker.register(swUrl, { scope: root.href }).then(function (reg) {
      return navigator.serviceWorker.ready.then(function () { ui(reg); });
    }).catch(function () { /* offline support isn't available here */ });
  });
})();
