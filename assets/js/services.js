/* Shared service-card markup (home page "Our Services") */
export const SVC_ICONS = [
  '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.6"/>',
  '<path d="M4 13c2 4.5 14 4.5 16 0z"/><path d="M12 3.5c-2 2.5-2 4.5 0 6 2-1.5 2-3.5 0-6z"/><path d="M9 20h6"/>',
  '<rect x="3" y="9" width="13" height="10" rx="1.5"/><path d="M16 12l5-3v10l-5-3"/><circle cx="7" cy="5.5" r="2"/><circle cx="12.5" cy="5.5" r="2"/>',
  '<path d="M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
  '<rect x="9" y="10" width="6" height="4" rx="1"/><path d="M9 11 5.5 8.5M15 11l3.5-2.5M9 13l-3.5 2.5M15 13l3.5 2.5"/><path d="M2.5 8h6M15.5 8h6M2.5 16h6M15.5 16h6"/>',
  '<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
];
export const SVC_IMGS = ['film-5', 'g06', 'film-4', 'p06', 'g03', 'film-3'];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function svcCard(x, i) {
  const img = x.image && (x.image.src || x.image.set) ? x.image : null;
  let src, srcset = '';
  if (img) { const set = Object.entries(img.set || {}).sort((a, b) => a[0] - b[0]); src = img.src || (set[0] || [])[1]; srcset = set.map(([w, u]) => `${u} ${w}w`).join(', '); }
  else { const k = SVC_IMGS[i % SVC_IMGS.length]; src = `assets/img/${k}-600.webp`; srcset = `assets/img/${k}-600.webp 600w, assets/img/${k}-1200.webp 1200w`; }
  const n = String(i + 1).padStart(2, '0');
  return `<article class="svc-card" data-reveal><div class="svc-ph"><img src="${esc(src)}"${srcset ? ` srcset="${esc(srcset)}"` : ''} sizes="(max-width:700px) 45vw, 20vw" alt="${esc(x.title)}" loading="lazy" decoding="async"></div><div class="svc-bd"><div class="svc-top"><span class="svc-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${SVC_ICONS[i % SVC_ICONS.length]}</svg></span><span class="svc-n">${n}</span></div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><a class="svc-go" href="contact.html?service=${encodeURIComponent(x.title || '')}" aria-label="Enquire about ${esc(x.title)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></article>`;
}

/* "Your journey with us" step cards */
export const JR_ICONS = [
  '<path d="M6.6 3.5h2.6l1.4 4-1.9 1.3a12 12 0 0 0 6.5 6.5l1.3-1.9 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>',
  '<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><path d="M9 4.5V3h6v1.5"/><path d="m8.2 10 1.2 1.2 2-2M13.5 10.2h2.5M8.2 15l1.2 1.2 2-2M13.5 15.2h2.5"/>',
  '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13.5" r="3.6"/>',
  '<path d="m12 3.5 9 4.5-9 4.5L3 8z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16 9 4.5 9-4.5"/>',
];
export const JR_IMGS = ['journey-enquire', 'journey-plan', 'journey-celebrate', 'journey-relive'];
export function journeyCard(x, i, all) {
  const img = x.image && (x.image.src || x.image.set) ? x.image : null;
  let src, srcset = '';
  if (img) { const set = Object.entries(img.set || {}).sort((a, b) => a[0] - b[0]); src = img.src || (set[0] || [])[1]; srcset = set.map(([w, u]) => `${u} ${w}w`).join(', '); }
  else { const k = JR_IMGS[i % JR_IMGS.length]; src = `assets/img/${k}-600.webp`; srcset = `assets/img/${k}-600.webp 600w, assets/img/${k}-1200.webp 1200w`; }
  const n = String(i + 1).padStart(2, '0'), last = all && i === all.length - 1;
  return `<article class="jr-card" data-reveal><div class="jr-ph"><img src="${esc(src)}"${srcset ? ` srcset="${esc(srcset)}"` : ''} sizes="(max-width:700px) 92vw, 25vw" alt="${esc(x.title)}" loading="lazy" decoding="async"></div><span class="jr-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${JR_ICONS[i % JR_ICONS.length]}</svg></span><h3><span>${n}</span> · ${esc(x.title)}</h3><span class="jr-bar" aria-hidden="true"></span><p>${esc(x.text)}</p>${last ? '' : '<span class="jr-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 12h12M13 7l5 5-5 5"/></svg></span>'}</article>`;
}
