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

  // Hero slideshow: slow dissolve (the outgoing slide stays under the incoming one until it has
  // faded in), progress bars, pauses while hovered or focused.
  const hero = document.querySelector('.hero');
  if (hero) {
    const slides = [...hero.querySelectorAll('.slide')];
    const dots = [...hero.querySelectorAll('.hero-dots button')];
    const T = 7000, FADE = 1800;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    hero.style.setProperty('--slide-time', T + 'ms');
    let i = 0, timer, left = T, since = 0, paused = false;
    const tick = () => { clearTimeout(timer); since = Date.now(); timer = setTimeout(() => show(i + 1), left); };
    const restartBar = () => { hero.classList.remove('is-playing'); void hero.offsetWidth; hero.classList.add('is-playing'); };
    const show = (n) => {
      const prev = slides[i];
      i = (n + slides.length) % slides.length;
      if (prev !== slides[i]) {
        prev.classList.add('is-leaving');
        setTimeout(() => prev.classList.remove('is-leaving'), FADE);
      }
      slides.forEach((s, k) => {
        const on = k === i;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', !on);
        on ? s.removeAttribute('tabindex') : s.setAttribute('tabindex', '-1');
      });
      dots.forEach((d, k) => d.setAttribute('aria-selected', k === i));
      left = T;
      if (!reduce && slides.length > 1) { restartBar(); if (!paused) tick(); }
    };
    const pause = () => { if (paused) return; paused = true; clearTimeout(timer); left = Math.max(400, left - (Date.now() - since)); hero.classList.add('is-paused'); };
    const resume = () => { if (!paused) return; paused = false; hero.classList.remove('is-paused'); if (!reduce && slides.length > 1) tick(); };
    dots.forEach((d, k) => d.addEventListener('click', () => show(k)));
    hero.addEventListener('mouseenter', pause);
    hero.addEventListener('mouseleave', resume);
    hero.addEventListener('focusin', pause);
    hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget)) resume(); });
    document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
    if (!reduce && slides.length > 1) { restartBar(); tick(); }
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

  // Publication filter: type buttons + text search, combined
  const pf = document.querySelector('.pub-filter');
  if (pf) {
    const pubs = [...document.querySelectorAll('.pub-year .pub')];
    const types = document.querySelector('.pub-types');
    let type = '';
    const apply = () => {
      const q = pf.value.trim().toLowerCase();
      pubs.forEach((p) => { p.hidden = (q && !p.dataset.search.includes(q)) || (type && p.dataset.type !== type); });
      document.querySelectorAll('.pub-year').forEach((y) => { y.hidden = !y.querySelector('.pub:not([hidden])'); });
    };
    pf.addEventListener('input', apply);
    types && types.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      type = b.dataset.type;
      types.querySelectorAll('button').forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', x === b); });
      apply();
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
