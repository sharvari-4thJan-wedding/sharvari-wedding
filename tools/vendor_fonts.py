#!/usr/bin/env python3
"""Download original Google web fonts and their licenses into the deployment copy."""
from pathlib import Path
import argparse, re, urllib.request, urllib.parse

p=argparse.ArgumentParser(); p.add_argument('site',nargs='?',default='.'); args=p.parse_args()
root=Path(args.site).resolve(); fontdir=root/'assets/fonts'; fontdir.mkdir(parents=True,exist_ok=True)
css_url='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&family=Jost:wght@400;500&display=swap'
ua='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':ua}),timeout=45) as r: return r.read()
css=fetch(css_url).decode(); assert '@font-face' in css, 'Google Fonts returned no font definitions'
seen={}
def localize(m):
    url=m.group(1).strip('"\'')
    if url not in seen:
        name=Path(urllib.parse.urlsplit(url).path).name
        if not name.endswith(('.woff2','.woff','.ttf')): raise ValueError(f'Unexpected font URL: {url}')
        filename=f'{len(seen)+1:02d}-{name}'
        data=fetch(url); assert data[:4] in (b'wOF2',b'wOFF',b'\x00\x01\x00\x00'), 'Invalid font payload'
        (fontdir/filename).write_bytes(data); seen[url]=filename
    return 'url("'+seen[url]+'")'
css=re.sub(r'url\((https?://[^)]+|["\']https?://[^)]+)\)',localize,css)
assert seen and 'https://' not in css, 'Font CSS still has remote assets'
(fontdir/'fonts.css').write_text(css,encoding='utf-8')
for family in ('cormorantgaramond','greatvibes','jost'):
    license_url=f'https://raw.githubusercontent.com/google/fonts/main/ofl/{family}/OFL.txt'
    (fontdir/f'{family}-OFL.txt').write_bytes(fetch(license_url))
index=root/'index.html'; h=index.read_text(encoding='utf-8')
h=re.sub(r'<link[^>]+href="https://fonts\.(?:googleapis|gstatic)\.com[^\"]*"[^>]*>\s*','',h)
if './assets/fonts/fonts.css' not in h: h=h.replace('<link rel="stylesheet" href="./style.css">','<link rel="stylesheet" href="./assets/fonts/fonts.css">\n<link rel="stylesheet" href="./style.css">')
index.write_text(h,encoding='utf-8'); print(f'Localized {len(seen)} font files in {fontdir}')
