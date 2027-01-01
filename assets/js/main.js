/* ==========================================================================
   El-Peak Studio · main.js
   Shared by /index.html (English) and /ar/index.html (Arabic, RTL), and
   loaded (harmlessly, every init guards its markup) by the legal and 404
   pages for the footer year.

   Vanilla JavaScript plus one vendored library: Lenis 1.3.32 (MIT,
   assets/js/vendor/lenis.min.js) for wheel/programmatic smooth scrolling.
   CSP-safe by construction:
   - no eval, no inline event handlers;
   - dynamic styling only via classes and CSSOM writes
     (element.style.x = value), never style="" attributes;
   - user input is always inserted with textContent, never innerHTML
     (innerHTML is used only for constant, hardcoded SVG markup).

   Every price the script outputs lives in PRICES (the static quotation
   cards in index.html / ar/index.html carry the same figures as text).
   Every string the script generates lives in STR (en + ar), so the Arabic
   page composes Arabic WhatsApp messages, correctly URL-encoded.

   Modules: appearance (Light / Dark / System + colour cross-fade) · header
   state + reading-progress hairline · smooth scroll (Lenis, with anchor
   handling and teardown for reduced motion) · scrollspy + sliding
   indicator · mobile sheet (focus trap, scroll lock, Escape) · showcase
   tabs (selection + short entry animation, no timers) · estimator · brief
   form (custom business-type dropdown, chips, adaptive placeholder,
   auto-grow, live preview, popup-blocked fallback) · copy-to-clipboard
   with legacy fallback · sticky mobile CTA bar · footer year.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Config · single source of every price
  ------------------------------------------------------------------ */
  const PRICES = { build: 1500, hosting: 500, domain: 200, update: 400, customApp: 5000 };
  const WA_NUMBER = '201014034992';
  const MSG_MAX = 600;
  const LANG = ((document.documentElement.getAttribute('lang') || 'en').slice(0, 2) === 'ar') ? 'ar' : 'en';
  const RTL = (document.documentElement.getAttribute('dir') || 'ltr') === 'rtl';
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------
     Strings · everything the script writes, both languages.
     Static widget labels live in each page's <template> markup;
     only generated content and messages come from here.
  ------------------------------------------------------------------ */
  const STR = {
    en: {
      copied: 'Copied',
      panel: { openLabel: 'Open menu', closeLabel: 'Close menu' },
      qty: { plus: 'Increase quantity', minus: 'Decrease quantity' },
      theme: {
        label: 'Appearance',
        names: { light: 'Light', dark: 'Dark', system: 'System' },
        changed: function (name) { return 'Appearance set to ' + name + '.'; }
      },
      filter: {
        status: function (n, total) { return 'Showing ' + n + ' of ' + total + ' demos.'; }
      },
      est: {
        yearOff: 'Not selected',
        monthOff: 'Not selected',
        msg: function (hosting, domain, updates) {
          let m = "Hi! I'm planning a website for my business:\n- Website development · EGP 1,500 (one time)";
          if (hosting) { m += "\n- Hosting · EGP 500 / year"; }
          if (domain) { m += "\n- Domain · EGP 200 / month"; }
          if (updates > 0) { m += "\n- Updates · " + updates + " × EGP 400 per batch (only when I ask for them)"; }
          return m;
        }
      },
      form: {
        errName: 'Please tell me your name.',
        errType: 'Choose the closest fit.',
        errMsg: 'Give me at least a sentence to work with.',
        opened: 'Opened in WhatsApp',
        ready: 'Message ready',
        sendLabel: 'Open in WhatsApp',
        blocked: 'WhatsApp did not open automatically. Use the button below.',
        ellipsis: '…',
        placeholders: {
          restaurant: 'Tell me about your menu, your prices and your opening hours.',
          store: 'Which products should the catalog show?',
          clinic: 'Which services and opening hours should the page list?',
          portfolio: 'What kind of work do you want the portfolio to win?',
          'real-estate': 'Which areas and property types should the listings cover?',
          other: 'What does your business need from a website?'
        },
        typeLabels: { restaurant: 'Restaurant', store: 'Shop or store', clinic: 'Clinic', portfolio: 'Portfolio or creative work', 'real-estate': 'Real estate', other: 'Something else' },
        msg: function (name, type, text) {
          return "Hi, I'm " + name + ".\nBusiness: " + type + "\n\n" + text;
        }
      },
    },

    ar: {
      copied: 'تم النسخ',
      panel: { openLabel: 'فتح القائمة', closeLabel: 'إغلاق القائمة' },
      qty: { plus: 'زيادة الكمية', minus: 'تقليل الكمية' },
      theme: {
        label: 'المظهر',
        names: { light: 'فاتح', dark: 'داكن', system: 'حسب النظام' },
        changed: function (name) { return 'تم ضبط المظهر: ' + name + '.'; }
      },
      filter: {
        status: function (n, total) { return 'عرض ' + n + ' من ' + total + ' نماذج تجريبية.'; }
      },
      est: {
        yearOff: 'غير محددة',
        monthOff: 'غير محددة',
        msg: function (hosting, domain, updates) {
          let m = 'مرحبًا! أخطط لموقع إلكتروني لمشروعي:\n- تطوير الموقع · EGP 1,500 (دفعة واحدة)';
          if (hosting) { m += '\n- الاستضافة · EGP 500 سنويًا'; }
          if (domain) { m += '\n- الدومين · EGP 200 شهريًا'; }
          if (updates > 0) { m += '\n- التحديثات · ' + updates + ' × EGP 400 لكل دفعة (عند طلبها فقط)'; }
          return m;
        }
      },
      form: {
        errName: 'من فضلك اكتب اسمك.',
        errType: 'اختر الأقرب إلى نشاطك.',
        errMsg: 'اكتب جملة واحدة على الأقل حتى أفهم احتياجك.',
        opened: 'تم الفتح في واتساب',
        ready: 'الرسالة جاهزة',
        sendLabel: 'افتح في واتساب',
        blocked: 'لم يُفتح واتساب تلقائيًا. استخدم الزر في الأسفل.',
        ellipsis: '…',
        placeholders: {
          restaurant: 'حدّثني عن قائمة الطعام والأسعار ومواعيد العمل.',
          store: 'ما المنتجات التي سيعرضها الكتالوج؟',
          clinic: 'ما الخدمات ومواعيد العمل التي ستعرضها الصفحة؟',
          portfolio: 'ما نوع الأعمال التي تريد أن يجذبها معرض أعمالك؟',
          'real-estate': 'ما المناطق وأنواع العقارات التي ستغطيها القائمة؟',
          other: 'ما الذي يحتاجه نشاطك من موقع إلكتروني؟'
        },
        typeLabels: { restaurant: 'مطعم', store: 'متجر', clinic: 'عيادة', portfolio: 'معرض أعمال أو عمل إبداعي', 'real-estate': 'عقارات', other: 'نشاط آخر' },
        msg: function (name, type, text) {
          return 'مرحبًا، أنا ' + name + '.\nنوع النشاط: ' + type + '\n\n' + text;
        }
      },
    }
  };
  const S = STR[LANG];

  /* ------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------ */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function svgIcon(cls, markup) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('fill', 'none');
    s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '1.7');
    s.setAttribute('stroke-linecap', 'round');
    s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('focusable', 'false');
    if (cls) { s.setAttribute('class', cls); }
    s.innerHTML = markup; /* constant icon markup only, never user text */
    return s;
  }
  /* Currency and numerals stay identical on both language versions
     (EGP with Western digits). */
  function fmt(n) { return 'EGP ' + n.toLocaleString('en-US'); }
  /* encodeURIComponent handles Arabic and emoji correctly in wa.me links. */
  function waLink(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }

  let liveRegion = null;
  let liveTimer = null;
  function announce(text) {
    if (!liveRegion) {
      liveRegion = el('p', 'sr-only');
      liveRegion.setAttribute('aria-live', 'polite');
      document.body.appendChild(liveRegion);
    }
    liveRegion.textContent = '';
    window.clearTimeout(liveTimer);
    liveTimer = window.setTimeout(function () { liveRegion.textContent = text; }, 80);
  }

  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function flashCopied(btn) {
    btn.classList.add('is-copied');
    window.clearTimeout(btn._copyTimer);
    btn._copyTimer = window.setTimeout(function () { btn.classList.remove('is-copied'); }, 1600);
  }

  /* ------------------------------------------------------------------
     Smooth scroll · Lenis (vendored, MIT) for wheel + programmatic scroll.
     Touch scrolling stays native (syncTouch is off) and keyboard scrolling
     is untouched. With prefers-reduced-motion the library never starts and
     the browser's own scroll is used; toggling the preference live starts
     or destroys the instance.
  ------------------------------------------------------------------ */
  let lenis = null;
  let releaseLenis = null;

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function smoothStop() { if (lenis) { lenis.stop(); } }
  function smoothStart() { if (lenis) { lenis.start(); } }
  function smoothCenter(node) {
    if (!node) { return; }
    if (lenis) {
      /* Lenis already subtracts html's scroll-padding-top; add it back so the
         field ends up at the visual centre of the viewport. */
      const r = node.getBoundingClientRect();
      const pad = parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      lenis.scrollTo(node, { offset: pad - (window.innerHeight - r.height) / 2, duration: 0.85, easing: easeOutCubic });
    } else {
      node.scrollIntoView({ block: 'center', behavior: REDUCED.matches ? 'auto' : 'smooth' });
    }
  }

  function initSmoothScroll() {
    function start() {
      if (lenis || REDUCED.matches || typeof window.Lenis !== 'function') { return; }
      lenis = new window.Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: true,
        wheelMultiplier: 1,
        touchMultiplier: 1,
        overscroll: true,
        allowNestedScroll: true,
        anchors: false,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true
      });

      /* Same-page hash links (#demos, #pricing, skip link...) glide to their
         target with the header offset. Cross-page links (index.html#demos,
         ../index.html#contact) keep normal navigation. */
      function onClick(e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { return; }
        const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!a || a.hasAttribute('download') || (a.target && a.target !== '_self')) { return; }
        const href = a.getAttribute('href');
        if (!href || href.charAt(0) !== '#' || href.length < 2) { return; }
        const id = href.slice(1);
        let target = null;
        try { target = document.getElementById(decodeURIComponent(id)); } catch (err) { target = document.getElementById(id); }
        if (!target) { return; }
        e.preventDefault();
        if (a.classList.contains('skip')) {
          if (!target.hasAttribute('tabindex')) {
            target.setAttribute('tabindex', '-1');
            target.addEventListener('blur', function () { target.removeAttribute('tabindex'); }, { once: true });
          }
          target.focus({ preventScroll: true });
        }
        try { window.history.pushState(null, '', '#' + id); } catch (err) { /* file:// or sandboxed */ }
        /* Lenis reads the CSS scroll-padding-top on <html> (header + gap);
           "home" is the <body> id, so go straight to the top instead. */
        if (target === document.body) {
          lenis.scrollTo(0, { duration: 0.9, easing: easeOutCubic });
        } else {
          lenis.scrollTo(target, { duration: 0.9, easing: easeOutCubic });
        }
      }
      document.addEventListener('click', onClick);
      releaseLenis = function () { document.removeEventListener('click', onClick); };
    }

    function stop() {
      if (releaseLenis) { releaseLenis(); releaseLenis = null; }
      if (lenis) {
        try { lenis.destroy(); } catch (err) { /* already gone */ }
        lenis = null;
      }
    }

    function sync() { if (REDUCED.matches) { stop(); } else { start(); } }
    sync();
    if (REDUCED.addEventListener) { REDUCED.addEventListener('change', sync); }
    else if (REDUCED.addListener) { REDUCED.addListener(sync); }
  }

  /* ------------------------------------------------------------------
     Appearance · Light / Dark / System disclosure.
     boot.js already applied the saved choice before first paint; this
     wires the menu, persists to localStorage (shared across / and /ar/),
     keeps aria-pressed / labels / meta theme-color in sync, and reacts
     to operating-system changes while System is selected.
  ------------------------------------------------------------------ */
  function initTheme() {
    const root = document.documentElement;
    const control = $('#themeControl');
    const toggle = $('#themeToggle');
    const menu = $('#themeMenu');
    if (!control || !toggle || !menu) { return; }
    const opts = $$('.theme-opt', menu);
    const KEY = 'elpeak-theme';
    const COLORS = { light: '#F7F4EE', dark: '#141210' };
    const meta = $('meta[name="theme-color"]');
    let mq = null;
    try { mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null; } catch (err) { mq = null; }
    let mode = 'system';
    let fadeTimer = null;

    function storedMode() {
      try {
        const v = window.localStorage.getItem(KEY);
        if (v === 'light' || v === 'dark' || v === 'system') { return v; }
      } catch (err) { /* storage blocked */ }
      return 'system';
    }
    function resolvedFor(m) {
      if (m === 'system') { return (mq && mq.matches) ? 'dark' : 'light'; }
      return m;
    }
    function paint(nextMode, announceChange) {
      const resolved = resolvedFor(nextMode);
      root.setAttribute('data-mode', nextMode);
      root.setAttribute('data-theme', resolved);
      opts.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === nextMode));
      });
      const name = S.theme.names[nextMode] || S.theme.names.system;
      const label = S.theme.label + ': ' + name;
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', label);
      if (meta) { meta.setAttribute('content', COLORS[resolved]); }
      if (announceChange) {
        /* short cross-fade of every colour token (skipped for reduced motion) */
        if (!REDUCED.matches) {
          root.classList.add('theme-fade');
          window.clearTimeout(fadeTimer);
          fadeTimer = window.setTimeout(function () { root.classList.remove('theme-fade'); }, 340);
        }
        announce(S.theme.changed(name));
      }
    }

    mode = storedMode();
    paint(mode, false);

    let closeTimer = null;
    function closing() { return menu.classList.contains('is-closing'); }
    function openMenu() {
      window.clearTimeout(closeTimer);
      menu.classList.remove('is-closing');
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      const active = opts.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0] || opts[0];
      if (active) { active.focus(); }
    }
    function closeMenu(returnFocus) {
      if (menu.hidden || closing()) { return; }
      toggle.setAttribute('aria-expanded', 'false');
      if (returnFocus) { toggle.focus(); }
      if (REDUCED.matches) { menu.hidden = true; return; }
      /* let the dropdown play its short exit before display:none */
      menu.classList.add('is-closing');
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(function () {
        menu.classList.remove('is-closing');
        menu.hidden = true;
      }, 120);
    }

    toggle.addEventListener('click', function () {
      if (menu.hidden || closing()) { openMenu(); } else { closeMenu(false); }
    });
    opts.forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.getAttribute('data-theme-set');
        try { window.localStorage.setItem(KEY, mode); } catch (err) { /* session only */ }
        paint(mode, true);
        closeMenu(true);
      });
    });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !control.contains(e.target)) { closeMenu(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (menu.hidden) { return; }
      if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); return; }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Home' && e.key !== 'End') { return; }
      const i = opts.indexOf(document.activeElement);
      if (i === -1) { return; }
      e.preventDefault();
      let n = i;
      if (e.key === 'ArrowDown') { n = (i + 1) % opts.length; }
      else if (e.key === 'ArrowUp') { n = (i - 1 + opts.length) % opts.length; }
      else if (e.key === 'Home') { n = 0; }
      else if (e.key === 'End') { n = opts.length - 1; }
      opts[n].focus();
    });
    control.addEventListener('focusout', function (e) {
      if (!menu.hidden && e.relatedTarget && !control.contains(e.relatedTarget)) { closeMenu(false); }
    });
    if (mq) {
      const onSystemChange = function () {
        if (mode === 'system') { paint('system', false); }
      };
      if (mq.addEventListener) { mq.addEventListener('change', onSystemChange); }
      else if (mq.addListener) { mq.addListener(onSystemChange); }
    }
  }


  /* ------------------------------------------------------------------
     Header · stuck state
  ------------------------------------------------------------------ */
  function initHeader() {
    const header = $('#siteHeader');
    if (!header) { return; }
    /* reading-progress hairline along the bottom rule (decorative, hidden from AT) */
    const bar = el('span', 'scroll-progress');
    bar.setAttribute('aria-hidden', 'true');
    header.appendChild(bar);
    let ticking = false;
    function update() {
      ticking = false;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      header.classList.toggle('is-stuck', y > 4);
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      bar.classList.toggle('is-on', y > 4 && max > 40);
    }
    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ------------------------------------------------------------------
     Scrollspy · aria-current on nav links, sliding clay indicator
  ------------------------------------------------------------------ */
  function initScrollspy() {
    const nav = $('#nav');
    if (!nav) { return; }
    const links = $$('.nav-link', nav);
    const ind = $('.nav-ind', nav);
    if (!links.length) { return; }

    function moveInd() {
      if (!ind) { return; }
      const cur = nav.querySelector('.nav-link[aria-current="true"]');
      if (!cur) { ind.classList.remove('is-on'); return; }
      ind.style.setProperty('--nx', cur.offsetLeft + 'px');
      ind.style.setProperty('--nw', String(cur.offsetWidth / 8));
      ind.classList.add('is-on');
    }
    function setActive(id) {
      links.forEach(function (a) {
        if (a.getAttribute('href') === '#' + id) { a.setAttribute('aria-current', 'true'); }
        else { a.removeAttribute('aria-current'); }
      });
      moveInd();
    }

    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { setActive(e.target.id); } });
      }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
      links.forEach(function (a) {
        const section = document.getElementById(a.getAttribute('href').slice(1));
        if (section) { spy.observe(section); }
      });
      const hero = $('.hero');
      if (hero) {
        const heroSpy = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) { if (e.isIntersecting) { setActive('home'); } });
        }, { rootMargin: '-40% 0px -55% 0px' });
        heroSpy.observe(hero);
      }
    }
    window.addEventListener('resize', moveInd);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(moveInd); }
  }

  /* ------------------------------------------------------------------
     Mobile sheet · focus trap, scroll lock without layout shift,
     Escape and scrim to close, closes on link tap
  ------------------------------------------------------------------ */
  const panelState = { open: false };
  function initPanel() {
    const toggle = $('#navToggle');
    const panel = $('#navPanel');
    const scrim = $('#navScrim');
    if (!toggle || !panel) { return; }
    /* wheel/touch inside the sheet scrolls the sheet natively, never the page */
    panel.setAttribute('data-lenis-prevent', '');

    function focusables() {
      return $$('a, button', panel).filter(function (n) { return !n.disabled && n.offsetParent !== null; });
    }
    const panelBackground = [];
    function setBackgroundInert(on) {
      if (on) {
        if (panelBackground.length) { return; }
        const header = $('.site-header');
        const nodes = $$('body > *').filter(function (el) {
          return el !== header && el !== panel && el !== scrim && el.tagName !== 'SCRIPT';
        });
        if (header) {
          nodes.push.apply(nodes, $$('.brand, .nav, .theme-control, .header-cta, .lang-switch', header));
        }
        nodes.forEach(function (el) {
          const wasInert = el.inert === true || el.hasAttribute('inert');
          panelBackground.push({ el: el, inert: wasInert });
          el.inert = true;
          el.setAttribute('inert', '');
        });
      } else {
        panelBackground.splice(0).forEach(function (item) {
          item.el.inert = item.inert;
          if (item.inert) { item.el.setAttribute('inert', ''); }
          else { item.el.removeAttribute('inert'); }
        });
      }
    }
    function open() {
      panelState.open = true;
      smoothStop();
      /* compensate the scrollbar so locking does not shift the layout */
      document.documentElement.style.setProperty('--sbw',
        (window.innerWidth - document.documentElement.clientWidth) + 'px');
      document.documentElement.classList.add('is-locked');
      panel.classList.add('is-open');
      if (scrim) { scrim.classList.add('is-on'); }
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', S.panel.closeLabel);
      setBackgroundInert(true);
      const f = focusables();
      if (f.length) { f[0].focus(); }
      updateCtabar();
    }
    function close(returnFocus) {
      panelState.open = false;
      document.documentElement.classList.remove('is-locked');
      smoothStart();
      panel.classList.remove('is-open');
      if (scrim) { scrim.classList.remove('is-on'); }
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', S.panel.openLabel);
      setBackgroundInert(false);
      if (returnFocus !== false) { toggle.focus(); }
      updateCtabar();
    }

    toggle.addEventListener('click', function () { if (panelState.open) { close(); } else { open(); } });
    if (scrim) { scrim.addEventListener('click', function () { close(); }); }
    $$('a', panel).forEach(function (a) { a.addEventListener('click', function () { close(false); }); });

    document.addEventListener('keydown', function (e) {
      if (!panelState.open) { return; }
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {
        const f = focusables();
        if (!f.length) { return; }
        const first = f[0], last = f[f.length - 1];
        if (f.indexOf(document.activeElement) === -1) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
          return;
        }
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () {
      if (panelState.open && window.innerWidth >= 940) { close(false); }
    });
  }

  /* ------------------------------------------------------------------
     Showcase - the five-demo tabbed preview on the homepage.
     Tabs follow the APG pattern: click or Arrow keys / Home / End,
     roving tabindex, aria-selected, panels toggled with [hidden].
     No timers and no automatic movement: the panel changes only when
     the visitor chooses one. A switch plays one short 300-420 ms entry
     (panel + screenshot + staggered facts) through the Web Animations API;
     it is skipped for reduced motion and cancels cleanly on rapid clicks.
  ------------------------------------------------------------------ */
  function initShowcase() {
    const wrap = $('#showcase');
    if (!wrap) { return; }
    const tabs = $$('[role="tab"]', wrap);
    if (!tabs.length) { return; }
    const panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    let current = 0;
    let running = [];
    const ENTER = 'cubic-bezier(.16,1,.3,1)';

    function playEnter(panel) {
      if (!panel || REDUCED.matches || typeof panel.animate !== 'function') { return; }
      running.forEach(function (a) { try { a.cancel(); } catch (err) { /* already finished */ } });
      running = [];
      running.push(panel.animate(
        [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 260, easing: ENTER }
      ));
      const shot = panel.querySelector('.hp-shot');
      if (shot && shot.animate) {
        running.push(shot.animate(
          [{ opacity: 0, transform: 'translateY(12px) scale(.992)' }, { opacity: 1, transform: 'none' }],
          { duration: 360, easing: ENTER }
        ));
      }
      $$('.hp-feats li, .hp-panel-cta', panel).forEach(function (item, idx) {
        if (typeof item.animate !== 'function') { return; }
        running.push(item.animate(
          [{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }],
          { duration: 240, delay: 60 + idx * 30, easing: ENTER, fill: 'backwards' }
        ));
      });
    }

    function select(i, focus, animate) {
      const next = (i + tabs.length) % tabs.length;
      const changed = next !== current;
      current = next;
      tabs.forEach(function (t, n) {
        const on = n === current;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focus) { t.focus(); }
        if (panels[n]) { panels[n].hidden = !on; }
      });
      if (changed && animate) { playEnter(panels[current]); }
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(i, false, true); });
      tab.addEventListener('keydown', function (e) {
        let next = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { next = current + 1; }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { next = current - 1; }
        else if (e.key === 'Home') { next = 0; }
        else if (e.key === 'End') { next = tabs.length - 1; }
        if (next === null) { return; }
        e.preventDefault();
        select(next, true, true);
      });
    });
    select(0, false, false);
  }

  /* ------------------------------------------------------------------
     Estimator · development fee is always build only (EGP 750 deposit
     before development + EGP 750 after preview, before final delivery).
     Hosting is yearly, the domain is monthly, updates are charged only
     when requested. Never any other figure.
  ------------------------------------------------------------------ */
  function initEstimator() {
    const box = $('#estimator');
    if (!box) { return; }
    const hosting = $('#estHosting');
    const domain = $('#estDomain');
    const minus = $('#estMinus');
    const plus = $('#estPlus');
    const countEl = $('#estCount');
    const nowEl = $('#estNow');
    const yearEl = $('#estYear');
    const monthEl = $('#estMonth');
    const updEl = $('#estUpd');
    const send = $('#estSend');
    if (!hosting || !domain || !minus || !plus || !countEl || !send) { return; }
    let updates = 0;

    function clearBump(e) {
      e.currentTarget.classList.remove('is-bump');
    }
    function bump(node) {
      if (!node || REDUCED.matches) { return; }
      node.removeEventListener('animationend', clearBump);
      node.classList.remove('is-bump');
      void node.offsetWidth;
      node.classList.add('is-bump');
      node.addEventListener('animationend', clearBump, { once: true });
    }
    function render(changed) {
      countEl.textContent = String(updates);
      minus.disabled = updates <= 0;
      plus.disabled = updates >= 6;
      if (nowEl) { nowEl.textContent = fmt(PRICES.build); }
      if (yearEl) { yearEl.textContent = hosting.checked ? fmt(PRICES.hosting) : S.est.yearOff; }
      if (monthEl) { monthEl.textContent = domain.checked ? fmt(PRICES.domain) : S.est.monthOff; }
      if (updEl) { updEl.textContent = fmt(PRICES.update); }
      send.setAttribute('href', waLink(S.est.msg(hosting.checked, domain.checked, updates)));
      if (changed) { bump(changed); }
    }
    minus.addEventListener('click', function () { updates = Math.max(0, updates - 1); render(countEl); });
    plus.addEventListener('click', function () { updates = Math.min(6, updates + 1); render(countEl); });
    hosting.addEventListener('change', function () { render(yearEl); });
    domain.addEventListener('change', function () { render(monthEl); });
    render(null);
  }

  /* ------------------------------------------------------------------
     Custom select · progressive enhancement of the business-type
     <select>. The native control stays in the form for no-JS fallback;
     once enhanced it is visually hidden and a combobox button + listbox
     take over, keeping the native value and change event in sync.
     Keyboard: Arrow keys, Home/End, PageUp/PageDown, Enter/Space,
     Escape, Tab and type-ahead. Reduced motion closes instantly.
  ------------------------------------------------------------------ */
  const SELECT_ICONS = {
    restaurant: '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M6 19h12M9 7c0-.9.8-1.4.8-2.4M13 7c0-.9.8-1.4.8-2.4"/>',
    store: '<path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6"/><path d="M9 20v-6h6v6"/>',
    clinic: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',
    portfolio: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>',
    'real-estate': '<path d="M4 20h16M6 20V8l6-4 6 4v12"/><path d="M10 20v-5h4v5"/>',
    other: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8Z"/>'
  };
  function enhanceSelect(select) {
    if (!select) { return null; }
    if (select._ui) { return select._ui; }
    const field = select.closest('.field');
    const label = field ? $('label[for="' + select.id + '"]', field) : null;
    const wrap = el('div', 'select-field');
    const btn = el('button', 'select-btn');
    btn.type = 'button';
    btn.id = select.id + 'Btn';
    btn.setAttribute('role', 'combobox');
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', select.id + 'Menu');
    btn.setAttribute('aria-required', 'true');
    const described = select.getAttribute('aria-describedby');
    if (described) { btn.setAttribute('aria-describedby', described); }
    const val = el('span', 'select-val');
    val.id = select.id + 'Val';
    const caret = el('span', 'select-caret');
    caret.setAttribute('aria-hidden', 'true');
    caret.appendChild(svgIcon('ico', '<path d="m6 9 6 6 6-6"/>'));
    btn.appendChild(val);
    btn.appendChild(caret);
    if (label) {
      if (!label.id) { label.id = select.id + 'Label'; }
      btn.setAttribute('aria-labelledby', label.id + ' ' + val.id);
    }

    const menu = el('ul', 'select-menu');
    menu.id = select.id + 'Menu';
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;
    if (label) { menu.setAttribute('aria-labelledby', label.id); }

    const items = [];
    const labels = {};
    let placeholder = '';
    Array.prototype.forEach.call(select.options, function (opt, i) {
      if (!opt.value) {
        if (i === 0) { placeholder = opt.textContent.trim(); }
        return;
      }
      labels[opt.value] = opt.textContent.trim();
      const li = el('li', 'select-opt');
      li.id = select.id + 'Opt-' + opt.value;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      li.setAttribute('data-value', opt.value);
      const ico = el('span', 'select-opt-ico');
      ico.setAttribute('aria-hidden', 'true');
      ico.appendChild(svgIcon('ico', SELECT_ICONS[opt.value] || SELECT_ICONS.other));
      li.appendChild(ico);
      li.appendChild(el('span', 'select-opt-txt', labels[opt.value]));
      li.appendChild(svgIcon('select-opt-tick', '<path d="m5 13 4 4L19 7"/>'));
      menu.appendChild(li);
      items.push(li);
    });

    if (select.parentNode) { select.parentNode.insertBefore(wrap, select); }
    wrap.appendChild(select);
    wrap.appendChild(btn);
    wrap.appendChild(menu);
    select.classList.add('select-native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    if (label) { label.htmlFor = btn.id; }

    let open = false;
    let closingTimer = null;
    let active = -1;
    let typeBuf = '';
    let typeTimer = null;

    function itemFor(value) {
      for (let i = 0; i < items.length; i++) {
        if (items[i].getAttribute('data-value') === value) { return items[i]; }
      }
      return null;
    }
    function sync() {
      const v = select.value;
      const has = Object.prototype.hasOwnProperty.call(labels, v);
      val.textContent = has ? labels[v] : placeholder;
      btn.classList.toggle('has-value', has);
      items.forEach(function (li) {
        li.setAttribute('aria-selected', li.getAttribute('data-value') === v ? 'true' : 'false');
      });
    }
    function setActive(i, scroll) {
      if (!items.length) { return; }
      active = ((i % items.length) + items.length) % items.length;
      items.forEach(function (li, idx) { li.classList.toggle('is-active', idx === active); });
      const cur = items[active];
      btn.setAttribute('aria-activedescendant', cur.id);
      if (scroll) {
        const mr = menu.getBoundingClientRect();
        const cr = cur.getBoundingClientRect();
        if (cr.top < mr.top + 6) { menu.scrollTop -= (mr.top + 6 - cr.top); }
        else if (cr.bottom > mr.bottom - 6) { menu.scrollTop += (cr.bottom - (mr.bottom - 6)); }
      }
    }
    function openMenu(dir) {
      if (open || !items.length) { return; }
      window.clearTimeout(closingTimer);
      menu.classList.remove('is-closing');
      const rect = btn.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom - 14;
      const above = rect.top - 14;
      const est = Math.min(items.length * 50 + 14, 344);
      const up = below < Math.min(est, 220) && above > below;
      menu.classList.toggle('is-up', up);
      const room = Math.max(132, up ? above : below);
      menu.style.maxHeight = Math.min(344, room) + 'px';
      menu.hidden = false;
      open = true;
      btn.setAttribute('aria-expanded', 'true');
      const cur = items.indexOf(itemFor(select.value));
      setActive(cur >= 0 ? cur : (dir < 0 ? items.length - 1 : 0), true);
    }
    function closeMenu(refocus) {
      window.clearTimeout(closingTimer);
      if (refocus) { btn.focus(); }
      if (!open && menu.hidden) { return; }
      open = false;
      active = -1;
      btn.setAttribute('aria-expanded', 'false');
      btn.removeAttribute('aria-activedescendant');
      items.forEach(function (li) { li.classList.remove('is-active'); });
      if (menu.hidden) { return; }
      if (REDUCED.matches) {
        menu.classList.remove('is-closing');
        menu.hidden = true;
        return;
      }
      menu.classList.add('is-closing');
      closingTimer = window.setTimeout(function () {
        menu.classList.remove('is-closing');
        menu.hidden = true;
      }, 120);
    }
    function choose(i) {
      const li = items[i];
      if (!li) { return; }
      select.value = li.getAttribute('data-value');
      sync();
      closeMenu(true);
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }

    btn.addEventListener('click', function () {
      if (open) { closeMenu(false); } else { openMenu(0); }
    });
    btn.addEventListener('keydown', function (e) {
      const k = e.key;
      if (k === 'ArrowDown' || k === 'ArrowUp') {
        e.preventDefault();
        if (!open) { openMenu(k === 'ArrowUp' ? -1 : 0); }
        else { setActive(active + (k === 'ArrowDown' ? 1 : -1), true); }
      } else if (k === 'Home' || k === 'End') {
        if (open) { e.preventDefault(); setActive(k === 'Home' ? 0 : items.length - 1, true); }
      } else if (k === 'Enter' || k === ' ') {
        e.preventDefault();
        if (e.repeat) { return; }
        if (!open) { openMenu(0); }
        else if (active >= 0) { choose(active); }
      } else if (k === 'Escape') {
        if (open || menu.classList.contains('is-closing')) {
          e.preventDefault();
          e.stopPropagation();
          closeMenu(true);
        }
      } else if (k === 'Tab') {
        if (open) { closeMenu(false); }
      } else if (k === 'PageDown' || k === 'PageUp') {
        if (open) { e.preventDefault(); setActive(active + (k === 'PageDown' ? 5 : -5), true); }
      } else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && k !== ' ') {
        if (!open) { openMenu(0); }
        window.clearTimeout(typeTimer);
        typeBuf += k.toLowerCase();
        if (typeBuf.length > 1 && typeBuf.split('').every(function (c) { return c === typeBuf[0]; })) {
          typeBuf = typeBuf[0];
        }
        typeTimer = window.setTimeout(function () { typeBuf = ''; }, 500);
        const start = active < 0 ? 0 : active;
        for (let step = 0; step < items.length; step++) {
          const idx = (start + step) % items.length;
          const text = (labels[items[idx].getAttribute('data-value')] || '').toLowerCase();
          if (text.indexOf(typeBuf) === 0) { setActive(idx, true); break; }
        }
      }
    });
    menu.addEventListener('mousedown', function (e) { e.preventDefault(); });
    items.forEach(function (li, i) {
      li.addEventListener('pointermove', function (e) {
        if (open && e.pointerType === 'mouse' && active !== i) { setActive(i, false); }
      });
      li.addEventListener('click', function () { choose(i); });
    });
    select.addEventListener('change', sync);
    document.addEventListener('pointerdown', function (e) {
      if (open && !wrap.contains(e.target)) { closeMenu(false); }
    });
    wrap.addEventListener('focusout', function (e) {
      if (open && !wrap.contains(e.relatedTarget)) { closeMenu(false); }
    });
    window.addEventListener('resize', function () { if (open) { closeMenu(false); } });
    if (select.form) {
      select.form.addEventListener('reset', function () { window.setTimeout(sync, 0); });
    }

    const ui = { trigger: btn, sync: sync, close: function () { closeMenu(false); } };
    select._ui = ui;
    sync();
    return ui;
  }

  /* ------------------------------------------------------------------
     Brief form · custom business-type dropdown, quick chips, adaptive
     placeholder, auto-grow, counter, live preview, validation with polite
     error announcements, WhatsApp handoff with popup-blocked fallback,
     copy-message fallback.
     No-JS fallback: the native select and the form GET wa.me with the raw
     field values.
  ------------------------------------------------------------------ */
  function initForm() {
    const form = $('#briefForm');
    if (!form) { return; }
    const nameF = $('#fName');
    const typeF = $('#fType');
    const msgF = $('#fMsg');
    const countEl = $('#msgCount');
    const preview = $('#msgPreview');
    const copyBtn = $('#copyMsg');
    const sendBtn = $('#formSend');
    const sendLabel = $('#formSendLabel');
    const fallback = $('#waFallback');
    const fallbackLink = $('#waFallbackLink');
    if (!nameF || !typeF || !msgF) { return; }
    const typeUI = enhanceSelect(typeF);
    const typeControl = typeUI ? typeUI.trigger : typeF;
    /* Native bubbles would stop the submit event before the inline,
       announced error messages below can appear; validation is ours. */
    form.noValidate = true;

    function message(forPreview) {
      let n = nameF.value.trim();
      let t = typeF.value ? (S.form.typeLabels[typeF.value] || typeF.value) : '';
      let x = msgF.value.trim();
      if (forPreview) {
        if (!n) { n = S.form.ellipsis; }
        if (!t) { t = S.form.ellipsis; }
        if (!x) { x = S.form.ellipsis; }
      }
      return S.form.msg(n, t, x);
    }
    function fieldOf(input) { return input.closest('.field'); }
    function clearError(input) {
      const f = fieldOf(input);
      if (f) { f.classList.remove('has-error'); }
      input.removeAttribute('aria-invalid');
      if (input === typeF) { typeControl.removeAttribute('aria-invalid'); }
    }
    function grow() {
      msgF.style.height = 'auto';
      msgF.style.height = Math.min(msgF.scrollHeight, 320) + 'px';
    }
    function refresh() {
      if (countEl) { countEl.textContent = msgF.value.length + ' / ' + MSG_MAX; }
      if (preview) { preview.textContent = message(true); }
      if (sendBtn) { sendBtn.classList.remove('is-done'); }
      if (sendLabel) { sendLabel.textContent = S.form.sendLabel; }
    }

    $$('.qchip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        let t = msgF.value;
        if (t && !/\s$/.test(t)) { t += ' '; }
        msgF.value = t + chip.getAttribute('data-insert');
        clearError(msgF);
        msgF.focus();
        grow();
        refresh();
      });
    });

    typeF.addEventListener('change', function () {
      msgF.placeholder = S.form.placeholders[typeF.value] || S.form.placeholders.other;
      clearError(typeF);
      refresh();
    });
    nameF.addEventListener('input', function () { clearError(nameF); refresh(); });
    msgF.addEventListener('input', function () { clearError(msgF); grow(); refresh(); });

    /* keep the focused field visible when the on-screen keyboard opens */
    [nameF, typeControl, msgF].forEach(function (input) {
      input.addEventListener('focus', function () {
        window.setTimeout(function () { smoothCenter(input); }, 250);
      });
    });

    /* errors appear on submit and clear on input; announce politely */
    $$('.err', form).forEach(function (e) { e.setAttribute('aria-live', 'polite'); });

    function validate() {
      let ok = true, firstBad = null;
      function check(input, bad) {
        const f = fieldOf(input);
        if (!f) { return; }
        const ctrl = input === typeF ? typeControl : input;
        if (bad) {
          f.classList.add('has-error');
          ctrl.setAttribute('aria-invalid', 'true');
          ok = false;
          if (!firstBad) { firstBad = ctrl; }
        } else {
          f.classList.remove('has-error');
          ctrl.removeAttribute('aria-invalid');
          if (ctrl !== input) { input.removeAttribute('aria-invalid'); }
        }
      }
      check(nameF, !nameF.value.trim());
      check(typeF, !typeF.value);
      check(msgF, !msgF.value.trim());
      if (firstBad) { firstBad.focus(); }
      return ok;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (fallback) { fallback.hidden = true; }
      if (!validate()) { return; }
      const url = waLink(message(false));
      let win = null;
      /* Do not pass 'noopener' to window.open: the spec makes it return null
         even on success. Opening a blank tab and severing opener keeps the
         popup-blocker check working. */
      try { win = window.open(url, '_blank'); } catch (err) { win = null; }
      if (win) {
        try { win.opener = null; } catch (err) { /* cross-origin or closed */ }
      }
      sendBtn.classList.add('is-done');
      if (win) {
        sendLabel.textContent = S.form.opened;
        announce(S.form.opened);
      } else {
        sendLabel.textContent = S.form.ready;
        if (fallback && fallbackLink) {
          fallbackLink.setAttribute('href', url);
          fallback.hidden = false;
          fallbackLink.focus();
        }
        announce(S.form.blocked);
      }
    });

    if (copyBtn) {
      const copyLabel = copyBtn.querySelector('span');
      const copyLabelOrig = copyLabel ? copyLabel.textContent : '';
      copyBtn.addEventListener('click', function () {
        copyText(message(true)).then(function () {
          if (copyLabel) { copyLabel.textContent = S.copied; }
          window.clearTimeout(copyBtn._copyTimer);
          copyBtn._copyTimer = window.setTimeout(function () {
            if (copyLabel) { copyLabel.textContent = copyLabelOrig; }
          }, 1600);
          announce(S.copied);
        });
      });
    }

    msgF.placeholder = S.form.placeholders.other;
    grow();
    refresh();
  }

  /* ------------------------------------------------------------------
     Copy buttons (contact rows) · clipboard with legacy fallback
  ------------------------------------------------------------------ */
  function initCopyButtons() {
    $$('.copy-btn[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        copyText(btn.getAttribute('data-copy')).then(function () {
          flashCopied(btn);
          announce(S.copied);
        });
      });
    });
  }

  /* ------------------------------------------------------------------
     Sticky mobile CTA bar · appears past the hero, hides over the
     contact form, the footer, or while the nav sheet is open
  ------------------------------------------------------------------ */
  const ctabarState = { pastHero: false, contact: false, footer: false };
  function updateCtabar() {
    const bar = $('#ctabar');
    if (!bar) { return; }
    const on = ctabarState.pastHero && !ctabarState.contact && !ctabarState.footer && !panelState.open;
    bar.classList.toggle('is-on', on);
  }
  function initCtabar() {
    const bar = $('#ctabar');
    if (!bar || !('IntersectionObserver' in window)) { return; }
    function watch(node, key, invert) {
      if (!node) { return; }
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          ctabarState[key] = invert ? !e.isIntersecting : e.isIntersecting;
          updateCtabar();
        });
      }, { threshold: 0.05 });
      io.observe(node);
    }
    watch($('.hero'), 'pastHero', true);
    watch($('.form-card'), 'contact', false);
    watch($('.site-footer'), 'footer', false);
    updateCtabar();
  }

  /* ------------------------------------------------------------------
     Footer year · static 2026 in the markup, replaced with the live
     year when the script runs
  ------------------------------------------------------------------ */
  function initYear() {
    const y = $('#fyear');
    if (y) { y.textContent = String(new Date().getFullYear()); }
  }

  /* ------------------------------------------------------------------
     Boot · every init guards its own markup, so the same file serves
     the home pages and the simpler legal and 404 pages
  ------------------------------------------------------------------ */
  initTheme();
  initHeader();
  initSmoothScroll();
  initScrollspy();
  initPanel();
  initShowcase();
  initEstimator();
  initForm();
  initCopyButtons();
  initCtabar();
  initYear();
})();