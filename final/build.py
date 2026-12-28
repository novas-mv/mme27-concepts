#!/usr/bin/env python3
"""Builds the pages from src/. Run: python3 build.py
src/<page>.html: first line is the page title, the rest is the page body.
{{img:name|alt|sizes|class}} writes a responsive photo, {{clip:name|label|style|speed}} a silent video with a pause button (style and speed only when it sits in a scatter)."""
import re, html
from pathlib import Path
R = Path(__file__).parent
NAV = [('exhibit','Exhibit'),('exhibitors','Exhibitors'),('sponsor','Sponsor'),('programme','Programme'),('contact','Contact')]

def img(m):
    name, alt, sizes, cls = (m.group(1).split('|') + ['', '', ''])[:4]
    eager = 'fetchpriority="high"' if cls == 'first' else 'loading="lazy"'
    c = f' class="{cls}"' if cls and cls != 'first' else ''
    return (f'<img{c} src="media/{name}-800.webp" srcset="media/{name}-800.webp 800w, media/{name}-1200.webp 1200w, media/{name}-1600.webp 1600w" '
            f'sizes="{sizes or "100vw"}" width="1600" height="1067" alt="{html.escape(alt)}" {eager}>')

def clip(m):
    name, label, style, sp = (m.group(1).split('|') + ['', ''])[:4]
    cls = 'clip ph' if style else 'clip'
    at = f' style="{style}" data-sp="{sp}"' if style else ''
    return (f'<div class="{cls}"{at}><div class="ph"><video poster="media/{name}.jpg" width="720" height="1280" '
            f'muted loop playsinline preload="none" aria-label="{html.escape(label)}"><source media="(max-width:860px)" src="media/{name}-s.mp4" type="video/mp4"><source src="media/{name}.mp4" type="video/mp4"></video></div><button class="btn white small" type="button">Play video</button></div>')

def page(src):
    slug = src.stem
    title, body = src.read_text().split('\n', 1)
    body = re.sub(r'\{\{img:(.*?)\}\}', img, body)
    body = re.sub(r'\{\{clip:(.*?)\}\}', clip, body)
    for n in ('Central Park','Amin Avenue','kids evening'):  # names stay on one line
        body = re.sub(n + r'(?![^<]*>)', n.replace(' ', '&nbsp;'), body)
    cur = lambda s: ' aria-current="page"' if s == slug else ''
    links = ''.join(f'<a href="{s}.html"{cur(s)}>{t}</a>' for s, t in NAV)
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>{title}</title>
<link rel="icon" href="brand/logo.svg">
<link rel="preconnect" href="https://api.fontshare.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap">
<link rel="stylesheet" href="ds.css"><link rel="stylesheet" href="site.css">
</head>
<body>
<header class="bar"><a class="logo" href="index.html"{cur('index')}><img src="brand/logo.svg" width="112" height="52" alt="Maldives Marine Expo 2027, home"></a>
<nav id="nav" aria-label="Main">{links}</nav>
<div class="right"><a class="btn" href="book.html">Book a stall</a><button class="icon-btn line menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path class="bars" d="M1 4h20M1 11h20M1 18h20"/><path class="cross" d="m4 4 14 14M18 4 4 18"/></svg></button></div></header>
<main>
{body.strip()}
</main>
<footer class="foot">
<a class="big" href="tel:+9607701090">+960 770 1090</a>
<a class="big" href="mailto:info@marineexpo.mv">info@marineexpo.mv</a>
<div class="row"><span>MME27, <span class="nb">1–4 April 2027</span>, <span class="nb">Central Park, Hulhumalé.</span> <span class="nb">By MEDIUM Events.</span></span>
<span class="links"><a href="https://wa.me/9607701090">WhatsApp</a><a href="https://linktr.ee/marineexpo">Linktree</a>{links.replace(' aria-current="page"','')}</span></div>
</footer>
<script src="site.js"></script>
</body></html>
'''
for s in sorted((R/'src').glob('*.html')):
    (R/s.name).write_text(page(s)); print('built', s.name)
