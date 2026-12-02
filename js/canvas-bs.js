/* Kabut Arang Monokrom & Garis Detak Jantung Zig-Zag (opsional via data-ecg="false") */
(() => {
  'use strict';

  const canvas = document.querySelector('[data-stage-canvas]');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) return;

  const showEcg = canvas.dataset.ecg !== 'false';

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let lastTime = 0;

  const mists = [
    { nx: 0.22, ny: 0.28, rRatio: 0.42, speed: 0.00018, phase: 0.0, alpha: 0.032 },
    { nx: 0.78, ny: 0.72, rRatio: 0.46, speed: 0.00014, phase: 2.1, alpha: 0.028 },
    { nx: 0.65, ny: 0.24, rRatio: 0.36, speed: 0.00021, phase: 4.0, alpha: 0.022 },
    { nx: 0.30, ny: 0.80, rRatio: 0.38, speed: 0.00016, phase: 5.3, alpha: 0.024 }
  ];

  const ECG_NODES = [
    [-76, 0],
    [-66, -3.5],
    [-58, -5],
    [-50, 0],
    [-40, 0],
    [-33, 6.5],
    [-24, -22],
    [-15, 19],
    [-4, -34],
    [6, 26],
    [16, -15],
    [25, 9],
    [33, -4.5],
    [42, 0],
    [54, -4],
    [64, -5.5],
    [74, 0]
  ];

  const sampleEcgY = (localX) => {
    const first = ECG_NODES[0];
    const last = ECG_NODES[ECG_NODES.length - 1];
    if (localX <= first[0] || localX >= last[0]) return 0;

    for (let i = 0; i < ECG_NODES.length - 1; i++) {
      const [x0, y0] = ECG_NODES[i];
      const [x1, y1] = ECG_NODES[i + 1];
      if (localX >= x0 && localX <= x1) {
        const t = (localX - x0) / (x1 - x0);
        return y0 + (y1 - y0) * t;
      }
    }
    return 0;
  };

  const sparks = [];
  let sparkSpawnAccum = 0;

  const spawnSpark = (x, y, intensity) => {
    if (sparks.length > 42) return;
    const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * 2.2;
    const speed = (14 + Math.random() * 28) * (0.7 + intensity * 0.6);
    sparks.push({
      x: x + (Math.random() - 0.5) * 3,
      y: y + (Math.random() - 0.5) * 3,
      vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 14,
      vy: Math.sin(angle) * speed - 6,
      life: 0,
      maxLife: 0.35 + Math.random() * 0.45,
      size: 0.8 + Math.random() * 1.25
    });
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const render = (now) => {
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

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

    if (showEcg) {
      const baseY = height - 42;
      const padX = Math.max(24, Math.min(120, width * 0.06));
      const lineStart = padX;
      const lineEnd = width - padX;
      const span = lineEnd - lineStart;

      if (span > 180) {
        const pulseCenter = lineStart + span * 0.54;
        const cycle = (now % 4400) / 4400;
        const headX = lineStart + cycle * span;
        const headLocalX = headX - pulseCenter;
        const headY = baseY + sampleEcgY(headLocalX);

        const inZigZag = Math.abs(headLocalX) <= 82;
        const zigIntensity = inZigZag ? Math.max(0.25, 1 - Math.abs(headLocalX) / 88) : 0;

        ctx.save();
        ctx.lineWidth = 2.2;
        ctx.lineJoin = 'miter';
        ctx.miterLimit = 6;
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(236, 232, 225, 0.18)';

        ctx.beginPath();
        ctx.moveTo(lineStart, baseY);
        for (let i = 0; i < ECG_NODES.length; i++) {
          const nx = pulseCenter + ECG_NODES[i][0];
          const ny = baseY + ECG_NODES[i][1];
          if (nx > lineStart && nx < lineEnd) {
            ctx.lineTo(nx, ny);
          }
        }
        ctx.lineTo(lineEnd, baseY);
        ctx.stroke();

        const fadeEdge = Math.sin(cycle * Math.PI);
        const trailLength = Math.min(130, span * 0.22);
        const tailStartX = Math.max(lineStart, headX - trailLength);

        if (fadeEdge > 0.02 && headX > tailStartX + 2) {
          const trailGrad = ctx.createLinearGradient(tailStartX, baseY, headX, baseY);
          trailGrad.addColorStop(0, 'rgba(200, 125, 75, 0)');
          trailGrad.addColorStop(0.45, `rgba(200, 125, 75, ${(0.38 * fadeEdge).toFixed(3)})`);
          trailGrad.addColorStop(0.82, `rgba(238, 178, 122, ${(0.78 * fadeEdge).toFixed(3)})`);
          trailGrad.addColorStop(1, `rgba(255, 248, 238, ${(0.95 * fadeEdge).toFixed(3)})`);

          ctx.save();
          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = 5.5;
          ctx.globalAlpha = 0.35;
          ctx.beginPath();
          for (let x = tailStartX; x <= headX; x += 2) {
            const y = baseY + sampleEcgY(x - pulseCenter);
            if (x === tailStartX) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.lineTo(headX, headY);
          ctx.stroke();
          ctx.restore();

          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let x = tailStartX; x <= headX; x += 1.5) {
            const y = baseY + sampleEcgY(x - pulseCenter);
            if (x === tailStartX) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.lineTo(headX, headY);
          ctx.stroke();

          const coreRadius = 14 + zigIntensity * 10;
          const headGlow = ctx.createRadialGradient(headX, headY, 0, headX, headY, coreRadius);
          headGlow.addColorStop(0, `rgba(255, 250, 242, ${(0.9 * fadeEdge).toFixed(3)})`);
          headGlow.addColorStop(0.35, `rgba(218, 142, 86, ${(0.52 * fadeEdge).toFixed(3)})`);
          headGlow.addColorStop(1, 'rgba(200, 125, 75, 0)');
          ctx.fillStyle = headGlow;
          ctx.beginPath();
          ctx.arc(headX, headY, coreRadius, 0, Math.PI * 2);
          ctx.fill();

          const spawnRate = inZigZag ? 52 : 10;
          sparkSpawnAccum += dt * spawnRate * fadeEdge;
          while (sparkSpawnAccum >= 1) {
            sparkSpawnAccum -= 1;
            spawnSpark(headX, headY, zigIntensity);
          }
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.life += dt;
          if (s.life >= s.maxLife) {
            sparks.splice(i, 1);
            continue;
          }
          s.vy += 26 * dt;
          s.vx *= 0.96;
          s.x += s.vx * dt;
          s.y += s.vy * dt;

          const progress = s.life / s.maxLife;
          const alpha = (1 - progress) * 0.85;
          ctx.fillStyle = progress < 0.35
            ? `rgba(255, 245, 230, ${alpha.toFixed(3)})`
            : `rgba(212, 136, 80, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * (1 - progress * 0.4), 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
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
      lastTime = 0;
    } else if (rafId === null) {
      lastTime = 0;
      rafId = window.requestAnimationFrame(render);
    }
  });

  resize();
  rafId = window.requestAnimationFrame(render);
})();
