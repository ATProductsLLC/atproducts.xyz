'use strict';

// Install button on game pages. Installs the game's own app (its own manifest),
// not the main site.
(function () {
  var btn = document.getElementById('installBtn');
  if (!btn) return;

  var MODES = ['fullscreen', 'standalone', 'minimal-ui', 'window-controls-overlay'];
  var installed =
    navigator.standalone === true ||
    MODES.some(function (m) {
      return window.matchMedia('(display-mode: ' + m + ')').matches;
    });
  // Nothing to install when already running as an installed app.
  if (installed) {
    btn.style.display = 'none';
    return;
  }

  // Chrome 158+: installs another app straight from its manifest URL.
  var supportsWebInstall =
    typeof Navigator !== 'undefined' && typeof Navigator.prototype.install === 'function';

  // beforeinstallprompt can only install the *current* page, so everywhere
  // else we open the app's start page, which shows the right install help.
  function openStartPage() {
    var url = new URL(btn.dataset.start, location.origin);
    url.searchParams.set('install', '1');
    window.open(url.href, '_blank', 'noopener');
  }

  btn.addEventListener('click', async function () {
    if (btn.getAttribute('aria-disabled') === 'true') return;

    if (!supportsWebInstall) {
      openStartPage();
      return;
    }

    // aria-disabled keeps focus, unlike disabled.
    btn.setAttribute('aria-disabled', 'true');
    try {
      // Must run inside the click handler to keep transient user activation.
      await navigator.install({
        manifest: new URL(btn.dataset.manifest, location.origin).href
      });
    } catch (err) {
      if (err && err.name === 'AbortError') {
        // The player cancelled or denied the permission. Nothing to do.
      } else {
        console.warn('navigator.install failed, opening the start page instead:', err);
        openStartPage();
      }
    } finally {
      btn.removeAttribute('aria-disabled');
    }
  });
})();
