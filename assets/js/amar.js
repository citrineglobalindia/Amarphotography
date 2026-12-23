/* Amar Photography — theme extras: hero slide counter */
(() => {
  const hero = document.querySelector('.hero'); if (!hero) return;
  const c = document.createElement('div'); c.className = 'hero-count'; c.setAttribute('aria-hidden', 'true'); hero.appendChild(c);
  const pad = n => String(n).padStart(2, '0');
  const upd = () => { const s = [...hero.querySelectorAll('.slide')]; if (!s.length) return; const i = Math.max(0, s.findIndex(x => x.classList.contains('on'))); const t = `<b>${pad(i + 1)}</b> / ${pad(s.length)}`; if (c.innerHTML !== t) c.innerHTML = t; };
  new MutationObserver(ms => { if (ms.some(m => !c.contains(m.target))) upd(); }).observe(hero, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true }); upd();
})();
