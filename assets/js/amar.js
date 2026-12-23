/* Amar Photography — theme extras: hero slide counter */
(() => {
  const hero = document.querySelector('.hero'); if (!hero) return;
  const c = document.createElement('div'); c.className = 'hero-count'; c.setAttribute('aria-hidden', 'true'); hero.appendChild(c);
  const pad = n => String(n).padStart(2, '0');
  const upd = () => { const s = [...hero.querySelectorAll('.slide')]; if (!s.length) return; const i = Math.max(0, s.findIndex(x => x.classList.contains('on'))); const t = `<b>${pad(i + 1)}</b> / ${pad(s.length)}`; if (c.innerHTML !== t) c.innerHTML = t; };
  new MutationObserver(ms => { if (ms.some(m => !c.contains(m.target))) upd(); }).observe(hero, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true }); upd();
})();

/* Client Stories: category filters built from the cards */
(() => {
  const nav = document.querySelector('.cs-filters'); if (!nav) return;
  const build = () => {
    const grid = document.querySelector('.gallery-grid'); if (!grid) return;
    const cards = [...grid.querySelectorAll('.client-card')];
    const cats = new Map(); cards.forEach(c => { const k = c.dataset.cat, label = c.querySelector('.client-category')?.textContent.trim(); if (k && !cats.has(k)) cats.set(k, label); });
    nav.innerHTML = `<button class="filter-btn active" data-filter="all" aria-pressed="true">All Categories</button>` + [...cats].map(([k, l]) => `<button class="filter-btn" data-filter="${k}" aria-pressed="false">${l}</button>`).join('');
    /* row-major masonry: each card goes to the currently shortest column */
    let cur = 'all';
    const layout = () => {
      const n = innerWidth <= 600 ? 2 : innerWidth <= 1100 ? 3 : 4;
      const cols = Array.from({ length: n }, () => { const d = document.createElement('div'); d.className = 'gcol'; return d; }), h = new Array(n).fill(0);
      cards.forEach(c => { const show = cur === 'all' || c.dataset.cat === cur; c.classList.toggle('is-hidden', !show); if (!show) { cols[0].appendChild(c); return; }
        const r = (c.style.aspectRatio || '2/3').split('/').map(Number), ch = r[1] / r[0]; const i = h.indexOf(Math.min(...h)); cols[i].appendChild(c); h[i] += ch + .04; });
      grid.replaceChildren(...cols); grid.classList.add('js-masonry');
    };
    let lastN = 0; addEventListener('resize', () => { const n = innerWidth <= 600 ? 2 : innerWidth <= 1100 ? 3 : 4; if (n !== lastN) { lastN = n; layout(); } });
    lastN = innerWidth <= 600 ? 2 : innerWidth <= 1100 ? 3 : 4; layout();
    nav.querySelectorAll('.filter-btn').forEach(b => b.onclick = () => {
      nav.querySelectorAll('.filter-btn').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
      cur = b.dataset.filter; layout();
      cards.forEach(c => { c.classList.remove('fade-in'); if (!c.classList.contains('is-hidden')) { void c.offsetWidth; c.classList.add('fade-in'); } });
    });
  };
  (window.MPF_READY || Promise.resolve()).then(build, build);
})();
