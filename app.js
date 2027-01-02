{
/* Only products with full texts are sold here; empty categories disappear with the samples */
PRODUCTS.splice(0, PRODUCTS.length, ...PRODUCTS.filter(p => p.long));
CATS.splice(0, CATS.length, ...CATS.filter(c => PRODUCTS.some(p => p.cats.includes(c.id))));
for (const p of PRODUCTS) p.cats = p.cats.filter(x => CATS.some(c => c.id === x));
/* build/build.py packs the live site: one language per guest, small pictures. Without it the page runs from the source files. */
const packed = typeof PACK !== 'undefined';
const grow = (a, b) => { for (const k in b) if (b[k] && typeof b[k] === 'object' && a[k]) grow(a[k], b[k]); else a[k] = b[k]; };
if (packed) grow(BASE, PACK.data);
const $ = s => document.querySelector(s), KEY = 'drcorner-shop';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const S = { cart: {}, wish: [], lang: LANGS.includes((navigator.language || '').slice(0, 2)) ? navigator.language.slice(0, 2) : 'en', cur: 'EUR', name: '', room: '', q: '', sort: 's0' };
/* Saved data comes back from the phone, so it is checked field by field before it is used */
const load = o => {
  if (!o || typeof o !== 'object') return;
  const one = (k, ok) => { if (ok.includes(o[k])) S[k] = o[k]; }, txt = (k, n) => { if (typeof o[k] === 'string') S[k] = o[k].slice(0, n); };
  one('lang', LANGS); one('cur', Object.keys(SHOP.rates)); one('sort', ['s0', 's1', 's2', 's3']); txt('name', 60); txt('room', 12); txt('q', 60);
  if (Array.isArray(o.wish)) S.wish = [...new Set(o.wish)].filter(id => PRODUCTS.some(p => p.id === id));
  S.cart = {};
  if (o.cart && typeof o.cart === 'object') for (const p of PRODUCTS) for (const k of p.sizes ? p.sizes.map((_, i) => `${p.id}|${i}`) : [p.id]) { const n = Object.hasOwn(o.cart, k) ? Math.trunc(o.cart[k]) : 0; if (n > 0) S.cart[k] = Math.min(20, n); }
};
Object.freeze(SHOP); Object.freeze(SHOP.rates);
try { load(JSON.parse(localStorage.getItem(KEY))); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const li = () => Math.max(0, LANGS.indexOf(S.lang)), tx = a => a[li()] || a[0], t = k => tx(T[k]), w = (k, o = {}) => tx(W[k]).replace(/{(\w)}/g, (_, x) => o[x]);
const CI = { face: 'eva-hyaluronic-day-gel', hair: 'vatika-argan', body: 'eva-lotion-peach', sun: 'eva-after-sun', teeth: 'miswak-original', gifts: 'cleopatra-24k-gold' };
const money = (v, c = S.cur) => new Intl.NumberFormat(S.lang === 'en' ? 'en-GB' : S.lang, { style: 'currency', currency: c, currencyDisplay: 'narrowSymbol', minimumFractionDigits: c === 'EGP' || Number.isInteger(+(v * SHOP.rates[c]).toFixed(2)) ? 0 : 2, maximumFractionDigits: c === 'EGP' ? 0 : 2 }).format(v * SHOP.rates[c]);
const sz = s => KINDS[s] ? KINDS[s][li()] : /uk|ru/.test(S.lang) ? s.replace(/ g$/, ' г').replace(/ ml$/, ' мл') : s;
const cat = id => CATS.find(c => c.id === id);
/* The offer: the guest sees the half prices; once those add up to SHOP.offer.pay (50 euro) he pays them, below that the full prices. */
const O = SHOP.offer, half = (v, d) => d || Math.floor(v * (1 - O.cut) + .001);
const o = (k, x) => w(k, { ...(O && { m: money(O.pay) }), ...x });
const icon = d => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = { heart: '<path d="M12 20S4 15 4 9a4.300 4.300 0 0 1 8-2 4.300 4.300 0 0 1 8 2c0 6-8 11-8 11z"/>', cart: '<path d="M3 4h2l2.500 11h10l2-8H6"/><circle cx="9" cy="19.500" r="1.500"/><circle cx="16" cy="19.500" r="1.500"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>', ask: '<path d="M4 5h16v11H9l-5 4z"/>', eye: '<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.800"/>', pin: '<path d="M12 21s7-6.300 7-11.500a7 7 0 0 0-14 0C5 14.700 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>', sun: '<circle cx="12" cy="12" r="4.500"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M19 5l-1.700 1.700M6.700 17.300L5 19"/>', bag: '<path d="M5 8h14l1 13H4zM8.500 8V6.500a3.500 3.500 0 0 1 7 0V8"/>', shop: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6c0 3-4.500 3-4.500 0 0 3-4.500 3-4.500 0 0 3-4.500 3-4.500 0C7.500 13 3 13 3 10z"/>', home: '<path d="M4 11l8-7 8 7v9h-6v-6h-4v6H4z"/>', find: '<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>', l: '<path d="M15 5l-7 7 7 7"/>', r: '<path d="M9 5l7 7-7 7"/>' };
const byId = id => PRODUCTS.find(p => p.id === id);
const waIcon = $('#fab').innerHTML, wa = text => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;

/* the phone picks the smallest picture that still looks sharp */
const pic = (src, sizes) => packed ? `src="${src}-${src.includes('tree') ? 800 : 640}.webp" srcset="${(src.includes('tree') ? [800, 1500] : [160, 320, 640, 900]).map(n => `${src}-${n}.webp ${n}w`).join(', ')}" sizes="${sizes}"` : `src="${src}"`;
const BUB = '(max-width:760px) 53px, 106px';
const TREE = packed ? PACK.tree : ['img/miswak-tree.jpg', 'img/miswak-tree-m.jpg'];
const visual = (p, sizes = '(max-width:760px) 46vw, 260px') => `<img ${pic(p.photos[0], sizes)} alt="${esc(p.name)}" width="640" height="640" loading="lazy" decoding="async">`;
const price = p => p.pick ? money(p.price) : p.sizes ? `${money(Math.min(...p.sizes.map(s => s[1])))} – ${money(Math.max(...p.sizes.map(s => s[1])))}` : (p.was ? `<del>${money(p.was)}</del>` : '') + money(p.price);
const step = (n, a, d = '') => `<div class="step"><button type="button" data-a="${a}" data-v="-1" ${d} aria-label="${t('less')}">−</button><output>${n}</output><button type="button" data-a="${a}" data-v="1" ${d} aria-label="${t('more')}">+</button></div>`;
const take = (p, k = 'add') => p.sizes ? `<a class="btn" href="#p-${p.id}">${w(p.pick || 'size')}</a>` : `<button class="btn" data-a="take" data-id="${p.id}">${k === 'add' ? t('add') : w(k)}</button>`;
const heart = p => `<button class="ib heart" data-a="wish" data-id="${p.id}" aria-pressed="${S.wish.includes(p.id)}" aria-label="${t('wish')}: ${esc(p.name)}">${icon(I.heart)}</button>`;
/* Offer price first, full price struck beside it, and always the condition right under it. */
const cheapOf = p => { const v = p.pick || !p.sizes ? [half(p.price, p.deal)] : p.sizes.map(s => half(s[1], p.deal)), a = Math.min(...v), b = Math.max(...v); return a === b ? money(a) : `${money(a)} – ${money(b)}`; };
const card = p => `<article class="card"><a class="pic" href="#p-${p.id}" tabindex="-1" aria-hidden="true">${visual(p)}</a>${heart(p)}<h3><a href="#p-${p.id}">${esc(p.name)}</a></h3><p class="price">${O ? `<b class="now">${cheapOf(p)}</b> <del>${price(p)}</del><small>${o('ofw')}</small>` : price(p)}</p>${take(p)}</article>`;
const rail = list => `<div class="rail" tabindex="0">${list.map(card).join('')}</div>`;
const note = () => SHOP.sample ? `<p class="note">${w('sample')}</p>` : '';
const waBtn = (text, label, cls = '') => `<a class="btn wa ${cls}" target="_blank" rel="noopener" href="${wa(text)}">${waIcon}${label}</a>`;

/* Help me choose: sell.js holds the questions, the pairs and the texts */
const arrow = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${I.r}</svg>`, cimg = c => byId(CI[c]).photos[0];
const askList = items => `<ul class="ans">${items.map(([href, label, img]) => `<li><a href="${href}">${img ? `<img ${pic(img, '53px')} alt="" width="54" height="54" loading="lazy">` : ''}<span>${label}</span>${arrow}</a></li>`).join('')}</ul>`;
const quiz = (n, h, back, list, foot) => `<section class="qz"><div class="pg"><i class="p${n}"></i></div><div class="in"><div class="qm"><span>${w('of', { n })}</span>${back}</div><h1>${h}</h1>${list}${foot}</div></section>`;
const pairOf = id => Object.entries(PAIR).find(([, r]) => r[0][0] === id || r[1][0] === id);
const what = p => { const L = longOf(p); return L ? [L.det.size, ...L.feat].filter((x, i, a) => x && (!i || !x.startsWith(a[0]))).slice(0, 3) : []; };
function result(k) {
  const [c, n] = k.split('-'), q = Q[c], [a, b, g] = PAIR[k], two = [a, b].map(x => byId(x[0])), said = `${w(q[0])}: ${w(n)}`, m = g && byId(g[0]);
  const opt = ([, why], p) => `<article class="opt"><p class="if"><span>${w('iff')}</span>${w(why)}</p><a class="pic" href="#p-${p.id}" tabindex="-1" aria-hidden="true">${visual(p)}</a><h2><a href="#p-${p.id}">${esc(p.name)}</a></h2><ul>${what(p).map(x => `<li>${x}</li>`).join('')}</ul><p class="price">${price(p)}</p>${take(p, 'take')}</article>`;
  return `<div class="pg"><i class="p3"></i></div><div class="rs"><div class="qm"><span>${said}</span><a href="#match-${c}">${w('back')}</a></div><h1>${w('two')}</h1><div class="two">${opt(a, two[0])}${opt(b, two[1])}</div>${note()}
  <section class="try"><h2>${w('tryT')}</h2><p>${w('tryP')}</p>${waBtn([w('msg'), ...two.map(p => '• ' + p.name), said].join('\n'), w('tryB'))}</section>
  ${m ? `<section class="gw"><h2>${w('with')}</h2><div><a class="pic" href="#p-${m.id}" tabindex="-1" aria-hidden="true">${visual(m)}</a><div><h3><a href="#p-${m.id}">${esc(m.name)}</a></h3><p>${w(g[1])}</p><p class="price">${price(m)}</p></div></div></section>` : ''}
  <a class="lk" target="_blank" rel="noopener" href="${wa(`${w('msg2')} ${said}`)}">${w('none')}</a></div>`;
}
function fit(p) {
  const x = pairOf(p.id); if (!x) return '';
  const [k, r] = x, me = r[0][0] === p.id ? 0 : 1, o = byId(r[1 - me][0]);
  return `<section class="fit"><div><h2>${w('right')}</h2><p class="y"><b>${w('yes')}</b> ${w(r[me][1])}.</p></div><a class="alt" href="#p-${o.id}"><span class="pic">${visual(o)}</span><span><b>${w('other')}</b> ${w(r[1 - me][1])}.<em>${esc(o.name)}, ${price(o)}</em></span></a><a class="btn" href="#match-${k}">${w('cmp')}</a></section>`;
}
const before = p => `<section class="bf"><h2>${w('gtk')}</h2>${['b1', 'b2', 'b3', 'b4'].slice(0, p.cats[0] === 'teeth' ? 3 : 4).map(k => `<details><summary>${w(k)}</summary><p>${o(k === 'b2' && /^(vatika|miswak-(original|gold|mint|clove|white))/.test(p.id) ? 'b2v' : k + 'a')}</p></details>`).join('')}</section>`;

let startCat = 'face';
/* The longer line decides the size, so the sentence fills its side in every language */
const narrow = matchMedia('(max-width:760px),(max-aspect-ratio:11/10)');
const fitHead = () => { const h = $('#say'); h.style.fontSize = ''; if (!h.clientWidth) return; const f = parseFloat(getComputedStyle(h).fontSize), x = Math.max(...[...h.children].map(e => e.offsetWidth)); h.style.fontSize = Math.min(f * h.clientWidth / x, innerWidth * (narrow.matches ? .15 : .074)) + 'px'; };
document.fonts?.ready.then(() => fitHead()); addEventListener('resize', fitHead); narrow.addEventListener('change', () => drawPts());
/* one product per answer first, so the row shows the same picks as the questions */
const picks = c => [...new Set(Object.entries(PAIR).filter(([k]) => k.startsWith(c + '-')).flatMap(([, r]) => r.slice(0, 2).map(x => x[0])))].map(byId);
const startRow = () => { $('#row').innerHTML = rail(picks(startCat)); document.querySelectorAll('#tb button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === startCat)); };
function home() {
  document.querySelectorAll('[data-w]').forEach(e => e.textContent = o(e.dataset.w)); $('#deal').hidden = !O;
  document.querySelectorAll('[data-c]').forEach(e => e.textContent = tx(cat(e.dataset.c).n));
  fitHead(); drawPts();
  $('#sec-idea').innerHTML = `<div><h2>${w('i_bt')}</h2><p>${w('i_bp')}</p></div><a class="btn line" href="#idea">${w('i_idn')}</a>`;
  $('#sec-story').innerHTML = `<div class="st"><h2>${w('storyT')}</h2><p>${w('storyP')}</p></div><ul class="vow">${[1, 2, 3].map(i => `<li><h3>${w('v' + i)}</h3><p>${w(`v${i}p`)}</p></li>`).join('')}</ul>`;
  $('#sec-ask').innerHTML = `<div><h2>${w('h')}</h2><p>${w('heroP')}</p></div><div>${askList(Object.keys(Q).map(k => [`#match-${k}`, w(Q[k][0]), cimg(k)]))}<a class="lk" href="#shop">${w('look')}</a></div>`;
  $('#sec-start').innerHTML = `<div class="hd"><h2>${w('start')}</h2><div class="tb" id="tb">${CATS.map(c => `<button data-a="start" data-v="${c.id}">${tx(c.n)}</button>`).join('')}</div></div><div id="row"></div>${note()}<p class="mt20"><a class="btn line" href="#shop">${t('viewAll')}</a></p>`; startRow();
  const vs = Object.entries(VIDEOS).filter(([id]) => id !== 'miswak' && byId(id)).map(([id, v]) => [id, [S.lang, 'en'].find(l => v[l]), v]).filter(x => x[1]).sort((a, b) => !!a[2][a[1]][2] - !!b[2][b[1]][2] || (b[1] === S.lang) - (a[1] === S.lang)).slice(0, 8);
  $('#sec-watch').innerHTML = `<div class="hd"><h2>${w('watch')}</h2></div><div class="rail" tabindex="0">${vs.map(([id, l, v]) => `<a class="wt" href="#p-${id}~film"><span class="pic">${visual(byId(id))}<i class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l12 7-12 7z"/></svg></i></span><b>${esc(byId(id).name)}<small><bdi>${esc(v[l][1])}</bdi></small></b></a>`).join('')}</div>`; $('#sec-watch').hidden = !vs.length;
  $('#sec-mis').innerHTML = `<img ${pic(TREE[0], '100vw')} alt="" loading="lazy"><div><h2>${t('h2')}</h2><p>${t('h2p')}</p><a class="btn" href="#miswak">${t('mwBtn')}</a></div>`;
}
const crumb = (...a) => `<nav class="crumb" aria-label="Breadcrumb"><a href="#home">${t('home')}</a>${a.map(x => ` / ${x[0] === '<' ? x : `<span>${x}</span>`}`).join('')}</nav>`;

let curCat = '', curPt = '';
/* The photo itself is the menu: a finger (or mouse) over the hair, face, neck or shoulders brings up the products for that spot. */
let onPt = '';
const ptXY = a => narrow.matches ? [a[3], a[4]] : [a[1], a[2]];
function drawPts() {
  $('#pts').innerHTML = `<i id="glow" aria-hidden="true"></i><div id="girl" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="${POINTS.length}" aria-label="${esc(w('drag'))}"></div><div id="give"></div>`; drawGive();
}
function drawGive() {
  const l = onPt ? ptOf(onPt) : [], i = POINTS.findIndex(a => a[0] === onPt);
  $('#give').innerHTML = onPt ? `<div class="bub">${l.slice(0, 3).map(p => `<a href="#p-${p.id}" aria-label="${esc(p.name)}"><img ${pic(p.photos[0], BUB)} alt=""></a>`).join('')}</div><a class="all" href="#for-${onPt}"><b>${w(onPt)}</b><small>${t('count')}: ${l.length}</small></a>` : `<p>${w('drag')}</p>`;
  $('#girl').setAttribute('aria-valuenow', i + 1); $('#girl').setAttribute('aria-valuetext', onPt ? w(onPt) : w('drag'));
}
function glow(x, y) { const g = $('#glow'); g.style.left = x + '%'; g.style.top = y + '%'; g.classList.add('on'); }
const spot = k => { if (k !== onPt) { onPt = k; drawGive(); } };
function touchAt(e) {
  const r = $('#pts').getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  glow(x / r.width * 100, y / r.height * 100);
  spot(POINTS.map(a => { const [px, py] = ptXY(a); return [Math.hypot(px * r.width / 100 - x, py * r.height / 100 - y), a[0]]; }).sort((a, b) => a[0] - b[0])[0][1]);
}
let from = null;
$('#pts').addEventListener('pointerdown', e => { if (e.target.id === 'girl') { from = [e.clientY, e.timeStamp]; touchAt(e); } });
$('#pts').addEventListener('pointermove', e => { if (e.target.id === 'girl') touchAt(e); });
/* a quick upward flick on the photo still scrolls the page */
$('#pts').addEventListener('pointerup', e => { if (from && e.pointerType !== 'mouse') { const d = from[0] - e.clientY; if (Math.abs(d) > 70 && e.timeStamp - from[1] < 260) scrollBy({ top: d * 3, behavior: 'smooth' }); } from = null; });
$('#pts').addEventListener('keydown', e => { const s = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!s || e.target.id !== 'girl') return; e.preventDefault(); const n = POINTS.length, i = POINTS.findIndex(a => a[0] === onPt), a = POINTS[i < 0 ? 0 : (i + s + n) % n]; spot(a[0]); glow(...ptXY(a)); });
function results() {
  const q = S.q.trim().toLowerCase();
  let l = PRODUCTS.filter(p => (!curCat || p.cats.includes(curCat)) && (!curPt || ptOf(curPt).includes(p)) && (!q || [p.name, tx(p.d), tx(p.k), ...p.cats.map(c => tx(cat(c).n))].join(' ').toLowerCase().includes(q)));
  const f = { s1: (a, b) => a.price - b.price, s2: (a, b) => b.price - a.price, s3: (a, b) => a.name.localeCompare(b.name) }[S.sort]; if (f) l = [...l].sort(f);
  $('#res').innerHTML = l.length ? `<div class="grid">${l.map(card).join('')}</div>${note()}` : `<div class="none"><p>${t('none')}</p><button class="btn" data-a="clear">${t('clear')}</button></div>`;
  $('#cnt').textContent = `${t('count')}: ${l.length}`;
}
const longOf = p => { const L = p.long && (p.long[S.lang] || p.long.en); return L && L.title ? L : null; }, tabsOf = p => longOf(p) ? ['descT', 'info', 'ordering'] : [...(p.h ? ['how'] : []), 'key', 'ordering'];
const ul = (a, tag = 'ul') => `<${tag}>${a.map(x => `<li>${x}</li>`).join('')}</${tag}>`;
function panel(p, k) {
  const L = longOf(p), sec = (n, h) => `<section><h3>${t(n)}</h3>${h}</section>`;
  if (k === 'ordering') return `<ol>${[1, 2, 3].map(i => `<li><b>${t('o' + i)}.</b> ${t('o' + i + 'p')}</li>`).join('')}</ol>`;
  if (k === 'how') return `<p>${tx(p.h)}</p>`;
  if (k === 'key') return `<p>${tx(p.k)}</p>`;
  if (k === 'info') return `<table>${[['brand', p.name.split(' ')[0]], ...(L.det.skin ? [[p.long.en.det.area === 'Hair' ? 'hair' : 'skin', L.det.skin]] : []), ['area', L.det.area], ...(L.det.size ? [['size', L.det.size]] : []), ['origin', t('egypt')]].map(([a, b]) => `<tr><th scope="row">${t(a)}</th><td>${b}</td></tr>`).join('')}</table>`;
  return `<div class="lg"><h2>${L.title}</h2>${L.intro.map(x => `<p>${x}</p>`).join('')}${sec('feat', ul(L.feat))}${L.var ? sec(p.pick, ul(L.var)) : ''}${sec('ben', ul(L.ben))}${sec('whyC', `<p>${L.why}</p>`)}${sec('how', ul(L.use, 'ol'))}${sec('notes', ul(t(p.cats[0] === 'teeth' ? 'noteT' : 'noteL').split('|')))}${sec('ing', `<p>${L.ing || L.ingNote}</p>`)}${sec('faq', L.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join(''))}</div>`;
}
/* Reviews on YouTube. The player loads only after a tap. Inside Claude's preview it cannot run, so there it opens YouTube. */
const canEmbed = !/claude|anthropic/.test(location.hostname);
const vtx = k => VT[k][LANGS.indexOf(S.lang)] || VT[k][0];
function video(id) {
  const mis = id === 'miswak', v = VIDEOS[id]; if (!v) return '';
  const k = [S.lang, 'en', ...Object.keys(v)].find(x => v[x]), [y, by, brand] = v[k], img = mis ? TREE[1] : byId(id).photos[0];
  return `<section class="vd" id="film-${id}"><h2>${vtx(mis ? 'about' : brand ? 'film' : 'title')}</h2><div class="vb" data-y="${y}"><a href="https://www.youtube.com/watch?v=${y}" target="_blank" rel="noopener" data-a="play" class="${mis ? 'wide' : ''}"><img ${pic(img, '(max-width:860px) 92vw, 820px')} alt="" loading="lazy"><i class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l12 7-12 7z"/></svg></i><span><bdi>${esc(by)}</bdi>${k === S.lang || !VT[k] ? '' : `<small>${vtx(k)}</small>`}</span></a></div><p class="src">${vtx(brand ? 'brand' : 'note')}</p></section>`;
}
const tabs = p => `<div role="tablist">${tabsOf(p).map((k, i) => `<button role="tab" id="t-${k}" aria-controls="tp" aria-selected="${!i}" data-a="tab" data-v="${k}" data-id="${p.id}">${t(k)}</button>`).join('')}</div><div role="tabpanel" id="tp">${panel(p, tabsOf(p)[0])}</div>`;
const V = {
  for(k) { const r = V.shop(); curPt = k; return [w(k), r[1].replaceAll(t('all'), w(k)).replace('<div class="tools">', `<div class="tb pt">${POINTS.map(a => `<a href="#for-${a[0]}"${a[0] === k ? ' aria-current="page"' : ''}>${w(a[0])}</a>`).join('')}</div><div class="tools">`)]; },
  shop(c) {
    curCat = c || ''; curPt = '';
    const nm = c ? tx(cat(c).n) : t('all');
    setTimeout(results);
    return [nm, `${crumb(nm)}<h1>${nm}</h1><div class="tools"><form class="find" role="search">${icon(I.find)}<input id="q-shop" maxlength="60" type="search" autocomplete="off" value="${esc(S.q)}" placeholder="${t('search')}" aria-label="${t('search')}"></form><label>${t('sort')} <select id="sort">${['s0', 's1', 's2', 's3'].map(k => `<option value="${k}" ${S.sort === k ? 'selected' : ''}>${t(k)}</option>`).join('')}</select></label><span id="cnt" role="status"></span></div><div id="res"></div>`];
  },
  p(id) {
    const p = byId(id); if (!p) return V.shop();
    if (!ready('x')) { const at = location.hash; part('x', () => { const e = document.querySelector('.tabs'); if (e && !e.innerHTML && location.hash === at) e.innerHTML = tabs(p); }); }
    const c = p.cats[0], x = pairOf(id), g = x && x[1][2], rel = [...new Set([...(g ? [byId(g[0])] : []), ...PRODUCTS.filter(y => y.cats[0] === c)])].filter(y => y !== p).slice(0, 8);
    return [p.name, `${crumb(`<a href="#cat-${c}">${tx(cat(c).n)}</a>`, esc(p.name))}${detail(p)}${fit(p)}
    <div class="two2"><div class="tabs">${ready('x') ? tabs(p) : ''}</div>${before(p)}</div>${video(p.id)}${p.id.startsWith('miswak') ? video('miswak') : ''}<section class="more"><h2>${t('related')}</h2>${rail(rel)}</section>`, '', `<div class="swap">${t('w3p')}</div>`];
  },
  match(id) {
    const [c, n] = (id || '').split('-'), q = Q[c];
    if (!q) return [w('h'), '', quiz(1, w('h'), '', askList(Object.keys(Q).map(k => [`#match-${k}`, w(Q[k][0]), cimg(k)])), `<a class="lk" href="#shop">${w('look')}</a>`)];
    if (!PAIR[id]) return [w(q[1]), '', quiz(2, w(q[1]), `<a href="#match">${w('back')}</a>`, askList(q[2].map(k => [`#match-${c}-${k}`, w(k)])), `<a class="lk" target="_blank" rel="noopener" href="${wa(`${w('msg2')} ${w(q[0])}`)}">${w('none')}</a>`)];
    return [w('two'), '', result(id)];
  },
  miswak() {
    const m = MW[S.lang] || MW.en, list = PRODUCTS.filter(p => p.id.startsWith('miswak'));
    return [m.t, `${crumb(m.t)}<img class="art" ${pic(TREE[0], '100vw')} alt=""><h1>${m.t}</h1><p class="lead">${m.lead}</p><h2 class="mh">${m.st}</h2><ol class="tl">${m.s.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol><h2 class="mh">${m.bt}</h2><ul class="mb">${m.b.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul><p class="src">${m.src}</p>${video('miswak')}<section class="more"><h2>${m.rt}</h2>${rail(list)}</section>`];
  },
  idea() {
    const card = '<rect x="0" y="0" width="34" height="42" rx="3" fill="#F6F3EF"/><path d="M11 30V16h3v-5h6v5h3v14z" fill="#E8C68C"/><rect x="8" y="34" width="18" height="4" rx="2" fill="#FFC02E"/>',
      phone = x => `<rect x="62" y="6" width="116" height="168" rx="15" fill="#34190B"/><rect x="69" y="15" width="102" height="150" rx="8" fill="#fff"/>${x}`,
      art = [
        phone([[78, 24], [126, 24], [78, 72], [126, 72], [78, 120]].map(([x, y]) => `<g transform="translate(${x} ${y})">${card}</g>`).join('') + '<circle cx="146" cy="142" r="21" fill="#34190B" fill-opacity=".14"/><circle cx="146" cy="142" r="11" fill="#FFC02E"/>'),
        phone('<path d="M78 28h72a6 6 0 0 1 6 6v64a6 6 0 0 1-6 6H92l-14 12z" fill="#DDF7E5"/><g fill="#34190B"><rect x="88" y="42" width="50" height="6" rx="3"/><rect x="88" y="57" width="58" height="6" rx="3"/><rect x="88" y="72" width="38" height="6" rx="3"/></g><path d="M134 88l5 5 10-11" fill="none" stroke="#25D366" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>') + '<circle cx="166" cy="140" r="25" fill="#25D366"/><path d="M154 140l25-11-9 25-5-10z" fill="#fff"/>',
        '<rect x="14" y="132" width="212" height="14" rx="3" fill="#34190B"/><rect x="26" y="146" width="188" height="30" fill="#E8C68C"/><path d="M78 62h84l7 70H71z" fill="#FFC02E"/><path d="M102 74V52a18 18 0 0 1 36 0v22" fill="none" stroke="#34190B" stroke-width="5" stroke-linecap="round"/><path d="M113 86h14v11h11v14h-11v11h-14v-11h-11V97h11z" fill="#34190B"/>'
      ].map(x => `<svg viewBox="0 0 240 180" aria-hidden="true">${x}</svg>`),
      two = (n, k) => Array.from({ length: n }, (_, i) => [w(`i_${k}${i + 1}`), w(`i_${k}${i + 1}p`)]), go = `<a class="btn" href="#shop">${w('i_go')}</a>`;
    return [w('i_idn'), `<div class="ide"><div class="lgs" role="group" aria-label="${esc(w('i_lng'))}">${[...$('#lang').options].map(x => `<button data-a="lang" data-v="${x.value}" lang="${x.value}"${x.value === S.lang ? ' aria-current="true"' : ''}>${x.text}</button>`).join('')}</div>
      <h1>${w('i_h')}</h1><p class="lead">${w('i_p')}</p><div class="go2">${go}<p>${w('i_free')}</p></div>
      <section class="pain"><h2>${w('i_pt')}</h2><p>${w('i_pp')}</p></section>
      <h2>${w('i_st')}</h2><ol class="ste">${two(3, 's').map(([a, b], i) => `<li>${art[i]}<h3>${i + 1}. ${a}</h3><p>${b}</p></li>`).join('')}</ol>
      <h2>${w('i_vt')}</h2><ul class="val">${two(4, 'v').map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
      ${O ? `<section class="deal2"><h2>${o('of2')}</h2><p>${w('i_op')}</p></section>` : ''}
      <div class="q3">${[['i_f1', 'i_f1a'], ['i_f2', 'i_f2a']].map(([a, b]) => `<details><summary>${w(a)}</summary><p>${w(b)}</p></details>`).join('')}<details><summary>${w('i_f3')}</summary><p>${t('w3p')}</p></details></div>
      <section class="fin"><h2>${w('i_end')}</h2><div class="go2">${go}<a class="lk" href="#match">${w('help')}</a></div></section></div>`];
  },
  wishlist() { const l = PRODUCTS.filter(p => S.wish.includes(p.id)); return [t('wish'), `${crumb(t('wish'))}<h1 class="mb22">${t('wish')}</h1>${l.length ? `<div class="grid">${l.map(card).join('')}</div>` : `<div class="none"><p>${t('wishEmpty')}</p><a class="btn" href="#shop">${t('browse')}</a></div>`}`]; },
  about() { return [t('about'), `${crumb(t('about'))}<h1>${t('about')}</h1><p class="lead">${t('aboutP')}</p><ul class="mb" id="promise">${[1, 2, 3, 4].map(i => `<li><h3>${t('w' + i)}</h3><p>${t('w' + i + 'p')}</p></li>`).join('')}</ul>`]; },
  ordering() { return [t('ordering'), `${crumb(t('ordering'))}<h1>${t('ordering')}</h1><ol class="steps">${[1, 2, 3].map(i => `<li><h3>${t('o' + i)}</h3><p>${t('o' + i + 'p')}</p></li>`).join('')}</ol><div class="q3"><h2 class="mb12">${t('q')}</h2>${[1, 2, 3].map(i => `<details ${i === 1 ? 'open' : ''}><summary>${t('q' + i)}</summary><p>${t('a' + i)}</p></details>`).join('')}</div>`]; },
  contact() { return [t('contact'), `${crumb(t('contact'))}<h1>${t('contact')}</h1><p class="lead">${t('contactP')}</p><p class="mt12 mb22">${t('where')}</p>${waBtn(t('helloQ') + ' ', t('ask'))}`]; }
};
let sel = { id: '', size: 0, n: 1 };
const unit = p => p.sizes ? p.sizes[sel.size][1] : p.price, key = p => p.id + (p.sizes ? '|' + sel.size : '');
function buyBox(p) {
  const u = unit(p);
  return `<p class="price">${O ? `<b class="now">${money(half(u, p.deal))}</b> <del>${money(u)}</del><small>${o('ofw')}. ${w('ofx', { u: money(u) })}</small>` : money(u)}</p><p>${tx(p.d)}</p>${p.sizes ? `<fieldset class="sz"><legend>${w(p.pick || 'size')}</legend>${p.sizes.map((s, i) => `<label><input type="radio" name="size" value="${i}" ${i === sel.size ? 'checked' : ''}><span>${sz(s[0])}</span></label>`).join('')}</fieldset>` : ''}<div class="act">${step(sel.n, 'sel')}<button class="btn" data-a="addsel" data-id="${p.id}">${t('add')}</button>${waBtn(orderText({ [key(p)]: sel.n }), t('orderWa'))}</div>${O ? `<a class="deal" href="#shop"><b>${O.cut * 100}%</b><span><strong>${o('of1')}</strong> ${o('of2')}<em>${o('ofp', { h: money(half(u, p.deal)), u: money(u) })}</em></span></a>` : ''}<ul class="pi4">${[t('w1s'), w('np'), w('bb')].map(x => `<li>${x}</li>`).join('')}</ul>${note()}`;
}
function detail(p) {
  sel = { id: p.id, size: 0, n: 1 };
  return `<div class="pd"><div><div class="rel"><div class="gal" tabindex="0">${p.photos.map((s, i) => `<div class="pic"><img ${pic(s, '(max-width:760px) 100vw, 46vw')} alt="${i ? '' : esc(p.name)}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}></div>`).join('')}</div>${heart(p)}</div><div class="th" ${p.photos.length < 2 ? 'hidden' : ''}>${p.photos.map((s, i) => `<button data-a="shot" data-v="${i}" aria-label="${i + 1} / ${p.photos.length}"><img ${pic(s, '80px')} alt=""></button>`).join('')}</div></div><div class="info"><h1>${esc(p.name)}</h1><div class="info" data-box="${p.id}">${buyBox(p)}</div></div></div>`;
}
const redraw = el => { const b = el.closest('[data-box]'); if (b) b.innerHTML = buyBox(byId(b.dataset.box)); };

const lines = c => Object.entries(c).map(([k, n]) => { const [id, s] = k.split('|'), p = byId(id); if (!p || (p.sizes && !p.sizes[+s])) return null; const u = p.sizes ? p.sizes[+s][1] : p.price; return { k, n, p, size: p.sizes ? sz(p.sizes[+s][0]) : '', raw: p.sizes ? p.sizes[+s][0] : '', u, full: u * n, cheap: O ? half(u, p.deal) * n : u * n }; }).filter(Boolean);
/* Totals, and how far the cart is on its way to the offer: c = half prices so far, z = still missing */
function sums(l) {
  const add = k => l.reduce((a, x) => a + x[k], 0), full = add('full'), cheap = add('cheap'), hit = !!O && cheap >= O.pay - .001;
  return { full, cheap, hit, tot: hit ? cheap : full };
}
const way = ({ cheap, hit }) => `<div class="way${hit ? ' ok' : ''}"><progress max="${O.pay}" value="${Math.min(O.pay, cheap)}" aria-label="${w('ofs')}"></progress><p>${hit ? w('ofok') : o('ofgo', { c: money(cheap), z: money(O.pay - cheap) })}</p></div>`;
function orderText(c) {
  const l = lines(c), { full, hit, tot } = sums(l);
  return [t('hello'), ...l.map(x => `• ${x.n} × ${x.p.name}${x.raw ? ', ' + x.raw : ''}: ${money(hit ? x.cheap : x.full, 'EUR')}`), hit && `${w('ofs')}: −${money(full - tot, 'EUR')}`, `${t('total')}: ${money(tot, 'EUR')}`, S.name && `${tx(T.name)}: ${S.name}`, S.room && `${t('room').replace(/ \(.*/, '')}: ${S.room}`].filter(Boolean).join('\n');
}
function counts() {
  const n = Object.values(S.cart).reduce((a, b) => a + b, 0), m = { cart: n, wish: S.wish.length };
  document.querySelectorAll('[data-n]').forEach(e => { const v = m[e.dataset.n]; e.textContent = v; e.hidden = !v; });
}
const dhead = s => `<div class="dh"><h2>${s}</h2><button class="ib" data-a="close" aria-label="${t('close')}">${icon(I.x)}</button></div>`;
function drawCart() {
  const l = lines(S.cart), s = sums(l), { full, hit, tot: sum } = s;
  $('#cart').innerHTML = dhead(t('cart')) + (l.length ? l.map(x => `<div class="li"><a class="pic" href="#p-${x.p.id}">${visual(x.p)}</a><h3>${esc(x.p.name)}${x.size ? `, ${x.size}` : ''}</h3><b class="price">${hit ? `<del>${money(x.full)}</del>${money(x.cheap)}` : money(x.full)}</b><small>${money(x.u)} ${t('each')}${O && !hit ? `<br>${w('ofc', { h: money(x.cheap) })}` : ''}</small><span></span>${step(x.n, 'qty', `data-k="${x.k}"`)}<button class="x" data-a="rm" data-k="${x.k}">${t('remove')}</button></div>`).join('') + `<div class="sum">${O ? way(s) : ''}<dl>${full - sum > .001 ? `<dt>${t('sub')}</dt><dd>${money(full)}</dd><dt>${w('ofs')}</dt><dd>−${money(full - sum)}</dd>` : ''}<dt class="tt">${t('total')}</dt><dd class="tt" id="tot">${money(sum)}</dd></dl>${S.cur !== 'EUR' ? `<p>${t('approx')}</p>` : ''}<label>${t('name')}<input id="c-name" maxlength="60" autocomplete="given-name" value="${esc(S.name)}"></label><label>${t('room')}<input id="c-room" maxlength="12" autocomplete="off" inputmode="numeric" value="${esc(S.room)}"></label><span id="c-send">${waBtn(orderText(S.cart), t('send'))}</span><p>${t('payNote')}</p></div>` : `<div class="none w"><p>${t('empty')}</p><a class="btn" href="#shop">${t('browse')}</a></div>`);
}
function drawMenu() {
  $('#menu').innerHTML = dhead(t('menu')) + `<form class="find" role="search">${icon(I.find)}<input id="q-menu" maxlength="60" type="search" autocomplete="off" value="${esc(S.q)}" placeholder="${t('search')}" aria-label="${t('search')}"></form><nav>${[['idea', w('i_idn')], ['match', w('help')], ...CATS.map(c => ['cat-' + c.id, tx(c.n)]), ['shop', t('all')], ['miswak', w('story')]].map(([h, n]) => `<a href="#${h}">${n}</a>`).join('')}</nav><nav>${['wishlist', 'ordering', 'about', 'contact'].map(k => `<a href="#${k}">${t(k === 'wishlist' ? 'wish' : k)}</a>`).join('')}</nav>`;
}
/* Full product texts live in t-<language>.js and load when that language is picked */
const got = { en: 1 };
/* Packed site: d-<language> holds the short texts, x-<language> the full product texts. Both only add to what is already here. */
const fetched = {};
function part(kind, done, once) {
  const src = once || PACK[kind][S.lang]; if (fetched[src] === 2) return done();
  if (fetched[src] && !once) return fetched[src].push(done);
  fetched[src] ||= [done];
  const s = document.createElement('script'), end = ok => { const w = fetched[src]; fetched[src] = ok ? 2 : 0; w.forEach(f => f()); };
  s.src = once ? src + '?r=' + Date.now() : src; s.onload = () => { if (kind === 'd') grow(BASE, PACK.data); else addLong(); end(1); }; s.onerror = () => { s.remove(); if (once) end(0); else setTimeout(() => part(kind, done, src), 1200); };
  document.head.append(s);
}
const ready = kind => !packed || fetched[PACK[kind][S.lang]] === 2;
function addLong() { if (!PACK.long) return; for (const p of PRODUCTS) if (PACK.long[p.id]) p.long[PACK.longLang] = PACK.long[p.id]; PACK.long = 0; }
if (packed) fetched[PACK.d[PACK.lang]] = 2;
function texts(done) {
  if (packed) return part('d', done);
  const L = S.lang, i = LANGS.indexOf(L); if (got[L] || i < 0) return done();
  const s = document.createElement('script'); s.src = `t-${L}.js`;
  s.onload = () => {
    got[L] = 1; const { ui, ...P } = TR[L];
    for (const p of PRODUCTS) { const x = P[p.id]; if (!x) continue; for (const k of ['d', 'k', 'h']) if (x[k] && !p[k][i]) p[k][i] = x[k]; if (p.long && x.long) p.long[L] = x.long; }
    if (ui) { for (const k in ui.t) if (T[k]) T[k][i] = ui.t[k]; for (const c of CATS) c.n[i] = ui.c[c.id]; }
    if (S.lang === L) done();
  };
  s.onerror = () => { s.remove(); done(); };
  document.head.append(s);
}
function chrome() {
  document.documentElement.lang = S.lang; $('#lang').value = S.lang;
  document.querySelectorAll('[data-l]').forEach(e => e.setAttribute('aria-label', t(e.dataset.l)));
  $('#burger').setAttribute('aria-label', t('menu')); $('#find').setAttribute('aria-label', t('search'));
  $('#top').innerHTML = [...CATS.map(c => ['cat-' + c.id, tx(c.n)]), ['shop', t('all')], ['miswak', w('story')]].map(([h, n]) => `<a href="#${h}">${n}</a>`).join('');
  $('#fab').href = wa(t('helloQ') + ' '); $('#fab').setAttribute('aria-label', t('ask'));
  $('#foot').innerHTML = `<div class="fa"><h2>${t('ctaT')}</h2>${waBtn(t('helloQ') + ' ', t('ask'))}</div><nav aria-label="${t('menu')}">${['home', 'shop', 'idea', 'ordering', 'about', 'contact'].map(k => `<a href="#${k}">${k === 'idea' ? w('i_idn') : t(k)}</a>`).join('')}</nav><div class="fb"><select id="cur" aria-label="€ $ E£">${[['EUR', '€ EUR'], ['USD', '$ USD'], ['EGP', 'E£ EGP']].map(([k, n]) => `<option value="${k}" ${k === S.cur ? 'selected' : ''}>${n}</option>`).join('')}</select><p>${t('where')}</p><p>© ${new Date().getFullYear()} Mr. Corner</p></div>`;
}
let waited = 0;
function route(first) {
  if (packed && /^#match-/.test(location.hash) && !waited && !ready('x')) return part('x', () => { waited = 1; route(first); waited = 0; });
  document.querySelectorAll('dialog[open]').forEach(d => d.close());
  const [h, film] = location.hash.slice(1).split('~'), m = h.match(/^(p|cat|match|for)-(.+)$/), isHome = !h || h === 'home' || (!m && !Object.hasOwn(V, h));
  document.body.classList.toggle('at-home', isHome); $('#home').hidden = !isHome; $('#view').hidden = isHome;
  if (isHome) { home(); document.title = 'Mr. Corner'; }
  else {
    const [title, html, wide = '', head = ''] = m ? (m[1] === 'cat' ? V.shop(cat(m[2]) ? m[2] : '') : (m[1] === 'for' && !POINTS.some(a => a[0] === m[2]) ? V.shop() : V[m[1]](m[2]))) : V[h]();
    $('#view').innerHTML = `${head}${html ? `<div class="page">${html}</div>` : ''}${wide}`; document.title = `${title} | Mr. Corner`;
  }
  const at = m && m[1] === 'p' && byId(m[2]) ? 'cat-' + byId(m[2]).cats[0] : h;
  document.querySelectorAll('#top a').forEach(a => { const on = a.getAttribute('href') === '#' + at; on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (on) $('#top').scrollLeft = a.offsetLeft - innerWidth / 2 + a.offsetWidth / 2; });
  $('#fab').hidden = /^match/.test(h); $('#foot').classList.toggle('q', /^match/.test(h)); counts();
  document.querySelector('.pt [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  const f = film && document.querySelector('.vd'); if (f) return scrollTo(0, f.getBoundingClientRect().top + scrollY - 90);
  if (first !== true) { scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
}
let tm; const toast = s => { const r = sums(lines(S.cart)); $('#toast').innerHTML = `<div><strong>${O && !r.hit ? w(O.pay - r.cheap <= 10 ? 'ofa' : 'ofn') : s}</strong>${O ? way(r) : ''}</div><button data-a="cart">${t('cart')}</button>`; $('#toast').hidden = false; clearTimeout(tm); tm = setTimeout(() => $('#toast').hidden = true, 6000); };
const put = (k, n) => { S.cart[k] = (S.cart[k] || 0) + n; save(); counts(); toast(t('added')); };
const slideTo = (el, i) => el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
const A = {
  take(b) { put(b.dataset.id, 1); },
  play(b) { const x = b.closest('.vb'), f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${x.dataset.y}?autoplay=1&playsinline=1&rel=0&cc_load_policy=1&hl=${S.lang}&cc_lang_pref=${S.lang}`; f.title = 'YouTube'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; x.replaceChildren(f); },
  start(b) { startCat = b.dataset.v; startRow(); },
  lang(b) { const s = $('#lang'); s.value = b.dataset.v; s.dispatchEvent(new Event('change', { bubbles: true })); },
  menu(b) { drawMenu(); $('#menu').showModal(); if (b.dataset.v) $('#q-menu').focus(); }, cart() { $('#toast').hidden = true; drawCart(); $('#cart').showModal(); }, close(b) { b.closest('dialog').close(); },
  sel(b) { sel.n = Math.min(20, Math.max(1, sel.n + +b.dataset.v)); redraw(b); },
  addsel(b) { put(key(byId(b.dataset.id)), sel.n); },
  wish(b) { const id = b.dataset.id, i = S.wish.indexOf(id); i < 0 ? S.wish.push(id) : S.wish.splice(i, 1); save(); counts(); document.querySelectorAll(`.heart[data-id="${id}"]`).forEach(x => x.setAttribute('aria-pressed', i < 0)); if (location.hash === '#wishlist') route(true); },
  qty(b) { const k = b.dataset.k; S.cart[k] = Math.min(20, S.cart[k] + +b.dataset.v); if (S.cart[k] < 1) delete S.cart[k]; save(); counts(); drawCart(); }, rm(b) { delete S.cart[b.dataset.k]; save(); counts(); drawCart(); },
  shot(b) { slideTo(b.closest('.pd').querySelector('.gal'), +b.dataset.v); },
  tab(b) { document.querySelectorAll('[role=tab]').forEach(x => x.setAttribute('aria-selected', x === b)); $('#tp').innerHTML = panel(byId(b.dataset.id), b.dataset.v); },
  clear() { S.q = ''; save(); location.hash === '#shop' ? route(true) : location.hash = '#shop'; }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (b && b.dataset.a === 'play') { if (!canEmbed) return; e.preventDefault(); } if (b) return A[b.dataset.a](b);
  if (e.target.tagName === 'DIALOG') return e.target.close();
  const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === (location.hash || '#home')) { e.preventDefault(); route(); }
});
document.addEventListener('change', e => { const i = e.target.id, v = e.target.value;
  if (i === 'lang' || i === 'cur') { S[i] = v; save(); texts(() => { chrome(); route(true); }); } else if (i === 'sort') { S.sort = v; save(); results(); }
  else if (e.target.name === 'size') { sel.size = +v; const p = byId(sel.id); if (p.pick) slideTo(e.target.closest('.pd').querySelector('.gal'), sel.size + 1); redraw(e.target); } });
document.addEventListener('input', e => { const i = e.target.id, v = e.target.value;
  if (i === 'q-shop') { S.q = v; save(); results(); } else if (i === 'c-name' || i === 'c-room') { S[i.slice(2)] = v; save(); $('#c-send').innerHTML = waBtn(orderText(S.cart), t('send')); } });
document.addEventListener('submit', e => { e.preventDefault(); const i = e.target.querySelector('input'); S.q = i.value; save(); if (i.id === 'q-shop') return i.blur(); i.value = ''; location.hash === '#shop' ? route() : location.hash = '#shop'; });
document.addEventListener('keydown', e => { const r = e.target.closest?.('.rail,.gal'); if (r === e.target && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); r.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * r.clientWidth * .5, behavior: 'smooth' }); } });
addEventListener('hashchange', route);
addEventListener('scroll', () => document.body.classList.toggle('down', scrollY > 40), { passive: true });
const boot = d => { load(d); chrome(); route(true); if (packed ? !ready('d') : !got[S.lang]) texts(() => { chrome(); route(true); }); };
/* once the page stands, fetch what the guest is likely to open next: the product texts and the small pictures under the finger */
if (packed) {
  const soon = () => (window.requestIdleCallback || setTimeout)(() => part('x', () => { const n = navigator.connection; if (!n?.saveData && !/2g|3g/.test(n?.effectiveType || '')) for (const src of new Set(POINTS.flatMap(a => ptOf(a[0]).slice(0, 3).map(p => p.photos[0])))) { const i = new Image(); i.fetchPriority = 'low'; i.sizes = BUB; i.srcset = pic(src, BUB).match(/srcset="([^"]+)/)[1]; } }));
  document.readyState === 'complete' ? soon() : addEventListener('load', soon);
}
const hot = window.claude?.hot; hot?.snapshot?.(() => S); hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
