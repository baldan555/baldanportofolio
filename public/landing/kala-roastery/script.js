/* =========================================================
   KALA ROASTERY · NAVBAR, BUKU MENU, KERANJANG, RESERVASI
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const heroImg = document.getElementById('hero-parallax-img');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Navbar State & Hero Parallax (rAF)
  let ticking = false;

  const updateOnScroll = () => {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }

    if (reduceMotion) {
      ticking = false;
      return;
    }

    if (heroImg && scrollY < window.innerHeight * 1.2) {
      const translateY = scrollY * 0.18;
      heroImg.style.transform = `translate3d(0, ${translateY}px, 0) scale(1.04)`;
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();

  // 2. Scrollytelling Section Observer (index.html)
  const scrollySteps = document.querySelectorAll('.scrolly-step');
  const scrollyImgs = document.querySelectorAll('.scrolly-img');
  const scrollySpec = document.getElementById('scrolly-spec');
  const scrollyHudTitle = document.getElementById('scrolly-hud-title');
  const scrollyProgressFill = document.getElementById('scrolly-progress');

  if (scrollySteps.length > 0) {
    const activateScrollyStep = (stepEl) => {
      const idx = stepEl.dataset.step;
      scrollySteps.forEach((s) => s.classList.toggle('is-active', s === stepEl));
      scrollyImgs.forEach((img) => img.classList.toggle('active', img.dataset.step === idx));

      if (scrollySpec) scrollySpec.textContent = stepEl.dataset.spec;
      if (scrollyHudTitle) scrollyHudTitle.textContent = stepEl.dataset.title;
      if (scrollyProgressFill) {
        const pct = ((parseInt(idx, 10) + 1) / scrollySteps.length) * 100;
        scrollyProgressFill.style.width = `${pct}%`;
      }
    };

    const scrollyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activateScrollyStep(entry.target);
          }
        });
      },
      { rootMargin: '-32% 0px -42% 0px', threshold: 0.1 }
    );

    scrollySteps.forEach((step) => {
      scrollyObserver.observe(step);
      step.addEventListener('click', () => activateScrollyStep(step));
    });
  }

  // 3. Reveal-on-Scroll Observer
  const revealTargets = document.querySelectorAll('.reveal-on-scroll');
  if (revealTargets.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // 4. Interactive 3D Flipbook Menu (menu.html)
  const book3d = document.getElementById('book-3d');
  if (book3d) {
    const sheets = Array.from(book3d.querySelectorAll('.book-sheet'));
    const prevBtn = document.getElementById('book-prev');
    const nextBtn = document.getElementById('book-next');
    const statusEl = document.getElementById('book-status');
    const tabs = document.querySelectorAll('.book-tab');
    const totalSheets = sheets.length;
    const labels = ['Sampul', 'Minuman', 'Makanan', 'Kue', 'Halaman terakhir'];
    let currentLocation = 0;

    const updateBook = () => {
      sheets.forEach((sheet, idx) => {
        const isFlipped = idx < currentLocation;
        sheet.classList.toggle('flipped', isFlipped);
        sheet.style.zIndex = isFlipped ? idx + 1 : totalSheets - idx + 1;
      });

      if (prevBtn) prevBtn.disabled = currentLocation === 0;
      if (nextBtn) nextBtn.disabled = currentLocation === totalSheets;
      if (statusEl) statusEl.textContent = labels[currentLocation] || `Halaman ${currentLocation}`;

      tabs.forEach((tab) => {
        const target = parseInt(tab.dataset.page, 10);
        tab.classList.toggle('active', target === currentLocation);
      });
    };

    const goNext = () => {
      if (currentLocation < totalSheets) {
        currentLocation += 1;
        updateBook();
      }
    };

    const goPrev = () => {
      if (currentLocation > 0) {
        currentLocation -= 1;
        updateBook();
      }
    };

    prevBtn?.addEventListener('click', goPrev);
    nextBtn?.addEventListener('click', goNext);

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        currentLocation = parseInt(tab.dataset.page, 10);
        updateBook();
      });
    });

    // Click right/left side of book to flip (ignore clicks on + Tambah buttons)
    sheets.forEach((sheet, idx) => {
      sheet.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        if (idx === currentLocation) {
          goNext();
        } else if (idx === currentLocation - 1) {
          goPrev();
        }
      });
    });

    // Swipe / Drag gesture ("geser-geser langsung")
    let dragStartX = null;
    book3d.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      dragStartX = e.clientX;
    });

    book3d.addEventListener('pointerup', (e) => {
      if (dragStartX === null) return;
      const diff = e.clientX - dragStartX;
      dragStartX = null;
      if (Math.abs(diff) > 45) {
        if (diff < 0) goNext();
        else goPrev();
      }
    });

    // Keyboard arrow support
    window.addEventListener('keydown', (e) => {
      if (e.target.closest('input, select, textarea')) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    });

    updateBook();
  }

  // 5. Tasting Note Finder (profil-rasa.html)
  const moodRecommendations = {
    floral: {
      title: 'Gayo Pantan Musara V60',
      desc: 'Diseduh manual dengan V60 dan air 93°C. Wangi melati di awal, lalu rasa blackberry yang segar. Ringan dan bersih, enak diminum tanpa gula.',
      method: 'V60',
      notes: 'Melati, blackberry',
      price: 48000,
    },
    caramel: {
      title: 'Kala Velvet Oat',
      desc: 'Double ristretto dengan susu oat dan sedikit gula aren asap. Manisnya pas dan teksturnya lembut, tidak terlalu berat.',
      method: 'Espresso, susu oat',
      notes: 'Gula aren, hazelnut',
      price: 46000,
    },
    bold: {
      title: 'Toraja Sapan Kalita',
      desc: 'Diseduh dengan Kalita Wave. Body tebal, rasa cokelat hitam, dan sedikit cengkih di akhir. Untuk Anda yang biasa minum kopi hitam pekat.',
      method: 'Kalita Wave',
      notes: 'Cokelat hitam, cengkih',
      price: 45000,
    },
  };

  const moodBtns = document.querySelectorAll('.mood-btn');
  const finderTitle = document.getElementById('finder-title');
  const finderDesc = document.getElementById('finder-desc');
  const finderMethod = document.getElementById('finder-method');
  const finderNotes = document.getElementById('finder-notes');
  const finderAddBtn = document.getElementById('finder-add-btn');
  const formatRupiah = (num) => `Rp ${num.toLocaleString('id-ID')}`;

  moodBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      moodBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      const rec = moodRecommendations[btn.dataset.mood];
      if (!rec || !finderTitle) return;

      finderTitle.textContent = rec.title;
      finderDesc.textContent = rec.desc;
      finderMethod.textContent = rec.method;
      finderNotes.textContent = rec.notes;
      finderAddBtn.dataset.name = rec.title;
      finderAddBtn.dataset.price = rec.price;
      finderAddBtn.textContent = `Tambah ke pesanan · ${formatRupiah(rec.price)}`;
    });
  });

  // 6. Shared Order Cart Drawer (persisted in localStorage across pages)
  const CART_KEY = 'kala_cart_v1';
  const cartDrawer = document.getElementById('cart-drawer');
  const openCartBtn = document.getElementById('open-cart-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartItemsEl = document.getElementById('cart-items');
  const cartCountEl = document.getElementById('cart-count');
  const cartTotalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  const checkoutFeedback = document.getElementById('checkout-feedback');

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    cart = [];
  }

  const saveCart = () => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  };

  const renderCart = () => {
    if (!cartCountEl || !cartTotalEl || !cartItemsEl) return;
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountEl.textContent = totalCount;
    cartTotalEl.textContent = formatRupiah(totalPrice);

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="empty-cart">Belum ada pesanan. Tambahkan minuman atau makanan dari menu.</p>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item, idx) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>${formatRupiah(item.price)}</span>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-action="dec" data-idx="${idx}" aria-label="Kurangi">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-idx="${idx}" aria-label="Tambah">+</button>
        </div>
      </div>`
      )
      .join('');
  };

  const addToCart = (name, price) => {
    const existing = cart.find((item) => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price: parseInt(price, 10), qty: 1 });
    }
    if (checkoutFeedback) checkoutFeedback.textContent = '';
    saveCart();
    renderCart();
  };

  document.querySelectorAll('.add-cart-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(btn.dataset.name, btn.dataset.price);
      const original = btn.textContent;
      btn.textContent = '✓ Ditambahkan';
      setTimeout(() => {
        btn.textContent = original;
      }, 900);
    });
  });

  if (finderAddBtn) {
    finderAddBtn.addEventListener('click', () => {
      addToCart(finderAddBtn.dataset.name, finderAddBtn.dataset.price);
      cartDrawer?.classList.add('open');
      cartDrawer?.setAttribute('aria-hidden', 'false');
    });
  }

  cartItemsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;
    const idx = parseInt(btn.dataset.idx, 10);
    if (btn.dataset.action === 'inc') {
      cart[idx].qty += 1;
    } else {
      cart[idx].qty -= 1;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  });

  const closeCart = () => {
    cartDrawer?.classList.remove('open');
    cartDrawer?.setAttribute('aria-hidden', 'true');
  };

  openCartBtn?.addEventListener('click', () => {
    cartDrawer?.classList.add('open');
    cartDrawer?.setAttribute('aria-hidden', 'false');
  });

  closeCartBtn?.addEventListener('click', closeCart);

  cartDrawer?.addEventListener('click', (e) => {
    if (e.target === cartDrawer) {
      cartDrawer.classList.remove('open');
      cartDrawer.setAttribute('aria-hidden', 'true');
    }
  });

  checkoutBtn?.addEventListener('click', () => {
    if (cart.length === 0) {
      checkoutFeedback.textContent = 'Keranjang masih kosong.';
      return;
    }
    checkoutFeedback.textContent = 'Pesanan terkirim ke bar. Bayar di kasir saat mengambil, nama Anda akan dipanggil.';
    cart = [];
    saveCart();
    renderCart();
  });

  renderCart();

  // 7. Reservation Modal & Mobile Drawer
  const reserveModal = document.getElementById('reserve-modal');
  const closeReserveBtn = document.getElementById('close-reserve-btn');
  const reserveForm = document.getElementById('reserve-form');
  const reserveFeedback = document.getElementById('reserve-feedback');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const resDate = document.getElementById('res-date');
  if (resDate) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    resDate.min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  }

  const closeMobileDrawer = () => {
    mobileDrawer?.classList.remove('open');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  };

  const closeReserveModal = () => {
    reserveModal?.classList.remove('open');
    reserveModal?.setAttribute('aria-hidden', 'true');
  };

  const openReserveModal = (areaPreset) => {
    closeMobileDrawer();
    reserveModal?.classList.add('open');
    reserveModal?.setAttribute('aria-hidden', 'false');
    if (areaPreset) {
      const areaSelect = document.getElementById('res-area');
      if (areaSelect) areaSelect.value = areaPreset;
    }
  };

  document.getElementById('open-reserve-btn')?.addEventListener('click', () => openReserveModal());
  document.getElementById('cta-reserve-btn')?.addEventListener('click', () => openReserveModal());
  document.querySelector('.mobile-reserve-trigger')?.addEventListener('click', () => openReserveModal());
  document.querySelectorAll('.spot-reserve-btn').forEach((btn) => {
    btn.addEventListener('click', () => openReserveModal(btn.dataset.area));
  });

  closeReserveBtn?.addEventListener('click', closeReserveModal);

  reserveModal?.addEventListener('click', (e) => {
    if (e.target === reserveModal) closeReserveModal();
  });

  reserveForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('res-name').value;
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value.replace(':', '.');
    const area = document.getElementById('res-area')?.value || '';
    const dateLabel = new Date(`${date}T00:00:00`).toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    reserveFeedback.textContent = `Tercatat, ${name}: ${dateLabel}, ${time}, ${area}. Meja kami tahan 15 menit dari jam tersebut.`;
    reserveForm.reset();
  });

  mobileMenuBtn?.addEventListener('click', () => {
    if (!mobileDrawer) return;
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeReserveModal();
    closeCart();
    closeMobileDrawer();
  });

  // 8. Newsletter Form
  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fb = document.getElementById('newsletter-feedback');
    if (fb) fb.textContent = 'Tercatat. Email berikutnya datang saat ada biji baru.';
    e.target.reset();
  });

  // 9. Jam buka & hari sangrai (index.html), dihitung dalam WIB
  const openStatus = document.getElementById('open-status');
  const nextRoast = document.getElementById('next-roast');
  if (openStatus || nextRoast) {
    const HOURS = { weekday: [7, 21], weekend: [8, 22] };
    const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Jakarta',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(new Date());
    const get = (type) => parts.find((p) => p.type === type)?.value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const hour = Number(get('hour')) + Number(get('minute')) / 60;
    const hoursFor = (d) => (d === 0 || d === 6 ? HOURS.weekend : HOURS.weekday);
    const fmt = (h) => `${String(h).padStart(2, '0')}.00`;

    if (openStatus && day >= 0) {
      const [open, close] = hoursFor(day);
      const dot = '<span class="open-dot" aria-hidden="true"></span>';
      const closedDot = '<span class="open-dot is-closed" aria-hidden="true"></span>';
      if (hour >= open && hour < close) {
        openStatus.innerHTML = `${dot}Buka sekarang, tutup pukul ${fmt(close)}`;
      } else if (hour < open) {
        openStatus.innerHTML = `${closedDot}Tutup, buka hari ini pukul ${fmt(open)}`;
      } else {
        const tomorrow = (day + 1) % 7;
        openStatus.innerHTML = `${closedDot}Tutup, buka besok pukul ${fmt(hoursFor(tomorrow)[0])}`;
      }
    }

    if (nextRoast && day >= 0) {
      // Sangrai hari Selasa (2) dan Jumat (5), selesai sebelum pukul 10.00
      const roastDays = [2, 5];
      let label = '';
      for (let i = 0; i < 7; i += 1) {
        const d = (day + i) % 7;
        if (!roastDays.includes(d)) continue;
        if (i === 0 && hour >= 10) continue;
        label = i === 0 ? 'Hari ini, pagi' : i === 1 ? `Besok, ${DAYS[d]} pagi` : `${DAYS[d]} pagi`;
        break;
      }
      if (label) nextRoast.textContent = label;
    }
  }
});
