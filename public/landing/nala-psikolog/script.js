/* ==========================================================================
   Nala Praktik Psikologi · menu seluler, formulir kontak, dan buat janji
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Menu seluler */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? 'Tutup' : 'Menu';
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        mobileDrawer.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = 'Menu';
        menuToggle.focus();
      }
    });
  }

  function showError(box, message, field) {
    box.textContent = message;
    box.classList.add('is-visible');
    if (field) field.focus();
  }

  function clearError(box) {
    box.textContent = '';
    box.classList.remove('is-visible');
  }

  /* 2. Formulir kontak (kontak.html) */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const contactError = document.getElementById('contact-error');
    const contactSuccess = document.getElementById('contact-success');

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearError(contactError);
      contactSuccess.classList.remove('is-visible');

      const name = document.getElementById('contact-name');
      const reach = document.getElementById('contact-reach');
      const message = document.getElementById('contact-message');

      if (name.value.trim().length < 2) return showError(contactError, 'Tuliskan nama Anda.', name);
      if (reach.value.trim().length < 6) return showError(contactError, 'Tuliskan nomor WhatsApp atau email untuk kami balas.', reach);
      if (message.value.trim().length < 5) return showError(contactError, 'Tuliskan pertanyaan Anda.', message);

      contactSuccess.textContent = 'Terima kasih, ' + name.value.trim() + '. Admin akan membalas ke ' + reach.value.trim() + ' pada jam praktik.';
      contactSuccess.classList.add('is-visible');
      contactForm.reset();
    });
  }

  /* 3. Buat janji (booking.html) */
  const bookingForm = document.getElementById('booking-form');
  if (!bookingForm) return;

  const DAY_SHORT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const DAY_LONG = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const MONTHS_LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const ADDRESS = 'Jl. Kemang Timur No. 28B, Jakarta Selatan';

  // Jadwal praktik tiap psikolog. Hari: 0 = Minggu ... 6 = Sabtu. Jam selesai dalam jam desimal.
  const PSYCHS = {
    nadia: {
      name: 'Nadia Larasati, M.Psi., Psikolog',
      days: [1, 3, 5],
      slots: ['09.00', '10.30', '13.00', '14.30', '16.00'],
      endHour: { default: 18 },
      services: ['individu', 'asesmen']
    },
    raka: {
      name: 'Raka Pratama, M.Psi., Psikolog',
      days: [2, 4, 6],
      slots: ['10.00', '11.30', '13.30', '15.00'],
      endHour: { default: 17, 6: 16 },
      services: ['individu', 'pasangan', 'remaja']
    }
  };

  const SERVICE_NOTES = {
    pasangan: 'Konseling pasangan ditangani oleh Raka.',
    remaja: 'Konseling remaja ditangani oleh Raka.',
    asesmen: 'Asesmen psikologis ditangani oleh Nadia.'
  };

  const serviceBox = document.getElementById('service-options');
  const psychBox = document.getElementById('psychologist-options');
  const modeBox = document.getElementById('mode-options');
  const psychNote = document.getElementById('psych-note');
  const modeNote = document.getElementById('mode-note');
  const dateGrid = document.getElementById('date-grid');
  const slotGrid = document.getElementById('slot-grid');
  const errorBox = document.getElementById('booking-error');
  const workspace = document.getElementById('booking-workspace');
  const confirmation = document.getElementById('booking-confirmation');

  const state = {
    service: null,
    psych: 'rekomendasi',
    mode: 'online',
    modePref: 'online',
    date: null,
    time: null,
    lastBooking: null
  };

  function rupiah(n) {
    return 'Rp ' + Number(n).toLocaleString('id-ID');
  }

  function toHour(t) {
    const p = t.split('.');
    return parseInt(p[0], 10) + parseInt(p[1], 10) / 60;
  }

  function longDate(d) {
    return DAY_LONG[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS_LONG[d.getMonth()] + ' ' + d.getFullYear();
  }

  function serviceData() {
    const btn = serviceBox.querySelector('[data-service="' + state.service + '"]');
    return {
      id: btn.dataset.service,
      name: btn.dataset.name,
      minutes: Number(btn.dataset.minutes),
      price: Number(btn.dataset.price)
    };
  }

  function eligiblePsychs() {
    return Object.keys(PSYCHS).filter(function (id) {
      return PSYCHS[id].services.indexOf(state.service) !== -1;
    });
  }

  // Psikolog yang menangani pada tanggal tertentu (untuk "Carikan untuk saya")
  function psychForDay(day) {
    const pool = state.psych === 'rekomendasi' ? eligiblePsychs() : [state.psych];
    for (let i = 0; i < pool.length; i++) {
      if (PSYCHS[pool[i]].days.indexOf(day) !== -1) return pool[i];
    }
    return null;
  }

  function slotsFor(date) {
    const id = psychForDay(date.getDay());
    if (!id) return [];
    const p = PSYCHS[id];
    const end = p.endHour[date.getDay()] || p.endHour.default;
    const minutes = serviceData().minutes;
    return p.slots.filter(function (t) {
      return toHour(t) + minutes / 60 <= end;
    });
  }

  function setPressed(box, selector) {
    box.querySelectorAll('.option-card').forEach(function (b) {
      const on = b.matches(selector);
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function syncOptions() {
    const allowed = eligiblePsychs();

    psychBox.querySelectorAll('[data-psychologist]').forEach(function (b) {
      const id = b.dataset.psychologist;
      b.disabled = id !== 'rekomendasi' && allowed.indexOf(id) === -1;
    });
    if (state.psych !== 'rekomendasi' && allowed.indexOf(state.psych) === -1) {
      state.psych = allowed.length === 1 ? allowed[0] : 'rekomendasi';
    }
    setPressed(psychBox, '[data-psychologist="' + state.psych + '"]');
    psychNote.textContent = SERVICE_NOTES[state.service] || '';

    const onlineBtn = modeBox.querySelector('[data-mode="online"]');
    if (state.service === 'asesmen') {
      state.mode = 'offline';
      onlineBtn.disabled = true;
      modeNote.textContent = 'Asesmen dilakukan tatap muka karena sebagian tes harus diawasi langsung.';
    } else {
      state.mode = state.modePref;
      onlineBtn.disabled = false;
      modeNote.textContent = '';
    }
    setPressed(modeBox, '[data-mode="' + state.mode + '"]');
  }

  function renderDates() {
    dateGrid.innerHTML = '';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let first = null;
    let keep = false;

    for (let i = 1; i <= 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const open = slotsFor(d).length > 0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'date-pill';
      btn.disabled = !open;
      btn.setAttribute('aria-label', longDate(d) + (open ? '' : ', tidak tersedia'));
      btn.innerHTML = '<span class="day-name">' + DAY_SHORT[d.getDay()] + '</span><span class="day-num">' + d.getDate() + ' ' + MONTHS[d.getMonth()] + '</span>';

      if (open) {
        if (!first) first = d;
        if (state.date && state.date.getTime() === d.getTime()) keep = true;
        btn.addEventListener('click', function () {
          state.date = d;
          state.time = null;
          render();
        });
      }
      dateGrid.appendChild(btn);
    }

    if (!keep) {
      state.date = first;
      state.time = null;
    }

    dateGrid.querySelectorAll('.date-pill').forEach(function (b, idx) {
      const d = new Date(today);
      d.setDate(today.getDate() + idx + 1);
      const on = state.date && state.date.getTime() === d.getTime();
      b.classList.toggle('is-selected', !!on);
      b.setAttribute('aria-pressed', String(!!on));
    });
  }

  function renderSlots() {
    slotGrid.innerHTML = '';
    if (!state.date) {
      slotGrid.innerHTML = '<p class="slot-empty">Belum ada jadwal kosong dalam dua minggu ke depan. Hubungi admin lewat WhatsApp.</p>';
      return;
    }

    const slots = slotsFor(state.date);
    const seed = state.date.getDate();
    let firstOpen = null;

    slots.forEach(function (t, idx) {
      const taken = (seed + idx) % 4 === 0; // simulasi jam yang sudah terisi
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn';
      btn.textContent = t;
      btn.disabled = taken;
      if (taken) btn.setAttribute('aria-label', t + ', sudah terisi');

      if (!taken) {
        if (!firstOpen) firstOpen = t;
        btn.addEventListener('click', function () {
          state.time = t;
          renderSlots();
          updateSummary();
        });
      }
      slotGrid.appendChild(btn);
    });

    if (!state.time || slots.indexOf(state.time) === -1) state.time = firstOpen;

    slotGrid.querySelectorAll('.slot-btn').forEach(function (b) {
      const on = b.textContent === state.time;
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function psychLabel() {
    if (state.psych !== 'rekomendasi') return PSYCHS[state.psych].name;
    const allowed = eligiblePsychs();
    return allowed.length === 1 ? PSYCHS[allowed[0]].name : 'Dicarikan admin';
  }

  function modeLabel() {
    return state.mode === 'online' ? 'Video call' : 'Tatap muka, Kemang Timur';
  }

  function updateSummary() {
    const s = serviceData();
    document.getElementById('sum-service').textContent = s.name;
    document.getElementById('sum-duration').textContent = s.minutes + ' menit';
    document.getElementById('sum-psychologist').textContent = psychLabel();
    document.getElementById('sum-mode').textContent = modeLabel();
    document.getElementById('sum-date').textContent = state.date ? longDate(state.date) : '-';
    document.getElementById('sum-time').textContent = state.time ? state.time + ' WIB' : '-';
    document.getElementById('sum-price').textContent = rupiah(s.price);
  }

  function render() {
    syncOptions();
    renderDates();
    renderSlots();
    updateSummary();
  }

  serviceBox.addEventListener('click', function (e) {
    const card = e.target.closest('.option-card');
    if (!card) return;
    state.service = card.dataset.service;
    setPressed(serviceBox, '[data-service="' + state.service + '"]');
    render();
  });

  psychBox.addEventListener('click', function (e) {
    const card = e.target.closest('.option-card');
    if (!card || card.disabled) return;
    state.psych = card.dataset.psychologist;
    render();
  });

  modeBox.addEventListener('click', function (e) {
    const card = e.target.closest('.option-card');
    if (!card || card.disabled) return;
    state.mode = card.dataset.mode;
    state.modePref = card.dataset.mode;
    syncOptions();
    updateSummary();
  });

  // Isian awal dari tautan, misalnya booking.html?service=pasangan atau ?psychologist=nadia
  const params = new URLSearchParams(window.location.search);
  const qService = params.get('service');
  const qPsych = params.get('psychologist');
  state.service = serviceBox.querySelector('[data-service="' + qService + '"]') ? qService : 'individu';
  if (qPsych && PSYCHS[qPsych]) {
    state.psych = qPsych;
    if (PSYCHS[qPsych].services.indexOf(state.service) === -1) state.service = PSYCHS[qPsych].services[0];
  }
  setPressed(serviceBox, '[data-service="' + state.service + '"]');
  render();

  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();
    clearError(errorBox);

    const name = document.getElementById('client-name');
    const age = document.getElementById('client-age');
    const phone = document.getElementById('client-phone');
    const email = document.getElementById('client-email');
    const consent = document.getElementById('consent-check');
    const ageVal = parseInt(age.value, 10);

    if (!state.date || !state.time) return showError(errorBox, 'Pilih tanggal dan jam yang masih kosong.');
    if (name.value.trim().length < 2) return showError(errorBox, 'Tuliskan nama lengkap Anda.', name);
    if (!ageVal) return showError(errorBox, 'Tuliskan usia Anda.', age);
    if (ageVal < 15) return showError(errorBox, 'Kami belum menerima klien di bawah 15 tahun. Hubungi admin lewat WhatsApp, kami bantu merujuk ke psikolog anak.', age);
    if (ageVal < 18 && (state.service === 'individu' || state.service === 'pasangan')) {
      return showError(errorBox, 'Untuk usia di bawah 18 tahun, pilih Konseling remaja.', age);
    }
    if (phone.value.replace(/\D/g, '').length < 9) return showError(errorBox, 'Nomor WhatsApp sepertinya belum lengkap.', phone);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) return showError(errorBox, 'Alamat email sepertinya belum benar.', email);
    if (!consent.checked) return showError(errorBox, 'Centang persetujuan di atas tombol ini untuk melanjutkan.', consent);

    const s = serviceData();
    const assigned = psychLabel();
    const ref = 'NALA-' + String(Math.floor(100000 + Math.random() * 900000));
    const when = longDate(state.date) + ', ' + state.time + ' WIB (' + s.minutes + ' menit)';

    state.lastBooking = {
      ref: ref,
      name: name.value.trim(),
      service: s.name,
      minutes: s.minutes,
      psych: assigned,
      mode: modeLabel(),
      online: state.mode === 'online',
      date: new Date(state.date),
      time: state.time,
      when: when,
      price: rupiah(s.price)
    };

    document.getElementById('conf-name').textContent = state.lastBooking.name;
    document.getElementById('conf-ref').textContent = ref;
    document.getElementById('conf-service').textContent = s.name;
    document.getElementById('conf-psychologist').textContent = assigned;
    document.getElementById('conf-mode').textContent = modeLabel();
    document.getElementById('conf-datetime').textContent = when;
    document.getElementById('conf-price').textContent = rupiah(s.price);
    document.getElementById('conf-minor').hidden = ageVal >= 18;

    workspace.style.display = 'none';
    confirmation.classList.add('is-visible');
    window.scrollTo(0, 0);
    confirmation.focus({ preventScroll: true });
  });

  // Simpan ke kalender. Jam dihitung dalam WIB (UTC+7), apa pun zona waktu perangkat.
  function icsEscape(text) {
    return String(text).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  }

  function icsUtc(d) {
    return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  }

  document.getElementById('btn-download-ics').addEventListener('click', function () {
    const b = state.lastBooking;
    if (!b) return;
    const hm = b.time.split('.');
    const start = new Date(Date.UTC(b.date.getFullYear(), b.date.getMonth(), b.date.getDate(), parseInt(hm[0], 10) - 7, parseInt(hm[1], 10)));
    const end = new Date(start.getTime() + b.minutes * 60000);

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Nala Praktik Psikologi//Janji//ID',
      'BEGIN:VEVENT',
      'UID:' + b.ref + '@nalapsikologi.id',
      'DTSTAMP:' + icsUtc(new Date()),
      'DTSTART:' + icsUtc(start),
      'DTEND:' + icsUtc(end),
      'SUMMARY:' + icsEscape(b.service + ' di Nala'),
      'DESCRIPTION:' + icsEscape('Kode: ' + b.ref + '\nPsikolog: ' + b.psych + '\nMenunggu konfirmasi admin.'),
      'LOCATION:' + icsEscape(b.online ? 'Video call (tautan dikirim di hari sesi)' : ADDRESS),
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = b.ref + '.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  document.getElementById('btn-copy-summary').addEventListener('click', function () {
    const b = state.lastBooking;
    if (!b || !navigator.clipboard) return;
    const btn = this;
    const text = [
      'Permintaan janji di Nala Praktik Psikologi',
      'Kode: ' + b.ref,
      'Nama: ' + b.name,
      'Layanan: ' + b.service,
      'Psikolog: ' + b.psych,
      'Tempat: ' + b.mode,
      'Jadwal: ' + b.when,
      'Biaya: ' + b.price
    ].join('\n');
    navigator.clipboard.writeText(text).then(function () {
      btn.textContent = 'Tersalin';
      setTimeout(function () {
        btn.textContent = 'Salin ringkasan';
      }, 2000);
    });
  });

  document.getElementById('btn-new-booking').addEventListener('click', function () {
    bookingForm.reset();
    clearError(errorBox);
    confirmation.classList.remove('is-visible');
    workspace.style.display = '';
    state.time = null;
    render();
    window.scrollTo(0, 0);
  });
})();
