/* ==========================================================================
   RONIN WEAR — Custom cursor + magnetic buttons (GSAP)
   ========================================================================== */
(function () {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reduceMotion || typeof gsap === 'undefined') return;

  document.body.classList.add('has-custom-cursor');

  const dot = document.createElement('div');
  dot.className = 'cursor-dot is-hidden';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring is-hidden';
  ring.innerHTML = '<span class="cursor-label"></span>';
  document.body.append(dot, ring);

  const label = ring.querySelector('.cursor-label');

  const setDotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
  const setDotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
  const setRingX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3.out' });
  const setRingY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3.out' });

  let revealed = false;
  window.addEventListener('mousemove', (e) => {
    setDotX(e.clientX);
    setDotY(e.clientY);
    setRingX(e.clientX);
    setRingY(e.clientY);
    if (!revealed) {
      revealed = true;
      dot.classList.remove('is-hidden');
      ring.classList.remove('is-hidden');
    }
  });

  document.addEventListener('mouseleave', () => {
    dot.classList.add('is-hidden');
    ring.classList.add('is-hidden');
  });
  document.addEventListener('mouseenter', () => {
    dot.classList.remove('is-hidden');
    ring.classList.remove('is-hidden');
  });

  function bindHoverStates() {
    document.querySelectorAll('.product-card, [data-product-grid] a, [data-related-grid] a').forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.classList.add('is-hover');
        label.textContent = 'Ver';
      });
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('is-hover');
        label.textContent = '';
      });
    });

    document.querySelectorAll('a:not([data-bound-cursor]), button:not([data-bound-cursor])').forEach(el => {
      el.setAttribute('data-bound-cursor', '1');
      if (el.closest('.product-card') || el.closest('[data-product-grid]') || el.closest('[data-related-grid]')) return;
      el.addEventListener('mouseenter', () => ring.classList.add('is-link'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-link'));
    });
  }

  bindHoverStates();
  // re-bind after product grids render dynamically (main.js populates them on DOMContentLoaded)
  window.addEventListener('ronin:ready', bindHoverStates);
  setTimeout(bindHoverStates, 400);

  /* ---------- Magnetic buttons ---------- */
  const magnets = document.querySelectorAll('.btn, .icon-btn, .theme-toggle, .chip');
  magnets.forEach(el => {
    const strength = el.classList.contains('theme-toggle') ? 0.35 : 0.45;
    const moveX = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const moveY = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });

    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      moveX(relX * strength);
      moveY(relY * strength);
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    });
  });
})();
