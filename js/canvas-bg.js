/* Kabut Arang Monokrom Atmosferik */
(() => {
  'use strict';

  const canvas = document.querySelector('[data-stage-canvas]');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;

  const mists = [
    { nx: 0.22, ny: 0.28, rRatio: 0.42, speed: 0.00018, phase: 0.0, alpha: 0.032 },
    { nx: 0.78, ny: 0.72, rRatio: 0.46, speed: 0.00014, phase: 2.1, alpha: 0.028 },
    { nx: 0.65, ny: 0.24, rRatio: 0.36, speed: 0.00021, phase: 4.0, alpha: 0.022 },
    { nx: 0.30, ny: 0.80, rRatio: 0.38, speed: 0.00016, phase: 5.3, alpha: 0.024 }
  ];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const render = (now) => {
    ctx.clearRect(0, 0, width, height);
    const maxDim = Math.max(width, height);

    for (let i = 0; i < mists.length; i++) {
      const m = mists[i];
      const cx = width * m.nx + Math.cos(now * m.speed + m.phase) * (width * 0.08);
      const cy = height * m.ny + Math.sin(now * m.speed * 0.85 + m.phase) * (height * 0.07);
      const radius = maxDim * m.rRatio;

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, `rgba(236, 232, 225, ${m.alpha})`);
      grad.addColorStop(0.55, `rgba(180, 176, 168, ${(m.alpha * 0.35).toFixed(4)})`);
      grad.addColorStop(1, 'rgba(7, 7, 8, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(render);
  };

  window.addEventListener('resize', resize, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (rafId === null) {
      rafId = window.requestAnimationFrame(render);
    }
  });

  resize();
  rafId = window.requestAnimationFrame(render);
})();
