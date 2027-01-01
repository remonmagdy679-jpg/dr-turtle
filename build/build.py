#!/usr/bin/env python3
"""Packs the shop into dist/, the folder that Cloudflare serves.
Run after every change to the source files:  python3 build/build.py
Needs: node, npx (esbuild), pip install pillow fonttools brotli playwright"""
import base64, hashlib, io, json, re, shutil, subprocess, sys, asyncio
from pathlib import Path
from PIL import Image
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.merge import Merger
import logging; logging.disable(logging.WARNING)

R = Path(__file__).resolve().parent.parent; D = R / 'dist'; B = R / 'build'; CACHE = B / '.cache'; CACHE.mkdir(exist_ok=True)
LANGS = 'en de it pl cs nl ru uk sv'.split()
sha = lambda b: hashlib.sha256(b).hexdigest()[:8]
if D.exists(): shutil.rmtree(D)
for d in ('a', 'i', 'f', 'img'): (D / d).mkdir(parents=True)
def put(folder, name, ext, data):
    data = data.encode() if isinstance(data, str) else data
    p = f'{folder}/{name}.{sha(data)}.{ext}'; (D / p).write_bytes(data); return p
def mini(code, loader):
    r = subprocess.run(['npx', '-y', 'esbuild@0.28.2', f'--loader={loader}', '--minify', '--target=es2022' if loader == 'js' else '--target=safari14,chrome90,firefox90', '--charset=utf8'], input=code.encode(), capture_output=True, cwd=B)
    if r.returncode: sys.exit(r.stderr.decode())
    return r.stdout.decode().strip()

data = json.loads(subprocess.run(['node', 'build/data.mjs'], cwd=R, capture_output=True, check=True).stdout)

# ---- pictures: every product photo in four widths, the cover in modern formats
def cached(src, tag, make):
    f = CACHE / f'{sha(src.read_bytes())}-{tag}'
    if not f.exists(): f.write_bytes(make())
    return f.read_bytes()
def enc(src, w, fmt, q):
    def make():
        im = Image.open(src).convert('RGB'); 
        if w < im.width: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        o = io.BytesIO(); im.save(o, fmt, quality=q, **({'method': 6} if fmt == 'WEBP' else {'speed': 3})); return o.getvalue()
    return cached(src, f'{w}-{q}.{fmt.lower()}', make)
names = {}
def photo(rel, widths, q=80):
    src = R / rel; b = f'i/{src.stem}.{sha(src.read_bytes())}'; names[rel] = b
    for w in widths: (D / f'{b}-{w}.webp').write_bytes(enc(src, w, 'WEBP', q))
    return b
for p in data['photos']: photo(p, (160, 320, 640, 900))
tree = [photo('img/miswak-tree.jpg', (800, 1500), 76), photo('img/miswak-tree-m.jpg', (800, 1500), 76)]
def cover(rel, widths):
    src = R / rel; h = sha(src.read_bytes()); out = {}
    for ext, fmt, q in (('avif', 'AVIF', 58), ('webp', 'WEBP', 80)):
        s = []
        for w in widths:
            raw = src.read_bytes() if ext == 'webp' and w == widths[-1] else enc(src, w, fmt, q)
            n = f'i/{src.stem}.{h}-{w}.{ext}'; (D / n).write_bytes(raw); s.append(f'{n} {w}w')
        out[ext] = ', '.join(s)
    return out
wide, tall = cover('img/you.webp', (1280, 1800, 2492)), cover('img/you-m.webp', (780, 1100, 1400))
def dot(rel):  # a blurred thumbnail inside the page, so the cover is never empty
    im = Image.open(R / rel).convert('RGB'); im = im.resize((24, round(24 * im.height / im.width)), Image.LANCZOS); o = io.BytesIO(); im.save(o, 'WEBP', quality=40, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(o.getvalue()).decode()
im = Image.open(R / 'img/you.webp').convert('RGB'); h = round(im.width * 630 / 1200); y = 0
im.crop((0, y, im.width, min(im.height, y + h))).resize((1200, 630 if h <= im.height else round(1200 * im.height / im.width)), Image.LANCZOS).save(D / 'img/og.jpg', quality=82, optimize=True, progressive=True)
shutil.copy(R / 'img/you.webp', D / 'img/you.webp')

# ---- fonts: same design, only the letters and weights the shop uses
allchars = {ord(c) for f in ('index.html', 'app.js', 'data.js', 'sell.js', 'lang.js', *[f't-{l}.js' for l in LANGS[1:]]) for c in (R / f).read_text()}
KEEP = {'latin': set(range(0x20, 0x7f)) | {ord(c) for c in 'ÄÖÜäöüßÀÁÂÅÇÈÉÊËÌÍÎÏÑÒÓÔÙÚÛÝàáâãåçèéêëìíîïñòóôõøùúûýæœŒ\u00a0¡¿«»©®°±²³·×÷½¼€£‐‑–—‘’“”„‚…•™−'},
        'latin-ext': {ord(c) for c in 'ĄĆĘŁŃŚŹŻąćęłńśźżČĎĚŇŘŠŤŮŽčďěňřšťůž'},
        'cyrillic': set(range(0x410, 0x450)) | {ord(c) for c in 'ЁёЄєІіЇїҐґ\u0301№'}}
css = (R / 'style.css').read_text()
def cut(name, uni, axes):
    f = TTFont(R / f'fonts/commissioner-{name}-full-normal.woff2'); o = subset.Options(); o.hinting = False; o.notdef_outline = True; o.name_IDs = [1, 2]
    s = subset.Subsetter(o); s.populate(unicodes=uni); s.subset(f); return instancer.instantiateVariableFont(f, axes)
def woff(f): f.flavor = 'woff2'; o = io.BytesIO(); f.save(o); return o.getvalue()
rng = lambda u: ','.join(f'U+{a:04X}' + (f'-{b:04X}' if b > a else '') for a, b in spans(sorted(u)))
def spans(u):
    a = b = u[0]
    for c in u[1:]:
        if c == b + 1: b = c
        else: yield a, b; a = b = c
    yield a, b
faces, files, have = [], {}, set()
for n in ('cyrillic', 'latin-ext', 'latin'):
    cm = set(TTFont(R / f'fonts/commissioner-{n}-full-normal.woff2').getBestCmap()); u = (KEEP[n] | (allchars if n != 'latin' else {c for c in allchars if c < 0x100 or c >= 0x2000})) & cm
    if n == 'latin-ext': u = (KEEP[n] | {c for c in allchars if 0x100 <= c < 0x250}) & cm
    if n == 'cyrillic': u = (KEEP[n] | {c for c in allchars if 0x400 <= c < 0x530}) & cm
    u -= have; have |= u
    files[n] = put('f', n, 'woff2', woff(cut(n, u, {'slnt': 0, 'wght': (400, 700), 'VOLM': (0, 70)})))
    faces.append(f'@font-face{{font-family:Com;font-weight:400 700;font-display:swap;src:url({files[n]}) format("woff2");unicode-range:{rng(u)}}}')
miss = {chr(c) for c in allchars if c > 0x20 and c not in have and not 0x600 <= c < 0x700}
print('letters without a font file (shown in Arial):', ''.join(sorted(miss)) or 'none')
# the language names in the picker have a tiny file of their own, so English guests do not download Russian letters
pick = []
for n in ('latin', 'latin-ext', 'cyrillic'):
    u = {ord(c) for c in 'EnglishDeutschItalianoPolskiČeštinaNederlandsУкраїнськаРусскийSvenska'} & KEEP[n]
    f = cut(n, u, {'slnt': 0, 'wght': 550, 'FLAR': 0, 'VOLM': 0}); f.flavor = None; p = CACHE / f'pick-{n}.ttf'
    for t in ('GSUB', 'GPOS', 'GDEF', 'STAT', 'avar', 'MVAR', 'HVAR'):
        if t in f: del f[t]
    f.save(p); pick.append(str(p))
files['pick'] = put('f', 'pick', 'woff2', woff(Merger().merge(pick)))
faces.append(f'@font-face{{font-family:Pick;font-weight:400 700;font-display:swap;src:url({files["pick"]}) format("woff2")}}')
# Arial, stretched to the same width, stands in for the split second before the font lands
faces.append('@font-face{font-family:Wait;src:local("Arial"),local("Roboto"),local("Helvetica");size-adjust:%s%%;ascent-override:%s%%;descent-override:%s%%;line-gap-override:0%%}')
def wait():
    from PIL import ImageFont
    f = TTFont(R / 'fonts/commissioner-latin-full-normal.woff2'); f = instancer.instantiateVariableFont(f, {'slnt': 0, 'wght': 400, 'FLAR': 0, 'VOLM': 0}); u = f['head'].unitsPerEm; cm, hm = f.getBestCmap(), f['hmtx']
    arial = dict(zip(' abcdefghijklmnopqrstuvwxyz', [278, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500]))
    t = 'clear prices honest advice and no pressure tell us what your skin hair or teeth need and we show two products'
    k = sum(hm[cm[ord(c)]][0] for c in t) / u / (sum(arial[c] for c in t) / 1000); h = f['hhea']
    return round(k * 100, 1), round(h.ascent / u / k * 100, 1), round(-h.descent / u / k * 100, 1)
faces[-1] %= wait()

# ---- styles
css = re.sub(r'@font-face\{[^}]*\}\n?', '', css).replace('Com,Arial,sans-serif', 'Com,Wait,Arial,sans-serif')
css += '\n#lang{font-family:Pick,Com,Wait,Arial,sans-serif}.stage picture{display:block;width:100%%;height:100%%;background:url(%s) center/cover}@media(max-width:760px),(max-aspect-ratio:11/10){.stage picture{background-image:url(%s)}}' % (dot('img/you.webp'), dot('img/you-m.webp'))
css = mini('\n'.join(faces) + css, 'css')

# ---- scripts: one light catalogue, and per language the short texts (d) and the full product texts (x)
def names_in(o):
    if isinstance(o, dict): return {k: names_in(v) for k, v in o.items()}
    if isinstance(o, list): return [names_in(v) for v in o]
    return names.get(o, o) if isinstance(o, str) else o
base = names_in(data['base']); J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
app = ''.join(f'const {k}={J(v)};\n' for k, v in base.items()) + f"const POINTS={data['points']};\nconst W={{}},T={{}},KINDS={{}},VT={{}},MW={{}},TR={{}};\nconst ptOf={data['ptOf']};\n" \
    + 'const BASE={W,T,KINDS,VT,MW,C:Object.fromEntries(CATS.map(c=>[c.id,c])),P:Object.fromEntries(PRODUCTS.map(p=>[p.id,p]))};\n' + (R / 'app.js').read_text()
PACK = {'d': {}, 'x': {}, 'tree': tree}
for l in LANGS:
    PACK['d'][l] = put('a', f'd-{l}', 'js', 'PACK.data=' + J(data['d'][l]))
    PACK['x'][l] = put('a', f'x-{l}', 'js', f'PACK.longLang="{l}";PACK.long=' + J(data['x'][l]))
APP = put('a', 'app', 'js', mini(app, 'js'))

# ---- the width of the big headline per language, measured once here
async def measure():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(); g = await b.new_page(viewport={'width': 1280, 'height': 800}); out = {}
        await g.goto((R / 'index.html').as_uri()); await g.evaluate('document.fonts.ready'); await g.wait_for_timeout(600)
        for l in LANGS:
            out[l] = await g.evaluate("""async ([a, b]) => { const h = document.querySelector('#say'); h.children[0].textContent = a; h.children[1].textContent = b; h.style.fontSize = '100px'; await document.fonts.ready; await new Promise(r => setTimeout(r, 250)); return Math.max(...[...h.children].map(e => e.getBoundingClientRect().width)) / 100 }""", [data['hero'][l]['w']['yes1'], data['hero'][l]['w']['no1']])
        await b.close(); return out
ratio = asyncio.run(measure())
hero = {l: {**data['hero'][l], 'r': round(ratio[l], 3)} for l in LANGS}
FONT = {l: files['cyrillic'] for l in ('ru', 'uk')} | {l: files['latin-ext'] for l in ('pl', 'cs')}
boot = mini(f'const PACK={J(PACK)},HERO={J(hero)},FONT={J(FONT)},APP="{APP}";\n' + (B / 'boot.js').read_text(), 'js')
guard = mini((R / 'guard.js').read_text(), 'js')

# ---- the page
html = (R / 'index.html').read_text()
def sub(a, b):
    global html
    assert html.count(a) == 1, (html.count(a), a[:80]); html = html.replace(a, b)
for f in re.findall(r'src="(img/shelf-[a-z]+\.webp)"', html):
    b = (R / f).read_bytes(); w, h = Image.open(R / f).size; sub(f'src="{f}"', f'src="{put("i", Path(f).stem, "webp", b)}" width="{w}" height="{h}" decoding="async"')
m = '(max-width:760px),(max-aspect-ratio:11/10)'
old = re.search(r'<picture>.*?</picture>', html).group(0)
sub(old, f'<picture><source media="{m}" type="image/avif" srcset="{tall["avif"]}" sizes="100vw"><source media="{m}" srcset="{tall["webp"]}" sizes="100vw"><source type="image/avif" srcset="{wide["avif"]}" sizes="max(100vw,190vh)"><source srcset="{wide["webp"]}" sizes="max(100vw,190vh)"><img src="img/you.webp" alt="" fetchpriority="high"></picture>')
sub('<script src="guard.js"></script>', f'<script>{guard}</script>')
sub('<link rel="stylesheet" href="style.css">', f'<link rel="preload" as="font" type="font/woff2" crossorigin href="{files["latin"]}"><link rel="preload" as="script" href="{APP}"><style>{css}</style>')
sub('https://drcorner.site/img/you.webp', 'https://drcorner.site/img/og.jpg')
sub('  <section class="sec story"', f'  <script>{boot}</script>\n  <section class="sec story"')
sub('<script src="data.js"></script><script src="sell.js"></script><script src="lang.js"></script><script src="app.js"></script>', '')
h64 = lambda s: "'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'"
csp = lambda s: s.replace("script-src 'self'", f"script-src 'self' {h64(guard)} {h64(boot)}").replace("style-src 'self'", f"style-src 'self' {h64(css)}")
html = csp(html); (D / 'index.html').write_text(html)
head = csp((R / '_headers').read_text().rstrip()); assert head.count('sha256-') == 3 and html.count('sha256-') == 3
(D / '_headers').write_text(head + ''.join(f'\n/{x}/*\n  Cache-Control: public, max-age=31536000, immutable' for x in 'aif') + '\n')
for f in ('favicon.svg', 'apple-touch-icon.png', 'LICENSE'): shutil.copy(R / f, D / f)
import gzip
z = lambda p: round(len(gzip.compress((D / p).read_bytes(), 9)) / 1024, 1)
print('page', z('index.html'), 'app', z(APP), 'd', {l: z(PACK['d'][l]) for l in LANGS}, 'x', {l: z(PACK['x'][l]) for l in LANGS})
print('fonts', {n: round((D / p).stat().st_size / 1024, 1) for n, p in files.items()}, 'ratio', ratio)
print('cover', {p.name: round(p.stat().st_size / 1024) for p in sorted((D / 'i').glob('you*'))})
print(len([p for p in D.rglob('*') if p.is_file()]), 'files', round(sum(p.stat().st_size for p in D.rglob('*') if p.is_file()) / 1e6, 1), 'MB')
