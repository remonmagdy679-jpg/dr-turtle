/* Reads the shop's source files and hands build.py one object: the light catalogue, and per language the short and the long texts. */
import fs from 'node:fs'; import vm from 'node:vm';
const L = 'en de it pl cs nl ru uk sv'.split(' '), c = vm.createContext({});
const read = f => fs.readFileSync(f, 'utf8');
const X = vm.runInContext(['data.js', 'sell.js', 'lang.js', ...L.slice(1).map(l => `t-${l}.js`)].map(read).join('\n') + ';({SHOP,CATS,PRODUCTS,VIDEOS,W,Q,PAIR,POINTS,KINDS,TR,T,MW,VT,ptOf:String(ptOf)})', c);
const sold = X.PRODUCTS.filter(p => p.long), cats = X.CATS.filter(k => sold.some(p => p.cats.includes(k.id)));
L.forEach((l, i) => { /* the same merge that app.js does with a t-file */
  const { ui, ...P } = X.TR[l] || {};
  for (const p of sold) { const x = P[p.id]; if (!x) continue; for (const k of ['d', 'k']) if (x[k] && !p[k][i]) p[k][i] = x[k]; if (x.long) p.long[l] = x.long; }
  if (ui) { for (const k in ui.t) if (X.T[k]) X.T[k][i] = ui.t[k]; for (const k of X.CATS) k.n[i] = ui.c[k.id]; }
});
const pick = (o, i) => Object.fromEntries(Object.entries(o).map(([k, a]) => [k, { [i]: a[i] || a[0] }]));
const photos = new Set(sold.flatMap(p => p.photos));
const base = { SHOP: X.SHOP, LANGS: L, Q: X.Q, PAIR: X.PAIR, VIDEOS: X.VIDEOS, CATS: cats.map(k => ({ id: k.id, n: {} })),
  PRODUCTS: sold.map(({ d, k, h, long, ...p }) => ({ ...p, d: {}, k: {}, long: { en: { det: { area: long.en.det.area } } } })) };
const points = '[' + X.POINTS.map(a => '[' + a.map(v => typeof v === 'function' || Object.prototype.toString.call(v) === '[object RegExp]' ? String(v) : JSON.stringify(v)).join(',') + ']').join(',') + ']';
const O = X.SHOP.offer || { pay: 0, cut: 0 }, eur = (l, v) => new Intl.NumberFormat(l === 'en' ? 'en-GB' : l, { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(v);
const d = {}, x = {}, hero = {};
L.forEach((l, i) => {
  d[l] = { W: pick(X.W, i), T: pick(X.T, i), KINDS: pick(X.KINDS, i), VT: pick(X.VT, i), MW: { [l]: X.MW[l] || X.MW.en }, C: Object.fromEntries(cats.map(k => [k.id, { n: { [i]: k.n[i] || k.n[0] } }])), P: Object.fromEntries(sold.map(p => [p.id, { d: { [i]: p.d[i] || p.d[0] }, k: { [i]: p.k[i] || p.k[0] } }])) };
  x[l] = Object.fromEntries(sold.map(p => [p.id, p.long[l] || p.long.en]));
  hero[l] = { w: Object.fromEntries(['yes1', 'no1', 'say', 'help', 'jl', 'of1', 'of2', 'oft'].map(k => [k, (X.W[k][i] || X.W[k][0]).replace('{m}', eur(l, O.pay)).replace('{a}', eur(l, O.pay / (1 - O.cut)))])), c: Object.fromEntries(cats.map(k => [k.id, k.n[i] || k.n[0]])) };
});
console.log(JSON.stringify({ base, points, ptOf: X.ptOf, d, x, hero, photos: [...photos] }));
