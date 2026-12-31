/* Runs inside the page, before anything is downloaded: picks the guest's language, writes the cover texts and asks for only that language. */
(() => {
  let s; try { s = JSON.parse(localStorage.getItem('drcorner-shop')).lang; } catch {}
  const n = (navigator.language || '').slice(0, 2), has = k => Object.hasOwn(HERO, k), L = has(s) ? s : has(n) ? n : 'en', H = HERO[L], D = document, h = location.hash, home = !h || h === '#home';
  PACK.lang = L; D.documentElement.lang = L;
  const add = (tag, o) => D.head.append(Object.assign(D.createElement(tag), o));
  if (FONT[L]) add('link', { rel: 'preload', as: 'font', type: 'font/woff2', crossOrigin: '', href: FONT[L] });
  // A file asked for in the seconds of an update can come back as "not found", and the browser then remembers that. Up to three times: open the page again and ask for both files under a new address.
  const again = new URLSearchParams(location.search).get('r') || '', tries = +again[0] || 0; let late = 0;
  for (const src of [PACK.d[L], APP]) add('script', { src: again ? src + '?r=' + again : src, async: false, onerror() { if (tries < 3 && !late) late = setTimeout(() => location.replace('?r=' + (tries + 1) + Date.now() + location.hash), 1200 * (tries + 1)); } });
  D.body.classList.toggle('at-home', home); if (!home) return void (D.getElementById('home').hidden = true);
  D.querySelectorAll('[data-w]').forEach(e => e.textContent = H.w[e.dataset.w]);
  D.querySelectorAll('[data-c]').forEach(e => e.textContent = H.c[e.dataset.c]);
  D.getElementById('lang').value = L;
  const say = D.getElementById('say'), m = matchMedia('(max-width:760px),(max-aspect-ratio:11/10)').matches;
  say.style.fontSize = Math.min(say.clientWidth / H.r, innerWidth * (m ? .15 : .074)) + 'px';
})();
