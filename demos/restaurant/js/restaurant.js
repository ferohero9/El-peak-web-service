/* ==========================================================================
   AL-NOOR KITCHEN — fictional restaurant demo (El-Peak Studio)
   Vanilla JS. Preview-only ordering. No network requests of any kind.
   The only thing stored on the device is the preview order:
   localStorage key "alnoor-cart" → JSON like {"hummus":2,"mandi":1}
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------
     MENU — ids, names, prices (EGP), categories and copy are all
     illustrative demo content for a fictional restaurant.
     --------------------------------------------------------------- */
  var MENU = [
    {
      id: 'hummus', name: 'Creamy Hummus', badge: 'Classic', cat: 'mezze', price: 85,
      desc: 'Silky chickpea purée whipped with tahini, lemon and olive oil, served with warm flatbread.',
      long: 'We whip the chickpeas while they are still warm, then loosen the purée with iced lemon water until it turns almost mousse-like. Finished with a pool of green olive oil, whole chickpeas and a dust of Aleppo pepper. The bread is baked to order.',
      note: 'Served with two warm flatbreads',
      img: 'assets/r-hummus.webp',
      imgAlt: 'Creamy hummus bowl topped with chickpeas, paprika, parsley and olive oil, served with roasted chickpeas, tahini and flatbread.'
    },
    {
      id: 'falafel', name: 'Crispy Falafel', badge: '', cat: 'mezze', price: 70,
      desc: 'Golden chickpea-and-herb fritters — crisp outside, fluffy inside — with a sesame tahini dip.',
      long: 'Our fictional kitchen soaks the chickpeas overnight and grinds them coarse with parsley, coriander and a little cumin — never from a box, never with flour. Each order is fried to order so the shells shatter and the middles stay green and soft. Served with a lemony sesame tahini dip.',
      note: 'Six pieces · sesame tahini dip',
      img: 'assets/r-falafel.webp',
      imgAlt: 'Golden falafel balls in a brown bowl with a sesame tahini dip on a checkered cloth.'
    },
    {
      id: 'fattoush', name: 'Fattoush Salad', badge: '', cat: 'mezze', price: 90,
      desc: 'Crunchy romaine, tomato and radish tossed with sumac, fresh mint and toasted pita chips.',
      long: 'The salad that wakes the table up: cold, crunchy and sharp with sumac. Romaine, cherry tomato, radish, cucumber and a fistful of mint are dressed at the last second with lemon, olive oil and pomegranate molasses, then buried under pita chips toasted over the charcoal until they are half crisp and half soaked.',
      note: 'Toasted pita · sumac · pomegranate',
      img: 'assets/r-fattoush.webp',
      imgAlt: 'Fresh fattoush salad with crisp pita chips, pomegranate seeds and sumac-dusted greens.'
    },
    {
      id: 'vineleaves', name: 'Stuffed Vine Leaves', badge: '', cat: 'mezze', price: 80,
      desc: 'Hand-rolled vine leaves filled with herbed rice, slow-cooked with lemon and olive oil until glossy.',
      long: 'Rolled by hand every morning — a job the fictional family argues is a privilege. Vine leaves are blanched briefly, stuffed with short-grain rice, parsley, mint and tomato, then cooked slowly with lemon juice and olive oil until the leaves turn glossy and silk-soft. Best eaten cold, with a squeeze of lemon.',
      note: 'Hand-rolled daily · lemon & olive oil',
      img: 'assets/r-vineleaves.webp',
      imgAlt: 'Stuffed vine leaves arranged on a white plate with pomegranate seeds and fresh herbs.'
    },
    {
      id: 'shawarma', name: 'Chicken Shawarma Wrap', badge: 'Bestseller', cat: 'grill', price: 120,
      desc: 'Marinated chicken carved straight off the spit, wrapped with garlic sauce, pickles and fries.',
      long: 'Chicken thighs marinate overnight in garlic, cardamom, paprika and lemon, then stack onto the vertical spit and turn slowly in front of the fire. Carved to order into a warm wrap with toum (garlic sauce), cucumber pickles, a handful of fries and a swipe of sumac onions. Wrapped in paper, no cutlery required.',
      note: 'Garlic sauce · pickles · fries inside the wrap',
      img: 'assets/r-shawarma.webp',
      imgAlt: 'Sliced grilled chicken wraps filled with lettuce and tomato, stacked on a wooden board.'
    },
    {
      id: 'kebab', name: 'Lamb Kebab Plate', badge: '', cat: 'grill', price: 175,
      desc: 'Charcoal-grilled minced lamb kebabs with grilled tomato, onion salad and saffron rice.',
      long: 'Lamb shoulder and a little fat are minced fresh each morning with onion, parsley and seven spices, then pressed onto skewers by hand and cooked hard over the coals. Served with saffron rice, a charred tomato, sumac onion salad and flatbread to mop the juices.',
      note: 'Saffron rice · grilled tomato · onion salad',
      img: 'assets/r-kebab.webp',
      imgAlt: 'Close-up of charcoal-grilled lamb kebabs and chicken pieces with a red onion and herb salad.'
    },
    {
      id: 'mixedgrill', name: 'Mixed Grill Feast', badge: 'Feeds 2', cat: 'grill', price: 260,
      desc: 'A sharing platter of shish tawook, lamb kebab and kofta with house mezze and fresh bread — feeds two.',
      long: 'The table centrepiece: skewers of shish tawook, lamb kebab and kofta, grilled over charcoal and laid over flatbread so the bread catches every drop. Comes with a small bowl of hummus, a fattoush, pickles, sumac onions and a basket of bread baked to order. Imagined to feed two hungry people; easily stretched to three.',
      note: 'Shish tawook · lamb kebab · kofta · mezze',
      img: 'assets/r-mixedgrill.webp',
      imgAlt: 'Overhead mixed grill platter with grilled chicken, kofta, beef cubes, charred peppers, onions and lemon.'
    },
    {
      id: 'mandi', name: 'Lamb Mandi', badge: 'Smoked', cat: 'grill', price: 210,
      desc: 'Slow-roasted lamb over smoky basmati rice with toasted almonds, raisins and house mandi spices.',
      long: 'A covered-pot classic. Lamb is steamed slowly over basmati rice with black lime, cardamom and cloves, so the rice drinks the meat juices and a thin haze of smoke. Turned out onto a platter, crowned with toasted almonds and raisins, and brought to the table to be shared — though nobody would blame you for keeping it close.',
      note: 'Smoked basmati · almonds · raisins',
      img: 'assets/r-mandi.webp',
      imgAlt: 'Tender roasted lamb shank served over spiced rice on a copper platter with fresh herbs.'
    },
    {
      id: 'shank', name: 'Smoked Lamb Shank with Freekeh', badge: "Chef's feature", cat: 'grill', price: 285,
      desc: 'Six-hour slow braise with dried lime, cardamom and pomegranate glaze over roasted green wheat freekeh.',
      long: 'The fictional head chef\'s signature plate. A lamb shank is braised for six hours with dried lime, cardamom, cinnamon and pomegranate, finished for a few minutes over the charcoal, then laid on roasted green wheat freekeh with toasted almonds and fresh herbs. Deep, smoky and sharp at the edges from the pomegranate — a plate to sit down to.',
      note: '6-hour braise · freekeh · pomegranate glaze',
      img: 'assets/r-shank.webp',
      imgAlt: 'Slow-braised lamb shank with toasted almonds served over spiced rice on a white plate.'
    },
    {
      id: 'baklava', name: 'Pistachio Baklava', badge: '', cat: 'sweets', price: 60,
      desc: 'Layered filo pastry filled with crushed pistachios and finished with a light orange-blossom syrup.',
      long: 'Forty thin sheets of filo are brushed with clarified butter, layered with crushed pistachios and baked until deep gold. While still hot they are soaked briefly in a light orange-blossom syrup — just enough to soften the centre, never enough to make the pastry heavy. A small, very rich finish to the meal.',
      note: 'Four pieces · orange-blossom syrup',
      img: 'assets/r-baklava.webp',
      imgAlt: 'Golden pistachio baklava pieces on a white plate, topped with ground pistachios.'
    },
    {
      id: 'kunafa', name: 'Cheese Kunafa', badge: 'Warm & fresh', cat: 'sweets', price: 70,
      desc: 'Warm, stretchy cheese under shredded golden pastry with rose syrup and crushed pistachio.',
      long: 'Baked to order in a small round pan: shredded phyllo pressed around a mild, stretchy cheese, baked until amber, flipped out hot and soaked with a little rose-water syrup. Served bubbling with crushed pistachio and a fork that will not quite be optional — the cheese stretches for a while.',
      note: 'Rose syrup · crushed pistachio · serves one',
      img: 'assets/r-kunafa.webp',
      imgAlt: 'Round golden kunafa topped with crushed pistachios on a silver tray.'
    },
    {
      id: 'minttea', name: 'Fresh Mint Tea', badge: '', cat: 'drinks', price: 35,
      desc: 'Pot of green tea packed with fresh mint leaves, poured high and served hot.',
      long: 'A small glass teapot packed with green tea and a generous fistful of fresh mint, steeped until the liquid turns amber-green. Poured high from a height into patterned cups so it arrives foamy at the top. Sweetened to your taste with a sugar cube or two — never stirred in by us.',
      note: 'Pot for one · poured high · served hot',
      img: 'assets/r-minttea.webp',
      imgAlt: 'Silver teapot and two patterned ceramic cups of fresh mint tea with mint leaves on a stone ledge.'
    },
    {
      id: 'lemonade', name: 'Mint Lemonade', badge: 'House favourite', cat: 'drinks', price: 45,
      desc: 'Hand-blended whole lemons whizzed with fresh mint and crushed ice — the Levantine classic.',
      long: 'Whole Egyptian lemons — peel, pith and all — blended with a big handful of mint, a spoon of sugar and crushed ice until pale and frothy. Tart, perfumed and dangerously drinkable. A small warning from the fictional kitchen: there will be seeds, and nobody minds.',
      note: 'Whole lemon · fresh mint · crushed ice',
      img: 'assets/r-lemonade.webp',
      imgAlt: 'Tall glass of mint lemonade with lemon slices and fresh mint on a dark background.'
    }
  ];

  var CATS = { all: 'All', mezze: 'Mezze & starters', grill: 'From the charcoal', sweets: 'Sweets', drinks: 'Drinks' };
  var STORAGE_KEY = 'alnoor-cart';
  var MAX_QTY = 20;
  var HOT_BADGES = ["Chef's feature", 'Bestseller'];

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

  var byId = {};
  MENU.forEach(function (m) { byId[m.id] = m; });

  var ICON_PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  var ICON_MINUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  /* ---------------- elements ---------------- */
  var grid = $('#dishGrid');
  var tabs = $$('.tab');
  var menuStatus = $('#menuStatus');
  var drawer = $('#orderDrawer');
  var orderList = $('#orderList');
  var emptyEl = drawer ? $('[data-empty]', drawer) : null;
  var footEl = drawer ? $('[data-foot]', drawer) : null;
  var doneEl = drawer ? $('[data-done]', drawer) : null;
  var mbar = $('[data-mbar]');
  var toastEl = $('#toast');
  var dishDialog = $('#dishDialog');

  /* ---------------- state ---------------- */
  var state = loadState();
  var doneOpen = false;
  var lastCount = 0;
  var lastSubtotal = 0;

  /* ---------------- storage (local only) ---------------- */
  function loadState() {
    var out = {};
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) { return out; }
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        Object.keys(parsed).forEach(function (key) {
          var qty = parseInt(parsed[key], 10);
          if (byId[key] && qty > 0) { out[key] = Math.min(MAX_QTY, qty); }
        });
      }
    } catch (err) { /* storage unavailable or corrupt — start empty */ }
    return out;
  }
  function saveState() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) { /* ignore */ }
  }

  /* ---------------- menu rendering ---------------- */
  function renderMenu() {
    if (!grid) { return; }
    grid.innerHTML = MENU.map(function (m) {
      var hot = HOT_BADGES.indexOf(m.badge) !== -1;
      var badge = m.badge
        ? '<span class="dish__badge' + (hot ? ' dish__badge--hot' : '') + '">' + m.badge + '</span>'
        : '';
      return '' +
        '<article class="dish" data-cat="' + m.cat + '" data-id="' + m.id + '">' +
          '<button class="dish__media" type="button" data-view="' + m.id + '" aria-label="Quick view: ' + m.name + '">' +
            '<img src="' + m.img + '" alt="' + m.imgAlt + '" width="800" height="800" loading="lazy" decoding="async">' +
            badge +
            '<span class="dish__zoom">Quick view <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg></span>' +
          '</button>' +
          '<div class="dish__body">' +
            '<div class="dish__top">' +
              '<h3 class="dish__name">' + m.name + '</h3>' +
              '<p class="dish__price"><span>EGP</span> ' + m.price + '</p>' +
            '</div>' +
            '<p class="dish__desc">' + m.desc + '</p>' +
            '<button class="dish__add" type="button" data-add="' + m.id + '" data-qty="1">' +
              '<span>Add to order</span>' + ICON_PLUS +
            '</button>' +
          '</div>' +
        '</article>';
    }).join('');

    // tab counts
    $$('[data-cat-count]').forEach(function (el) {
      var cat = el.getAttribute('data-cat-count');
      el.textContent = String(cat === 'all' ? MENU.length : MENU.filter(function (m) { return m.cat === cat; }).length);
    });
    applyFilter('all');
  }

  /* ---------------- menu filter ---------------- */
  function applyFilter(cat) {
    if (!grid) { return; }
    var visible = 0;
    $$('.dish', grid).forEach(function (card) {
      var show = cat === 'all' || card.getAttribute('data-cat') === cat;
      card.hidden = !show;
      if (show) { visible++; }
    });
    if (menuStatus) {
      menuStatus.textContent = 'Showing ' + visible + ' of ' + MENU.length + ' dishes' + (cat === 'all' ? '' : ' · ' + CATS[cat]);
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var cat = tab.getAttribute('data-cat');
      if (!cat) { return; }
      tabs.forEach(function (c) { c.setAttribute('aria-pressed', String(c === tab)); });
      if (document.startViewTransition && !REDUCED.matches) {
        document.startViewTransition(function () { applyFilter(cat); });
      } else {
        applyFilter(cat);
      }
    });
  });

  /* ---------------- toast ---------------- */
  var toastTimer;
  function toast(msg) {
    if (!toastEl) { return; }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ---------------- cart ---------------- */
  function totals() {
    var count = 0;
    var subtotal = 0;
    Object.keys(state).forEach(function (id) {
      if (!byId[id]) { return; }
      count += state[id];
      subtotal += state[id] * byId[id].price;
    });
    return { count: count, subtotal: subtotal };
  }

  function bumpCount() {
    $$('.order-btn .count').forEach(function (el) {
      el.classList.remove('is-bump');
      // restart the CSS animation
      void el.offsetWidth;
      el.classList.add('is-bump');
    });
  }

  function renderCart() {
    var t = totals();
    lastCount = t.count;
    lastSubtotal = t.subtotal;
    var has = t.count > 0;

    if (orderList) {
      orderList.innerHTML = MENU.filter(function (m) { return state[m.id]; }).map(function (m) {
        var q = state[m.id];
        return '' +
          '<li class="oitem" data-id="' + m.id + '">' +
            '<img class="oitem__img" src="' + m.img + '" alt="" width="76" height="76" loading="lazy" decoding="async">' +
            '<div class="oitem__main">' +
              '<div class="oitem__row">' +
                '<h3 class="oitem__name">' + m.name + '</h3>' +
                '<button class="oitem__rm" type="button" data-rm aria-label="Remove ' + m.name + ' from your order">' + ICON_X + '</button>' +
              '</div>' +
              '<p class="oitem__unit">EGP ' + m.price + ' each</p>' +
              '<div class="oitem__row">' +
                '<div class="qty" role="group" aria-label="' + m.name + ' quantity">' +
                  '<button type="button" data-dec aria-label="Decrease ' + m.name + ' quantity"' + (q <= 1 ? ' disabled' : '') + '>' + ICON_MINUS + '</button>' +
                  '<output aria-label="' + m.name + ' quantity">' + q + '</output>' +
                  '<button type="button" data-inc aria-label="Increase ' + m.name + ' quantity"' + (q >= MAX_QTY ? ' disabled' : '') + '>' + ICON_PLUS + '</button>' +
                '</div>' +
                '<p class="oitem__total">EGP ' + (m.price * q) + '</p>' +
              '</div>' +
            '</div>' +
          '</li>';
      }).join('');
    }

    $$('[data-count]').forEach(function (el) { el.textContent = String(t.count); });
    $$('[data-subtotal], [data-total], [data-done-total]').forEach(function (el) { el.textContent = 'EGP ' + t.subtotal; });
    $$('[data-done-summary]').forEach(function (el) { el.textContent = t.count + (t.count === 1 ? ' item' : ' items'); });
    if (mbar) { mbar.hidden = !has; }

    if (!doneOpen) { setView(has); }
  }

  // Show either the empty state or the item list + footer (when the drawer isn't on the "done" panel)
  function setView(has) {
    if (emptyEl) { emptyEl.hidden = has; }
    if (orderList) { orderList.hidden = !has; }
    if (footEl) { footEl.hidden = !has; }
  }

  function setDone(open) {
    doneOpen = open;
    if (doneEl) { doneEl.hidden = !open; }
    if (open) {
      if (emptyEl) { emptyEl.hidden = true; }
      if (orderList) { orderList.hidden = true; }
      if (footEl) { footEl.hidden = true; }
    } else {
      setView(lastCount > 0);
    }
  }

  function addToOrder(id, qty) {
    var m = byId[id];
    if (!m) { return; }
    var add = Math.max(1, Math.min(MAX_QTY, parseInt(qty, 10) || 1));
    var next = Math.min(MAX_QTY, (state[id] || 0) + add);
    if (next === state[id]) {
      toast('That is the demo limit for ' + m.name);
      return;
    }
    state[id] = next;
    saveState();
    renderCart();
    bumpCount();
    toast(m.name + (add > 1 ? ' × ' + add : '') + ' added to your order');
  }

  function changeQty(id, delta) {
    if (!state[id]) { return; }
    var next = state[id] + delta;
    if (next > MAX_QTY) { toast('That is the demo limit for ' + byId[id].name); return; }
    if (next < 1) { return; }
    state[id] = next;
    saveState();
    renderCart();
  }

  function removeItem(id) {
    if (!state[id]) { return; }
    var name = byId[id].name;
    delete state[id];
    saveState();
    renderCart();
    toast(name + ' removed from your order');
  }

  function clearOrder(silent) {
    state = {};
    saveState();
    setDone(false);
    renderCart();
    if (!silent) { toast('Order cleared — start fresh whenever you like'); }
  }

  function flashAdded(btn) {
    if (!btn || !btn.classList.contains('dish__add')) { return; }
    if (!btn.getAttribute('data-label')) { btn.setAttribute('data-label', btn.innerHTML); }
    btn.classList.add('is-added');
    btn.innerHTML = '<span>Added to your order</span>' + ICON_CHECK;
    window.clearTimeout(btn._flashTimer);
    btn._flashTimer = window.setTimeout(function () {
      btn.classList.remove('is-added');
      btn.innerHTML = btn.getAttribute('data-label');
    }, 1700);
  }

  /* ---------------- dialogs ---------------- */
  function syncModalClass() {
    var anyOpen = (drawer && drawer.open) || (dishDialog && dishDialog.open);
    document.documentElement.classList.toggle('has-modal', !!anyOpen);
  }

  function openDrawer() {
    if (!drawer || drawer.open) { return; }
    setDone(false);
    renderCart();
    drawer.showModal();
    syncModalClass();
  }
  function closeDrawer() {
    if (drawer && drawer.open) { drawer.close(); }
  }
  function jumpToMenu() {
    var target = document.getElementById('menu');
    if (!target) { return; }
    window.setTimeout(function () {
      target.scrollIntoView({ behavior: REDUCED.matches ? 'auto' : 'smooth', block: 'start' });
    }, 40);
  }

  if (drawer) {
    drawer.addEventListener('close', function () {
      if (doneOpen) { setDone(false); }
      renderCart();
      syncModalClass();
    });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) { closeDrawer(); }
    });
  }

  /* ---------------- dish quick view ---------------- */
  var ddId = null;
  var ddQty = 1;
  var ddImg = $('#ddImg');
  var ddBadge = $('#ddBadge');
  var ddCat = $('#ddCat');
  var ddTitle = $('#dishDialogTitle');
  var ddDesc = $('#ddDesc');
  var ddNote = $('#ddNote');
  var ddQtyOut = $('#ddQty');
  var ddAddBtn = $('#ddAdd');
  var ddCount = $('#ddCount');

  function updateDd() {
    if (!ddId) { return; }
    var m = byId[ddId];
    if (ddQtyOut) { ddQtyOut.textContent = String(ddQty); }
    if (ddAddBtn) { ddAddBtn.textContent = 'Add to order — EGP ' + (m.price * ddQty); }
    if (ddCount) { ddCount.textContent = String(ddQty); }
  }

  function openDish(id) {
    var m = byId[id];
    if (!m || !dishDialog) { return; }
    ddId = id;
    ddQty = 1;
    if (ddImg) { ddImg.src = m.img; ddImg.alt = m.imgAlt; }
    if (ddBadge) { ddBadge.textContent = m.badge || CATS[m.cat]; }
    if (ddCat) { ddCat.textContent = CATS[m.cat]; }
    if (ddTitle) { ddTitle.textContent = m.name; }
    if (ddDesc) { ddDesc.textContent = m.long; }
    if (ddNote) { ddNote.textContent = m.note; }
    updateDd();
    if (!dishDialog.open) { dishDialog.showModal(); }
    syncModalClass();
  }

  if (dishDialog) {
    dishDialog.addEventListener('close', function () {
      syncModalClass();
    });
    dishDialog.addEventListener('click', function (e) {
      if (e.target === dishDialog) { dishDialog.close(); }
    });
  }

  /* ---------------- delegated clicks ---------------- */
  document.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-view]'))) {
      openDish(t.getAttribute('data-view'));
      return;
    }
    if ((t = e.target.closest('[data-add]'))) {
      addToOrder(t.getAttribute('data-add'), parseInt(t.getAttribute('data-qty') || '1', 10));
      flashAdded(t);
      return;
    }
    if ((t = e.target.closest('[data-add-dish]'))) {
      if (!ddId) { return; }
      var id = ddId;
      var q = ddQty;
      addToOrder(id, q);
      if (dishDialog) { dishDialog.close(); }
      return;
    }
    if ((t = e.target.closest('[data-open-order]'))) {
      e.preventDefault();
      openDrawer();
      return;
    }
    if ((t = e.target.closest('[data-close-drawer]'))) {
      closeDrawer();
      return;
    }
    if ((t = e.target.closest('[data-close-dish]'))) {
      if (dishDialog) { dishDialog.close(); }
      return;
    }
    if ((t = e.target.closest('[data-browse]'))) {
      closeDrawer();
      jumpToMenu();
      return;
    }
    if ((t = e.target.closest('[data-preview]'))) {
      if (lastCount === 0) { return; }
      setDone(true);
      var body = $('.drawer__body', drawer);
      if (body) { body.scrollTop = 0; }
      return;
    }
    if ((t = e.target.closest('[data-keep]'))) {
      setDone(false);
      return;
    }
    if ((t = e.target.closest('[data-startover]'))) {
      clearOrder(true);
      closeDrawer();
      toast('Fresh order started — the table is clear');
      return;
    }
    if ((t = e.target.closest('[data-clear]'))) {
      clearOrder(false);
      return;
    }
    if ((t = e.target.closest('[data-dd-inc]'))) {
      if (ddQty < MAX_QTY) { ddQty++; updateDd(); }
      return;
    }
    if ((t = e.target.closest('[data-dd-dec]'))) {
      if (ddQty > 1) { ddQty--; updateDd(); }
      return;
    }
  });

  // quantity controls inside the order drawer
  if (orderList) {
    orderList.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) { return; }
      var item = btn.closest('.oitem');
      if (!item) { return; }
      var id = item.getAttribute('data-id');
      if (btn.hasAttribute('data-inc')) { changeQty(id, 1); }
      else if (btn.hasAttribute('data-dec')) { changeQty(id, -1); }
      else if (btn.hasAttribute('data-rm')) { removeItem(id); }
    });
  }

  /* ---------------- init ---------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  renderMenu();
  renderCart();

})();
