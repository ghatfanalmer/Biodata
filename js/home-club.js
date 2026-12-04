/* Panggung Underground Skeleton Club: Opening, Notasi Bass Woofer & Reverse Closing Scroll */
(() => {
  'use strict';

  const heroInner = document.querySelector('[data-hero-inner]');
  const scrollCue = document.querySelector('[data-scroll-cue]');
  const clubTrack = document.querySelector('[data-club-track]');
  const clubStage = document.querySelector('[data-club-stage]');
  const clubTruss = document.querySelector('[data-club-truss]');
  const clubBeams = document.querySelector('[data-club-beams]');
  const clubDjUnit = document.querySelector('[data-club-dj-unit]');
  const clubFloor = document.querySelector('[data-club-floor]');
  const eqGroup = document.querySelector('[data-dj-eq]');
  const bassNotesGroup = document.querySelector('[data-bass-notes]');
  const crowdNodes = Array.from(document.querySelectorAll('[data-crowd-member]'));
  const clubAudio = document.querySelector('[data-club-audio]');
  const audioHint = document.querySelector('[data-audio-hint]');

  if (!clubTrack || !clubStage) return;

  const svgNs = 'http://www.w3.org/2000/svg';
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInCubic = (t) => t * t * t;
  const segment = (progress, start, end) => clamp01((progress - start) / Math.max(end - start, 0.0001));

  // ---------- Tahap 1: Timer 1 Detik Indikator SCROLL ----------
  let cueTimer = null;
  const armScrollCue = () => {
    if (!scrollCue) return;
    window.clearTimeout(cueTimer);
    if (window.scrollY > 18) {
      scrollCue.classList.remove('is-visible');
      return;
    }
    cueTimer = window.setTimeout(() => {
      if (window.scrollY <= 18) {
        scrollCue.classList.add('is-visible');
      }
    }, 1000);
  };

  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      const targetY = Math.round(window.innerHeight * 0.92);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
    armScrollCue();
  }

  // ---------- Equalizer 24 Batang pada Booth DJ ----------
  const EQ_BARS = 24;
  const eqRects = [];
  if (eqGroup) {
    const startX = 374;
    const totalW = 212;
    const step = totalW / EQ_BARS;
    const barW = Math.max(3.5, step - 3.2);

    for (let i = 0; i < EQ_BARS; i++) {
      const rect = document.createElementNS(svgNs, 'rect');
      rect.setAttribute('x', (startX + i * step).toFixed(1));
      rect.setAttribute('y', '378');
      rect.setAttribute('width', barW.toFixed(1));
      rect.setAttribute('height', '5');
      rect.setAttribute('rx', '1');
      rect.setAttribute('fill', i % 4 === 0 ? '#F8F6F1' : '#8A867E');
      rect.setAttribute('fill-opacity', i % 4 === 0 ? '0.9' : '0.56');
      eqGroup.appendChild(rect);
      eqRects.push(rect);
    }
  }

  // ---------- Pool Notasi Musik Skala Proporsional dari Kedua Bass Woofer ----------
  const NOTE_PROTOTYPES = ['#note-eighth', '#note-sixteenth', '#note-beamed', '#note-double-beamed'];
  const WOOFER_ORIGINS = [
    { x: 264, y: 332, dir: -1 }, // Sisi luar woofer kiri (kabinet x: 268..334)
    { x: 696, y: 332, dir: 1 }   // Sisi luar woofer kanan (kabinet x: 626..692)
  ];
  const NOTE_POOL_SIZE = 14;
  const notePool = [];

  if (bassNotesGroup) {
    for (let i = 0; i < NOTE_POOL_SIZE; i++) {
      const useEl = document.createElementNS(svgNs, 'use');
      useEl.setAttribute('class', 'bass-note');
      useEl.setAttribute('href', NOTE_PROTOTYPES[i % NOTE_PROTOTYPES.length]);
      useEl.style.opacity = '0';
      bassNotesGroup.appendChild(useEl);
      notePool.push({
        el: useEl,
        active: false,
        age: 0,
        life: 1,
        x0: 0,
        y0: 0,
        vx: 0,
        vy: 0,
        swayAmp: 0,
        swayFreq: 0,
        phase: 0,
        rot0: 0,
        rotVel: 0,
        scale: 1,
        peakOpacity: 0.85
      });
    }
  }

  let nextWooferSide = 0;
  let lastNoteSpawn = 0;

  const spawnBassNote = (now, bassPower) => {
    if (!notePool.length) return;
    const slot = notePool.find((n) => !n.active);
    if (!slot) return;

    const origin = WOOFER_ORIGINS[nextWooferSide];
    nextWooferSide = (nextWooferSide + 1) % WOOFER_ORIGINS.length;

    const proto = NOTE_PROTOTYPES[Math.floor(Math.random() * NOTE_PROTOTYPES.length)];
    slot.el.setAttribute('href', proto);
    slot.el.style.color = Math.random() > 0.35 ? '#ECE8E1' : '#F8F6F1';

    slot.active = true;
    slot.age = 0;
    slot.life = 1650 + Math.random() * 550;
    slot.x0 = origin.x + (Math.random() - 0.5) * 10;
    slot.y0 = origin.y + (Math.random() - 0.5) * 8;
    slot.vx = origin.dir * (18 + Math.random() * 16);
    slot.vy = -(64 + Math.random() * 26 + bassPower * 16);
    slot.swayAmp = 4 + Math.random() * 5;
    slot.swayFreq = 2.8 + Math.random() * 1.6;
    slot.phase = Math.random() * Math.PI * 2;
    slot.rot0 = (Math.random() - 0.5) * 14;
    slot.rotVel = (Math.random() - 0.5) * 18;
    slot.scale = 0.72 + Math.random() * 0.24 + bassPower * 0.08;
    slot.peakOpacity = 0.72 + Math.random() * 0.20;
    lastNoteSpawn = now;
  };

  // ---------- Mesin Audio MP3 Autoplay & Volume Proximity Scroll ----------
  // Tanpa Web Audio createMediaElementSource agar suara tetap nyala di mode file:// lokal maupun HTTPS
  const audioState = {
    available: Boolean(clubAudio),
    unlocked: false,
    blockedByPolicy: false,
    smoothVolume: 0
  };

  const tryPlayAudio = (vol) => {
    if (!clubAudio || !audioState.available) return;
    clubAudio.muted = false;
    clubAudio.volume = clamp01(vol);
    if (clubAudio.paused) {
      const p = clubAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          audioState.unlocked = true;
          audioState.blockedByPolicy = false;
          if (audioHint) audioHint.hidden = true;
        }).catch(() => {
          audioState.blockedByPolicy = true;
        });
      }
    }
  };

  const handleFirstGesture = () => {
    if (!clubAudio || !audioState.available) return;
    audioState.unlocked = true;
    audioState.blockedByPolicy = false;
    if (audioHint) audioHint.hidden = true;

    clubAudio.muted = false;
    clubAudio.volume = clamp01(audioState.smoothVolume);
    if (clubAudio.paused) {
      clubAudio.play().catch(() => {});
    }

    window.removeEventListener('pointerdown', handleFirstGesture, true);
    window.removeEventListener('touchstart', handleFirstGesture, true);
    window.removeEventListener('mousedown', handleFirstGesture, true);
    window.removeEventListener('keydown', handleFirstGesture, true);
    window.removeEventListener('click', handleFirstGesture, true);
  };

  if (clubAudio) {
    clubAudio.volume = 0;
    clubAudio.loop = true;

    clubAudio.addEventListener('error', () => {
      audioState.available = false;
      if (audioHint) audioHint.hidden = true;
    });

    clubAudio.addEventListener('ended', () => {
      clubAudio.currentTime = 0;
      if (audioState.smoothVolume > 0.002) {
        clubAudio.play().catch(() => {});
      }
    });

    // Coba pre-warm autoplay diam (volume 0) sejak halaman terbuka
    tryPlayAudio(0);

    window.addEventListener('pointerdown', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('mousedown', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { capture: true, passive: true });
    window.addEventListener('click', handleFirstGesture, { capture: true, passive: true });

    if (audioHint) {
      audioHint.addEventListener('click', handleFirstGesture);
    }
  }

  // ---------- Konfigurasi Opening & Reverse Closing untuk 10 Penonton Tengkorak ----------
  const crowdTracks = crowdNodes.map((el, idx) => {
    const isLeft = el.dataset.side === 'left';
    const layer = el.dataset.layer || 'mid';
    const pairIndex = idx % 5;

    const inStart = 0.16 + pairIndex * 0.036;
    const inEnd = inStart + 0.13;

    const revIndex = 4 - pairIndex;
    const outStart = 0.56 + revIndex * 0.036;
    const outEnd = outStart + 0.13;

    const travel = layer === 'front' ? 290 : layer === 'mid' ? 255 : 220;
    return {
      el,
      isLeft,
      inStart,
      inEnd,
      outStart,
      outEnd,
      travel: isLeft ? -travel : travel
    };
  });

  // ---------- State Scroll-Linked & Siklus Lampu Otomatis ----------
  const state = {
    targetProgress: 0,
    smoothProgress: 0,
    lastScrollY: window.scrollY,
    scrollVelocity: 0,
    lastAutoPulse: 0,
    autoBoost: 0,
    lastFrameTime: performance.now(),
    rafId: null
  };

  const computeScrollProgress = () => {
    const vh = window.innerHeight || 1;
    const trackTop = clubTrack.offsetTop;
    const trackHeight = clubTrack.offsetHeight;
    const startScroll = Math.max(24, trackTop * 0.22);
    const endScroll = Math.max(startScroll + vh, trackTop + trackHeight - vh);
    return clamp01((window.scrollY - startScroll) / (endScroll - startScroll));
  };

  const renderFrame = (now) => {
    const dt = Math.min(64, Math.max(8, now - state.lastFrameTime));
    state.lastFrameTime = now;

    const currentY = window.scrollY;
    const rawVel = Math.abs(currentY - state.lastScrollY);
    state.lastScrollY = currentY;
    state.scrollVelocity += (Math.min(rawVel, 90) - state.scrollVelocity) * 0.22;

    state.targetProgress = computeScrollProgress();
    state.smoothProgress += (state.targetProgress - state.smoothProgress) * 0.14;
    const p = state.smoothProgress;

    // 1. Lantai & Atmosfer Klub: Muncul (0.00 -> 0.20), Penuh (0.20 -> 0.78), Menghilang (0.78 -> 1.00)
    const floorIn = easeOutCubic(segment(p, 0.0, 0.20));
    const floorOut = 1 - easeInCubic(segment(p, 0.78, 1.00));
    const floorPresence = clamp01(floorIn * floorOut);

    clubStage.style.setProperty('--stage-entry', floorPresence.toFixed(3));
    if (clubFloor) {
      clubFloor.style.opacity = floorPresence.toFixed(3);
    }

    // 2. Rig Lampu & Truss Atas: Turun dari Atas (0.00 -> 0.24), Naik Kembali ke Atas (0.74 -> 0.98)
    const trussIn = easeOutCubic(segment(p, 0.0, 0.24));
    const trussOut = 1 - easeInCubic(segment(p, 0.74, 0.98));
    const trussPresence = clamp01(trussIn * trussOut);

    if (clubTruss) {
      const trussY = -240 * (1 - trussPresence);
      clubTruss.style.transform = `translate3d(0, ${trussY.toFixed(2)}px, 0)`;
      clubTruss.style.opacity = clamp01(trussPresence * 1.4).toFixed(3);
    }
    if (clubBeams) {
      const beamIn = easeOutCubic(segment(p, 0.10, 0.28));
      const beamOut = 1 - easeInCubic(segment(p, 0.68, 0.86));
      clubBeams.style.opacity = clamp01(beamIn * beamOut).toFixed(3);
    }

    // 3. Unit Panggung + DJ Tengkorak + Banner: Turun dari Atas (0.06 -> 0.32), Naik Kembali ke Atas (0.66 -> 0.92)
    const djIn = easeOutCubic(segment(p, 0.06, 0.32));
    const djOut = 1 - easeInCubic(segment(p, 0.66, 0.92));
    const djPresence = clamp01(djIn * djOut);

    if (clubDjUnit) {
      const djY = -440 * (1 - djPresence);
      clubDjUnit.style.transform = `translate3d(0, ${djY.toFixed(2)}px, 0)`;
      clubDjUnit.style.opacity = clamp01(djPresence * 1.35).toFixed(3);
    }

    // 4. Penonton Tengkorak 10 Karakter: Masuk Kiri/Kanan (0.16 -> 0.44), Keluar Kiri/Kanan (0.56 -> 0.84)
    for (let i = 0; i < crowdTracks.length; i++) {
      const c = crowdTracks[i];
      const cIn = easeOutCubic(segment(p, c.inStart, c.inEnd));
      const cOut = 1 - easeInCubic(segment(p, c.outStart, c.outEnd));
      const cPresence = clamp01(cIn * cOut);
      const offsetX = c.travel * (1 - cPresence);
      c.el.style.transform = `translate3d(${offsetX.toFixed(2)}px, 0, 0)`;
      c.el.style.opacity = clamp01(cPresence * 1.35).toFixed(3);
    }

    // Denyut lampu klub otomatis berkala saat panggung aktif
    if (djPresence > 0.35 && now - state.lastAutoPulse > 4960) {
      state.lastAutoPulse = now;
      state.autoBoost = 1;
      clubStage.classList.add('is-auto-pulse');
      window.setTimeout(() => {
        clubStage.classList.remove('is-auto-pulse');
      }, 280);
    }
    state.autoBoost = Math.max(0, state.autoBoost - 0.035);

    // 5. Audio Proximity: Volume Naik Samar -> Kencang (0.02 -> 0.36), Penuh di Tengah, Meredup (0.64 -> 0.96)
    const volIn = easeOutCubic(segment(p, 0.02, 0.36));
    const volOut = 1 - easeInCubic(segment(p, 0.64, 0.96));
    const targetVol = clamp01(volIn * volOut);
    audioState.smoothVolume += (targetVol - audioState.smoothVolume) * 0.14;

    if (clubAudio && audioState.available) {
      const vol = clamp01(audioState.smoothVolume);
      if (vol > 0.002) {
        tryPlayAudio(vol);
        if (audioHint) {
          audioHint.hidden = !(audioState.blockedByPolicy && !audioState.unlocked && vol > 0.06);
        }
      } else {
        clubAudio.volume = 0;
        if (audioHint) audioHint.hidden = true;
      }
    }

    // Parallax halus pada Hero saat mulai digulir
    if (heroInner) {
      const vh = window.innerHeight || 1;
      const heroRatio = clamp01(currentY / (vh * 0.72));
      heroInner.style.opacity = (1 - heroRatio * 0.92).toFixed(3);
      heroInner.style.transform = `translate3d(0, ${(-heroRatio * 34).toFixed(2)}px, 0)`;
    }

    // 6. Animasi Spektrum Equalizer
    const beatWave = 0.5 + 0.5 * Math.sin(now * 0.0101);
    const combinedBass = Math.max(beatWave * 0.65, audioState.smoothVolume * 0.85);

    if (eqRects.length > 0 && djPresence > 0.05) {
      const velFactor = Math.min(1, state.scrollVelocity / 45);
      const t = now * 0.0065;
      for (let i = 0; i < eqRects.length; i++) {
        const centerDist = Math.abs(i - (EQ_BARS - 1) * 0.5) / (EQ_BARS * 0.5);
        const envelope = 1 - centerDist * 0.55;
        const wave = 0.5 + 0.5 * Math.sin(t + i * 0.65) * Math.cos(t * 0.7 - i * 0.35);
        const volBoost = audioState.smoothVolume * (1 - centerDist * 0.3) * 0.32;
        const energy = Math.min(1, 0.18 + wave * (0.40 + velFactor * 0.38) + state.autoBoost * 0.42 + volBoost);
        const barH = Math.max(4, Math.round(38 * envelope * energy * djPresence));
        const barY = 382 - barH;
        eqRects[i].setAttribute('y', String(barY));
        eqRects[i].setAttribute('height', String(barH));
      }
    }

    // 7. Emisi & Gerak Melayang Notasi Musik Proporsional dari Kedua Bass Woofer
    if (bassNotesGroup) {
      const spawnInterval = Math.max(260, 500 - combinedBass * 170);
      if (djPresence > 0.55 && now - lastNoteSpawn >= spawnInterval) {
        spawnBassNote(now, combinedBass);
      }

      for (let i = 0; i < notePool.length; i++) {
        const n = notePool[i];
        if (!n.active) continue;

        n.age += dt;
        const lifeT = n.age / n.life;
        if (lifeT >= 1) {
          n.active = false;
          n.el.style.opacity = '0';
          continue;
        }

        const sec = n.age * 0.001;
        const swayX = Math.sin(sec * n.swayFreq + n.phase) * n.swayAmp * Math.min(1, lifeT * 2.4);
        const curX = n.x0 + n.vx * sec + swayX;
        const curY = n.y0 + n.vy * sec;
        const curRot = n.rot0 + n.rotVel * sec;

        const fadeIn = clamp01(lifeT / 0.16);
        const fadeOut = clamp01((1 - lifeT) / 0.34);
        const alpha = n.peakOpacity * fadeIn * fadeOut * djPresence;
        const curScale = n.scale * (0.82 + 0.24 * easeOutCubic(Math.min(1, lifeT * 1.5)));

        n.el.setAttribute(
          'transform',
          `translate(${curX.toFixed(1)}, ${curY.toFixed(1)}) rotate(${curRot.toFixed(1)}) scale(${curScale.toFixed(2)})`
        );
        n.el.style.opacity = alpha.toFixed(3);
      }
    }

    state.rafId = window.requestAnimationFrame(renderFrame);
  };

  window.addEventListener('scroll', () => {
    if (scrollCue) {
      if (window.scrollY > 18) {
        window.clearTimeout(cueTimer);
        scrollCue.classList.remove('is-visible');
      } else if (!scrollCue.classList.contains('is-visible')) {
        armScrollCue();
      }
    }
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (state.rafId !== null) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      if (clubAudio && !clubAudio.paused) {
        clubAudio.pause();
      }
    } else if (state.rafId === null) {
      state.lastScrollY = window.scrollY;
      state.lastFrameTime = performance.now();
      state.rafId = window.requestAnimationFrame(renderFrame);
    }
  });

  state.rafId = window.requestAnimationFrame(renderFrame);
})();
