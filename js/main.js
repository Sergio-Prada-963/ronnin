/* ==========================================================================
   RONIN WEAR — main.js
   Navigation, rendering, filters, GSAP animations
   ========================================================================== */

function fmtPrice(n) {
  return '$' + n.toFixed(2);
}

function productCardHTML(p) {
  return `
    <article class="product-card reveal" data-category="${p.category}">
      <a href="producto.html?id=${p.id}" class="product-thumb">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        ${ICONS[p.icon] || ''}
        <span class="product-quickadd">Ver producto</span>
      </a>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <a href="producto.html?id=${p.id}"><h3 class="product-name">${p.name}</h3></a>
        <div class="product-price-row">
          <span class="price">${fmtPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${fmtPrice(p.oldPrice)}</span>` : ''}
        </div>
      </div>
    </article>
  `;
}

function categoryCardHTML(cat) {
  const count = PRODUCTS.filter(p => p.category === cat.name).length;
  return `
    <a href="tienda.html?cat=${encodeURIComponent(cat.name)}" class="category-card reveal">
      <span class="cat-icon">${ICONS[cat.icon] || ''}</span>
      <div>
        <div class="cat-label">${cat.name}</div>
        <div class="cat-count">${count} productos</div>
      </div>
    </a>
  `;
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="dot"></span><span class="toast-text"></span>`;
    document.body.appendChild(toast);
  }
  toast.querySelector('.toast-text').textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

/* ---------- Navbar ---------- */
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // active link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('is-active');
  });
}

/* ---------- Marquee ---------- */
function initMarquee() {
  document.querySelectorAll('[data-marquee]').forEach(track => {
    track.innerHTML = track.innerHTML + track.innerHTML;
  });
}

/* ---------- Hero intro (gated behind the loader) ---------- */
function initHeroIntro() {
  if (!window.gsap || !document.querySelector('.hero-title')) return;

  document.querySelectorAll('.hero-title .line span').forEach((el, i) => {
    gsap.fromTo(el, { yPercent: 110 }, {
      yPercent: 0, duration: 1, ease: 'power4.out', delay: 0.1 + i * 0.1
    });
  });
  gsap.fromTo('.hero-sub', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.5, ease: 'power3.out' });
  gsap.fromTo('.hero-meta', { opacity: 0 }, { opacity: 1, duration: 0.9, delay: 0.75, ease: 'power3.out' });
}

/* ---------- GSAP scroll animations ---------- */
function initAnimations() {
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  // Generic scroll reveals (skip product/category cards — handled with a tilt below)
  gsap.utils.toArray('.reveal:not(.product-card):not(.category-card)').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
      delay: (i % 4) * 0.06
    });
  });

  // Product & category cards: 3D tilt-in
  gsap.utils.toArray('.product-card.reveal, .category-card.reveal').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 55, rotateX: 10, transformPerspective: 800 }, {
      opacity: 1, y: 0, rotateX: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 92%' },
      delay: (i % 4) * 0.07
    });
  });

  // Section heads
  gsap.utils.toArray('.section-head').forEach(el => {
    gsap.fromTo(el, { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' }
    });
  });

  // Stat counters
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const counter = { val: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(counter, {
        val: target, duration: 1.6, ease: 'power2.out',
        onUpdate: () => el.textContent = (Number.isInteger(target) ? Math.floor(counter.val) : counter.val.toFixed(1))
      })
    });
  });

  // Hero background grid parallax
  if (document.querySelector('.hero-bg-grid')) {
    gsap.to('.hero-bg-grid', {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

  // Marquee: continuous loop, speeds up with scroll velocity
  document.querySelectorAll('.marquee-track').forEach(track => {
    const loop = gsap.to(track, { xPercent: -50, duration: 24, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      onUpdate: (self) => {
        const boost = gsap.utils.clamp(0.4, 5, 1 + Math.abs(self.getVelocity()) / 400);
        gsap.to(loop, { timeScale: boost, duration: 0.3, overwrite: true });
      }
    });
  });

  // Timeline draw-in (nosotros.html)
  const timeline = document.querySelector('.timeline');
  if (timeline) {
    const progress = timeline.querySelector('.timeline-progress');
    const items = gsap.utils.toArray('.timeline-item');
    gsap.to(progress, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: timeline, start: 'top 60%', end: 'bottom 80%', scrub: true }
    });
    items.forEach(item => {
      ScrollTrigger.create({
        trigger: item, start: 'top 65%', end: 'bottom 35%',
        onEnter: () => item.classList.add('is-active'),
        onEnterBack: () => item.classList.add('is-active')
      });
    });
  }
}

/* ---------- Tienda: filtering ---------- */
function initShopFilters() {
  const grid = document.querySelector('[data-product-grid]');
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  let activeCat = params.get('cat') || 'Todo';
  let sortMode = 'relevance';

  function render() {
    let items = [...PRODUCTS];
    if (activeCat !== 'Todo') items = items.filter(p => p.category === activeCat);
    if (sortMode === 'price-asc') items.sort((a, b) => a.price - b.price);
    if (sortMode === 'price-desc') items.sort((a, b) => b.price - a.price);
    if (sortMode === 'name') items.sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = items.map(productCardHTML).join('');
    const countEl = document.querySelector('[data-results-count]');
    if (countEl) countEl.textContent = `${items.length} producto${items.length !== 1 ? 's' : ''}`;

    if (window.gsap) {
      gsap.fromTo(grid.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out' });
    }
  }

  document.querySelectorAll('.chip[data-cat]').forEach(chip => {
    if (chip.dataset.cat === activeCat) chip.classList.add('is-active');
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-cat]').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      activeCat = chip.dataset.cat;
      render();
    });
  });

  const sortSelect = document.querySelector('[data-sort]');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      sortMode = sortSelect.value;
      render();
    });
  }

  render();
}

/* ---------- Producto detail ---------- */
function initProductDetail() {
  const root = document.querySelector('[data-product-detail]');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  document.title = `${product.name} — Ronin Wear`;
  root.querySelector('[data-pd-category]').textContent = product.category;
  root.querySelector('[data-pd-name]').textContent = product.name;
  root.querySelector('[data-pd-desc]').textContent = product.desc;
  root.querySelector('[data-pd-price]').textContent = fmtPrice(product.price);

  const oldPriceEl = root.querySelector('[data-pd-old-price]');
  if (product.oldPrice) {
    oldPriceEl.textContent = fmtPrice(product.oldPrice);
    oldPriceEl.style.display = '';
  } else {
    oldPriceEl.style.display = 'none';
  }

  const mainIcon = root.querySelector('[data-pd-main-icon]');
  mainIcon.innerHTML = ICONS[product.icon] || '';

  const thumbsWrap = root.querySelector('[data-pd-thumbs]');
  thumbsWrap.innerHTML = product.colors.map((c, i) =>
    `<button class="${i === 0 ? 'is-active' : ''}" data-thumb>${ICONS[product.icon] || ''}</button>`
  ).join('');
  thumbsWrap.querySelectorAll('[data-thumb]').forEach(btn => {
    btn.addEventListener('click', () => {
      thumbsWrap.querySelectorAll('button').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  const sizesWrap = root.querySelector('[data-pd-sizes]');
  sizesWrap.innerHTML = product.sizes.map((s, i) =>
    `<button class="size-btn ${i === 0 ? 'is-active' : ''}" data-size="${s}">${s}</button>`
  ).join('');
  sizesWrap.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sizesWrap.querySelectorAll('.size-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  const colorsWrap = root.querySelector('[data-pd-colors]');
  colorsWrap.innerHTML = product.colors.map((c, i) =>
    `<button class="color-dot ${i === 0 ? 'is-active' : ''}" data-color="${c}"><span style="background:${c}"></span></button>`
  ).join('');
  colorsWrap.querySelectorAll('.color-dot').forEach(btn => {
    btn.addEventListener('click', () => {
      colorsWrap.querySelectorAll('.color-dot').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // related products
  const relatedGrid = document.querySelector('[data-related-grid]');
  if (relatedGrid) {
    const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    relatedGrid.innerHTML = related.map(productCardHTML).join('');
  }
}

/* ---------- Forms (visual only) ---------- */
function initForms() {
  document.querySelectorAll('[data-fake-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('¡Gracias! Te contactaremos pronto.');
      form.reset();
    });
  });
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMarquee();

  const grid = document.querySelector('[data-index-products]');
  if (grid) grid.innerHTML = PRODUCTS.slice(0, 8).map(productCardHTML).join('');

  const catGrid = document.querySelector('[data-categories-grid]');
  if (catGrid) catGrid.innerHTML = CATEGORIES.map(categoryCardHTML).join('');

  initShopFilters();
  initProductDetail();
  initForms();
  initAnimations();
});

// Hero intro only plays once the intro loader (or its instant skip) signals ready,
// so it isn't wasted behind the Three.js loading screen.
window.addEventListener('ronin:ready', initHeroIntro);
