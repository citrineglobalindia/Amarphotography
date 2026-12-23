/* Amar Photography — theme behaviour: hero counter, story masonry, category filters */
(() => {
  const hero = document.querySelector('.hero');
  if (hero) {
    const c = document.createElement('div'); c.className = 'hero-count'; c.setAttribute('aria-hidden', 'true'); hero.appendChild(c);
    const pad = n => String(n).padStart(2, '0');
    const upd = () => { const s = [...hero.querySelectorAll('.slide')]; if (!s.length) return; const i = Math.max(0, s.findIndex(x => x.classList.contains('on'))); const t = `<b>${pad(i + 1)}</b> / ${pad(s.length)}`; if (c.innerHTML !== t) c.innerHTML = t; };
    new MutationObserver(ms => { if (ms.some(m => !c.contains(m.target))) upd(); }).observe(hero, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true }); upd();
  }

  const colsFor = () => innerWidth <= 600 ? 2 : innerWidth <= 1100 ? 3 : 4;
  const setup = grid => {
    const cards = [...grid.querySelectorAll('.client-card')]; if (!cards.length) return;
    let cur = 'all', lastN = 0;
    /* row-major masonry: each card goes to the currently shortest column */
    const layout = () => {
      const n = colsFor(); lastN = n;
      const cols = Array.from({ length: n }, () => { const d = document.createElement('div'); d.className = 'gcol'; return d; }), h = new Array(n).fill(0);
      cards.forEach(c => { const show = cur === 'all' || c.dataset.cat === cur; c.classList.toggle('is-hidden', !show); if (!show) { cols[0].appendChild(c); return; }
        const r = (c.style.aspectRatio || '2/3').split('/').map(Number), ch = r[1] / r[0]; const i = h.indexOf(Math.min(...h)); cols[i].appendChild(c); h[i] += ch + .04; });
      grid.replaceChildren(...cols); grid.classList.add('js-masonry');
    };
    addEventListener('resize', () => { if (colsFor() !== lastN) layout(); });
    layout();
    const nav = document.querySelector('.cs-filters'); if (!nav || !grid.closest('.cs-wrap')) return;
    const cats = new Map(); cards.forEach(c => { const k = c.dataset.cat, l = c.querySelector('.client-category')?.textContent.trim(); if (k && !cats.has(k)) cats.set(k, l); });
    nav.innerHTML = `<button class="filter-btn active" data-filter="all" aria-pressed="true">All Categories</button>` + [...cats].map(([k, l]) => `<button class="filter-btn" data-filter="${k}" aria-pressed="false">${l}</button>`).join('');
    nav.querySelectorAll('.filter-btn').forEach(b => b.onclick = () => {
      nav.querySelectorAll('.filter-btn').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
      cur = b.dataset.filter; layout();
      cards.forEach(c => { c.classList.remove('fade-in'); if (!c.classList.contains('is-hidden')) { void c.offsetWidth; c.classList.add('fade-in'); } });
    });
  };
  const run = () => document.querySelectorAll('.gallery-grid').forEach(setup);
  (window.MPF_READY || Promise.resolve()).then(run, run);
})();
