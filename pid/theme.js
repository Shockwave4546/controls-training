/* Light/dark toggle. Follows the system setting until the button is used, then remembers the choice on this device (key "theme"). */
(function () {
  var root = document.documentElement;
  // Saved choice: window.name travels with this tab (works even when pages opened as files
  // do not share storage); localStorage remembers it for later visits on the same address.
  var saved = null;
  var m = /(?:^|;)theme:(light|dark);/.exec(window.name || '');
  if (m) saved = m[1];
  if (!saved) { try { saved = localStorage.getItem('theme'); } catch (e) {} }
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  function isDark() {
    if (root.dataset.theme) return root.dataset.theme === 'dark';
    return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  }
  function label(btn) {
    btn.textContent = isDark() ? '\u2600 Light' : '\u263e Dark';
    btn.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var host = document.querySelector('.page-head') || document.querySelector('.no-print') ||
               document.querySelector('main') || document.body;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle' + (host.classList.contains('page-head') || host.tagName === 'MAIN' || host === document.body ? '' : ' inline');
    label(btn);
    btn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      window.name = (window.name || '').replace(/(^|;)theme:(light|dark);/g, '$1') + 'theme:' + next + ';';
      label(btn);
      document.dispatchEvent(new Event('themechange'));
    });
    host.appendChild(btn);
    if (window.matchMedia) {
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
        label(btn);
        document.dispatchEvent(new Event('themechange'));
      });
    }
  });
})();
