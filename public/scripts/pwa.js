// Runtime for installed game apps. Injected into every game page at build time
// and loaded by the /play/ launcher. Dependency-free: game pages don't load jQuery.
//
// Does nothing unless the page is top-level AND running as an installed app, so
// the main site (which frames game pages) and plain browser tabs are untouched.
(function () {
  'use strict';

  if (window.top !== window.self) return;

  var DISPLAY_MODES = ['fullscreen', 'standalone', 'minimal-ui', 'window-controls-overlay'];
  var installed =
    navigator.standalone === true ||
    DISPLAY_MODES.some(function (m) {
      return window.matchMedia('(display-mode: ' + m + ')').matches;
    });
  var root = document.documentElement;

  /* ---------- Install help (start page opened with ?install=1) ---------- */
  // The Install button on game pages sends browsers without navigator.install()
  // here, because beforeinstallprompt can only install the current page.
  function installGuide() {
    var meta = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    var title = (meta && meta.content) || document.title || 'this game';
    var isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var deferred = null;
    var done = false;

    var host = document.createElement('div');
    host.style.cssText =
      'all:initial;position:fixed;left:0;right:0;bottom:0;z-index:2147483647;pointer-events:none';
    var ui = host.attachShadow({ mode: 'open' });
    var card = document.createElement('div');
    ui.appendChild(card);

    function esc(t) {
      return String(t).replace(/[&<>"]/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
      });
    }

    function render() {
      var body;
      if (done) {
        body = '<p>Installed. Open <b>' + esc(title) + '</b> from your apps.</p>';
      } else if (deferred) {
        body =
          '<p>Install <b>' + esc(title) + '</b> as an app.</p>' +
          '<button class="primary" id="go" type="button">Install</button>';
      } else if (isIOS) {
        body =
          '<p>Add <b>' + esc(title) + '</b> to your Home Screen:</p>' +
          '<ol><li>Tap the Share button.</li><li>Choose <b>Add to Home Screen</b>.</li>' +
          '<li>Keep <b>Open as Web App</b> on, then tap <b>Add</b>.</li></ol>';
      } else {
        body =
          '<p>To install <b>' + esc(title) + '</b>, use your browser\u2019s own install or ' +
          'shortcut option, such as the install icon in the address bar or the menu\u2019s ' +
          '<b>Install app</b>, <b>Add to Home screen</b> or <b>Add to Dock</b>.</p>';
      }
      card.innerHTML =
        '<style>' +
        '*{box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
        '.card{pointer-events:auto;margin:0 auto 12px;width:min(92vw,380px);padding:16px 18px;' +
        'border-radius:14px;background:#1c1c1e;color:#fff;font-size:15px;line-height:1.4;' +
        'box-shadow:0 8px 32px rgba(0,0,0,.5);margin-bottom:calc(env(safe-area-inset-bottom,0px) + 12px)}' +
        'p{margin:0 0 10px}ol{margin:0 0 10px;padding-left:20px}li{margin:3px 0}' +
        'button{font:inherit;border:0;border-radius:8px;padding:9px 16px;cursor:pointer;' +
        'background:#3a3a3c;color:#fff;margin-right:8px}' +
        'button.primary{background:#0a84ff}' +
        '</style><div class="card" role="dialog" aria-label="Install app">' + body +
        '<div><button id="close" type="button">' + (done ? 'Done' : 'Close') + '</button></div></div>';
      card.querySelector('#close').onclick = function () {
        host.remove();
      };
      var go = card.querySelector('#go');
      if (go) {
        go.onclick = function () {
          var p = deferred;
          deferred = null; // the event is single-use
          p.prompt();
          p.userChoice.then(
            function (r) {
              if (r.outcome === 'accepted') done = true;
              render();
            },
            function () {
              render();
            }
          );
        };
      }
    }

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferred = e;
      render();
    });
    window.addEventListener('appinstalled', function () {
      done = true;
      render();
    });

    render();
    function mount() {
      root.appendChild(host);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
  }

  if (!installed) {
    if (/[?&]install=1(?:&|$)/.test(location.search)) installGuide();
    return;
  }

  var script =
    document.currentScript || document.querySelector('script[src$="/scripts/pwa.js"]');

  function isFullscreen() {
    return (
      !!document.fullscreenElement ||
      window.matchMedia('(display-mode: fullscreen)').matches
    );
  }
  // iPhone has no Fullscreen API for pages; iOS treats fullscreen as standalone.
  var canFullscreen = !!(document.fullscreenEnabled && root.requestFullscreen);

  function enterFullscreen() {
    if (!canFullscreen) return;
    try {
      var p = root.requestFullscreen({ navigationUI: 'hide' });
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  function toggleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen && document.exitFullscreen();
    } else {
      enterFullscreen();
    }
  }

  /* ---------- Fixed-size games: scale to fit, keep aspect ratio ---------- */
  var size = script && script.getAttribute('data-scale');
  var m = size && /^(\d+)x(\d+)$/.exec(size);
  if (m) {
    var W = +m[1];
    var H = +m[2];
    var style = document.createElement('style');
    style.textContent =
      'html{background:#000!important;overflow:hidden!important;height:100%!important}' +
      'body{position:fixed!important;left:50%!important;top:50%!important;margin:0!important;' +
      'width:' + W + 'px!important;height:' + H + 'px!important;overflow:hidden!important;' +
      'transform-origin:50% 50%!important;' +
      'transform:translate(-50%,-50%) scale(var(--pwa-scale,1))!important}';
    root.appendChild(style);
    var rescale = function () {
      root.style.setProperty(
        '--pwa-scale',
        String(Math.min(window.innerWidth / W, window.innerHeight / H))
      );
    };
    rescale();
    window.addEventListener('resize', rescale);
    window.addEventListener('orientationchange', rescale);
    document.addEventListener('fullscreenchange', rescale);
  }

  /* ---------- UI (shadow DOM keeps game CSS out) ---------- */
  var host = document.createElement('div');
  host.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none';
  var ui = host.attachShadow({ mode: 'open' });
  ui.innerHTML =
    '<style>' +
    ':host{all:initial}' +
    '*{box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
    '.overlay{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;' +
    'justify-content:center;gap:18px;background:rgba(0,0,0,.78);color:#fff;pointer-events:auto;' +
    'cursor:pointer;text-align:center;padding:24px;-webkit-tap-highlight-color:transparent}' +
    '.overlay strong{font-size:clamp(20px,4vw,30px);font-weight:600}' +
    '.skip{background:none;border:0;color:#bbb;font-size:14px;padding:10px 16px;cursor:pointer;' +
    'text-decoration:underline}' +
    '.bar{position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);' +
    'right:calc(env(safe-area-inset-right,0px) + 8px);display:flex;gap:6px;padding:4px;' +
    'border-radius:999px;background:rgba(20,20,20,.72);backdrop-filter:blur(6px);' +
    'opacity:0;transition:opacity .25s;pointer-events:none}' +
    '.bar.show{opacity:1;pointer-events:auto}' +
    '.bar button{width:40px;height:40px;border:0;border-radius:50%;background:transparent;' +
    'color:#fff;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.bar button:hover,.bar button:focus-visible{background:rgba(255,255,255,.18);outline:0}' +
    '.bar button.armed{background:#c0392b}' +
    'svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;' +
    'stroke-linecap:round;stroke-linejoin:round}' +
    '</style>';

  var ICON = {
    reload: '<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>',
    enter: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    exit: '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>'
  };

  /* Tap to play fullscreen: browsers require a user gesture. */
  var overlay = null;
  function dismissOverlay() {
    if (overlay) {
      overlay.remove();
      overlay = null;
      if (typeof reveal === 'function') reveal(); // let players find the controls
    }
  }
  if (canFullscreen && !isFullscreen()) {
    overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.setAttribute('role', 'button');
    overlay.tabIndex = 0;
    overlay.innerHTML =
      '<strong>Tap to play fullscreen</strong><button class="skip" type="button">Not now</button>';
    var go = function () {
      enterFullscreen();
      dismissOverlay();
    };
    overlay.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.skip')) dismissOverlay();
      else go();
    });
    overlay.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    });
    ui.appendChild(overlay);
  }

  /* Auto-hiding reload + fullscreen buttons. */
  var bar = document.createElement('div');
  bar.className = 'bar';
  var reloadBtn = document.createElement('button');
  reloadBtn.type = 'button';
  var fsBtn = document.createElement('button');
  fsBtn.type = 'button';
  bar.appendChild(reloadBtn);
  if (canFullscreen) bar.appendChild(fsBtn);
  ui.appendChild(bar);

  var armedTimer = null;
  function setReload(armed) {
    reloadBtn.classList.toggle('armed', armed);
    reloadBtn.innerHTML = armed ? ICON.check : ICON.reload;
    var label = armed ? 'Tap again to reload (unsaved progress is lost)' : 'Reload game';
    reloadBtn.title = label;
    reloadBtn.setAttribute('aria-label', label);
  }
  function setFs() {
    var on = !!document.fullscreenElement;
    fsBtn.innerHTML = on ? ICON.exit : ICON.enter;
    var label = on ? 'Exit fullscreen' : 'Fullscreen';
    fsBtn.title = label;
    fsBtn.setAttribute('aria-label', label);
  }
  setReload(false);
  setFs();

  // Reload needs a second tap so a stray touch doesn't wipe progress.
  reloadBtn.addEventListener('click', function () {
    if (reloadBtn.classList.contains('armed')) {
      location.reload();
      return;
    }
    setReload(true);
    clearTimeout(armedTimer);
    armedTimer = setTimeout(function () {
      setReload(false);
    }, 3000);
    reveal();
  });
  fsBtn.addEventListener('click', function () {
    toggleFullscreen();
    reveal();
  });
  document.addEventListener('fullscreenchange', function () {
    setFs();
    if (document.fullscreenElement) dismissOverlay();
  });

  var hideTimer = null;
  function reveal() {
    bar.classList.add('show');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      bar.classList.remove('show');
      setReload(false);
    }, 3000);
  }
  // Reveal when the pointer or a finger is in the top-right corner. The
  // listeners are passive and never block the game's own input.
  function nearCorner(x, y) {
    return x > window.innerWidth - 90 && y < 90;
  }
  window.addEventListener(
    'pointermove',
    function (e) {
      if (nearCorner(e.clientX, e.clientY)) reveal();
    },
    { passive: true, capture: true }
  );
  window.addEventListener(
    'touchstart',
    function (e) {
      var t = e.touches[0];
      if (t && nearCorner(t.clientX, t.clientY)) reveal();
    },
    { passive: true, capture: true }
  );
  bar.addEventListener('pointerenter', reveal);

  function mount() {
    root.appendChild(host);
    if (!overlay) reveal(); // show once at start so players can find the controls
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
