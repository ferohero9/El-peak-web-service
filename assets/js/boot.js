/* El-Peak Studio · boot.js
   Runs synchronously in <head> before first paint. Two jobs:
   1. Mark that JavaScript is available (html.js), so reveal/hidden states
      (scoped to html.js in main.css) never hide content when JS is disabled.
   2. Apply the saved appearance before styles paint, so there is no flash.
      localStorage key `elpeak-theme` is shared by the English and Arabic
      pages. data-mode stores the choice (light | dark | system); data-theme
      stores the resolved appearance (light | dark) that the CSS tokens use.
   CSP-safe: external file, no inline code. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  var KEY = 'elpeak-theme';
  var mode = 'system';
  try {
    var saved = window.localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') { mode = saved; }
  } catch (err) { /* storage blocked: follow the system preference */ }

  var prefersDark = false;
  try {
    prefersDark = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  } catch (err) { prefersDark = false; }

  var resolved = (mode === 'system') ? (prefersDark ? 'dark' : 'light') : mode;
  root.setAttribute('data-mode', mode);
  root.setAttribute('data-theme', resolved);

  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) { meta.setAttribute('content', resolved === 'dark' ? '#141210' : '#F7F4EE'); }
})();
