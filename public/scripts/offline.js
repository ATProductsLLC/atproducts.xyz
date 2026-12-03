// "Save offline" button on game pages. Saves the game's files through /sw.js, removes them again,
// and quietly refreshes a saved copy when the game has changed on the server.
(function () {
  'use strict';
  var btn = document.getElementById('offlineBtn');
  if (!btn || !('serviceWorker' in navigator)) return;
  var slug = btn.dataset.slug;
  var info = null; // from /offline/index.json; null when offline
  var busy = false;

  var LABEL = {
    none: 'Save offline',
    saved: 'Saved offline (tap to remove)',
    update: 'Update available (tap to refresh the offline copy)',
    busy: 'Saving offline…'
  };
  var ICON = { none: 'bi-cloud-arrow-down', saved: 'bi-cloud-check', update: 'bi-arrow-repeat', busy: 'bi-hourglass-split' };

  function setState(state, text) {
    btn.dataset.state = state;
    btn.querySelector('i').className = 'bi ' + ICON[state];
    btn.setAttribute('aria-label', text || LABEL[state]);
    btn.setAttribute('data-bs-title', text || LABEL[state]);
    btn.querySelector('.visually-hidden').textContent = text || LABEL[state];
  }

  // Talk to the service worker. Progress messages go to onProgress; the final reply resolves.
  function ask(msg, onProgress) {
    return navigator.serviceWorker.ready.then(function (reg) {
      return new Promise(function (resolve, reject) {
        var ch = new MessageChannel();
        ch.port1.onmessage = function (e) {
          var d = e.data || {};
          if (d.progress) { if (onProgress) onProgress(d.progress); return; }
          d.ok ? resolve(d) : reject(new Error(d.error || 'failed'));
        };
        reg.active.postMessage(msg, [ch.port2]);
      });
    });
  }

  function register() {
    return navigator.serviceWorker.register('/sw.js', { scope: '/' });
  }

  // Works offline too: the saved list comes from the worker, not the network.
  function refresh() {
    return navigator.serviceWorker.getRegistration('/').then(function (reg) {
      return reg ? ask({ type: 'status' }).then(function (d) { return d.games || {}; }) : {};
    }).then(function (games) {
      var saved = games[slug];
      var state;
      if (!saved) state = 'none';
      else if (!info || (saved.version === info.version && saved.shared === info.shared)) state = 'saved';
      else state = 'update';
      if (state === 'none' && !info) { btn.style.display = 'none'; return state; }
      btn.style.display = '';
      setState(state);
      return state;
    });
  }

  function save() {
    busy = true;
    setState('busy');
    return register().then(function () {
      return ask({ type: 'save', slug: slug }, function (p) {
        setState('busy', 'Saving offline… ' + Math.round((100 * p.done) / p.total) + '%');
      });
    }).then(function () {
      busy = false;
      return refresh();
    }, function (err) {
      busy = false;
      setState('none', 'Could not save offline: ' + err.message);
    });
  }

  function remove() {
    busy = true;
    return ask({ type: 'remove', slug: slug }).then(function () { busy = false; return refresh(); }, function () { busy = false; return refresh(); });
  }

  btn.addEventListener('click', function () {
    if (busy) return;
    if (btn.dataset.state === 'saved') remove();
    else save();
  });

  fetch('/offline/index.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (idx) {
      var g = idx && idx.games && idx.games[slug];
      if (idx && (!g || !g.eligible)) { btn.style.display = 'none'; return null; }
      info = idx ? { version: g.version, shared: idx.shared.version } : null;
      return refresh();
    }, function () {
      return refresh(); // offline: show the saved state we already know
    })
    .then(function (state) {
      if (state === 'update' && navigator.onLine && !busy) save(); // quiet refresh of a changed game
    });
})();
