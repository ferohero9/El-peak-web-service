/* Omar Haddad — fictional portfolio demo. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
  var FINE = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* Year */
  $$('[data-year]').forEach(function (n) { n.textContent = String(new Date().getFullYear()); });

  /* Mobile navigation */
  var menuBtn = $('#pfMenuBtn');
  var mobileNav = $('#pfMobileNav');
  function setMenu(open) {
    if (!menuBtn || !mobileNav) { return; }
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
    mobileNav.classList.toggle('is-open', open);
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setMenu(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false); menuBtn.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) { setMenu(false); }
    });
  }

  /* Scroll reveals */
  var revealNodes = $$('[data-reveal]');
  if (!('IntersectionObserver' in window) || REDUCED.matches) {
    revealNodes.forEach(function (n) { n.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealNodes.forEach(function (n, i) {
      // stagger siblings in grids / lists slightly
      if (!n.style.getPropertyValue('--d')) { n.style.setProperty('--d', (i % 4) * 55 + 'ms'); }
      io.observe(n);
    });
  }

  /* Project filtering (home page)
     [data-work] appears on both the compact index rows and the editorial
     chapters (two elements per project), so the visible count is taken from
     the index rows only. */
  var chips = $$('.fchip');
  var workItems = $$('[data-work]');
  var workRows = $$('.work-row[data-work]');
  var status = $('#workStatus');
  var empty = $('#workEmpty');
  if (chips.length && workItems.length) {
    var applyFilter = function (key) {
      var visible = 0;
      workItems.forEach(function (item) {
        var cats = (item.getAttribute('data-cats') || '').split(/\s+/);
        var show = key === 'all' || cats.indexOf(key) !== -1;
        item.hidden = !show;
      });
      workRows.forEach(function (row) {
        if (!row.hidden) { visible++; }
      });
      if (status) { status.textContent = 'Showing ' + visible + ' of ' + workRows.length + ' projects'; }
      if (empty) { empty.hidden = visible !== 0; }
    };
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var key = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        if (document.startViewTransition && !REDUCED.matches) {
          document.startViewTransition(function () { applyFilter(key); });
        } else {
          applyFilter(key);
        }
      });
    });
  }

  /* Floating work preview (fine pointers only) */
  var peeks = $$('.work-row');
  if (FINE.matches && !REDUCED.matches) {
    peeks.forEach(function (row) {
      var place = function (x, y) {
        var w = 280, h = 210;
        var cx = Math.max(w / 2 + 12, Math.min(window.innerWidth - w / 2 - 12, x));
        var cy = Math.max(h / 2 + 12, Math.min(window.innerHeight - h / 2 - 12, y));
        row.style.setProperty('--px', cx + 'px');
        row.style.setProperty('--py', cy + 'px');
      };
      row.addEventListener('pointerenter', function (e) {
        place(e.clientX + 80, e.clientY);
        row.classList.add('is-peeking');
      });
      row.addEventListener('pointermove', function (e) {
        place(e.clientX + 80, e.clientY);
      });
      row.addEventListener('pointerleave', function () {
        row.classList.remove('is-peeking');
      });
      row.addEventListener('focusin', function () {
        var r = row.getBoundingClientRect();
        place(window.innerWidth - 190, r.top + r.height / 2);
        row.classList.add('is-peeking');
      });
      row.addEventListener('focusout', function () {
        row.classList.remove('is-peeking');
      });
    });
  }

  /* Capabilities: keep one open at a time */
  var caps = $$('details.cap');
  caps.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) { caps.forEach(function (other) { if (other !== d) { other.open = false; } }); }
    });
  });

  /* Copy email */
  var toast = $('#pfToast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) { return; }
    toast.textContent = msg;
    toast.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('is-on'); }, 2400);
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  $$('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-copy-email');
      var statusEl = $('#copyStatus');
      var done = function (ok) {
        var msg = ok ? 'Email copied — ' + email : 'Copy failed. Select the address to copy it.';
        if (statusEl) { statusEl.textContent = msg; }
        showToast(msg);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(legacyCopy(email)); });
      } else {
        done(legacyCopy(email));
      }
    });
  });
})();
