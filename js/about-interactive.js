/* Interaksi Halaman About: Skills Tabs + Animasi Tengkorak, Kuburan Bergetar, Tangan Buku & Modal Sertifikat */
(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const SKILLS_DATA = {
    reverse: {
      label: 'Reverse Engineer',
      schematicSvg: `
        <svg class="schematic-svg" viewBox="0 0 320 150" fill="none">
          <g stroke="rgba(236,232,225,0.1)" stroke-width="1">
            <line x1="0" y1="30" x2="320" y2="30"/>
            <line x1="0" y1="75" x2="320" y2="75"/>
            <line x1="0" y1="120" x2="320" y2="120"/>
            <line x1="80" y1="0" x2="80" y2="150"/>
            <line x1="160" y1="0" x2="160" y2="150"/>
            <line x1="240" y1="0" x2="240" y2="150"/>
          </g>
          <rect x="24" y="24" width="76" height="42" rx="3" fill="#0d0d10" stroke="#ECE8E1" stroke-width="1.3"/>
          <text x="62" y="42" text-anchor="middle" font-family="monospace" font-size="8" fill="#8A867E">0x7F4A</text>
          <text x="62" y="55" text-anchor="middle" font-family="monospace" font-size="9" font-weight="bold" fill="#F8F6F1">BINARY</text>

          <path class="schematic-pulse" d="M100 45 L146 45" stroke="#F8F6F1" stroke-width="1.6"/>
          <polygon points="146,41 154,45 146,49" fill="#F8F6F1"/>

          <rect x="156" y="20" width="140" height="50" rx="3" fill="#0d0d10" stroke="#ECE8E1" stroke-width="1.3"/>
          <text x="166" y="37" font-family="monospace" font-size="8.5" fill="#ECE8E1">PUSH RBP</text>
          <text x="166" y="49" font-family="monospace" font-size="8.5" fill="#8A867E">MOV  EAX, [ESP+8]</text>
          <text x="166" y="61" font-family="monospace" font-size="8.5" fill="#F8F6F1">CALL check_sig</text>

          <path class="schematic-pulse-slow" d="M226 70 L226 94 L98 94 L98 104" stroke="#8A867E" stroke-width="1.2"/>
          <rect x="44" y="104" width="232" height="26" rx="3" fill="#0d0d10" stroke="rgba(236,232,225,0.35)" stroke-width="1"/>
          <circle class="schematic-blink" cx="60" cy="117" r="3.5" fill="#F8F6F1"/>
          <text x="72" y="120" font-family="monospace" font-size="8.5" fill="#ECE8E1">HOOK :: trace_method() -&gt; OK</text>
        </svg>
      `,
      items: [
        {
          name: 'APKTool & JADX',
          desc: 'Membongkar struktur paket aplikasi Android, menelusuri smali serta dekompilasi bytecode DEX ke kode sumber.'
        },
        {
          name: 'Ghidra & IDA Free',
          desc: 'Analisis statis binary, membaca control-flow graph, dan memetakan fungsi maupun string penting di tingkat assembly.'
        },
        {
          name: 'Frida & HTTP Toolkit',
          desc: 'Inspeksi runtime dinamis dan pemantauan lalu lintas request/response API untuk memahami perilaku aplikasi.'
        },
        {
          name: 'Termux & ADB Shell',
          desc: 'Debugging perangkat Android langsung dari terminal, ekstraksi file sistem, dan otomatisasi skrip pengujian.'
        },
        {
          name: 'Hex & Binary Analysis',
          desc: 'Memeriksa header file, offset memori, serta struktur format biner mentah untuk modifikasi yang presisi.'
        },
        {
          name: 'Network & Packet Inspection',
          desc: 'Menganalisis protokol jaringan, alur autentikasi endpoint, dan struktur payload komunikasi klien-server.'
        }
      ]
    },
    web: {
      label: 'Web Development',
      schematicSvg: `
        <svg class="schematic-svg" viewBox="0 0 320 150" fill="none">
          <rect x="26" y="18" width="166" height="114" rx="4" fill="#0d0d10" stroke="#ECE8E1" stroke-width="1.3"/>
          <line x1="26" y1="34" x2="192" y2="34" stroke="rgba(236,232,225,0.25)" stroke-width="1"/>
          <circle cx="36" cy="26" r="2.2" fill="#ECE8E1"/>
          <circle cx="44" cy="26" r="2.2" fill="#8A867E"/>
          <circle cx="52" cy="26" r="2.2" fill="#8A867E"/>
          <rect x="38" y="44" width="64" height="10" rx="2" fill="rgba(248,246,241,0.85)"/>
          <rect x="38" y="60" width="140" height="6" rx="1.5" fill="rgba(236,232,225,0.24)"/>
          <rect x="38" y="71" width="118" height="6" rx="1.5" fill="rgba(236,232,225,0.16)"/>
          <rect x="38" y="88" width="66" height="32" rx="2.5" stroke="rgba(236,232,225,0.35)" stroke-width="1"/>
          <rect x="112" y="88" width="66" height="32" rx="2.5" stroke="rgba(236,232,225,0.35)" stroke-width="1"/>

          <path class="schematic-pulse" d="M192 54 L232 54" stroke="#F8F6F1" stroke-width="1.5"/>
          <path class="schematic-pulse-slow" d="M232 96 L192 96" stroke="#8A867E" stroke-width="1.3"/>

          <rect x="234" y="32" width="62" height="34" rx="3" fill="#0d0d10" stroke="#ECE8E1" stroke-width="1.2"/>
          <text x="265" y="52" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#F8F6F1">API / GAS</text>

          <rect x="234" y="82" width="62" height="34" rx="3" fill="#0d0d10" stroke="rgba(236,232,225,0.45)" stroke-width="1.2"/>
          <circle class="schematic-blink" cx="246" cy="99" r="3" fill="#F8F6F1"/>
          <text x="270" y="102" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#ECE8E1">DEPLOY</text>
        </svg>
      `,
      items: [
        {
          name: 'HTML5 & CSS3',
          desc: 'Menyusun struktur semantik, tata letak responsif presisi, serta micro-interaction ringan tanpa ketergantungan berat.'
        },
        {
          name: 'JavaScript (ES6+)',
          desc: 'Membangun logika antarmuka interaktif, manipulasi DOM efisien, dan animasi berbasis state yang mulus.'
        },
        {
          name: 'React & Next.js',
          desc: 'Mengembangkan aplikasi web berbasis komponen modular dengan navigasi cepat dan arsitektur yang terukur.'
        },
        {
          name: 'Tailwind CSS',
          desc: 'Prototyping cepat dengan sistem token desain konsisten dari tampilan mobile hingga layar desktop lebar.'
        },
        {
          name: 'Google Apps Script',
          desc: 'Merancang backend serverless tanpa biaya yang terhubung langsung ke Google Sheets, bot Telegram, dan webhook.'
        },
        {
          name: 'Git, GitHub & Vercel',
          desc: 'Manajemen versi kode terstruktur serta deployment otomatis ke GitHub Pages, Vercel, maupun Render.'
        }
      ]
    },
    data: {
      label: 'Data Analyst',
      schematicSvg: `
        <svg class="schematic-svg" viewBox="0 0 320 150" fill="none">
          <line x1="36" y1="22" x2="36" y2="124" stroke="rgba(236,232,225,0.35)" stroke-width="1.2"/>
          <line x1="36" y1="124" x2="292" y2="124" stroke="rgba(236,232,225,0.35)" stroke-width="1.2"/>
          <line x1="36" y1="54" x2="292" y2="54" stroke="rgba(236,232,225,0.08)" stroke-dasharray="3 4"/>
          <line x1="36" y1="89" x2="292" y2="89" stroke="rgba(236,232,225,0.08)" stroke-dasharray="3 4"/>

          <rect x="54" y="92" width="16" height="32" fill="rgba(236,232,225,0.14)"/>
          <rect x="98" y="76" width="16" height="48" fill="rgba(236,232,225,0.2)"/>
          <rect x="142" y="84" width="16" height="40" fill="rgba(236,232,225,0.16)"/>
          <rect x="186" y="56" width="16" height="68" fill="rgba(236,232,225,0.24)"/>
          <rect x="230" y="42" width="16" height="82" fill="rgba(248,246,241,0.32)"/>

          <path class="schematic-pulse" d="M62 88 L106 70 L150 78 L194 48 L238 34 L274 28" stroke="#F8F6F1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="62" cy="88" r="3" fill="#070708" stroke="#F8F6F1" stroke-width="1.5"/>
          <circle cx="106" cy="70" r="3" fill="#070708" stroke="#F8F6F1" stroke-width="1.5"/>
          <circle cx="150" cy="78" r="3" fill="#070708" stroke="#F8F6F1" stroke-width="1.5"/>
          <circle cx="194" cy="48" r="3" fill="#070708" stroke="#F8F6F1" stroke-width="1.5"/>
          <circle class="schematic-blink" cx="238" cy="34" r="4" fill="#F8F6F1"/>
        </svg>
      `,
      items: [
        {
          name: 'Python & Pandas',
          desc: 'Otomasi pembersihan dataset, agregasi tabel berskala besar, dan skrip pengolahan data berulang.'
        },
        {
          name: 'SQL & Struktur Data',
          desc: 'Menulis query relasional untuk ekstraksi metrik, filter multi-kondisi, dan penyusunan skema basis data.'
        },
        {
          name: 'Google Sheets & Excel',
          desc: 'Membangun rumus dinamis, pivot ringkasan operasional, dan pelacakan stok atau tiket secara terstruktur.'
        },
        {
          name: 'Data Cleaning & Validasi',
          desc: 'Menangani duplikasi, format tidak konsisten, dan anomali input sebelum data masuk ke tahap analisis.'
        },
        {
          name: 'Visualisasi Laporan',
          desc: 'Menyajikan temuan kuantitatif dalam grafik ringkas agar mudah dibaca untuk pengambilan keputusan.'
        },
        {
          name: 'Logika Informatika',
          desc: 'Menerapkan penalaran algoritmik dan evaluasi berbasis bukti dalam menyusun metrik maupun alur kerja.'
        }
      ]
    },
    design: {
      label: 'Design',
      schematicSvg: `
        <svg class="schematic-svg" viewBox="0 0 320 150" fill="none">
          <rect x="34" y="20" width="124" height="110" stroke="rgba(236,232,225,0.28)" stroke-width="1"/>
          <line x1="110" y1="20" x2="110" y2="130" stroke="rgba(236,232,225,0.22)" stroke-dasharray="3 3"/>
          <line x1="34" y1="88" x2="158" y2="88" stroke="rgba(236,232,225,0.22)" stroke-dasharray="3 3"/>
          <circle cx="96" cy="75" r="36" stroke="#ECE8E1" stroke-width="1.2"/>
          <circle cx="110" cy="88" r="22" stroke="rgba(236,232,225,0.45)" stroke-width="1"/>

          <path class="schematic-pulse" d="M182 112 C188 42, 272 42, 286 108" stroke="#F8F6F1" stroke-width="1.6"/>
          <line x1="182" y1="112" x2="196" y2="46" stroke="#8A867E" stroke-width="1"/>
          <line x1="286" y1="108" x2="268" y2="46" stroke="#8A867E" stroke-width="1"/>
          <rect x="179" y="109" width="6" height="6" fill="#F8F6F1"/>
          <rect x="283" y="105" width="6" height="6" fill="#F8F6F1"/>
          <circle class="schematic-blink" cx="196" cy="46" r="3" fill="#070708" stroke="#F8F6F1" stroke-width="1.4"/>
          <circle class="schematic-blink" cx="268" cy="46" r="3" fill="#070708" stroke="#F8F6F1" stroke-width="1.4"/>
        </svg>
      `,
      items: [
        {
          name: 'Figma & Wireframing',
          desc: 'Merancang tata letak antarmuka, komponen interaktif, dan alur layar sebelum masuk ke tahap penulisan kode.'
        },
        {
          name: 'Minimalist UI/UX',
          desc: 'Mengutamakan hierarki tipografi, ruang kosong yang bernapas, dan keterbacaan tinggi tanpa dekorasi berlebihan.'
        },
        {
          name: 'SVG Vector & Emblem',
          desc: 'Menggambar ikon kustom, ilustrasi vektor presisi, dan tekstur woodcut berbasis kode SVG yang tajam di semua layar.'
        },
        {
          name: 'Design Tokens & Palette',
          desc: 'Mengatur variabel warna kontras tinggi, skala spasi konsisten, dan sistem komponen yang mudah dirawat.'
        },
        {
          name: 'Apparel & Print Graphic',
          desc: 'Mendesain grafis tipografi dan motif teknis siap cetak untuk kebutuhan workshirt dan identitas visual.'
        },
        {
          name: 'Motion & Micro-Interaction',
          desc: 'Merancang kurva transisi dan animasi berbasis state yang memberi umpan balik nyata pada setiap aksi pengguna.'
        }
      ]
    }
  };

  const skillsBoard = document.querySelector('[data-skills-board]');
  const skillTabs = Array.from(document.querySelectorAll('[data-skill-tab]'));
  const switchRail = document.querySelector('[data-switch-rail]');
  const skillListEl = document.querySelector('[data-skills-list]');
  const schematicStageEl = document.querySelector('[data-schematic-stage]');
  const toolCodeEl = document.querySelector('[data-tool-code]');
  const toolCatEl = document.querySelector('[data-tool-cat]');
  const toolTitleEl = document.querySelector('[data-tool-title]');
  const toolDescEl = document.querySelector('[data-tool-desc]');

  const SCRAMBLE_CHARS = '0123456789ABCDEF/#*+<>';
  const scrambleTimers = new WeakMap();

  const scrambleText = (el, finalText, delayMs = 0) => {
    if (!el) return;
    const existing = scrambleTimers.get(el);
    if (existing) clearInterval(existing);

    if (prefersReducedMotion.matches) {
      el.textContent = finalText;
      el.classList.remove('is-scrambling');
      return;
    }

    const totalLen = finalText.length;
    let frame = -Math.round(delayMs / 26);
    el.classList.add('is-scrambling');

    const timer = setInterval(() => {
      frame += 1;
      if (frame < 0) return;

      const resolvedCount = Math.floor(frame * 0.85);
      if (resolvedCount >= totalLen) {
        el.textContent = finalText;
        el.classList.remove('is-scrambling');
        clearInterval(timer);
        scrambleTimers.delete(el);
        return;
      }

      let out = '';
      for (let i = 0; i < totalLen; i++) {
        const ch = finalText[i];
        if (ch === ' ') {
          out += ' ';
        } else if (i < resolvedCount) {
          out += ch;
        } else {
          out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      el.textContent = out;
    }, 26);

    scrambleTimers.set(el, timer);
  };

  const skillsState = {
    initialized: false,
    category: 'reverse',
    toolIndex: 0,
    userInteracting: false,
    autoTimer: null
  };

  const syncSwitchRail = (activeBtn) => {
    if (!switchRail || !activeBtn) return;
    const width = activeBtn.offsetWidth;
    const left = activeBtn.offsetLeft;
    const top = activeBtn.offsetTop + activeBtn.offsetHeight - 2;
    switchRail.style.width = `${width}px`;
    switchRail.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  };

  const selectSkillTool = (index, animateTitle = false, force = false) => {
    const catData = SKILLS_DATA[skillsState.category];
    if (!catData || !skillListEl) return;

    const total = catData.items.length;
    const safeIdx = ((index % total) + total) % total;

    if (!force && skillsState.initialized && safeIdx === skillsState.toolIndex) {
      return;
    }

    skillsState.toolIndex = safeIdx;
    const tool = catData.items[safeIdx];

    const nodes = Array.from(skillListEl.querySelectorAll('.skill-node'));
    nodes.forEach((node, idx) => {
      const active = idx === safeIdx;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-selected', active ? 'true' : 'false');
      node.disabled = active;
    });

    if (toolCodeEl) {
      toolCodeEl.textContent = `${String(safeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
    if (toolCatEl) {
      toolCatEl.textContent = catData.label;
    }
    if (toolTitleEl) {
      if (animateTitle) {
        scrambleText(toolTitleEl, tool.name, 0);
      } else {
        toolTitleEl.textContent = tool.name;
      }
    }
    if (toolDescEl) {
      toolDescEl.textContent = tool.desc;
    }
  };

  const renderSkillCategory = (key, force = false) => {
    const data = SKILLS_DATA[key];
    if (!data || !skillListEl) return;

    if (!force && skillsState.initialized && key === skillsState.category) {
      return;
    }

    skillsState.category = key;
    skillsState.toolIndex = 0;

    let activeTabBtn = null;
    skillTabs.forEach((btn) => {
      const active = btn.dataset.skillTab === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.disabled = active;
      if (active) activeTabBtn = btn;
    });

    syncSwitchRail(activeTabBtn);
    requestAnimationFrame(() => syncSwitchRail(activeTabBtn));

    if (schematicStageEl) {
      schematicStageEl.innerHTML = data.schematicSvg;
    }

    skillListEl.innerHTML = data.items
      .map((item, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const active = idx === 0;
        return `
          <button class="skill-node ${active ? 'is-active' : ''}" type="button" role="option"
                  aria-selected="${active ? 'true' : 'false'}"
                  ${active ? 'disabled' : ''}
                  data-tool-index="${idx}"
                  style="animation-delay: ${idx * 38}ms">
            <span class="skill-node__left">
              <span class="skill-node__index">${num}</span>
              <span class="skill-node__name" data-node-name>${item.name}</span>
            </span>
          </button>
        `;
      })
      .join('');

    const nodeButtons = Array.from(skillListEl.querySelectorAll('.skill-node'));
    nodeButtons.forEach((btn, idx) => {
      const nameEl = btn.querySelector('[data-node-name]');
      scrambleText(nameEl, data.items[idx].name, idx * 45);

      btn.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && idx !== skillsState.toolIndex) {
          selectSkillTool(idx, false);
        }
      });

      btn.addEventListener('click', () => {
        if (idx === skillsState.toolIndex) return;
        selectSkillTool(idx, true);
      });

      btn.addEventListener('focus', () => {
        if (idx === skillsState.toolIndex) return;
        selectSkillTool(idx, false);
      });
    });

    selectSkillTool(0, true, true);
    skillsState.initialized = true;
  };

  skillTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.skillTab === skillsState.category) return;
      renderSkillCategory(btn.dataset.skillTab);
    });
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const activeBtn = skillTabs.find((b) => b.classList.contains('is-active'));
      if (activeBtn) syncSwitchRail(activeBtn);
    });
  }

  if (skillsBoard) {
    skillsBoard.addEventListener('pointerenter', () => {
      skillsState.userInteracting = true;
    });
    skillsBoard.addEventListener('pointerleave', () => {
      skillsState.userInteracting = false;
    });
    skillsBoard.addEventListener('focusin', () => {
      skillsState.userInteracting = true;
    });
    skillsBoard.addEventListener('focusout', () => {
      skillsState.userInteracting = false;
    });
  }

  window.addEventListener('resize', () => {
    const activeBtn = skillTabs.find((b) => b.classList.contains('is-active'));
    if (activeBtn) syncSwitchRail(activeBtn);
  }, { passive: true });

  if (skillTabs.length > 0) {
    renderSkillCategory('reverse');

    if (!prefersReducedMotion.matches) {
      skillsState.autoTimer = setInterval(() => {
        if (document.hidden || skillsState.userInteracting) return;
        selectSkillTool(skillsState.toolIndex + 1, false);
      }, 3200);
    }
  }

  const CERTIFICATE_CATEGORIES = {
    ibm: {
      label: 'IBM SkillsBuild University Education',
      shortLabel: 'IBM SkillsBuild',
      items: [
        {
          title: 'Web Development Fundamentals',
          issuer: 'IBM SkillsBuild',
          date: '2026',
          file: 'assets/certs/ibm-1.svg',
          downloadName: 'Sertifikat-IBM-Web-Development-Fundamentals.svg'
        },
        {
          title: 'Lifelong Professional Skills',
          issuer: 'IBM SkillsBuild',
          date: '2026',
          file: 'assets/certs/ibm-2.svg',
          downloadName: 'Sertifikat-IBM-Lifelong-Professional-Skills.svg'
        },
        {
          title: 'Getting Started with Data',
          issuer: 'IBM SkillsBuild',
          date: '2026',
          file: 'assets/certs/ibm-3.svg',
          downloadName: 'Sertifikat-IBM-Getting-Started-with-Data.svg'
        },
        {
          title: 'AI Agent & Digital Innovation',
          issuer: 'IBM SkillsBuild',
          date: '2026',
          file: 'assets/certs/ibm-4.svg',
          downloadName: 'Sertifikat-IBM-AI-Agent-Digital-Innovation.svg'
        }
      ]
    },
    pustekinfo: {
      label: 'INTERN PUSTEKINFO - Sekretariat Jenderal DPR RI',
      shortLabel: 'PUSTEKINFO DPR RI',
      items: [
        {
          title: 'Praktik Kerja Lapangan — Network Support (PUSTEKINFO)',
          issuer: 'Sekretariat Jenderal DPR RI',
          date: 'April 2025',
          file: 'assets/certs/pustekinfo-1.svg',
          downloadName: 'Sertifikat-Magang-PUSTEKINFO-DPR-RI.svg'
        }
      ]
    },
    unpam: {
      label: 'Workshop Universitas Pamulang',
      shortLabel: 'Workshop UNPAM',
      items: [
        {
          title: 'Workshop Pengembangan Web Modern & Logika',
          issuer: 'Universitas Pamulang',
          date: '2026',
          file: 'assets/certs/unpam-1.svg',
          downloadName: 'Sertifikat-Workshop-UNPAM-01.svg'
        },
        {
          title: 'Workshop Analisis Data & Transformasi Digital',
          issuer: 'Universitas Pamulang',
          date: '2026',
          file: 'assets/certs/unpam-2.svg',
          downloadName: 'Sertifikat-Workshop-UNPAM-02.svg'
        }
      ]
    }
  };

  const stage = document.querySelector('[data-graveyard-stage]');
  if (!stage) return;

  const skeleton = stage.querySelector('[data-skeleton]');
  const graveButtons = Array.from(stage.querySelectorAll('[data-grave-key]'));
  const handWrap = stage.querySelector('[data-hand-wrap]');
  const bookTrigger = stage.querySelector('[data-book-trigger]');
  const bookBadge = stage.querySelector('[data-book-badge]');
  const digParticles = stage.querySelector('[data-dig-particles]');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const state = {
    currentXPercent: 50,
    activeCategory: null,
    bookReady: false,
    timers: []
  };

  const clearTimers = () => {
    while (state.timers.length > 0) {
      clearTimeout(state.timers.pop());
    }
  };

  const addTimer = (fn, delay) => {
    const id = setTimeout(fn, delay);
    state.timers.push(id);
    return id;
  };

  const resetHandAndParticles = () => {
    state.bookReady = false;
    if (handWrap) handWrap.classList.remove('is-risen');
    if (digParticles) digParticles.classList.remove('is-active');
    graveButtons.forEach((btn) => btn.classList.remove('is-dug', 'is-shaking'));
  };

  const handleGraveClick = (btn) => {
    const key = btn.dataset.graveKey;
    const cat = CERTIFICATE_CATEGORIES[key];
    if (!cat || !skeleton) return;

    if (state.activeCategory === key && state.bookReady) {
      openCertificateModal(key, 0);
      return;
    }

    clearTimers();
    resetHandAndParticles();

    state.activeCategory = key;
    graveButtons.forEach((g) => g.classList.toggle('is-selected', g === btn));

    const targetPercent = parseFloat(btn.dataset.xPercent || '50');
    const standOffset = targetPercent < 50 ? 6.5 : -6.5;
    const standPercent = Math.max(12, Math.min(88, targetPercent + standOffset));

    const distance = Math.abs(standPercent - state.currentXPercent);
    const facing = standPercent < state.currentXPercent ? 'left' : 'right';

    if (prefersReduced.matches) {
      state.currentXPercent = standPercent;
      skeleton.style.transition = 'none';
      skeleton.style.left = `${standPercent}%`;
      skeleton.dataset.facing = targetPercent < standPercent ? 'left' : 'right';
      skeleton.dataset.state = 'celebrating';
      btn.classList.add('is-dug');
      revealBookAt(targetPercent, cat);
      return;
    }

    const walkDuration = distance < 2 ? 180 : Math.round(420 + distance * 11);
    skeleton.dataset.facing = facing;
    skeleton.dataset.state = 'walking';
    skeleton.style.transition = `left ${walkDuration}ms linear`;
    skeleton.style.left = `${standPercent}%`;
    state.currentXPercent = standPercent;

    addTimer(() => {
      skeleton.dataset.facing = targetPercent < standPercent ? 'left' : 'right';
      skeleton.dataset.state = 'digging';
      btn.classList.add('is-shaking');
      if (digParticles) {
        digParticles.style.left = `${targetPercent}%`;
        digParticles.classList.add('is-active');
      }

      addTimer(() => {
        btn.classList.remove('is-shaking');
        if (digParticles) digParticles.classList.remove('is-active');
        btn.classList.add('is-dug');
        skeleton.dataset.state = 'celebrating';
        revealBookAt(targetPercent, cat);
      }, 1250);
    }, walkDuration);
  };

  const revealBookAt = (targetPercent, cat) => {
    state.bookReady = true;
    if (bookBadge) {
      bookBadge.textContent = `Buka Buku (${cat.items.length})`;
    }
    if (handWrap) {
      handWrap.style.left = `${targetPercent}%`;
      void handWrap.offsetWidth;
      handWrap.classList.add('is-risen');
    }
  };

  graveButtons.forEach((btn) => {
    btn.addEventListener('click', () => handleGraveClick(btn));
  });

  if (bookTrigger) {
    bookTrigger.addEventListener('click', () => {
      if (!state.activeCategory || !state.bookReady) return;
      openCertificateModal(state.activeCategory, 0);
    });
  }

  const modal = document.querySelector('[data-cert-modal]');
  const modalClose = document.querySelector('[data-cert-close]');
  const modalPrev = document.querySelector('[data-cert-prev]');
  const modalNext = document.querySelector('[data-cert-next]');
  const modalCategoryEl = document.querySelector('[data-cert-category]');
  const modalTitleEl = document.querySelector('[data-cert-title]');
  const modalImgEl = document.querySelector('[data-cert-img]');
  const modalCounterEl = document.querySelector('[data-cert-counter]');
  const modalDotsEl = document.querySelector('[data-cert-dots]');
  const modalDownloadEl = document.querySelector('[data-cert-download]');

  const modalState = {
    isOpen: false,
    categoryKey: null,
    index: 0,
    lastFocused: null
  };

  const renderModalSlide = () => {
    const cat = CERTIFICATE_CATEGORIES[modalState.categoryKey];
    if (!cat) return;

    const total = cat.items.length;
    const item = cat.items[modalState.index];
    if (!item) return;

    if (modalCategoryEl) modalCategoryEl.textContent = cat.label;
    if (modalTitleEl) modalTitleEl.textContent = item.title;
    if (modalImgEl) {
      modalImgEl.src = item.file;
      modalImgEl.alt = `${item.title} — ${item.issuer}`;
    }
    if (modalCounterEl) {
      modalCounterEl.textContent = `${String(modalState.index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }

    if (modalDotsEl) {
      modalDotsEl.innerHTML = cat.items
        .map((_, idx) => `<span class="cert-dot ${idx === modalState.index ? 'is-active' : ''}"></span>`)
        .join('');
    }

    if (modalPrev) modalPrev.disabled = total <= 1;
    if (modalNext) modalNext.disabled = total <= 1;

    if (modalDownloadEl) {
      modalDownloadEl.href = item.file;
      modalDownloadEl.setAttribute('download', item.downloadName || `sertifikat-${modalState.index + 1}.svg`);
    }
  };

  const stepModalSlide = (delta) => {
    const cat = CERTIFICATE_CATEGORIES[modalState.categoryKey];
    if (!cat || cat.items.length <= 1) return;
    const total = cat.items.length;
    modalState.index = (modalState.index + delta + total) % total;
    renderModalSlide();
  };

  function openCertificateModal(categoryKey, startIndex = 0) {
    if (!modal || !CERTIFICATE_CATEGORIES[categoryKey]) return;

    modalState.lastFocused = document.activeElement;
    modalState.categoryKey = categoryKey;
    modalState.index = startIndex;
    modalState.isOpen = true;

    renderModalSlide();

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-modal-open');
    document.dispatchEvent(new CustomEvent('modal:statechange', { detail: { open: true } }));

    if (modalClose) {
      setTimeout(() => modalClose.focus(), 40);
    }
  }

  const closeCertificateModal = () => {
    if (!modal || !modalState.isOpen) return;

    modalState.isOpen = false;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-modal-open');
    document.dispatchEvent(new CustomEvent('modal:statechange', { detail: { open: false } }));

    if (modalState.lastFocused && typeof modalState.lastFocused.focus === 'function') {
      modalState.lastFocused.focus();
    }
  };

  if (modalClose) modalClose.addEventListener('click', closeCertificateModal);
  if (modalPrev) modalPrev.addEventListener('click', () => stepModalSlide(-1));
  if (modalNext) modalNext.addEventListener('click', () => stepModalSlide(1));

  if (modal) {
    modal.addEventListener('pointerdown', (e) => {
      if (e.target === modal) closeCertificateModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modalState.isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeCertificateModal();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepModalSlide(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepModalSlide(1);
    }
  });
})();
