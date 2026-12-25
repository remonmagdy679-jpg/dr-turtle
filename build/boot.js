/* Runs inside the page, before anything is downloaded: picks the guest's language, writes the cover texts and asks for only that language. */
(() => {
  let s; try { s = JSON.parse(localStorage.getItem('drcorner-shop')).lang; } catch {}
  const n = (navigator.language || '').slice(0, 2), has = k => Object.hasOwn(HERO, k), L = has(s) ? s : has(n) ? n : 'en', H = HERO[L], D = document, h = location.hash, home = !h || h === '#home';
  PACK.lang = L; D.documentElement.lang = L;
  const add = (tag, o) => D.head.append(Object.assign(D.createElement(tag), o));
  if (FONT[L]) add('link', { rel: 'preload', as: 'font', type: 'font/woff2', crossOrigin: '', href: FONT[L] });
  for (const src of [PACK.d[L], APP]) add('script', { src, async: false });
  D.body.classList.toggle('at-home', home); if (!home) return void (D.getElementById('home').hidden = true);
  D.querySelectorAll('[data-w]').forEach(e => e.textContent = H.w[e.dataset.w]);
  D.querySelectorAll('[data-c]').forEach(e => e.textContent = H.c[e.dataset.c]);
  D.getElementById('lang').value = L;
  const say = D.getElementById('say'), m = matchMedia('(max-width:760px),(max-aspect-ratio:11/10)').matches;
  say.style.fontSize = Math.min(say.clientWidth / H.r, innerWidth * (m ? .15 : .074)) + 'px';
})();
