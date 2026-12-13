// LAIR site behaviour: menu, hero carousel, project filters, gallery lightbox, publication filter.
(() => {
  // Header shadow and mobile menu
  const header = document.querySelector('.site-header');
  addEventListener('scroll', () => header && header.classList.toggle('scrolled', scrollY > 8), { passive: true });
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  toggle && toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    document.body.classList.toggle('menu-open', open);
  });

  // Hero carousel
  const hero = document.querySelector('.hero');
  if (hero) {
    const slides = [...hero.querySelectorAll('.slide')];
    const dots = [...hero.querySelectorAll('.hero-dots button')];
    let i = 0, timer;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => {
        const on = k === i;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', !on);
        on ? s.removeAttribute('tabindex') : s.setAttribute('tabindex', '-1');
      });
      dots.forEach((d, k) => d.setAttribute('aria-selected', k === i));
    };
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = () => { if (!reduce && slides.length > 1) timer = setInterval(() => show(i + 1), 6000); };
    const stop = () => clearInterval(timer);
    dots.forEach((d, k) => d.addEventListener('click', () => { stop(); show(k); start(); }));
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);
    hero.addEventListener('focusin', stop);
    start();
  }

  // Project filters
  const filters = document.querySelector('.filters');
  if (filters) {
    const cards = [...document.querySelectorAll('.filterable .card')];
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      filters.querySelectorAll('button').forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', x === b); });
      const f = b.dataset.filter;
      cards.forEach((c) => { c.hidden = f !== 'all' && c.dataset.category !== f; });
    });
  }

  // Gallery lightbox
  const lb = document.querySelector('.lightbox');
  const items = [...document.querySelectorAll('.gallery-item')];
  if (lb && items.length && lb.showModal) {
    const img = lb.querySelector('img');
    let i = 0;
    const show = (n) => { i = (n + items.length) % items.length; img.src = items[i].href; };
    items.forEach((a, k) => a.addEventListener('click', (e) => { e.preventDefault(); show(k); lb.showModal(); }));
    lb.querySelector('.lb-close').onclick = () => lb.close();
    lb.querySelector('.lb-prev').onclick = () => show(i - 1);
    lb.querySelector('.lb-next').onclick = () => show(i + 1);
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  // Publication filter
  const pf = document.querySelector('.pub-filter');
  if (pf) {
    const pubs = [...document.querySelectorAll('.pub-year .pub')];
    pf.addEventListener('input', () => {
      const q = pf.value.trim().toLowerCase();
      pubs.forEach((p) => { p.hidden = q && !p.dataset.search.includes(q); });
      document.querySelectorAll('.pub-year').forEach((y) => { y.hidden = !y.querySelector('.pub:not([hidden])'); });
    });
  }

  // Copy BibTeX
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.copy'); if (!b) return;
    const code = b.parentElement.querySelector('code');
    navigator.clipboard.writeText(code.textContent).then(() => {
      const t = b.textContent; b.textContent = b.dataset.copied; setTimeout(() => (b.textContent = t), 1500);
    });
  });
})();
