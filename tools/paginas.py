"""Genera una página HTML por sección (es/<ruta>/ y en/<ruta>/) y el sitemap.xml.

Para qué: la web es una sola página con secciones #…, y los buscadores solo ven la portada.
Cada página generada tiene su título, descripción, dirección propia y un extracto del texto;
al abrirla, la web completa se carga en esa sección (window.SEA_RUTA, window.SEA_LANG).

Uso (desde la carpeta de la web, con Playwright instalado):
    python3 tools/paginas.py
Volver a ejecutarlo después de cambiar textos. Las páginas no llevan el número de versión: al abrirse leen
index.html y cargan sus <script> (con la versión vigente). Así, al subir la versión solo cambian las páginas
cuyo texto ha cambiado.
"""
import functools, html, http.server, json, os, re, shutil, sys, threading, datetime
from playwright.sync_api import sync_playwright

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
os.chdir(RAIZ)
BASE = re.search(r'<link rel="canonical" href="([^"]+)"', open('index.html', encoding='utf-8').read()).group(1)
IDX = open('index.html', encoding='utf-8').read()
SCRIPTS = ('<script>(function(){var d=document;fetch("index.html",{cache:"no-cache"}).then(function(r){return r.text();}).then(function(t){'
           'var x=new DOMParser().parseFromString(t,"text/html"),c=x.querySelector(\'link[rel="stylesheet"]\'),l=d.querySelector(\'link[rel="stylesheet"]\');'
           'if(c&&l)l.setAttribute("href",c.getAttribute("href"));'
           'x.querySelectorAll("script[src]").forEach(function(s){var e=d.createElement("script");for(var i=0;i<s.attributes.length;i++)e.setAttribute(s.attributes[i].name,s.attributes[i].value);e.async=s.hasAttribute("async");d.body.appendChild(e);});});})();</script>')
CSS = re.search(r'<link rel="stylesheet" href="([^"]+)">', IDX).group(1).split('?')[0]
NOMBRE = {'es': 'Sociedad Española de Arcillas', 'en': 'Spanish Clay Society'}
MAPA = {'es': 'Secciones de la web', 'en': 'Sections of the website'}

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=RAIZ))
PUERTO = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

EXTRAE = r"""()=>{
 const m=document.querySelector('main'), out=[]; let n=0;
 for(const el of m.querySelectorAll('h1,h2,h3,p,li,dt,dd,figcaption')){
   if(el.closest('nav,button,dialog,.refs')) continue;
   if(el.tagName==='LI' && el.querySelector('p,li,h2,h3')) continue;
   const t=el.textContent.replace(/\s+/g,' ').trim(); if(!t) continue;
   out.push([el.tagName.toLowerCase(),t]); n+=t.length; if(n>9000) break; }
 const d=document.querySelector('meta[name="description"]');
 return {title:document.title, desc:d?d.content:'', items:out};
}"""

def rutas(pg):
    pg.goto(f'http://127.0.0.1:{PUERTO}/#inicio'); pg.wait_for_timeout(1500)
    enl = lambda: pg.evaluate("[...document.querySelectorAll('a[href^=\"#\"],[data-ir]')].map(a=>(a.getAttribute('href')||a.getAttribute('data-ir')).replace(/^#/,'').split('?')[0])")
    top = {h for h in enl() if h and '/' not in h}
    sub = set()
    for semilla in sorted(top):
        pg.evaluate("h=>location.hash=h", '#' + semilla); pg.wait_for_timeout(250)
        for h in enl():
            if not h: continue
            if '/' not in h: top.add(h)
            elif re.match(r'^(semblanza|biografia|historia|mineral|noticias|geologia)/[^/]+$|^cotidianas/[^/]+$', h): sub.add(h)
    ids = json.loads(pg.evaluate("JSON.stringify({m:(window.MINERALES||[]).map(x=>x.id),h:(window.HISTORIAS||[]).map(x=>x.id),n:(window.NOTICIAS||[]).map(x=>x.id).filter(Boolean),g:(window.GEOLOGIA||[]).map(x=>x.id)})"))
    sub |= {'mineral/' + i for i in ids['m']} | {'historia/' + i for i in ids['h']} | {'noticias/' + i for i in ids['n']} | {'geologia/' + i for i in ids['g']}
    top -= {'inicio', 'buscar', 'principal', 'contenido'}
    return sorted(top) + sorted(sub)

def cuerpo(items):
    h, lista = [], False
    for tag, t in items:
        if tag == 'li' and not lista: h.append('<ul>'); lista = True
        if tag != 'li' and lista: h.append('</ul>'); lista = False
        h.append(f'<{tag}>{html.escape(t)}</{tag}>')
    if lista: h.append('</ul>')
    return '\n'.join(h)

def main():
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1300, 'height': 900})
        lista = rutas(pg)
        datos = {}
        for lg in ('es', 'en'):
            pg.goto(f'http://127.0.0.1:{PUERTO}/?lang={lg}#inicio'); pg.wait_for_timeout(1200)
            vistos = set()
            for r in lista:
                pg.evaluate("h=>location.hash=h", '#' + r); pg.wait_for_timeout(300)
                d = pg.evaluate(EXTRAE)
                padre = r.split('/')[0]
                if ' | ' not in d['title']: continue   # ruta inexistente: la web muestra la portada
                # una sub-sección que no cambia la página (pestañas) no se publica aparte
                if '/' in r and (d['title'] == datos.get((lg, padre), {}).get('title') or d['title'] in vistos):
                    continue
                if lg == 'en' and ('es', r) not in datos: continue
                vistos.add(d['title']); datos[(lg, r)] = d
        b.close()
    validas = [r for r in lista if ('es', r) in datos and ('en', r) in datos]
    for lg in ('es', 'en'):
        if os.path.isdir(lg): shutil.rmtree(lg)
    for lg in ('es', 'en'):
        mapa = '\n'.join(f'<li><a href="{lg}/{r}/">{html.escape(datos[(lg, r)]["title"].split(" | ")[0])}</a></li>' for r in validas)
        for r in validas:
            d = datos[(lg, r)]; url = f'{BASE}{lg}/{r}/'; prof = '../' * (1 + r.count('/') + 1)
            t = html.escape(d['title']); ds = html.escape(d['desc'])
            pag = f'''<!DOCTYPE html>
<html lang="{lg}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<base href="{prof}">
<title>{t}</title>
<meta name="description" content="{ds}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="es" href="{BASE}es/{r}/">
<link rel="alternate" hreflang="en" href="{BASE}en/{r}/">
<link rel="alternate" hreflang="x-default" href="{BASE}es/{r}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{NOMBRE[lg]}">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{ds}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}1-FIJO/programa/vista-previa.jpg">
<meta property="og:locale" content="{'es_ES' if lg == 'es' else 'en_GB'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1c1d1f">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icono-192.png" type="image/png">
<link rel="apple-touch-icon" href="icono-192.png">
<link rel="stylesheet" href="{CSS}">
</head>
<body>
<header id="cabecera"></header>
<main id="contenido"><div class="envoltorio pagina-cuerpo">
{cuerpo(d["items"])}
<nav aria-label="{MAPA[lg]}"><h2>{MAPA[lg]}</h2><ul>
<li><a href="./">{NOMBRE[lg]}</a></li>
{mapa}
</ul></nav>
</div></main>
<footer id="pie"></footer>
<script>window.SEA_RUTA={json.dumps(r)};window.SEA_LANG="{lg}";</script>
{SCRIPTS}
</body>
</html>
'''
            os.makedirs(f'{lg}/{r}', exist_ok=True)
            open(f'{lg}/{r}/index.html', 'w', encoding='utf-8').write(pag)
    hoy = datetime.date.today().isoformat()
    sm = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          f'  <url><loc>{BASE}</loc><lastmod>{hoy}</lastmod><changefreq>monthly</changefreq></url>']
    for r in validas:
        alt = f'<xhtml:link rel="alternate" hreflang="es" href="{BASE}es/{r}/"/><xhtml:link rel="alternate" hreflang="en" href="{BASE}en/{r}/"/>'
        for lg in ('es', 'en'):
            sm.append(f'  <url><loc>{BASE}{lg}/{r}/</loc><lastmod>{hoy}</lastmod>{alt}</url>')
    sm.append('</urlset>')
    open('sitemap.xml', 'w', encoding='utf-8').write('\n'.join(sm) + '\n')
    print(len(validas), 'secciones;', 2 * len(validas), 'páginas; sitemap con', 1 + 2 * len(validas), 'direcciones')

main()
