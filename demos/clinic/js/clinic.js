/* ==========================================================================
   NOOR DENTAL CLINIC — fictional clinic demo (El-Peak Studio)
   Vanilla JS. Everything lives in this page's memory:
   no network requests, no localStorage, no sessionStorage, no cookies.
   Reload the page and the appointment preview is gone.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------------------------------------------------------
     Treatment filter
     --------------------------------------------------------------- */
  var chips = $$('.chip[data-filter]');
  var svcGrid = $('#svcGrid');
  var svcStatus = $('#svcStatus');
  var svcLabel = {
    all: 'All treatments',
    preventive: 'Preventive',
    orthodontics: 'Orthodontics',
    cosmetic: 'Cosmetic'
  };

  function applySvcFilter(cat) {
    if (!svcGrid) { return; }
    var visible = 0;
    $$('.svc', svcGrid).forEach(function (card) {
      var show = cat === 'all' || card.getAttribute('data-cat') === cat;
      card.hidden = !show;
      if (show) { visible++; }
    });
    svcGrid.classList.toggle('is-single', visible === 1);
    if (svcStatus) {
      var total = $$('.svc', svcGrid).length;
      svcStatus.textContent = cat === 'all'
        ? 'Showing ' + total + ' of ' + total + ' treatments'
        : 'Showing ' + visible + ' of ' + total + ' treatments · ' + svcLabel[cat];
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var cat = chip.getAttribute('data-filter');
      if (!cat || chip.getAttribute('aria-pressed') === 'true') { return; }
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      if (document.startViewTransition && !REDUCED.matches) {
        document.startViewTransition(function () { applySvcFilter(cat); });
      } else {
        applySvcFilter(cat);
      }
    });
  });

  /* ---------------------------------------------------------------
     Booking preview (two steps, in-memory only)
     --------------------------------------------------------------- */
  var form = $('#bookForm');
  var confirmEl = $('#confirm');
  var progress = $('[data-progress]');
  var step1 = $('[data-step="1"]', form || document);
  var step2 = $('[data-step="2"]', form || document);

  var f = {
    treatment: $('#treatment'),
    dentist: $('#dentist'),
    day: $('#day'),
    name: $('#name'),
    phone: $('#phone'),
    email: $('#email'),
    notes: $('#notes')
  };

  var notesCount = $('[data-notes-count]');
  var currentStep = 1;
  var weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function parseISODate(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
    if (!m) { return null; }
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) { return null; }
    return d;
  }

  function formatDay(str) {
    var d = parseISODate(str);
    if (!d) { return '—'; }
    return weekdays[d.getDay()] + ' ' + d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function selectedTime() {
    var checked = form ? form.querySelector('input[name="time"]:checked') : null;
    return checked ? checked.value : '';
  }

  /* ---- errors ---- */
  function fieldBox(name) {
    return form ? form.querySelector('[data-field="' + name + '"]') : null;
  }
  function setError(name, msg) {
    var box = fieldBox(name);
    if (!box) { return; }
    box.classList.toggle('is-invalid', !!msg);
    var err = box.querySelector('.err');
    if (err) { err.textContent = msg || ''; }
    var controls = $$('input, select, textarea', box);
    controls.forEach(function (c) {
      if (msg) { c.setAttribute('aria-invalid', 'true'); }
      else { c.removeAttribute('aria-invalid'); }
    });
  }
  function clearError(name) { setError(name, ''); }
  function clearErrors() {
    ['treatment', 'dentist', 'day', 'time', 'name', 'phone', 'email', 'notes'].forEach(clearError);
  }

  /* ---- validation: step 1 ---- */
  function validateStep1(silent) {
    var ok = true;
    var firstBad = null;

    // treatment
    if (!f.treatment.value) {
      ok = false;
      if (!silent) { setError('treatment', 'Please choose a treatment — or “Something else / not sure yet”.'); }
      firstBad = firstBad || f.treatment;
    } else { clearError('treatment'); }

    // day
    var d = parseISODate(f.day.value);
    var dayMsg = '';
    if (!f.day.value) {
      dayMsg = 'Please pick a preferred day.';
    } else if (!d) {
      dayMsg = 'Please enter a valid date.';
    } else {
      var iso = todayISO();
      if (f.day.value < iso) {
        dayMsg = 'Please choose today or a later date.';
      } else if (d.getDay() === 5) {
        dayMsg = 'The fictional clinic is closed on Fridays. Please pick another day.';
      }
    }
    if (dayMsg) {
      ok = false;
      if (!silent) { setError('day', dayMsg); }
      firstBad = firstBad || f.day;
    } else { clearError('day'); }

    // time
    var timeMsg = '';
    var time = selectedTime();
    if (!time) {
      timeMsg = 'Please choose a time of day.';
    } else if (d && d.getDay() === 6 && time.indexOf('Morning') !== 0) {
      timeMsg = 'Saturdays are mornings only at the fictional clinic (10:00–14:00).';
    }
    if (timeMsg) {
      ok = false;
      if (!silent) { setError('time', timeMsg); }
      firstBad = firstBad || (form.querySelector('input[name="time"]') || null);
      var tBox = fieldBox('time');
      if (!silent && firstBad && tBox) { firstBad = tBox.querySelector('input[name="time"]') || firstBad; }
    } else { clearError('time'); }

    if (!ok && !silent) {
      if (firstBad && firstBad.focus) { firstBad.focus(); }
      else if (fieldBox('time')) { fieldBox('time').querySelector('input').focus(); }
    }
    return ok;
  }

  /* ---- validation: step 2 ---- */
  function validateStep2(silent) {
    var ok = true;
    var firstBad = null;

    // name
    var name = (f.name.value || '').replace(/\s+/g, ' ').trim();
    var nameMsg = '';
    if (!name) { nameMsg = 'Please tell us what to call you.'; }
    else if (name.length < 2) { nameMsg = 'That looks a little short — please enter your full name.'; }
    else if (!/[A-Za-z\u0600-\u06FF]/.test(name)) { nameMsg = 'Please enter a name using letters.'; }
    if (nameMsg) {
      ok = false;
      if (!silent) { setError('name', nameMsg); }
      firstBad = firstBad || f.name;
    } else { clearError('name'); }

    // phone
    var rawPhone = (f.phone.value || '').trim();
    var digits = rawPhone.replace(/[^\d]/g, '');
    var phoneMsg = '';
    if (!rawPhone) { phoneMsg = 'Please add a phone number (any dummy number works).'; }
    else if (!/^\+?[\d\s().-]+$/.test(rawPhone)) { phoneMsg = 'Please use digits, spaces, brackets or a leading + only.'; }
    else if (digits.length < 8 || digits.length > 15) { phoneMsg = 'Please enter between 8 and 15 digits.'; }
    if (phoneMsg) {
      ok = false;
      if (!silent) { setError('phone', phoneMsg); }
      firstBad = firstBad || f.phone;
    } else { clearError('phone'); }

    // email (optional)
    var email = (f.email.value || '').trim();
    var emailMsg = '';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      emailMsg = 'That email address does not look complete — or leave it blank.';
    }
    if (emailMsg) {
      ok = false;
      if (!silent) { setError('email', emailMsg); }
      firstBad = firstBad || f.email;
    } else { clearError('email'); }

    // notes (optional, maxlength handles 300; guard anyway)
    clearError('notes');

    if (!ok && !silent && firstBad) { firstBad.focus(); }
    return ok;
  }

  /* ---- review panel (step 2) ---- */
  function updateReview() {
    if (!form) { return; }
    var map = {
      treatment: f.treatment.value || '—',
      dentist: f.dentist.value || 'No preference',
      day: formatDay(f.day.value),
      time: selectedTime() || '—'
    };
    Object.keys(map).forEach(function (key) {
      var el = form.querySelector('[data-review="' + key + '"]');
      if (el) { el.textContent = map[key]; }
    });
  }

  /* ---- step switching ---- */
  function setProgress(step) {
    if (!progress) { return; }
    $$('[data-pstep]', progress).forEach(function (el) {
      var n = Number(el.getAttribute('data-pstep'));
      el.classList.toggle('is-on', n === step);
      el.classList.toggle('is-done', n < step);
      if (n === step) { el.setAttribute('aria-current', 'step'); }
      else { el.removeAttribute('aria-current'); }
    });
  }

  function showStep(step, focus) {
    currentStep = step;
    if (step1) { step1.hidden = step !== 1; }
    if (step2) { step2.hidden = step !== 2; }
    setProgress(step);
    if (step === 2) { updateReview(); }
    if (focus) {
      var target = step === 2 ? f.name : f.treatment;
      if (target) { target.focus({ preventScroll: true }); }
    }
  }

  function showForm() {
    if (confirmEl) { confirmEl.hidden = true; }
    if (form) { form.hidden = false; }
    if (progress) { progress.hidden = false; }
  }

  function resetAll() {
    if (form) { form.reset(); }
    clearErrors();
    if (notesCount) { notesCount.textContent = '0'; }
    showForm();
    showStep(1, false);
  }

  /* ---- confirmation preview ---- */
  function makeRef() {
    var n = Math.floor(100000 + Math.random() * 900000);
    return 'NR-' + n;
  }

  function renderReceipt() {
    var receipt = $('#confirmReceipt');
    if (!receipt) { return; }
    var rows = [
      ['Treatment', f.treatment.value],
      ['Dentist', f.dentist.value || 'No preference'],
      ['Day', formatDay(f.day.value)],
      ['Time', selectedTime()],
      ['Name', (f.name.value || '').replace(/\s+/g, ' ').trim()],
      ['Phone', (f.phone.value || '').trim()]
    ];
    var email = (f.email.value || '').trim();
    var notes = (f.notes.value || '').trim();
    if (email) { rows.push(['Email', email]); }
    if (notes) { rows.push(['Notes', notes]); }

    receipt.innerHTML = rows.map(function (r) {
      var dt = document.createElement('dt');
      var dd = document.createElement('dd');
      dt.textContent = r[0];
      dd.textContent = r[1];
      var wrap = document.createElement('div');
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      return wrap.outerHTML;
    }).join('');
  }

  function showConfirmation() {
    renderReceipt();
    var ref = $('#confirmRef');
    if (ref) { ref.textContent = makeRef(); }
    if (form) { form.hidden = true; }
    if (progress) { progress.hidden = true; }
    if (confirmEl) { confirmEl.hidden = false; }
    var title = $('#confirmTitle');
    if (title) { title.focus({ preventScroll: true }); }
    var card = $('.book__card');
    if (card) {
      var top = card.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: Math.max(0, top), behavior: REDUCED.matches ? 'auto' : 'smooth' });
    }
  }

  /* ---- events ---- */
  if (form) {
    f.day.min = todayISO();

    form.addEventListener('click', function (e) {
      var next = e.target.closest('[data-next]');
      if (next) {
        if (validateStep1(false)) { showStep(2, true); }
        return;
      }
      var back = e.target.closest('[data-back]');
      if (back) {
        showStep(1, true);
      }
    });

    form.addEventListener('change', function (e) {
      var t = e.target;
      if (t === f.treatment) { clearError('treatment'); }
      if (t === f.day) {
        clearError('day');
        if (currentStep === 2) { updateReview(); }
        // Re-check Saturday morning restriction if a time is already picked
        if (!step2 || step2.hidden) {
          if (selectedTime() && f.day.value) { validateStep1(true); }
        }
      }
      if (t === f.dentist && currentStep === 2) { updateReview(); }
      if (t.name === 'time') {
        clearError('time');
        if (!step2 || step2.hidden) {
          // clear any stale Saturday warning as soon as a valid choice is made
          if (selectedTime() && f.day.value) {
            var d = parseISODate(f.day.value);
            if (!(d && d.getDay() === 6 && selectedTime().indexOf('Morning') !== 0)) { clearError('time'); }
          }
        }
        if (currentStep === 2) { updateReview(); }
      }
    });

    form.addEventListener('input', function (e) {
      var t = e.target;
      if (t === f.name) { clearError('name'); }
      if (t === f.phone) { clearError('phone'); }
      if (t === f.email) { clearError('email'); }
      if (t === f.notes && notesCount) { notesCount.textContent = String((t.value || '').length); }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateStep1(true)) {
        showStep(1, false);
        validateStep1(false);
        return;
      }
      if (!validateStep2(false)) { return; }
      showConfirmation();
    });
  }

  // "Request this visit" links a treatment card to the booking form
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-book-treatment]');
    if (!btn) { return; }
    if (!form) { return; }
    var wanted = btn.getAttribute('data-book-treatment');
    var wasConfirm = confirmEl && !confirmEl.hidden;
    if (wasConfirm) { resetAll(); }
    showForm();

    // make sure the option exists (it does for all four cards)
    var found = false;
    $$('option', f.treatment).forEach(function (opt) {
      if (opt.value === wanted || opt.textContent === wanted) { found = true; }
    });
    if (found) {
      f.treatment.value = wanted;
      clearError('treatment');
    }
    // If a later step was open, go back to step 1 and keep earlier answers
    if (currentStep !== 1) { showStep(1, false); }

    var book = $('#book');
    if (book) {
      window.setTimeout(function () {
        var top = book.getBoundingClientRect().top + window.pageYOffset - 70;
        window.scrollTo({ top: Math.max(0, top), behavior: REDUCED.matches ? 'auto' : 'smooth' });
        f.treatment.focus({ preventScroll: true });
      }, 30);
    }
  });

  // confirmation actions
  if (confirmEl) {
    confirmEl.addEventListener('click', function (e) {
      if (e.target.closest('[data-again]')) {
        resetAll();
        var card = $('.book__card');
        if (card) {
          var top = card.getBoundingClientRect().top + window.pageYOffset - 90;
          window.scrollTo({ top: Math.max(0, top), behavior: REDUCED.matches ? 'auto' : 'smooth' });
          if (f.treatment) { f.treatment.focus({ preventScroll: true }); }
        }
        return;
      }
      if (e.target.closest('[data-close-confirm]')) {
        resetAll();
        var t = $('#treatments');
        if (t) { t.scrollIntoView({ behavior: REDUCED.matches ? 'auto' : 'smooth', block: 'start' }); }
      }
    });
  }

  /* ---------------------------------------------------------------
     Mobile sticky CTA — hides while the booking form is on screen
     --------------------------------------------------------------- */
  var sticky = $('#stickyCta');
  var bookCard = $('.book__card');
  if (sticky && bookCard && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        sticky.hidden = entry.isIntersecting;
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    io.observe(bookCard);
  }

  /* ---- init ---- */
  $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  if (form) { showStep(1, false); }
})();
