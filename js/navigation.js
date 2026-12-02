/* Navigasi titik tiga: buka/tutup, indikator halaman aktif, dan aksesibilitas */
(() => {
  'use strict';

  const nav = document.querySelector('[data-nav]');
  const brandLogo = document.querySelector('.brand-logo');

  const syncBrandScroll = () => {
    if (!brandLogo) return;
    brandLogo.classList.toggle('is-scrolled', window.scrollY > 44);
  };

  window.addEventListener('scroll', syncBrandScroll, { passive: true });
  syncBrandScroll();

  if (!nav) return;

  const toggle = nav.querySelector('[data-nav-toggle]');
  const menu = nav.querySelector('[data-nav-menu]');
  if (!toggle || !menu) return;

  const links = Array.from(menu.querySelectorAll('a'));
  let pinned = false;

  const notifyState = (open) => {
    document.dispatchEvent(new CustomEvent('nav:statechange', {
      detail: { open, pinned }
    }));
  };

  const pageKey = (path) => {
    const clean = path.split('#')[0].split('?')[0];
    if (clean === '' || clean.endsWith('/')) return 'index';
    const last = clean.split('/').pop();
    return decodeURIComponent(last).replace(/\.html?$/i, '').toLowerCase();
  };

  const markCurrentPage = () => {
    const here = pageKey(window.location.pathname);
    const match = links.find((link) => pageKey(link.getAttribute('href') || '') === here);
    if (!match) return;
    links.forEach((link) => link.removeAttribute('aria-current'));
    match.setAttribute('aria-current', 'page');
  };

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  const open = () => {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Tutup menu navigasi');
    notifyState(true);
  };

  const close = () => {
    pinned = false;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu navigasi');
    notifyState(false);
  };

  toggle.addEventListener('click', () => {
    if (isOpen() && pinned) {
      close();
    } else {
      pinned = true;
      open();
    }
  });

  nav.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') open();
  });
  nav.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && !pinned) close();
  });

  document.addEventListener('pointerdown', (event) => {
    if (isOpen() && !nav.contains(event.target)) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      close();
      toggle.focus();
    }
  });

  nav.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) close();
  });

  markCurrentPage();
})();
