/* Vertical Text Rotator: sapaan multi-bahasa dengan lebar dinamis */
(() => {
  'use strict';

  const WORDS = [
    { text: 'Halo', lang: 'id' },
    { text: '你好', lang: 'zh' },
    { text: 'مرحبا', lang: 'ar', dir: 'rtl' },
    { text: 'Bonjour', lang: 'fr' },
    { text: 'こんにちは', lang: 'ja' },
    { text: 'Ciao', lang: 'it' },
    { text: '안녕하세요', lang: 'ko' }
  ];

  const root = document.querySelector('[data-text-rotator]');
  if (!root) return;

  const readMs = (name, fallback) => {
    const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    const value = parseFloat(raw);
    if (Number.isNaN(value)) return fallback;
    if (raw.endsWith('ms')) return value;
    return raw.endsWith('s') ? value * 1000 : value;
  };

  const DWELL = readMs('--rotator-dwell', 2600);
  const DURATION = readMs('--rotator-duration', 600);

  const words = WORDS.map(({ text, lang, dir }) => {
    const el = document.createElement('span');
    el.className = 'rotator__word';
    el.lang = lang;
    if (dir) el.dir = dir;
    el.textContent = text;
    return el;
  });

  root.replaceChildren(...words);

  let index = 0;
  let timer = null;
  words[0].classList.add('is-active');

  const measure = () => {
    const width = words[index].getBoundingClientRect().width;
    root.style.width = `${Math.ceil(width)}px`;
  };

  measure();

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    words.forEach((word) => observer.observe(word));
  } else if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measure);
  }

  const park = (el) => {
    el.classList.add('is-parked');
    el.classList.remove('is-leaving');
    void el.offsetWidth;
    el.classList.remove('is-parked');
  };

  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(advance, DURATION + DWELL);
  };

  function advance() {
    const previous = words[index];
    index = (index + 1) % words.length;
    const next = words[index];

    previous.classList.remove('is-active');
    previous.classList.add('is-leaving');
    next.classList.add('is-active');
    measure();

    setTimeout(() => park(previous), DURATION + 50);
    schedule();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTimeout(timer);
      timer = null;
    } else if (timer === null) {
      schedule();
    }
  });

  if (!document.hidden) schedule();
})();
