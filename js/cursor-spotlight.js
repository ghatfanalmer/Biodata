/* Sorotan Kursor Optik & Lapisan Hujan dengan Logika Mengecil Saat Mendekati Panggung Interaktif */
(() => {
  'use strict';

  const spotlight = document.querySelector('[data-cursor-spotlight]');
  if (!spotlight) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (prefersReduced.matches || !finePointer.matches) return;

  const rainCanvas = document.querySelector('[data-spotlight-rain]');
  const rainCtx = rainCanvas ? rainCanvas.getContext('2d') : null;

  const nav = document.querySelector('[data-nav]');
  const navMenu = document.querySelector('[data-nav-menu]');

  let viewW = 0;
  let viewH = 0;
  let dpr = 1;
  let baseDiameter = 180;
  let lastFrameTime = 0;

  const state = {
    targetX: -999,
    targetY: -999,
    currentX: -999,
    currentY: -999,
    currentScale: 0.14,
    currentAlpha: 0,
    pointerInside: false,
    menuOpen: nav ? nav.classList.contains('is-open') : false,
    modalOpen: false,
    rafId: null
  };

  const WIND_ANGLE = 0.13;
  const WIND_TAN = Math.tan(WIND_ANGLE);
  const DROP_COUNT = 165;
  const drops = [];
  const splashes = [];

  const createDrop = (initialScatter = false) => {
    const depth = 0.45 + Math.random() * 0.65;
    return {
      x: Math.random() * (viewW + 160) - 80,
      y: initialScatter ? Math.random() * viewH : -20 - Math.random() * 140,
      len: (14 + Math.random() * 20) * depth,
      speed: (520 + Math.random() * 340) * depth,
      width: 0.75 + depth * 0.7,
      alpha: 0.28 + depth * 0.34,
      depth
    };
  };

  const initRain = () => {
    drops.length = 0;
    for (let i = 0; i < DROP_COUNT; i++) {
      drops.push(createDrop(true));
    }
  };

  const spawnSplash = (x, y, depth) => {
    if (splashes.length > 36) return;
    for (let i = 0; i < 2; i++) {
      const dir = i === 0 ? -1 : 1;
      splashes.push({
        x,
        y,
        vx: dir * (16 + Math.random() * 24) * depth,
        vy: -(24 + Math.random() * 32) * depth,
        life: 0,
        maxLife: 0.2 + Math.random() * 0.14,
        size: 0.85 * depth
      });
    }
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = window.innerWidth;
    viewH = window.innerHeight;

    if (rainCanvas && rainCtx) {
      rainCanvas.width = Math.floor(viewW * dpr);
      rainCanvas.height = Math.floor(viewH * dpr);
      rainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (drops.length === 0) initRain();
    }

    const measured = spotlight.getBoundingClientRect().width;
    if (measured > 10) {
      baseDiameter = measured / Math.max(state.currentScale, 0.14);
    } else {
      baseDiameter = Math.min(204, Math.max(156, viewW * 0.14));
    }
  };

  const distanceToRect = (x, y, rect) => {
    const dx = Math.max(rect.left - x, 0, x - rect.right);
    const dy = Math.max(rect.top - y, 0, y - rect.bottom);
    return Math.hypot(dx, dy);
  };

  const isElementInteractiveNow = (el) => {
    if (!el || el.classList.contains('skip-link')) return false;
    if (el.closest('.brand-logo')) return false;
    if (el.closest('.cert-modal:not(.is-open)')) return false;
    if (el.closest('.nav-menu') && !state.menuOpen) return false;
    if (el.closest('.grave-hand-wrap:not(.is-risen)')) return false;
    // Elemen di dalam menara 4 lorong & panggung kuburan sudah ditangani sebagai satu zona terpadu
    if (el.closest('[data-corridor-tower]') || el.closest('[data-graveyard-stage]') || el.closest('[data-skills-board]')) return false;

    const style = window.getComputedStyle(el);
    if (
      style.display === 'none' ||
      style.visibility === 'hidden' ||
      style.pointerEvents === 'none' ||
      parseFloat(style.opacity) <= 0.02
    ) {
      return false;
    }

    return true;
  };

  const getInteractiveExclusionZones = () => {
    const zones = [];
    const fullRadius = baseDiameter * 0.5;

    // 1. Tombol, tautan, tab aktif, dan kolom input di luar panggung khusus
    const candidates = document.querySelectorAll(
      'a[href], button:not(:disabled), [role="button"], [role="tab"], input:not([type="hidden"]), textarea'
    );

    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (!isElementInteractiveNow(el)) continue;

      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;

      const isNavEl = Boolean(el.closest('.site-nav'));
      const pad = isNavEl ? 2 : 10;

      zones.push({
        left: r.left - pad,
        top: r.top - pad,
        right: r.right + pad,
        bottom: r.bottom + pad,
        fadeStart: isNavEl ? fullRadius * 0.58 : fullRadius * 0.72 + 18,
        fadeEnd: isNavEl ? 2 : 6
      });
    }

    // 2. Seluruh menara 4 lorong kontak (sorotan kursor mengecil halus saat mendekati 4 tabel)
    const corridorTower = document.querySelector('[data-corridor-tower]');
    if (corridorTower) {
      const cr = corridorTower.getBoundingClientRect();
      if (cr.width > 0 && cr.height > 0) {
        const pad = 8;
        zones.push({
          left: cr.left - pad,
          top: cr.top - pad,
          right: cr.right + pad,
          bottom: cr.bottom + pad,
          fadeStart: fullRadius + 40,
          fadeEnd: 2
        });
      }
    }

    // 3. Seluruh papan interaktif Skills & Tools
    const skillsBoard = document.querySelector('[data-skills-board]');
    if (skillsBoard) {
      const sr = skillsBoard.getBoundingClientRect();
      if (sr.width > 0 && sr.height > 0) {
        const pad = 10;
        zones.push({
          left: sr.left - pad,
          top: sr.top - pad,
          right: sr.right + pad,
          bottom: sr.bottom + pad,
          fadeStart: fullRadius * 0.68 + 16,
          fadeEnd: 4
        });
      }
    }

    // 3b. Panggung DJ Klub Tengkorak di halaman Home (saat sudah di-scroll masuk arena)
    const clubStage = document.querySelector('[data-club-stage]');
    if (clubStage && window.scrollY > window.innerHeight * 0.35) {
      const clr = clubStage.getBoundingClientRect();
      if (clr.width > 0 && clr.height > 0) {
        zones.push({
          left: clr.left,
          top: clr.top,
          right: clr.right,
          bottom: clr.bottom,
          fadeStart: fullRadius * 0.5,
          fadeEnd: 0
        });
      }
    }

    // 4. Seluruh kotak besar panggung kuburan sertifikat
    const graveyardFrame = document.querySelector('[data-graveyard-stage]');
    if (graveyardFrame) {
      const gr = graveyardFrame.getBoundingClientRect();
      if (gr.width > 0 && gr.height > 0) {
        const pad = 12;
        zones.push({
          left: gr.left - pad,
          top: gr.top - pad,
          right: gr.right + pad,
          bottom: gr.bottom + pad,
          fadeStart: fullRadius * 0.68 + 16,
          fadeEnd: 4
        });
      }
    }

    // 4. Kotak menu navigasi saat terbuka
    if (state.menuOpen && navMenu) {
      const mr = navMenu.getBoundingClientRect();
      if (mr.width > 0 && mr.height > 0) {
        const pad = 3;
        zones.push({
          left: mr.left - pad,
          top: mr.top - pad,
          right: mr.right + pad,
          bottom: mr.bottom + pad,
          fadeStart: fullRadius * 0.58,
          fadeEnd: 2
        });
      }
    }

    return zones;
  };

  const computeClearanceFactor = (cx, cy, zones) => {
    if (!state.pointerInside || state.modalOpen) return 0;
    if (!zones || zones.length === 0) return 1;

    let minClearance = 1;

    for (let i = 0; i < zones.length; i++) {
      const z = zones[i];
      const dist = distanceToRect(cx, cy, z);

      if (dist <= z.fadeEnd) return 0;

      if (dist < z.fadeStart) {
        const t = (dist - z.fadeEnd) / Math.max(z.fadeStart - z.fadeEnd, 1);
        const smooth = t * t * (3 - 2 * t);
        if (smooth < minClearance) {
          minClearance = smooth;
        }
      }
    }

    return minClearance;
  };

  const renderRainInSpotlight = (dt, cx, cy, radius, alpha, zones) => {
    if (!rainCanvas || !rainCtx) return;

    rainCtx.clearRect(0, 0, viewW, viewH);
    if (alpha <= 0.01 || radius <= 6) return;

    const floorY = viewH - 42;

    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      const stepY = d.speed * dt;
      d.y += stepY;
      d.x -= stepY * WIND_TAN;

      if (d.y > floorY && d.y - stepY <= floorY) {
        if (Math.hypot(d.x - cx, floorY - cy) <= radius * 1.1 && Math.random() < 0.45) {
          spawnSplash(d.x, floorY, d.depth);
        }
      }

      if (d.y - d.len > viewH || d.x < -100) {
        Object.assign(d, createDrop(false));
      }
    }

    rainCtx.save();
    rainCtx.lineCap = 'round';

    const minX = cx - radius - 24;
    const maxX = cx + radius + 24;
    const minY = cy - radius - 36;
    const maxY = cy + radius + 36;

    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      if (d.x < minX || d.x > maxX || d.y < minY || d.y - d.len > maxY) continue;

      const tailX = d.x + d.len * WIND_TAN;
      const tailY = d.y - d.len;

      rainCtx.strokeStyle = `rgba(10, 10, 12, ${(d.alpha * 0.92).toFixed(3)})`;
      rainCtx.lineWidth = d.width;
      rainCtx.beginPath();
      rainCtx.moveTo(tailX, tailY);
      rainCtx.lineTo(d.x, d.y);
      rainCtx.stroke();

      rainCtx.strokeStyle = `rgba(248, 246, 241, ${(d.alpha * 0.48).toFixed(3)})`;
      rainCtx.lineWidth = Math.max(0.55, d.width * 0.55);
      rainCtx.beginPath();
      rainCtx.moveTo(tailX + 0.75, tailY);
      rainCtx.lineTo(d.x + 0.75, d.y);
      rainCtx.stroke();
    }

    for (let i = splashes.length - 1; i >= 0; i--) {
      const s = splashes[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        splashes.splice(i, 1);
        continue;
      }
      s.vy += 150 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;

      const p = 1 - s.life / s.maxLife;
      rainCtx.fillStyle = `rgba(12, 12, 14, ${(0.55 * p).toFixed(3)})`;
      rainCtx.beginPath();
      rainCtx.arc(s.x, s.y, s.size * p, 0, Math.PI * 2);
      rainCtx.fill();
    }

    rainCtx.globalCompositeOperation = 'destination-in';
    const maskGrad = rainCtx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    maskGrad.addColorStop(0, `rgba(0, 0, 0, ${alpha.toFixed(3)})`);
    maskGrad.addColorStop(0.56, `rgba(0, 0, 0, ${alpha.toFixed(3)})`);
    maskGrad.addColorStop(0.72, `rgba(0, 0, 0, ${(alpha * 0.75).toFixed(3)})`);
    maskGrad.addColorStop(0.88, `rgba(0, 0, 0, ${(alpha * 0.22).toFixed(3)})`);
    maskGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    rainCtx.fillStyle = maskGrad;
    rainCtx.fillRect(cx - radius - 2, cy - radius - 2, (radius + 2) * 2, (radius + 2) * 2);

    if (zones && zones.length > 0) {
      rainCtx.globalCompositeOperation = 'destination-out';
      rainCtx.fillStyle = 'rgba(0, 0, 0, 1)';
      for (let i = 0; i < zones.length; i++) {
        const z = zones[i];
        rainCtx.fillRect(z.left, z.top, z.right - z.left, z.bottom - z.top);
      }
    }

    rainCtx.restore();
  };

  const tick = (now) => {
    if (!lastFrameTime) lastFrameTime = now;
    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;

    state.currentX += (state.targetX - state.currentX) * 0.22;
    state.currentY += (state.targetY - state.currentY) * 0.22;

    const zones = getInteractiveExclusionZones();
    const clearance = computeClearanceFactor(state.currentX, state.currentY, zones);

    const targetAlpha = clearance;
    const targetScale = clearance > 0.01
      ? (0.14 + 0.86 * clearance)
      : 0.14;

    state.currentAlpha += (targetAlpha - state.currentAlpha) * 0.26;
    state.currentScale += (targetScale - state.currentScale) * 0.24;

    spotlight.style.opacity = state.currentAlpha.toFixed(3);
    spotlight.style.transform =
      `translate3d(${state.currentX.toFixed(2)}px, ${state.currentY.toFixed(2)}px, 0) scale(${state.currentScale.toFixed(3)})`;

    const effectiveRadius = baseDiameter * 0.5 * state.currentScale;

    renderRainInSpotlight(
      dt,
      state.currentX,
      state.currentY,
      effectiveRadius,
      state.currentAlpha,
      zones
    );

    if (targetAlpha === 0 && state.currentAlpha < 0.01) {
      state.currentAlpha = 0;
      spotlight.style.opacity = '0';
      if (rainCtx) rainCtx.clearRect(0, 0, viewW, viewH);
      state.rafId = null;
      lastFrameTime = 0;
      return;
    }

    state.rafId = window.requestAnimationFrame(tick);
  };

  const ensureRunning = () => {
    if (state.rafId === null) {
      lastFrameTime = 0;
      state.rafId = window.requestAnimationFrame(tick);
    }
  };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;

    if (!state.pointerInside) {
      state.currentX = e.clientX;
      state.currentY = e.clientY;
      state.pointerInside = true;
    }

    state.targetX = e.clientX;
    state.targetY = e.clientY;
    ensureRunning();
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    state.pointerInside = false;
    ensureRunning();
  });

  window.addEventListener('blur', () => {
    state.pointerInside = false;
    ensureRunning();
  });

  window.addEventListener('resize', resize, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (state.rafId !== null) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      lastFrameTime = 0;
    } else if (state.pointerInside) {
      ensureRunning();
    }
  });

  document.addEventListener('nav:statechange', (e) => {
    state.menuOpen = Boolean(e.detail && e.detail.open);
    ensureRunning();
  });

  document.addEventListener('modal:statechange', (e) => {
    state.modalOpen = Boolean(e.detail && e.detail.open);
    ensureRunning();
  });

  resize();
})();
