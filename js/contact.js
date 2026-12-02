/* Interaksi Halaman Contact: 4 Lorong Gelap, Tangga Vertikal Realistis, Tengkorak Bersenter & Kelelawar Kabur */
(() => {
  'use strict';

  const tower = document.querySelector('[data-corridor-tower]');
  if (!tower) return;

  const skeleton = tower.querySelector('[data-skeleton]');
  const floors = Array.from(tower.querySelectorAll('[data-floor-index]'));
  const markers = Array.from(tower.querySelectorAll('[data-ladder-marker]'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const state = {
    activeIndex: 0,
    isMoving: false,
    timers: []
  };

  const clearTimers = () => {
    while (state.timers.length > 0) {
      clearTimeout(state.timers.pop());
    }
  };

  const queueTimer = (fn, ms) => {
    const id = setTimeout(fn, ms);
    state.timers.push(id);
    return id;
  };

  const updateMarkers = (activeIdx) => {
    markers.forEach((m, idx) => {
      m.classList.toggle('is-active', idx === activeIdx);
    });
  };

  const getFloorTopOffset = (floorIndex) => {
    const floorEl = floors[floorIndex];
    if (!floorEl || !skeleton) return 12;
    const floorHeight = floorEl.offsetHeight || 112;
    const skelHeight = skeleton.offsetHeight || 86;
    return Math.round(floorIndex * floorHeight + (floorHeight - skelHeight) / 2);
  };

  const positionSkeletonImmediate = (floorIndex) => {
    if (!skeleton) return;
    skeleton.style.transition = 'none';
    skeleton.style.top = `${getFloorTopOffset(floorIndex)}px`;
  };

  const openFloorLink = (floorEl) => {
    const href = floorEl.dataset.href || '';
    if (!href) return;
    if (floorEl.dataset.external === 'true') {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = href;
    }
  };

  const illuminateFloor = (targetIndex) => {
    const targetFloor = floors[targetIndex];
    if (!targetFloor) return;

    updateMarkers(targetIndex);

    floors.forEach((floor, idx) => {
      const lit = idx === targetIndex;
      floor.classList.toggle('is-lit', lit);
      floor.setAttribute('aria-current', lit ? 'true' : 'false');

      const batsEl = floor.querySelector('[data-bats]');
      if (!batsEl) return;

      if (lit) {
        // Tahap 2: Senter menyala -> kelelawar terbang dari atap menuju arah kanan lorong
        if (prefersReduced.matches) {
          batsEl.dataset.batState = 'gone';
        } else {
          batsEl.dataset.batState = 'fleeing';
          queueTimer(() => {
            if (state.activeIndex === idx && batsEl.dataset.batState === 'fleeing') {
              batsEl.dataset.batState = 'gone';
            }
          }, 1250);
        }
      } else {
        // Lorong gelap -> kelelawar bergantungan di atap lorong
        batsEl.dataset.batState = 'hanging';
      }
    });

    if (skeleton) {
      skeleton.dataset.state = 'standing';
      skeleton.dataset.climbDir = 'none';
      skeleton.classList.add('is-beaming');
    }

  };

  // Inisialisasi posisi awal tengkorak di Lantai 01, lalu nyalakan senter agar tahap kelelawar terlihat jelas
  positionSkeletonImmediate(0);
  if (prefersReduced.matches) {
    illuminateFloor(0);
  } else {
    queueTimer(() => {
      illuminateFloor(0);
    }, 280);
  }

  window.addEventListener('resize', () => {
    if (!state.isMoving) {
      positionSkeletonImmediate(state.activeIndex);
    }
  });

  const goToFloor = (targetIndex) => {
    const targetFloor = floors[targetIndex];
    if (!targetFloor || !skeleton) return;

    // Jika lorong sudah disorot, klik kedua langsung membuka tautan kanal
    if (targetIndex === state.activeIndex && !state.isMoving && targetFloor.classList.contains('is-lit')) {
      openFloorLink(targetFloor);
      return;
    }

    const previousIndex = state.activeIndex;
    const floorDiff = Math.abs(targetIndex - previousIndex);
    const isGoingDown = targetIndex > previousIndex;

    clearTimers();
    state.activeIndex = targetIndex;
    updateMarkers(targetIndex);

    if (prefersReduced.matches) {
      state.isMoving = false;
      positionSkeletonImmediate(targetIndex);
      illuminateFloor(targetIndex);
      return;
    }

    state.isMoving = true;

    // Gelapkan seluruh lorong selama tengkorak memanjat tangga & kembalikan kelelawar ke atap
    floors.forEach((floor) => {
      floor.classList.remove('is-lit');
      floor.setAttribute('aria-current', 'false');
      const batsEl = floor.querySelector('[data-bats]');
      if (batsEl) {
        batsEl.dataset.batState = 'hanging';
      }
    });

    // Durasi memanjat sinkron dengan siklus langkah tangga (460ms per lantai)
    const climbDuration = Math.max(460, floorDiff * 460);
    const targetTop = getFloorTopOffset(targetIndex);

    skeleton.classList.remove('is-beaming');
    skeleton.dataset.climbDir = isGoingDown ? 'down' : 'up';
    skeleton.dataset.state = 'climbing';
    skeleton.style.transition = `top ${climbDuration}ms cubic-bezier(0.36, 0.04, 0.54, 0.96)`;
    skeleton.style.top = `${targetTop}px`;

    queueTimer(() => {
      state.isMoving = false;
      illuminateFloor(targetIndex);
    }, climbDuration + 40);
  };

  // Interaksi Klik & Keyboard pada Tiap Lorong
  floors.forEach((floor, index) => {
    floor.addEventListener('click', (e) => {
      if (e.target.closest('.corridor-actions')) return;
      goToFloor(index);
    });

    floor.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goToFloor(index);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = Math.min(floors.length - 1, index + 1);
        floors[next].focus();
        goToFloor(next);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = Math.max(0, index - 1);
        floors[prev].focus();
        goToFloor(prev);
      }
    });
  });

  // Tombol Salin di Ujung Tiap Lorong (Hanya Aktif Saat Tersorot)
  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
  };

  const copyButtons = Array.from(tower.querySelectorAll('[data-copy-value]'));
  copyButtons.forEach((btn) => {
    const defaultLabel = btn.textContent.trim();
    let resetTimer = null;

    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const parentFloor = btn.closest('[data-floor-index]');
      if (!parentFloor || !parentFloor.classList.contains('is-lit')) return;

      const value = btn.dataset.copyValue || '';
      if (!value) return;

      try {
        await copyText(value);
        btn.textContent = 'Tersalin';
        btn.classList.add('is-copied');
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.textContent = defaultLabel;
          btn.classList.remove('is-copied');
        }, 2000);
      } catch (_) {
        btn.textContent = 'Gagal';
      }
    });
  });

  const openLinks = Array.from(tower.querySelectorAll('.corridor-btn--open'));
  openLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.stopPropagation();
      const parentFloor = link.closest('[data-floor-index]');
      if (!parentFloor || !parentFloor.classList.contains('is-lit')) {
        e.preventDefault();
      }
    });
  });

  // Jam Real-Time 24 Jam Format Indonesia (WIB / Asia/Jakarta)
  const clockEl = document.querySelector('[data-wib-clock]');
  if (clockEl) {
    const wibFormatter = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });

    const updateWibClock = () => {
      const formatted = wibFormatter.format(new Date()).replace(/:/g, '.');
      clockEl.textContent = `${formatted} WIB`;
    };

    updateWibClock();
    setInterval(updateWibClock, 1000);
  }
})();
