/* ==========================================================================
   MADAAR PROPERTIES — fictional real-estate agency demo (El-Peak Studio)
   Vanilla JS. Listings, prices, addresses, maps and people are invented.
   Everything lives in this page's memory: no network requests, no
   localStorage, no sessionStorage, no cookies. Reload and it is gone.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
  var SCROLL_BEHAVIOR = REDUCED.matches ? 'auto' : 'smooth';

  /* ---------------------------------------------------------------
     Districts — positions are percentages on an authored 800×440
     illustration. "Illustrative, not to scale."
     --------------------------------------------------------------- */
  var LOCATIONS = [
    { slug: 'san-stefano', name: 'San Stefano', region: 'Alexandria', x: 120, y: 252, edge: 'start' },
    { slug: 'kafr-abdo', name: 'Kafr Abdo', region: 'Alexandria', x: 170, y: 288, edge: 'start' },
    { slug: 'sidi-gaber', name: 'Sidi Gaber', region: 'Alexandria', x: 222, y: 322, edge: '' },
    { slug: 'smouha', name: 'Smouha', region: 'Alexandria', x: 296, y: 345, edge: '' },
    { slug: 'montazah', name: 'Montazah', region: 'Alexandria', x: 262, y: 212, edge: '' },
    { slug: 'sidi-heneish', name: 'Sidi Heneish', region: 'North Coast', x: 480, y: 178, edge: '' },
    { slug: 'ras-el-hekma', name: 'Ras El Hekma', region: 'North Coast', x: 672, y: 132, edge: 'end' }
  ];
  var LOC_BY_SLUG = {};
  LOCATIONS.forEach(function (l) { LOC_BY_SLUG[l.slug] = l; });

  var TYPES = {
    apartment: 'Apartment',
    villa: 'Villa',
    penthouse: 'Penthouse',
    townhouse: 'Townhouse',
    chalet: 'Chalet',
    studio: 'Studio'
  };

  var BUDGETS = [
    { value: 'all', label: 'Any budget' },
    { value: 'lt5', label: 'Under EGP 5M' },
    { value: '5to10', label: 'EGP 5M – 10M' },
    { value: '10to20', label: 'EGP 10M – 20M' },
    { value: 'gt20', label: 'EGP 20M and above' }
  ];

  var BEDS = [
    { value: '0', label: 'Any bedrooms' },
    { value: '1', label: '1+ bedroom' },
    { value: '2', label: '2+ bedrooms' },
    { value: '3', label: '3+ bedrooms' },
    { value: '4', label: '4+ bedrooms' }
  ];

  /* ---------------------------------------------------------------
     PROPERTIES — nine fictional residences. All copy is illustrative.
     --------------------------------------------------------------- */
  var PROPERTIES = [
    {
      ref: 'MDR-101', name: 'The Corniche Penthouse', type: 'penthouse', location: 'san-stefano',
      price: 18500000, beds: 4, baths: 4, area: 310, outlook: 'Sea', featured: 1,
      desc: 'The fictional address we would lead with: the top floor of a limestone building a few steps from the Corniche, with a double-height living room, a terrace long enough for dinner outside and a study that catches the afternoon light. Four bedrooms, four baths and that rare thing by the sea — quiet.',
      features: ['Private roof terrace', 'Double-height living room', 'Dedicated study', 'Sea-facing balcony', 'Two parking spaces', 'Building lift and concierge'],
      images: [
        { src: 'assets/re-penthouse-living.webp', alt: 'Double-height living room with cream sofas, a curved staircase and tall windows at dusk.' },
        { src: 'assets/re-living-stair.webp', alt: 'Open living area with a pale sofa and a floating timber staircase.' },
        { src: 'assets/re-bedroom.webp', alt: 'Calm bedroom with soft lighting, a bench and warm wood floors.' },
        { src: 'assets/re-kitchen-walnut.webp', alt: 'Fitted kitchen with dark walnut cabinetry and a large island.' },
        { src: 'assets/re-living-navy.webp', alt: 'Second sitting room with navy sofas and a wide window.' }
      ]
    },
    {
      ref: 'MDR-102', name: 'Limestone Loft, Kafr Abdo', type: 'apartment', location: 'kafr-abdo',
      price: 6900000, beds: 2, baths: 2, area: 165, outlook: 'Courtyard', featured: 2,
      desc: 'A fictional first-floor loft in a converted 1930s building on a quiet Kafr Abdo side street. Exposed brick, tall shuttered windows and a mezzanine bedroom that looks down over the sitting room. Two bedrooms, two baths and a kitchen made for long breakfasts.',
      features: ['Exposed brick walls', 'Mezzanine bedroom', 'Shuttered tall windows', 'Walk to Kafr Abdo cafés', 'One parking space'],
      images: [
        { src: 'assets/re-loft.webp', alt: 'Loft sitting room with an exposed brick wall, a dark sofa and tall windows.' },
        { src: 'assets/re-kitchen-white.webp', alt: 'Bright white kitchen with a long island and stools.' },
        { src: 'assets/re-bedroom-teal.webp', alt: 'Bedroom with teal headboards, red cushions and soft curtains.' },
        { src: 'assets/re-living-sofa.webp', alt: 'Second sitting area with a pale sofa and a glass coffee table.' }
      ]
    },
    {
      ref: 'MDR-103', name: 'Garden Villa, Smouha', type: 'villa', location: 'smouha',
      price: 24000000, beds: 5, baths: 5, area: 520, outlook: 'Garden', featured: 5,
      desc: 'An invented family villa set back from a tree-lined Smouha street: white render, deep balconies and a garden that wraps around two sides of the house. Five bedrooms, five baths, a separate garden room and a kitchen that opens straight onto the lawn.',
      features: ['Walled garden on two sides', 'Covered terrace', 'Garden room', 'Separate laundry', 'Three parking spaces', 'Guest bedroom with en-suite'],
      images: [
        { src: 'assets/re-villa-courtyard.webp', alt: 'White modern villa with a planted courtyard and a covered entrance.' },
        { src: 'assets/re-garden-villa.webp', alt: 'Green garden path leading between palms towards a villa entrance.' },
        { src: 'assets/re-living-sofa.webp', alt: 'Light-filled living room with a pale sofa, armchairs and a carpet.' },
        { src: 'assets/re-kitchen-walnut.webp', alt: 'Fitted kitchen with walnut cabinetry and a wide island.' },
        { src: 'assets/re-bedroom.webp', alt: 'Warm bedroom with soft lamps and a window seat.' }
      ]
    },
    {
      ref: 'MDR-104', name: 'Sea-View Residence, Montazah', type: 'apartment', location: 'montazah',
      price: 12750000, beds: 3, baths: 3, area: 240, outlook: 'Sea', featured: 4,
      desc: 'A fictional third-floor apartment facing the Montazah gardens and the water beyond. Three bedrooms, three baths, a wide living room with a curved sofa and a timber staircase leading to a small roof room with the best view in the house.',
      features: ['Sea and garden views', 'Roof room with terrace', 'Floating timber staircase', 'Three balconies', 'Underground parking', 'Building generator'],
      images: [
        { src: 'assets/re-living-stair.webp', alt: 'Living room with a curved sofa, a round coffee table and a floating staircase.' },
        { src: 'assets/re-kitchen-light.webp', alt: 'White kitchen with an island, pendant lights and herringbone floor.' },
        { src: 'assets/re-bedroom-teal.webp', alt: 'Bedroom with teal headboards, a patterned bedspread and tall curtains.' },
        { src: 'assets/re-living-navy.webp', alt: 'Sitting room with navy sofas, a wall-mounted television and a wide window.' }
      ]
    },
    {
      ref: 'MDR-105', name: 'Dune Chalet, Sidi Heneish', type: 'chalet', location: 'sidi-heneish',
      price: 9400000, beds: 3, baths: 2, area: 185, outlook: 'Pool & sea', featured: 6,
      desc: 'A fictional ground-floor chalet in a low-rise Sidi Heneish village, steps from the sand. Three bedrooms, two baths and a terrace that opens onto a shared pool, with the sea visible between the buildings. Imagined for long summers and slow mornings.',
      features: ['Steps from the beach', 'Terrace facing the pool', 'Shared pool and gardens', 'Outdoor shower', 'Allocated parking bay'],
      images: [
        { src: 'assets/re-pool-dusk.webp', alt: 'Long outdoor pool lit at dusk with loungers and palm trees beside the water.' },
        { src: 'assets/re-living-sofa.webp', alt: 'Relaxed living room with a pale sofa and a round coffee table.' },
        { src: 'assets/re-bedroom.webp', alt: 'Serene bedroom with warm lighting and a bench at the foot of the bed.' },
        { src: 'assets/re-kitchen-light.webp', alt: 'Bright fitted kitchen with an island and pale wood flooring.' }
      ]
    },
    {
      ref: 'MDR-106', name: 'Whitewashed Villa, Ras El Hekma', type: 'villa', location: 'ras-el-hekma',
      price: 32000000, beds: 5, baths: 6, area: 640, outlook: 'Sea', featured: 3,
      desc: 'The most invented house on the list: a whitewashed cliff-side villa at Ras El Hekma with curved balconies, a long pool that seems to pour into the sea and five bedroom suites. Five baths complete the count, with an outdoor kitchen and a beach shower completing the picture.',
      features: ['Infinity-edge pool', 'Five en-suite bedrooms', 'Outdoor kitchen', 'Beach shower and store', 'Roof terrace', 'Staff room with separate entrance'],
      images: [
        { src: 'assets/re-villa-modern.webp', alt: 'Modern white villa with curved balconies and palm trees under a blue sky.' },
        { src: 'assets/re-pool-dusk.webp', alt: 'Illuminated pool at dusk with sun loungers and palm trees.' },
        { src: 'assets/re-living-stair.webp', alt: 'Open-plan living room with pale sofas and a floating staircase.' },
        { src: 'assets/re-kitchen-white.webp', alt: 'White kitchen with an island, hanging lights and a dining table.' },
        { src: 'assets/re-bedroom-teal.webp', alt: 'Bedroom with two teal headboards and a patterned cover.' }
      ]
    },
    {
      ref: 'MDR-107', name: 'Townhouse Row, Smouha', type: 'townhouse', location: 'smouha',
      price: 8200000, beds: 3, baths: 3, area: 230, outlook: 'Street', featured: 8,
      desc: 'One of a fictional row of six brick-and-glass townhouses on a calm Smouha corner. Three bedrooms, three baths, a private front patio and a roof terrace. Small enough to feel effortless, generous enough for a growing family.',
      features: ['Private front patio', 'Roof terrace', 'Three double bedrooms', 'Built-in storage', 'Allocated parking space'],
      images: [
        { src: 'assets/re-townhouses.webp', alt: 'Row of modern brick and glass townhouses seen from the street.' },
        { src: 'assets/re-living-sofa.webp', alt: 'Bright open living room with a pale sofa and round coffee table.' },
        { src: 'assets/re-kitchen-light.webp', alt: 'White kitchen with an island and three pendant lights.' },
        { src: 'assets/re-bedroom-teal.webp', alt: 'Bedroom with teal headboards, red cushions and a floral bedspread.' }
      ]
    },
    {
      ref: 'MDR-108', name: 'Studio 74, Sidi Gaber', type: 'studio', location: 'sidi-gaber',
      price: 3950000, beds: 1, baths: 1, area: 74, outlook: 'City', featured: 9,
      desc: 'A fictional compact studio a short walk from Sidi Gaber station: one open room with a sleeping nook, a slim galley kitchen and a tall window facing the rooftops. One bedroom area, one bath, and a low service charge — in the story, at least.',
      features: ['Sleeping nook behind a curtain', 'Galley kitchen', 'Tall city-facing window', 'Walk to Sidi Gaber', 'Low illustrative service charge'],
      images: [
        { src: 'assets/re-bedroom.webp', alt: 'Cosy sleeping area with a bed, bench and warm lamps.' },
        { src: 'assets/re-kitchen-white.webp', alt: 'Clean white kitchen with an island and dining stools.' },
        { src: 'assets/re-loft.webp', alt: 'Compact sitting corner with a dark sofa and exposed brick.' }
      ]
    },
    {
      ref: 'MDR-109', name: 'The Skyline Duplex', type: 'apartment', location: 'san-stefano',
      price: 15300000, beds: 4, baths: 3, area: 275, outlook: 'City & sea', featured: 7,
      desc: 'An invented duplex on two floors of a San Stefano tower: four bedrooms, three baths, a navy-walled family room and a staircase that lands beside a wall of glass. From the upper landing you get both the city and a sliver of sea.',
      features: ['Two floors with internal stair', 'Family room with navy panelling', 'Upper landing with glass wall', 'City and partial sea views', 'Two parking spaces', 'Shared roof garden'],
      images: [
        { src: 'assets/re-living-navy.webp', alt: 'Family room with navy sofas, dark wall panelling and a wide window.' },
        { src: 'assets/re-living-stair.webp', alt: 'Open living area with pale sofas and a floating timber staircase.' },
        { src: 'assets/re-bedroom-teal.webp', alt: 'Bedroom with teal headboards, red cushions and a patterned cover.' },
        { src: 'assets/re-kitchen-walnut.webp', alt: 'Dark walnut kitchen with a central island and fitted appliances.' },
        { src: 'assets/re-bedroom.webp', alt: 'Warm-lit bedroom with a bench, soft lamps and wood floors.' }
      ]
    }
  ];

  var total = PROPERTIES.length;
  var byRef = {};
  PROPERTIES.forEach(function (p) { byRef[p.ref] = p; });

  var DEFAULT_STATE = { type: 'all', loc: 'all', budget: 'all', beds: 0, sort: 'featured' };
  var state = { type: 'all', loc: 'all', budget: 'all', beds: 0, sort: 'featured' };

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function formatEGP(n) {
    return 'EGP ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function locOf(p) { return LOC_BY_SLUG[p.location]; }

  /* ---------------- element refs ---------------- */
  var grid = $('#propertyGrid');
  var emptyState = $('#emptyState');
  var listingsStatus = $('#listingsStatus');
  var clearBtn = $('#clearFilters');
  var typeChips = $$('#typeChips .chip');
  var tLocation = $('#tLocation');
  var tBudget = $('#tBudget');
  var tBeds = $('#tBeds');
  var tSort = $('#tSort');
  var fType = $('#fType');
  var fLocation = $('#fLocation');
  var fBudget = $('#fBudget');
  var fBeds = $('#fBeds');
  var finderForm = $('#finderForm');
  var areaList = $('#areaList');
  var mapPins = $('#mapPins');

  /* ---------------------------------------------------------------
     Selects
     --------------------------------------------------------------- */
  function buildLocationOptions(select) {
    if (!select) { return; }
    var html = '<option value="all">All locations</option>';
    ['Alexandria', 'North Coast'].forEach(function (region) {
      html += '<optgroup label="' + region + '">';
      LOCATIONS.filter(function (l) { return l.region === region; }).forEach(function (l) {
        html += '<option value="' + l.slug + '">' + esc(l.name) + '</option>';
      });
      html += '</optgroup>';
    });
    select.innerHTML = html;
  }
  function buildSimpleOptions(select, list) {
    if (!select) { return; }
    select.innerHTML = list.map(function (o) {
      return '<option value="' + esc(o.value) + '">' + esc(o.label) + '</option>';
    }).join('');
  }

  [tLocation, fLocation].forEach(buildLocationOptions);
  [tBudget, fBudget].forEach(function (s) { buildSimpleOptions(s, BUDGETS); });
  [tBeds, fBeds].forEach(function (s) { buildSimpleOptions(s, BEDS); });

  /* ---------------------------------------------------------------
     Filtering + sorting
     --------------------------------------------------------------- */
  function inBudget(price, budget) {
    if (budget === 'lt5') { return price < 5000000; }
    if (budget === '5to10') { return price >= 5000000 && price < 10000000; }
    if (budget === '10to20') { return price >= 10000000 && price < 20000000; }
    if (budget === 'gt20') { return price >= 20000000; }
    return true;
  }

  function getResults() {
    var list = PROPERTIES.filter(function (p) {
      if (state.type !== 'all' && p.type !== state.type) { return false; }
      if (state.loc !== 'all' && p.location !== state.loc) { return false; }
      if (!inBudget(p.price, state.budget)) { return false; }
      if (state.beds > 0 && p.beds < state.beds) { return false; }
      return true;
    });
    list.sort(function (a, b) {
      if (state.sort === 'price-asc') { return a.price - b.price; }
      if (state.sort === 'price-desc') { return b.price - a.price; }
      if (state.sort === 'area-desc') { return b.area - a.area; }
      return a.featured - b.featured;
    });
    return list;
  }

  function isFiltered() {
    return state.type !== 'all' || state.loc !== 'all' || state.budget !== 'all' || state.beds > 0;
  }

  /* ---------------------------------------------------------------
     Render listings
     --------------------------------------------------------------- */
  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';

  function cardHTML(p) {
    var loc = locOf(p);
    var first = p.images[0];
    return '' +
      '<article class="pcard" data-ref="' + p.ref + '">' +
        '<div class="pcard__media">' +
          '<img src="' + first.src + '" alt="' + esc(first.alt) + '" width="1600" height="1100" loading="lazy" decoding="async">' +
          '<span class="pcard__type">' + esc(TYPES[p.type]) + '</span>' +
          '<span class="pcard__region">' + esc(loc.region) + '</span>' +
        '</div>' +
        '<div class="pcard__body">' +
          '<p class="pcard__meta"><span>' + p.ref + '</span><span>' + esc(loc.name) + ', ' + esc(loc.region) + '</span></p>' +
          '<h3 class="pcard__name">' + esc(p.name) + '</h3>' +
          '<ul class="pcard__specs">' +
            '<li>' + p.beds + (p.beds === 1 ? ' bed' : ' beds') + '</li>' +
            '<li>' + p.baths + (p.baths === 1 ? ' bath' : ' baths') + '</li>' +
            '<li>' + p.area + ' m²</li>' +
            '<li>' + esc(p.outlook) + '</li>' +
          '</ul>' +
          '<div class="pcard__foot">' +
            '<p class="pcard__price"><small>EGP</small>' + String(p.price).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '</p>' +
            '<button class="pcard__btn" type="button" data-open-property="' + p.ref + '" aria-label="View ' + esc(p.name) + ', ref ' + p.ref + '">View residence' + ICON_ARROW + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function render() {
    var results = getResults();

    if (grid) {
      grid.innerHTML = results.map(cardHTML).join('');
    }
    if (emptyState) { emptyState.hidden = results.length !== 0; }
    if (listingsStatus) {
      var suffix = isFiltered() ? ' · filtered' : '';
      listingsStatus.innerHTML = 'Showing <b>' + results.length + '</b> of ' + total + ' residences' + suffix;
    }
    if (clearBtn) { clearBtn.hidden = !(isFiltered() || state.sort !== 'featured'); }

    // sync controls
    typeChips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-type') === state.type)); });
    if (tLocation) { tLocation.value = state.loc; }
    if (tBudget) { tBudget.value = state.budget; }
    if (tBeds) { tBeds.value = String(state.beds); }
    if (tSort) { tSort.value = state.sort; }
    if (fType) { fType.value = state.type; }
    if (fLocation) { fLocation.value = state.loc; }
    if (fBudget) { fBudget.value = state.budget; }
    if (fBeds) { fBeds.value = String(state.beds); }
  }

  function scrollToListings() {
    var target = $('#listings');
    if (!target) { return; }
    var top = target.getBoundingClientRect().top + window.pageYOffset - 72;
    window.scrollTo({ top: Math.max(0, top), behavior: SCROLL_BEHAVIOR });
  }

  /* ---------------- filter events ---------------- */
  typeChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var t = chip.getAttribute('data-type');
      if (!t || state.type === t) { return; }
      state.type = t;
      render();
    });
  });

  if (tLocation) { tLocation.addEventListener('change', function () { state.loc = tLocation.value; render(); }); }
  if (tBudget) { tBudget.addEventListener('change', function () { state.budget = tBudget.value; render(); }); }
  if (tBeds) { tBeds.addEventListener('change', function () { state.beds = parseInt(tBeds.value, 10) || 0; render(); }); }
  if (tSort) { tSort.addEventListener('change', function () { state.sort = tSort.value; render(); }); }

  function resetFilters() {
    state = { type: DEFAULT_STATE.type, loc: DEFAULT_STATE.loc, budget: DEFAULT_STATE.budget, beds: DEFAULT_STATE.beds, sort: DEFAULT_STATE.sort };
    render();
  }
  if (clearBtn) { clearBtn.addEventListener('click', resetFilters); }
  var emptyClear = $('#emptyClear');
  if (emptyClear) { emptyClear.addEventListener('click', function () { resetFilters(); if (tLocation) { tLocation.focus({ preventScroll: true }); } }); }

  if (finderForm) {
    finderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      state.type = fType ? fType.value : 'all';
      state.loc = fLocation ? fLocation.value : 'all';
      state.budget = fBudget ? fBudget.value : 'all';
      state.beds = fBeds ? (parseInt(fBeds.value, 10) || 0) : 0;
      render();
      scrollToListings();
    });
  }

  /* ---------------------------------------------------------------
     Areas list + map pins
     --------------------------------------------------------------- */
  function countIn(slug) {
    return PROPERTIES.filter(function (p) { return p.location === slug; }).length;
  }

  function renderAreas() {
    if (areaList) {
      areaList.innerHTML = ['Alexandria', 'North Coast'].map(function (region) {
        var locs = LOCATIONS.filter(function (l) { return l.region === region; });
        var regionCount = locs.reduce(function (n, l) { return n + countIn(l.slug); }, 0);
        return '' +
          '<div class="areas__group">' +
            '<div class="areas__group-head"><h3>' + region + '</h3><span>' + regionCount + ' residences</span></div>' +
            '<div class="areas__districts">' +
              locs.map(function (l) {
                var c = countIn(l.slug);
                return '<button class="areas__district" type="button" data-loc="' + l.slug + '" aria-label="Show ' + c + ' fictional ' + (c === 1 ? 'residence' : 'residences') + ' in ' + esc(l.name) + '">' + esc(l.name) + '<sup>' + c + '</sup></button>';
              }).join('') +
            '</div>' +
          '</div>';
      }).join('');
    }

    if (mapPins) {
      mapPins.innerHTML = LOCATIONS.map(function (l) {
        var c = countIn(l.slug);
        var left = (l.x / 800 * 100).toFixed(2);
        var top = (l.y / 440 * 100).toFixed(2);
        var cls = 'map__pin' + (l.edge ? ' map__pin--' + l.edge : '');
        return '<button class="' + cls + '" type="button" data-loc="' + l.slug + '" style="left:' + left + '%;top:' + top + '%" aria-label="' + esc(l.name) + ' — ' + c + ' fictional ' + (c === 1 ? 'residence' : 'residences') + '. Show in listings.">' +
          c + '<span class="map__tip" aria-hidden="true">' + esc(l.name) + '</span></button>';
      }).join('');
    }
  }

  document.addEventListener('click', function (e) {
    var locBtn = e.target.closest('[data-loc]');
    if (locBtn) {
      var slug = locBtn.getAttribute('data-loc');
      if (!LOC_BY_SLUG[slug]) { return; }
      state.loc = state.loc === slug ? 'all' : slug;
      render();
      scrollToListings();
    }
  });

  /* ---------------------------------------------------------------
     Property detail dialog + gallery + hash deep links
     --------------------------------------------------------------- */
  var dialog = $('#propertyDialog');
  var pdScroll = $('#pdScroll');
  var pdImg = $('#pdImg');
  var pdCount = $('#pdCount');
  var pdThumbs = $('#pdThumbs');
  var pdPin = $('#pdPin');
  var gallery = [];
  var gi = 0;
  var activeRef = null;

  function renderGallery(index) {
    if (!gallery.length || !pdImg) { return; }
    gi = ((index % gallery.length) + gallery.length) % gallery.length;
    var img = gallery[gi];
    pdImg.src = img.src;
    pdImg.alt = img.alt;
    if (pdCount) { pdCount.textContent = (gi + 1) + ' / ' + gallery.length; }
    if (pdThumbs) {
      $$('.pgallery__thumb', pdThumbs).forEach(function (b, i) {
        if (i === gi) { b.setAttribute('aria-current', 'true'); }
        else { b.removeAttribute('aria-current'); }
      });
    }
  }

  function buildGallery(p) {
    gallery = p.images.slice();
    if (pdThumbs) {
      pdThumbs.innerHTML = gallery.map(function (img, i) {
        return '<button class="pgallery__thumb" type="button" data-thumb="' + i + '" aria-label="Show photograph ' + (i + 1) + ' of ' + gallery.length + ': ' + esc(img.alt) + '">' +
          '<img src="' + img.src + '" alt="" width="172" height="108" loading="lazy" decoding="async"></button>';
      }).join('');
    }
    renderGallery(0);
    if (pdThumbs) { pdThumbs.scrollLeft = 0; }
  }

  /* ---------------- enquiry preview (in-memory only) ---------------- */
  var enqForm = $('#enqForm');
  var enqFormWrap = $('#enqFormWrap');
  var enqDone = $('#enqDone');
  var enqDoneTitle = $('#enqDoneTitle');
  var enqReceipt = $('#enqReceipt');
  var enqName = $('#enqName');
  var enqPhone = $('#enqPhone');
  var enqEmail = $('#enqEmail');
  var enqWhen = $('#enqWhen');
  var enqMsg = $('#enqMsg');

  function setEnqError(name, msg) {
    if (!enqForm) { return; }
    var box = enqForm.querySelector('[data-efield="' + name + '"]');
    if (!box) { return; }
    box.classList.toggle('is-invalid', !!msg);
    var err = box.querySelector('.err');
    if (err) { err.textContent = msg || ''; }
    $$('input, select, textarea', box).forEach(function (c) {
      if (msg) { c.setAttribute('aria-invalid', 'true'); }
      else { c.removeAttribute('aria-invalid'); }
    });
  }

  function resetEnquiry() {
    if (!enqForm) { return; }
    enqForm.reset();
    ['name', 'phone', 'email', 'message'].forEach(function (n) { setEnqError(n, ''); });
    if (enqDone) { enqDone.hidden = true; }
    if (enqFormWrap) { enqFormWrap.hidden = false; }
  }

  function validateEnquiry() {
    var ok = true;
    var firstBad = null;

    var name = (enqName.value || '').replace(/\s+/g, ' ').trim();
    var nameMsg = '';
    if (!name) { nameMsg = 'Please add your name.'; }
    else if (name.length < 2) { nameMsg = 'That looks a little short — please enter your full name.'; }
    else if (!/[A-Za-z\u0600-\u06FF]/.test(name)) { nameMsg = 'Please enter a name using letters.'; }
    setEnqError('name', nameMsg);
    if (nameMsg) { ok = false; firstBad = firstBad || enqName; }

    var rawPhone = (enqPhone.value || '').trim();
    var digits = rawPhone.replace(/[^\d]/g, '');
    var phoneMsg = '';
    if (!rawPhone) { phoneMsg = 'Please add a phone number (any dummy number works).'; }
    else if (!/^\+?[\d\s().-]+$/.test(rawPhone)) { phoneMsg = 'Please use digits, spaces, brackets or a leading + only.'; }
    else if (digits.length < 8 || digits.length > 15) { phoneMsg = 'Please enter between 8 and 15 digits.'; }
    setEnqError('phone', phoneMsg);
    if (phoneMsg) { ok = false; firstBad = firstBad || enqPhone; }

    var email = (enqEmail.value || '').trim();
    var emailMsg = '';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      emailMsg = 'That email address does not look complete — or leave it blank.';
    }
    setEnqError('email', emailMsg);
    if (emailMsg) { ok = false; firstBad = firstBad || enqEmail; }

    if (!ok && firstBad) { firstBad.focus(); }
    return ok;
  }

  function showEnquiryDone() {
    var p = byRef[activeRef];
    if (!p || !enqReceipt) { return; }
    var rows = [
      ['Residence', p.name + ' · ' + p.ref],
      ['Name', (enqName.value || '').replace(/\s+/g, ' ').trim()],
      ['Phone', (enqPhone.value || '').trim()]
    ];
    var email = (enqEmail.value || '').trim();
    var when = enqWhen.value || 'Next week';
    var msg = (enqMsg.value || '').trim();
    if (email) { rows.push(['Email', email]); }
    rows.push(['Viewing', when]);
    if (msg) { rows.push(['Message', msg]); }

    enqReceipt.innerHTML = rows.map(function (r) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('');

    if (enqFormWrap) { enqFormWrap.hidden = true; }
    if (enqDone) { enqDone.hidden = false; }
    if (enqDoneTitle) { enqDoneTitle.focus({ preventScroll: true }); }
    if (enqDone && enqDone.scrollIntoView) {
      enqDone.scrollIntoView({ block: 'nearest', behavior: REDUCED.matches ? 'auto' : 'smooth' });
    }
  }

  if (enqForm) {
    enqForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateEnquiry()) { return; }
      showEnquiryDone();
    });
    enqForm.addEventListener('input', function (e) {
      var t = e.target;
      if (t === enqName) { setEnqError('name', ''); }
      if (t === enqPhone) { setEnqError('phone', ''); }
      if (t === enqEmail) { setEnqError('email', ''); }
    });
  }
  var enqAgain = $('#enqAgain');
  if (enqAgain) {
    enqAgain.addEventListener('click', function () {
      if (enqDone) { enqDone.hidden = true; }
      if (enqFormWrap) { enqFormWrap.hidden = false; }
      if (enqName) { enqName.focus({ preventScroll: true }); }
    });
  }
  var enqClose = $('#enqClose');
  if (enqClose) {
    enqClose.addEventListener('click', function () { closeProperty(); });
  }

  /* ---------------- open / close ---------------- */
  function openProperty(ref, opts) {
    var p = byRef[ref];
    if (!p || !dialog) { return; }
    opts = opts || {};
    activeRef = p.ref;
    var loc = locOf(p);

    var set = function (sel, text) { var el = $(sel); if (el) { el.textContent = text; } };
    set('#pdRef', p.ref);
    set('#pdTypeTop', TYPES[p.type]);
    set('#pdRegion', loc.region);
    set('#pdDistrict', loc.name);
    set('#pdTitle', p.name);
    set('#pdAddr', loc.name + ', ' + loc.region);
    set('#pdPrice', formatEGP(p.price));
    set('#pdDesc', p.desc);

    var specs = $('#pdSpecs');
    if (specs) {
      specs.innerHTML = '' +
        '<div><dt>Bedrooms</dt><dd>' + p.beds + '</dd></div>' +
        '<div><dt>Bathrooms</dt><dd>' + p.baths + '</dd></div>' +
        '<div><dt>Interior</dt><dd>' + p.area + '<small>m²</small></dd></div>' +
        '<div><dt>Outlook</dt><dd style="font-size:1.05rem;line-height:1.3">' + esc(p.outlook) + '</dd></div>';
    }
    var feats = $('#pdFeatures');
    if (feats) {
      feats.innerHTML = p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
    }

    buildGallery(p);

    if (pdPin) {
      pdPin.style.left = (loc.x / 800 * 100).toFixed(2) + '%';
      pdPin.style.top = (loc.y / 440 * 100).toFixed(2) + '%';
    }
    var mapSvg = $('.map--mini .map__art');
    if (mapSvg) {
      mapSvg.setAttribute('aria-label', 'Illustrated map showing the approximate fictional position of ' + p.name + ' in ' + loc.name + ', ' + loc.region + '.');
    }

    resetEnquiry();

    if (!dialog.open) { dialog.showModal(); }
    document.documentElement.classList.add('has-modal');
    if (pdScroll) { pdScroll.scrollTop = 0; }

    if (!opts.fromHash) {
      try { window.history.replaceState(null, '', '#property/' + p.ref.toLowerCase()); } catch (err) { /* ignore */ }
    }
  }

  function closeProperty() {
    if (dialog && dialog.open) { dialog.close(); }
  }

  function refFromHash() {
    var m = /^#property\/([a-z0-9-]+)$/i.exec(window.location.hash || '');
    if (!m) { return null; }
    var ref = m[1].toUpperCase();
    return byRef[ref] ? ref : null;
  }

  function clearHash() {
    if (/^#property\//i.test(window.location.hash || '')) {
      try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (err) { /* ignore */ }
    }
  }

  if (dialog) {
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) { closeProperty(); return; }
      var closeBtn = e.target.closest('[data-close-property]');
      if (closeBtn) { closeProperty(); return; }
      var thumb = e.target.closest('[data-thumb]');
      if (thumb) {
        renderGallery(parseInt(thumb.getAttribute('data-thumb'), 10) || 0);
      }
    });

    dialog.addEventListener('close', function () {
      document.documentElement.classList.remove('has-modal');
      clearHash();
      activeRef = null;
    });

    var pdPrev = $('#pdPrev');
    var pdNext = $('#pdNext');
    if (pdPrev) { pdPrev.addEventListener('click', function () { renderGallery(gi - 1); }); }
    if (pdNext) { pdNext.addEventListener('click', function () { renderGallery(gi + 1); }); }

    dialog.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') { return; }
      var t = e.target;
      var tag = t && t.tagName ? t.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') { return; }
      if (e.altKey || e.ctrlKey || e.metaKey) { return; }
      e.preventDefault();
      renderGallery(e.key === 'ArrowLeft' ? gi - 1 : gi + 1);
    });
  }

  window.addEventListener('hashchange', function () {
    var ref = refFromHash();
    if (ref) {
      if (!dialog || !dialog.open || activeRef !== ref) { openProperty(ref, { fromHash: true }); }
    } else if (dialog && dialog.open) {
      dialog.close();
    }
  });

  /* ---------------- delegated opens ---------------- */
  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-open-property]');
    if (opener) {
      e.preventDefault();
      openProperty(opener.getAttribute('data-open-property'));
      return;
    }
    var media = e.target.closest('.pcard__media');
    if (media) {
      var card = media.closest('.pcard');
      if (card) { openProperty(card.getAttribute('data-ref')); }
    }
  });

  /* ---------------- init ---------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  renderAreas();
  render();

  var initialRef = refFromHash();
  if (initialRef) {
    openProperty(initialRef, { fromHash: true });
  }
})();
