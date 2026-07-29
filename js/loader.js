/* ==========================================================================
   RONIN WEAR — Intro loader (Three.js + GSAP)
   Shows a minimum-duration branded intro (a stylized original katana) while
   the page loads, then performs a quick slash before revealing the site.
   Dispatches 'ronin:ready' on window when it's safe to start page animations.
   ========================================================================== */
(function () {
  const MIN_DURATION = 3200; // ms — minimum time the intro stays on screen
  const SESSION_KEY = 'ronin-intro-seen';

  const loaderEl = document.getElementById('loader');

  function announceReady() {
    window.dispatchEvent(new Event('ronin:ready'));
  }

  if (!loaderEl) { announceReady(); return; }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const alreadySeen = sessionStorage.getItem(SESSION_KEY) === '1';

  if (reduceMotion || alreadySeen) {
    loaderEl.remove();
    announceReady();
    return;
  }

  sessionStorage.setItem(SESSION_KEY, '1');

  const fillEl = loaderEl.querySelector('[data-loader-fill]');
  const percentEl = loaderEl.querySelector('[data-loader-percent]');
  const canvas = document.getElementById('loader-canvas');

  const flashEl = document.createElement('div');
  flashEl.className = 'loader-flash';
  loaderEl.appendChild(flashEl);

  let renderer, scene, camera, katana, streak, particles, rafId;

  function buildKatana() {
    const group = new THREE.Group();

    // Blade — a slim, gently tapered profile extruded for a thin 3D edge.
    const bladeLength = 3.4;
    const bladeWidth = 0.16;
    const shape = new THREE.Shape();
    shape.moveTo(-bladeWidth / 2, 0);
    shape.lineTo(bladeWidth / 2, 0);
    shape.quadraticCurveTo(bladeWidth / 2, bladeLength * 0.72, 0.015, bladeLength);
    shape.quadraticCurveTo(-bladeWidth / 2, bladeLength * 0.72, -bladeWidth / 2, 0);

    const bladeGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.045, bevelEnabled: false, curveSegments: 20 });
    bladeGeo.translate(0, 0, -0.0225);

    const blade = new THREE.Mesh(
      bladeGeo,
      new THREE.MeshBasicMaterial({ color: 0xf2f2f2, transparent: true, opacity: 0.85 })
    );
    const bladeEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(bladeGeo, 1),
      new THREE.LineBasicMaterial({ color: 0xe31c34, transparent: true, opacity: 0.85 })
    );
    group.add(blade, bladeEdges);

    // Guard (tsuba)
    const guardGeo = new THREE.TorusGeometry(0.24, 0.04, 8, 24);
    guardGeo.rotateX(Math.PI / 2);
    const guard = new THREE.Mesh(
      guardGeo,
      new THREE.MeshBasicMaterial({ color: 0xf2f2f2, transparent: true, opacity: 0.8 })
    );
    group.add(guard);

    // Handle (tsuka)
    const handleGeo = new THREE.CylinderGeometry(0.085, 0.095, 1.05, 12);
    handleGeo.translate(0, -0.6, 0);
    const handle = new THREE.Mesh(
      handleGeo,
      new THREE.MeshBasicMaterial({ color: 0x0a0a0a, transparent: true, opacity: 0.9 })
    );
    const handleEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(handleGeo),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })
    );
    group.add(handle, handleEdges);

    group.rotation.z = 0.35;
    group.position.y = -0.3;
    return group;
  }

  function initScene() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 6.5;

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    katana = buildKatana();
    scene.add(katana);

    // Slash streak — hidden until the exit animation fires.
    streak = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 0.03),
      new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
    );
    streak.scale.x = 0.05;
    scene.add(streak);

    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.018, transparent: true, opacity: 0.3 })
    );
    scene.add(particles);

    window.addEventListener('resize', onResize);
  }

  function onResize() {
    if (!renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  let idleT = 0;
  function animate() {
    rafId = requestAnimationFrame(animate);
    idleT += 0.016;
    if (katana && !katana.userData.slashing) {
      // Bounded tilt (never edge-on to camera) + gentle in-plane sway + bob.
      katana.rotation.y = Math.sin(idleT * 0.6) * 0.45;
      katana.rotation.z = 0.35 + Math.sin(idleT * 1.1) * 0.12;
      katana.position.y = -0.3 + Math.sin(idleT * 1.4) * 0.08;
    }
    if (particles) particles.rotation.y += 0.0007;
    renderer.render(scene, camera);
  }

  const hasThree = typeof THREE !== 'undefined';
  const hasGsap = typeof gsap !== 'undefined';

  if (hasThree) {
    try { initScene(); animate(); } catch (e) { /* WebGL unavailable — fall back to bar only */ }
  }

  const state = { pct: 0 };
  const startTime = performance.now();
  let resourcesLoaded = document.readyState === 'complete';
  window.addEventListener('load', () => { resourcesLoaded = true; });

  function setDisplay(p) {
    const rounded = Math.round(p);
    if (fillEl) fillEl.style.width = rounded + '%';
    if (percentEl) percentEl.textContent = rounded + '%';
  }

  let progressTween;
  if (hasGsap) {
    progressTween = gsap.to(state, {
      pct: 96,
      duration: MIN_DURATION / 1000,
      ease: 'power1.inOut',
      onUpdate: () => setDisplay(state.pct)
    });
  } else {
    state.pct = 96;
    setDisplay(96);
  }

  function poll() {
    const elapsed = performance.now() - startTime;
    if (elapsed >= MIN_DURATION && resourcesLoaded) {
      finish();
    } else {
      requestAnimationFrame(poll);
    }
  }
  requestAnimationFrame(poll);

  function finish() {
    if (progressTween) progressTween.kill();
    if (hasGsap) {
      gsap.to(state, {
        pct: 100, duration: 0.35, ease: 'power2.out',
        onUpdate: () => setDisplay(state.pct),
        onComplete: exit
      });
    } else {
      setDisplay(100);
      exit();
    }
  }

  function exit() {
    const cleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      loaderEl.remove();
      announceReady();
    };

    if (!hasGsap) { cleanup(); return; }

    const tl = gsap.timeline({ onComplete: cleanup });

    if (katana) {
      katana.userData.slashing = true;
      // Anticipation pull-back, then a fast slash swing.
      tl.to(katana.rotation, { z: 0.75, duration: 0.16, ease: 'power2.out' }, 0);
      tl.to(katana.rotation, { z: -1.15, duration: 0.2, ease: 'power4.in' }, 0.16);
      tl.to(katana.scale, { x: 1.08, y: 1.08, z: 1.08, duration: 0.4, ease: 'power2.out' }, 0.16);
      tl.to(katana.children.map(c => c.material), { opacity: 0, duration: 0.35 }, 0.34);
    }

    if (streak) {
      streak.rotation.z = -0.42;
      tl.set(streak.scale, { x: 0.05 }, 0.16);
      tl.set(streak.material, { opacity: 0.95 }, 0.2);
      tl.to(streak.scale, { x: 1.5, duration: 0.16, ease: 'power4.out' }, 0.2);
      tl.to(streak.material, { opacity: 0, duration: 0.3 }, 0.32);
    }

    tl.to(flashEl, { opacity: 0.85, duration: 0.07, ease: 'power1.in' }, 0.32);
    tl.to(flashEl, { opacity: 0, duration: 0.32, ease: 'power2.out' }, 0.39);

    tl.to(loaderEl.querySelector('.loader-inner'), { opacity: 0, y: -16, duration: 0.3, ease: 'power2.in' }, 0.15);
    tl.to(loaderEl, { yPercent: -100, duration: 0.85, ease: 'power4.inOut' }, 0.45);
  }
})();
