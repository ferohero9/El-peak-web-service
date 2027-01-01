/* ==========================================================================
   NILE MOBILES — fictional electronics store demo (El-Peak Studio)
   Vanilla JS. Products, prices, offers and the shop are invented.
   Preview only: no network requests, no real orders or payments.
   The only thing stored is the preview cart in localStorage ("nile-cart").
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
  var SCROLL_BEHAVIOR = REDUCED.matches ? 'auto' : 'smooth';

  var CART_KEY = 'nile-cart';
  var MAX_CART = 20;       // max total items in the preview cart
  var MAX_LINE = 10;       // max quantity picked in quick view
  var FREE_SHIP = 5000;    // fictional free-delivery threshold (EGP)
  var SHIP_COST = 60;      // fictional delivery fee (EGP)

  var CATS = { phones: 'Phones', audio: 'Audio', tablets: 'Tablets', wearables: 'Wearables', power: 'Power' };

  /* ---------------------------------------------------------------
     PRODUCTS — ten fictional products with illustrative EGP prices.
     --------------------------------------------------------------- */
  var PRODUCTS = [
    {
      id: 'aurora', name: 'Nile Phone Aurora', cat: 'phones', price: 24999, was: 27499,
      badge: 'New', badgeDark: false, featured: 1,
      tag: '6.7″ AMOLED · 256 GB · 5G',
      img: 'assets/e-phone-aurora.webp',
      alt: 'Nile Phone Aurora, a slim modern smartphone with a purple-blue gradient wallpaper, shown front and back.',
      desc: 'The flagship of this fictional shelf: a bright 120 Hz screen, a 50 MP main camera and a battery the story says lasts a full day and a half. Comes in a box that exists only in this sentence.',
      specs: [
        ['Display', '6.7″ AMOLED, 120 Hz'],
        ['Storage', '256 GB (no expansion)'],
        ['Camera', '50 MP main + 12 MP ultra-wide + 8 MP front'],
        ['Battery', '5,000 mAh · 67 W demo charging']
      ],
      kw: 'phone smartphone mobile aurora 5g camera'
    },
    {
      id: 'fold', name: 'Nile Phone Fold', cat: 'phones', price: 54999, was: 59999,
      badge: 'New', badgeDark: true, featured: 2,
      tag: '7.6″ foldable · 512 GB · 5G',
      img: 'assets/e-phone-fold.webp',
      alt: 'Nile Phone Fold, a fictional foldable smartphone shown partly open with a split screen wallpaper.',
      desc: 'A fictional foldable that opens into a small tablet and closes into a thick, satisfying square. Two screens, a crease we promise is barely there, and a price that is pure fiction.',
      specs: [
        ['Main screen', '7.6″ foldable AMOLED'],
        ['Cover screen', '6.2″ AMOLED'],
        ['Storage', '512 GB'],
        ['Battery', '4,800 mAh · 45 W demo charging']
      ],
      kw: 'phone foldable fold smartphone mobile 5g'
    },
    {
      id: 'pearl', name: 'Nile Phone Pearl', cat: 'phones', price: 18499,
      badge: 'Popular', badgeDark: false, featured: 5,
      tag: '6.4″ OLED · 128 GB · 5G',
      img: 'assets/e-phone-pearl.webp',
      alt: 'Nile Phone Pearl, a pale pearl-coloured smartphone with a soft gradient screen, shown front and back.',
      desc: 'The calm middle of the range: a pearl-white shell, a 6.4-inch OLED display and enough storage for every photo you would take if this phone were real. Which it is not.',
      specs: [
        ['Display', '6.4″ OLED, 90 Hz'],
        ['Storage', '128 GB'],
        ['Camera', '48 MP main + 8 MP front'],
        ['Battery', '4,500 mAh · 33 W demo charging']
      ],
      kw: 'phone smartphone mobile pearl 5g'
    },
    {
      id: 'onyx', name: 'Nile Phone Onyx', cat: 'phones', price: 15999,
      badge: '', badgeDark: false, featured: 8,
      tag: '6.5″ LCD · 128 GB · 4G',
      img: 'assets/e-phone-onyx.webp',
      alt: 'Nile Phone Onyx, a matte black smartphone with a dark monochrome wallpaper, shown front and back.',
      desc: 'A fictional everyday phone in matte black. No fireworks: a reliable screen, a two-day battery in theory, and a price that leaves room for a nice case in the same imaginary basket.',
      specs: [
        ['Display', '6.5″ LCD, 90 Hz'],
        ['Storage', '128 GB + microSD'],
        ['Camera', '50 MP main + 8 MP front'],
        ['Battery', '5,500 mAh · 18 W demo charging']
      ],
      kw: 'phone smartphone mobile onyx black budget'
    },
    {
      id: 'earbuds', name: 'Nile Buds', cat: 'audio', price: 2499, was: 2999,
      badge: 'Deal', badgeDark: false, featured: 6,
      tag: 'True wireless · ANC · 28 h',
      img: 'assets/e-earbuds.webp',
      alt: 'Nile Buds, a pair of fictional white wireless earbuds resting beside their open charging case.',
      desc: 'Small white earbuds that would fit in a coin pocket if pockets were included. Active noise cancellation, a transparency mode and a case that the story says keeps going for 28 hours.',
      specs: [
        ['Type', 'True wireless in-ear'],
        ['Noise control', 'ANC + transparency'],
        ['Battery', '7 h buds · 28 h with case'],
        ['Charging', 'USB-C · demo wireless pad']
      ],
      kw: 'audio earbuds buds headphones wireless anc'
    },
    {
      id: 'speaker', name: 'Nile Sound Mini', cat: 'audio', price: 4299,
      badge: '', badgeDark: false, featured: 7,
      tag: 'Portable speaker · 16 h · IPX7',
      img: 'assets/e-speaker.webp',
      alt: 'Nile Sound Mini, a fictional portable fabric-covered speaker with a small control strip on top.',
      desc: 'A palm-sized fictional speaker with more low end than seems polite. Splash-proof, pair-able in stereo, and loud enough for a balcony dinner that nobody is actually hosting.',
      specs: [
        ['Output', '20 W · 2-way driver'],
        ['Battery', '16 h at half volume (claimed)'],
        ['Water resistance', 'IPX7 fictional rating'],
        ['Pairing', 'Bluetooth 5.3 · stereo pair']
      ],
      kw: 'audio speaker bluetooth portable sound'
    },
    {
      id: 'padmini', name: 'Nile Pad Mini', cat: 'tablets', price: 11499,
      badge: '', badgeDark: false, featured: 4,
      tag: '8.4″ · 128 GB · stylus-ready',
      img: 'assets/e-pad-mini.webp',
      alt: 'Nile Pad Mini, a fictional compact tablet with a colourful illustrated wallpaper and slim bezels.',
      desc: 'The tablet in the hero photograph: small enough for one hand, bright enough for a kitchen recipe or a long comic. Works with an imaginary stylus sold separately — very separately.',
      specs: [
        ['Display', '8.4″ 2.5K, 120 Hz'],
        ['Storage', '128 GB'],
        ['Battery', '6,400 mAh · 33 W demo charging'],
        ['Extras', 'Stylus-ready · dual speakers']
      ],
      kw: 'tablet tablets pad mini slate reading stylus'
    },
    {
      id: 'padair', name: 'Nile Pad Air', cat: 'tablets', price: 21999, was: 23999,
      badge: '', badgeDark: false, featured: 9,
      tag: '11″ · 256 GB · keyboard-ready',
      img: 'assets/e-tablet.webp',
      alt: 'Nile Pad Air, a fictional slim tablet in landscape orientation showing a clean blue workspace screen.',
      desc: 'The larger fictional tablet: an 11-inch canvas for notes, films and half-finished drawings. Add a keyboard case that exists only in the copy and it is almost a laptop. Almost.',
      specs: [
        ['Display', '11″ 2.8K, 144 Hz'],
        ['Storage', '256 GB'],
        ['Battery', '8,600 mAh · 45 W demo charging'],
        ['Extras', 'Keyboard-ready · quad speakers']
      ],
      kw: 'tablet tablets pad air slate work drawing'
    },
    {
      id: 'watch', name: 'Nile Watch S2', cat: 'wearables', price: 6999, was: 7999,
      badge: 'Deal', badgeDark: true, featured: 3,
      tag: '1.9″ AMOLED · GPS · 7-day battery',
      img: 'assets/e-watch.webp',
      alt: 'Nile Watch S2, a fictional black smartwatch with a square AMOLED display and silicone strap.',
      desc: 'This week’s fictional deal: a square-faced smartwatch with built-in GPS, heart-rate and sleep tracking that would be surprisingly thorough, and a week of battery between charges in the story.',
      specs: [
        ['Display', '1.9″ AMOLED, always-on'],
        ['Sensors', 'GPS · heart rate · SpO₂ (demo)'],
        ['Battery', '7 days typical (claimed)'],
        ['Water resistance', '5 ATM fictional rating']
      ],
      kw: 'watch smartwatch wearables wearable fitness gps deal'
    },
    {
      id: 'power', name: 'Nile Power 20K', cat: 'power', price: 1899,
      badge: '', badgeDark: false, featured: 10,
      tag: '20,000 mAh · 22.5 W · USB-C',
      img: 'assets/e-powerbank.webp',
      alt: 'Nile Power 20K, a fictional slim black power bank with a small digital charge indicator.',
      desc: 'A fictional brick of stored electricity: 20,000 mAh, a small screen that shows the percentage, and enough ports to rescue a phone and earbuds at the same time. Charges nothing real.',
      specs: [
        ['Capacity', '20,000 mAh'],
        ['Output', '22.5 W USB-C PD + USB-A'],
        ['Display', 'LED charge percentage'],
        ['Extras', 'Pass-through demo charging']
      ],
      kw: 'power powerbank battery charger charging usb c'
    }
  ];

  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });
  var total = PRODUCTS.length;

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function num(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function egp(n) { return 'EGP ' + num(n); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  /* ---------------------------------------------------------------
     PREVIEW CART — localStorage "nile-cart" -> { productId: qty }
     Everything here is safe-guarded: corrupt or foreign data is ignored.
     --------------------------------------------------------------- */
  var cart = {};

  function sanitizeCart(raw) {
    var out = {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) { return out; }
    var sum = 0;
    Object.keys(raw).forEach(function (id) {
      if (!byId[id]) { return; }
      var q = Number(raw[id]);
      if (!isFinite(q) || q < 1) { return; }
      q = Math.min(MAX_LINE, Math.floor(q));
      q = Math.min(q, MAX_CART - sum);
      if (q < 1) { return; }
      out[id] = q;
      sum += q;
    });
    return out;
  }

  function loadCart() {
    try {
      var raw = window.localStorage.getItem(CART_KEY);
      if (!raw) { return {}; }
      return sanitizeCart(JSON.parse(raw));
    } catch (err) {
      return {};
    }
  }

  function saveCart() {
    try {
      if (Object.keys(cart).length === 0) { window.localStorage.removeItem(CART_KEY); }
      else { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
    } catch (err) { /* storage unavailable — cart still works in memory */ }
  }

  function cartCount() {
    return Object.keys(cart).reduce(function (n, id) { return n + cart[id]; }, 0);
  }
  function cartSubtotal() {
    return Object.keys(cart).reduce(function (n, id) { return n + cart[id] * byId[id].price; }, 0);
  }
  function shipCost(sub) {
    return sub >= FREE_SHIP || sub === 0 ? 0 : SHIP_COST;
  }

  /* ---------------- element refs ---------------- */
  var grid = $('#productGrid');
  var emptyBox = $('#shopEmpty');
  var emptyTitle = $('#emptyTitle');
  var emptyText = $('#emptyText');
  var statusEl = $('#shopStatus');
  var searchForm = $('#searchForm');
  var searchInput = $('#searchInput');
  var searchClear = $('#searchClear');
  var sortSelect = $('#sortSelect');
  var catChips = $$('#catChips .chip');
  var toastEl = $('#toast');

  var state = { q: '', cat: 'all', sort: 'featured' };

  /* ---------------------------------------------------------------
     Shop: filter, sort, render
     --------------------------------------------------------------- */
  function results() {
    var q = state.q.trim().toLowerCase();
    var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    var list = PRODUCTS.filter(function (p) {
      if (state.cat !== 'all' && p.cat !== state.cat) { return false; }
      if (!tokens.length) { return true; }
      var hay = (p.name + ' ' + p.tag + ' ' + CATS[p.cat] + ' ' + p.kw + ' ' + p.id + ' ' + p.price).toLowerCase();
      return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
    });
    list.sort(function (a, b) {
      if (state.sort === 'price-asc') { return a.price - b.price; }
      if (state.sort === 'price-desc') { return b.price - a.price; }
      if (state.sort === 'name-asc') { return a.name.localeCompare(b.name); }
      return a.featured - b.featured;
    });
    return list;
  }

  var SVG_PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var SVG_BAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1.2 11.2a1.5 1.5 0 0 1-1.5 1.8H6.3a1.5 1.5 0 0 1-1.5-1.8L6 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';

  function cardHTML(p) {
    var badge = p.badge ? '<span class="pcard__badge' + (p.badgeDark ? ' pcard__badge--dark' : '') + '">' + esc(p.badge) + '</span>' : '';
    return '' +
      '<article class="pcard" data-id="' + p.id + '">' +
        '<div class="pcard__media">' +
          '<button class="pcard__imgbtn" type="button" data-view="' + p.id + '" aria-label="Quick look: ' + esc(p.name) + ', ' + egp(p.price) + '">' +
            '<img src="' + p.img + '" alt="' + esc(p.alt) + '" width="800" height="800" loading="lazy" decoding="async">' +
          '</button>' +
          badge +
        '</div>' +
        '<div class="pcard__body">' +
          '<p class="pcard__cat">' + esc(CATS[p.cat]) + '</p>' +
          '<h3 class="pcard__name"><button type="button" data-view="' + p.id + '">' + esc(p.name) + '</button></h3>' +
          '<p class="pcard__tag">' + esc(p.tag) + '</p>' +
          '<p class="pcard__pricing">' +
            '<span class="pcard__price">' + egp(p.price) + '</span>' +
            (p.was ? '<s class="pcard__was" aria-label="Was ' + egp(p.was) + '">' + egp(p.was) + '</s>' : '') +
          '</p>' +
          '<button class="pcard__add" type="button" data-add="' + p.id + '" data-qty="1" aria-label="Add ' + esc(p.name) + ' to cart, ' + egp(p.price) + '">' + SVG_BAG + '<span>Add to cart</span></button>' +
        '</div>' +
      '</article>';
  }

  function render() {
    var list = results();

    if (grid) { grid.innerHTML = list.map(cardHTML).join(''); }

    if (statusEl) {
      var filtered = state.q.trim() !== '' || state.cat !== 'all';
      statusEl.innerHTML = 'Showing <b>' + list.length + '</b> of ' + total + ' products' + (filtered ? ' · filtered' : '');
    }

    catChips.forEach(function (c) {
      c.setAttribute('aria-pressed', String(c.getAttribute('data-cat') === state.cat));
    });

    if (searchClear) { searchClear.hidden = searchInput.value === ''; }

    if (emptyBox) {
      var empty = list.length === 0;
      emptyBox.hidden = !empty;
      if (empty) {
        var q = state.q.trim();
        if (q) {
          emptyTitle.textContent = 'Nothing on the shelf matches “' + q + '”.';
          emptyText.textContent = 'Try a shorter word like “phone”, “audio” or “watch” — or clear the search to browse all ten fictional products.';
        } else {
          var catName = state.cat !== 'all' ? CATS[state.cat] : 'this category';
          emptyTitle.textContent = 'No demo ' + catName.toLowerCase() + ' in this mix.';
          emptyText.textContent = 'This fictional shelf is a small one. Choose “All” to see every product again.';
        }
      }
    }
    if (searchInput && searchInput.value !== state.q) { searchInput.value = state.q; }
  }

  function scrollToShop() {
    var target = $('#shop');
    if (!target) { return; }
    var sticky = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sticky'), 10) || 0;
    var top = target.getBoundingClientRect().top + window.pageYOffset - sticky - 6;
    window.scrollTo({ top: Math.max(0, top), behavior: SCROLL_BEHAVIOR });
  }

  function resetShop() {
    state.q = '';
    state.cat = 'all';
    state.sort = 'featured';
    if (sortSelect) { sortSelect.value = 'featured'; }
    if (searchInput) { searchInput.value = ''; }
    render();
  }

  /* ---------------- shop events ---------------- */
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.q = searchInput.value;
      render();
    });
  }
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) { e.preventDefault(); render(); });
  }
  if (searchClear) {
    searchClear.addEventListener('click', function () {
      state.q = '';
      if (searchInput) { searchInput.value = ''; searchInput.focus(); }
      render();
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', function () { state.sort = sortSelect.value; render(); });
  }
  catChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.cat = chip.getAttribute('data-cat') || 'all';
      render();
      if (window.scrollY > 240) { scrollToShop(); }
    });
  });
  var emptyReset = $('#emptyReset');
  if (emptyReset) {
    emptyReset.addEventListener('click', function () {
      resetShop();
      if (searchInput) { searchInput.focus({ preventScroll: true }); }
    });
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) { return; }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    if (toastTimer) { window.clearTimeout(toastTimer); }
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ---------------------------------------------------------------
     Cart: add / set quantity / remove / clear
     --------------------------------------------------------------- */
  function syncCount(bump) {
    var n = cartCount();
    $$('[data-count]').forEach(function (el) { el.textContent = String(n); });
    if (bump) {
      $$('.cartbtn__count').forEach(function (el) {
        el.classList.remove('is-bump');
        void el.offsetWidth;
        el.classList.add('is-bump');
      });
    }
  }

  function addToCart(id, qty, opts) {
    opts = opts || {};
    var p = byId[id];
    if (!p) { return false; }
    qty = Math.max(1, Math.floor(Number(qty) || 1));
    var have = cartCount();
    if (have >= MAX_CART) {
      toast('Your preview cart is full (' + MAX_CART + ' items). Remove something to add more.');
      return false;
    }
    var current = cart[id] || 0;
    var roomInLine = Math.max(0, MAX_LINE - current);
    var roomTotal = MAX_CART - have;
    var add = Math.min(qty, roomInLine, roomTotal);
    if (add < 1) {
      toast('Quick view allows up to ' + MAX_LINE + ' of one product.');
      return false;
    }
    cart[id] = current + add;
    saveCart();
    syncCount(true);
    if (!opts.silent) {
      if (add < qty) {
        toast('Added ' + add + ' × ' + p.name + ' — the preview cart is capped at ' + MAX_CART + ' items.');
      } else {
        toast('Added to preview cart: ' + add + ' × ' + p.name + '.');
      }
    }
    renderCart();
    return true;
  }

  function setQty(id, qty) {
    if (!byId[id] || !cart[id]) { return; }
    qty = Math.floor(Number(qty) || 0);
    if (qty <= 0) {
      delete cart[id];
    } else {
      var others = cartCount() - cart[id];
      qty = Math.min(MAX_LINE, qty, MAX_CART - others);
      if (qty < 1) { return; }
      cart[id] = qty;
    }
    saveCart();
    syncCount(true);
    renderCart();
  }

  function clearCart(silent) {
    cart = {};
    saveCart();
    syncCount(false);
    renderCart();
    if (!silent) { toast('Preview cart cleared.'); }
  }

  /* ---------------------------------------------------------------
     Cart drawer rendering + views
     --------------------------------------------------------------- */
  var drawer = $('#cartDrawer');
  var cartView = $('#cartView');
  var checkoutView = $('#checkoutView');
  var doneView = $('#doneView');
  var cartItemsEl = $('#cartItems');
  var cartEmpty = $('#cartEmpty');
  var cartFoot = $('#cartFoot');
  var shipBox = $('#shipBox');
  var shipMsg = $('#shipMsg');
  var shipBar = $('#shipBar');
  var shipFill = $('#shipFill');
  var shipCostEl = $('#shipCost');
  var subtotalEls = $$('[data-subtotal]');
  var totalEls = $$('[data-total]');
  var checkoutCountEls = $$('[data-checkout-count]');
  var checkoutTotalEls = $$('[data-checkout-total]');
  var CAT_LABELS = CATS;

  var SVG_MINUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>';
  var SVG_PLUS_S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var SVG_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  function renderCart() {
    var ids = Object.keys(cart);
    var count = cartCount();
    var sub = cartSubtotal();
    var ship = shipCost(sub);
    var grand = sub + ship;

    if (cartItemsEl) {
      cartItemsEl.innerHTML = ids.map(function (id) {
        var p = byId[id];
        var q = cart[id];
        return '' +
          '<li class="citem" data-id="' + id + '">' +
            '<img class="citem__img" src="' + p.img + '" alt="" width="74" height="74" loading="lazy" decoding="async">' +
            '<div class="citem__main">' +
              '<div class="citem__top">' +
                '<p class="citem__name">' + esc(p.name) + '</p>' +
                '<button class="citem__rm" type="button" data-rm="' + id + '" aria-label="Remove ' + esc(p.name) + ' from cart">' + SVG_X + '</button>' +
              '</div>' +
              '<p class="citem__unit">' + egp(p.price) + ' each · ' + esc(CAT_LABELS[p.cat]) + '</p>' +
              '<div class="citem__bottom">' +
                '<div class="qty" role="group" aria-label="Quantity for ' + esc(p.name) + '">' +
                  '<button type="button" data-dec="' + id + '" aria-label="Decrease quantity of ' + esc(p.name) + '"' + (q <= 1 ? '' : '') + '>' + SVG_MINUS + '</button>' +
                  '<output aria-label="Quantity of ' + esc(p.name) + '">' + q + '</output>' +
                  '<button type="button" data-inc="' + id + '" aria-label="Increase quantity of ' + esc(p.name) + '"' + (q >= MAX_LINE || count >= MAX_CART ? ' disabled' : '') + '>' + SVG_PLUS_S + '</button>' +
                '</div>' +
                '<span class="citem__total">' + egp(p.price * q) + '</span>' +
              '</div>' +
            '</div>' +
          '</li>';
      }).join('');
    }

    var empty = count === 0;
    if (cartEmpty) { cartEmpty.hidden = !empty; }
    if (cartFoot) { cartFoot.hidden = empty; }
    if (shipBox) { shipBox.hidden = empty; }
    if (cartItemsEl) { cartItemsEl.hidden = empty; }

    subtotalEls.forEach(function (el) { el.textContent = egp(sub); });
    totalEls.forEach(function (el) { el.textContent = egp(grand); });
    if (shipCostEl) { shipCostEl.textContent = ship === 0 ? 'Free (fictional)' : egp(ship); }

    if (shipMsg && shipBar && shipFill) {
      var pct = Math.max(0, Math.min(100, (sub / FREE_SHIP) * 100));
      shipFill.style.width = pct + '%';
      if (sub >= FREE_SHIP) {
        shipBar.classList.add('is-full');
        shipMsg.innerHTML = 'Fictional free delivery unlocked. Nothing will actually be delivered.';
      } else {
        shipBar.classList.remove('is-full');
        shipMsg.innerHTML = 'Add <b>' + egp(FREE_SHIP - sub) + '</b> for fictional free delivery';
      }
    }

    checkoutCountEls.forEach(function (el) { el.textContent = plural(count, 'item', 'items'); });
    checkoutTotalEls.forEach(function (el) { el.textContent = egp(grand); });
  }

  function showView(name) {
    if (!drawer) { return; }
    if (cartView) { cartView.hidden = name !== 'cart'; }
    if (checkoutView) { checkoutView.hidden = name !== 'checkout'; }
    if (doneView) { doneView.hidden = name !== 'done'; }
    var view = name === 'cart' ? cartView : name === 'checkout' ? checkoutView : doneView;
    if (view) { view.scrollTop = 0; }
    var label = drawer.querySelector('.drawer__bar h2');
    if (label) {
      label.childNodes[0].nodeValue = name === 'checkout' ? 'Demo checkout ' : name === 'done' ? 'Order preview ' : 'Your cart ';
    }
  }

  function openCart(view) {
    if (!drawer) { return; }
    renderCart();
    showView(view || 'cart');
    if (!drawer.open) { drawer.showModal(); }
    document.documentElement.classList.add('has-modal');
  }
  function closeCart() {
    if (drawer && drawer.open) { drawer.close(); }
  }

  if (drawer) {
    drawer.addEventListener('close', function () {
      if (!document.querySelector('dialog[open]')) { document.documentElement.classList.remove('has-modal'); }
    });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) { closeCart(); return; }

      var rm = e.target.closest('[data-rm]');
      if (rm) { setQty(rm.getAttribute('data-rm'), 0); return; }

      var inc = e.target.closest('[data-inc]');
      if (inc) {
        var id = inc.getAttribute('data-inc');
        if (cart[id]) {
          if (cart[id] >= MAX_LINE) { toast('Quick view allows up to ' + MAX_LINE + ' of one product.'); return; }
          if (cartCount() >= MAX_CART) { toast('Your preview cart is full (' + MAX_CART + ' items).'); return; }
          setQty(id, cart[id] + 1);
        }
        return;
      }
      var dec = e.target.closest('[data-dec]');
      if (dec) {
        var id2 = dec.getAttribute('data-dec');
        if (cart[id2]) { setQty(id2, cart[id2] - 1); }
        return;
      }

      if (e.target.closest('[data-close-cart]')) { closeCart(); return; }

      if (e.target.closest('[data-browse-cart]')) {
        closeCart();
        window.setTimeout(function () { scrollToShop(); }, 60);
        return;
      }

      if (e.target.closest('[data-back-cart]')) { showView('cart'); return; }

      if (e.target.closest('[data-clear-cart]')) {
        clearCart(false);
        return;
      }

      if (e.target.closest('#toCheckout')) {
        if (cartCount() === 0) { return; }
        renderCart();
        showView('checkout');
        var first = $('#coName');
        if (first) { first.focus({ preventScroll: true }); }
        return;
      }

      if (e.target.closest('[data-startover]')) {
        clearCart(true);
        resetCheckout();
        showView('cart');
        toast('Cart cleared. The demo shelf is yours.');
        return;
      }
    });
  }

  /* ---------------------------------------------------------------
     Demo checkout — validated in-page, nothing is sent or charged.
     --------------------------------------------------------------- */
  var checkoutForm = $('#checkoutForm');
  var coName = $('#coName');
  var coPhone = $('#coPhone');
  var coCity = $('#coCity');
  var coAddress = $('#coAddress');
  var doneRef = $('#doneRef');
  var doneSummary = $('#doneSummary');
  var doneTitle = $('#doneTitle');

  function setError(name, msg) {
    if (!checkoutForm) { return; }
    var box = checkoutForm.querySelector('[data-cfield="' + name + '"]');
    if (!box) { return; }
    box.classList.toggle('is-invalid', !!msg);
    var err = box.querySelector('.err');
    if (err) { err.textContent = msg || ''; }
    $$('input, select, textarea', box).forEach(function (c) {
      if (msg) { c.setAttribute('aria-invalid', 'true'); }
      else { c.removeAttribute('aria-invalid'); }
    });
  }

  function resetCheckout() {
    if (!checkoutForm) { return; }
    checkoutForm.reset();
    ['name', 'phone', 'city', 'address'].forEach(function (n) { setError(n, ''); });
    var cash = checkoutForm.querySelector('input[name="pay"][value^="Cash"]');
    if (cash) { cash.checked = true; }
  }

  function validateCheckout() {
    var ok = true;
    var firstBad = null;

    var name = (coName.value || '').replace(/\s+/g, ' ').trim();
    var nameMsg = '';
    if (!name) { nameMsg = 'Please add your name.'; }
    else if (name.length < 2) { nameMsg = 'That looks a little short — please enter your full name.'; }
    else if (!/[A-Za-z\u0600-\u06FF]/.test(name)) { nameMsg = 'Please enter a name using letters.'; }
    setError('name', nameMsg);
    if (nameMsg) { ok = false; firstBad = firstBad || coName; }

    var rawPhone = (coPhone.value || '').trim();
    var digits = rawPhone.replace(/[^\d]/g, '');
    var phoneMsg = '';
    if (!rawPhone) { phoneMsg = 'Please add a phone number (any dummy number works).'; }
    else if (!/^\+?[\d\s().-]+$/.test(rawPhone)) { phoneMsg = 'Please use digits, spaces, brackets or a leading + only.'; }
    else if (digits.length < 8 || digits.length > 15) { phoneMsg = 'Please enter between 8 and 15 digits.'; }
    setError('phone', phoneMsg);
    if (phoneMsg) { ok = false; firstBad = firstBad || coPhone; }

    var cityMsg = coCity.value ? '' : 'Please choose a city.';
    setError('city', cityMsg);
    if (cityMsg) { ok = false; firstBad = firstBad || coCity; }

    var address = (coAddress.value || '').replace(/\s+/g, ' ').trim();
    var addressMsg = '';
    if (!address) { addressMsg = 'Please add a delivery address — anything invented is fine.'; }
    else if (address.length < 6) { addressMsg = 'Please make the address a little longer.'; }
    setError('address', addressMsg);
    if (addressMsg) { ok = false; firstBad = firstBad || coAddress; }

    if (!ok && firstBad) { firstBad.focus(); }
    return ok;
  }

  function demoRef() {
    var n = String(Date.now()).slice(-6);
    return 'NM-' + ('000000' + n).slice(-6);
  }

  function showDone() {
    if (!doneSummary) { return; }
    var count = cartCount();
    var sub = cartSubtotal();
    var ship = shipCost(sub);
    var grand = sub + ship;
    var payEl = checkoutForm.querySelector('input[name="pay"]:checked');
    var pay = payEl ? payEl.value : 'Cash on delivery (demo)';
    var rows = [
      ['Items', plural(count, 'fictional product', 'fictional products')],
      ['Subtotal', egp(sub)],
      ['Fictional delivery', ship === 0 ? 'Free' : egp(ship)],
      ['Total', egp(grand), true],
      ['Name', (coName.value || '').replace(/\s+/g, ' ').trim()],
      ['Phone', (coPhone.value || '').trim()],
      ['City', coCity.value],
      ['Address', (coAddress.value || '').replace(/\s+/g, ' ').trim()],
      ['Payment', pay]
    ];
    doneSummary.innerHTML = rows.map(function (r) {
      return '<div' + (r[2] ? ' class="sum__total"' : '') + '><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('');
    if (doneRef) { doneRef.textContent = demoRef(); }
    showView('done');
    if (doneTitle) { doneTitle.focus({ preventScroll: true }); }
  }

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (cartCount() === 0) { showView('cart'); return; }
      if (!validateCheckout()) { return; }
      showDone();
    });
    checkoutForm.addEventListener('input', function (e) {
      var t = e.target;
      if (t === coName) { setError('name', ''); }
      if (t === coPhone) { setError('phone', ''); }
      if (t === coCity) { setError('city', ''); }
      if (t === coAddress) { setError('address', ''); }
    });
  }

  /* ---------------------------------------------------------------
     Quick view dialog
     --------------------------------------------------------------- */
  var qview = $('#productDialog');
  var qvImg = $('#qvImg');
  var qvBadge = $('#qvBadge');
  var qvCat = $('#qvCat');
  var qvTitle = $('#qvTitle');
  var qvTag = $('#qvTag');
  var qvPrice = $('#qvPrice');
  var qvWas = $('#qvWas');
  var qvSave = $('#qvSave');
  var qvDesc = $('#qvDesc');
  var qvSpecs = $('#qvSpecs');
  var qvQty = $('#qvQty');
  var qvAdd = $('#qvAdd');
  var qvQty_n = 1;
  var qvCurrent = null;
  var lastOpener = null;

  function paintQv() {
    if (!qvCurrent) { return; }
    var p = qvCurrent;
    if (qvQty) { qvQty.textContent = String(qvQty_n); }
    if (qvAdd) {
      qvAdd.innerHTML = 'Add ' + (qvQty_n > 1 ? qvQty_n + ' ' : '') + 'to cart — ' + egp(p.price * qvQty_n);
    }
  }

  function openQuickView(id, opener) {
    var p = byId[id];
    if (!p || !qview) { return; }
    qvCurrent = p;
    qvQty_n = 1;
    lastOpener = opener || document.activeElement;

    if (qvImg) { qvImg.src = p.img; qvImg.alt = p.alt; }
    if (qvBadge) {
      qvBadge.hidden = !p.badge;
      qvBadge.textContent = p.badge || '';
    }
    if (qvCat) { qvCat.textContent = CATS[p.cat]; }
    if (qvTitle) { qvTitle.textContent = p.name; }
    if (qvTag) { qvTag.textContent = p.tag; }
    if (qvPrice) { qvPrice.textContent = egp(p.price); }
    if (qvWas) {
      qvWas.hidden = !p.was;
      qvWas.textContent = p.was ? egp(p.was) : '';
    }
    if (qvSave) {
      qvSave.hidden = !p.was;
      qvSave.textContent = p.was ? 'Save ' + egp(p.was - p.price) : '';
    }
    if (qvDesc) { qvDesc.textContent = p.desc; }
    if (qvSpecs) {
      qvSpecs.innerHTML = p.specs.map(function (r) {
        return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
      }).join('');
    }
    paintQv();

    if (!qview.open) { qview.showModal(); }
    document.documentElement.classList.add('has-modal');
    var scroller = qview.querySelector('.qview__in');
    if (scroller) { scroller.scrollTop = 0; }
  }

  function closeQuickView() {
    if (qview && qview.open) { qview.close(); }
  }

  if (qview) {
    qview.addEventListener('close', function () {
      if (!document.querySelector('dialog[open]')) { document.documentElement.classList.remove('has-modal'); }
      qvCurrent = null;
    });
    qview.addEventListener('click', function (e) {
      if (e.target === qview) { closeQuickView(); return; }
      if (e.target.closest('[data-close-qv]')) { closeQuickView(); return; }
      if (e.target.closest('[data-qv-dec]')) {
        qvQty_n = Math.max(1, qvQty_n - 1);
        paintQv();
        return;
      }
      if (e.target.closest('[data-qv-inc]')) {
        var next = Math.min(MAX_LINE, qvQty_n + 1);
        if (next === qvQty_n) { toast('Quick view allows up to ' + MAX_LINE + ' of one product.'); }
        qvQty_n = next;
        paintQv();
        return;
      }
      if (e.target.closest('#qvAdd')) {
        if (!qvCurrent) { return; }
        var id = qvCurrent.id;
        var qty = qvQty_n;
        var ok = addToCart(id, qty);
        if (ok) {
          closeQuickView();
        }
        return;
      }
    });
  }

  /* ---------------------------------------------------------------
     Delegated global clicks: open quick view, add, open cart, footer
     --------------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    var viewBtn = e.target.closest('[data-view]');
    if (viewBtn) {
      e.preventDefault();
      openQuickView(viewBtn.getAttribute('data-view'), viewBtn);
      return;
    }
    var addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      var id = addBtn.getAttribute('data-add');
      var qty = parseInt(addBtn.getAttribute('data-qty'), 10) || 1;
      var ok = addToCart(id, qty);
      if (ok && addBtn.classList.contains('pcard__add')) {
        addBtn.classList.add('is-added');
        var label = addBtn.querySelector('span');
        if (label) {
          var original = label.getAttribute('data-orig') || label.textContent;
          label.setAttribute('data-orig', original);
          label.textContent = 'Added to cart ✓';
          window.setTimeout(function () {
            if (!document.body.contains(addBtn)) { return; }
            addBtn.classList.remove('is-added');
            if (label) { label.textContent = original; }
          }, 1600);
        }
      }
      return;
    }
    if (e.target.closest('[data-open-cart]')) {
      e.preventDefault();
      openCart('cart');
      return;
    }
    var catLink = e.target.closest('[data-cat-link]');
    if (catLink) {
      e.preventDefault();
      state.cat = catLink.getAttribute('data-cat-link') || 'all';
      render();
      scrollToShop();
    }
  });

  /* ---------------- init ---------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  cart = loadCart();
  render();
  syncCount(false);
  renderCart();
})();
