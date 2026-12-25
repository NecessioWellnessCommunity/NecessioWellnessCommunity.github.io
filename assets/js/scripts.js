(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');

  var label = toggle.querySelector('.menu-label');
  var behind = document.querySelectorAll('.skip, main, .site-footer');

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  // While the menu covers the page, nothing behind it can scroll or take focus.
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Close' : 'Menu';
    document.documentElement.classList.toggle('menu-open', open);
    behind.forEach(function (el) { el.inert = open; });
  }

  toggle.addEventListener('click', function () { setOpen(!isOpen()); });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 62rem)').addEventListener('change', function () { setOpen(false); });
  // The back button can restore a page with its menu still open.
  window.addEventListener('pageshow', function () { setOpen(false); });

  // Theme: follow the device until the visitor picks one, then remember it.
  var SUN = 'M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z';
  var themeToggle = document.querySelector('.theme-toggle');
  var themeIcon = themeToggle.querySelector('path');
  var MOON = themeIcon.getAttribute('d');
  var deviceNight = window.matchMedia('(prefers-color-scheme: dark)');
  var root = document.documentElement;

  function isNight() {
    return root.dataset.theme ? root.dataset.theme === 'night' : deviceNight.matches;
  }

  function showTheme() {
    var night = isNight();
    themeIcon.setAttribute('d', night ? SUN : MOON);
    themeToggle.querySelector('.theme-label').textContent = 'Switch to ' + (night ? 'day' : 'night') + ' theme';
    document.querySelector('meta[name="theme-color"]').content = night ? '#0a1b12' : '#ffffff';
  }

  themeToggle.addEventListener('click', function () {
    root.dataset.theme = isNight() ? 'day' : 'night';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    showTheme();
  });
  deviceNight.addEventListener('change', showTheme);
  showTheme();

  // With no form service set up, open the visitor's email app instead.
  var form = document.querySelector('form[data-mailto]');
  if (form) form.addEventListener('submit', function (event) {
    event.preventDefault();
    var body = form.elements.body.value + '\n\n' + form.elements.name.value;
    window.location.href = form.action +
      '?subject=' + encodeURIComponent(form.elements.subject.value) +
      '&body=' + encodeURIComponent(body);
  });
})();
