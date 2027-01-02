// Theme button and language memory. Everything else on the page is plain HTML.
(function () {
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var root = document.documentElement;
  try {
    if (location.pathname === '/' && localStorage.getItem('lang') === 'es') return location.replace('/es/' + location.hash);
  } catch (e) {}
  save('lang', root.lang);

  // Before following the link, or "/" would send the visitor back to Spanish.
  document.querySelectorAll('[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () { save('lang', a.dataset.lang); });
  });
  document.querySelector('[data-theme-toggle]').addEventListener('click', function () {
    function change() {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      save('theme', root.dataset.theme);
      document.querySelector('[name=theme-color]').content = root.dataset.theme === 'dark' ? '#111112' : '#FAFAF8';
    }
    var r = this.getBoundingClientRect();
    if (window.pixelSwitch) window.pixelSwitch({ x: r.left + r.width / 2, y: r.top + r.height / 2 }, root.dataset.theme === 'dark' ? '#FAFAF8' : '#111112', change);
    else change();
  });
})();
