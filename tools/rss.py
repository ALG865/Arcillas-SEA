"""Genera 2-ACTUALIZABLE/noticias.xml (canal RSS) a partir de 2-ACTUALIZABLE/noticias.js.
Uso: python3 tools/rss.py   (ejecutar cada vez que se cambie noticias.js)
El servidor hace lo mismo cada noche (actualizar.php), así que en el servidor se regenera solo."""
import json, os, re, unicodedata
from datetime import datetime, timezone
from email.utils import format_datetime
from xml.sax.saxutils import escape

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
js = open(os.path.join(RAIZ, "2-ACTUALIZABLE", "noticias.js"), encoding="utf-8").read()
N = json.loads(js[js.index("[", js.index("window.NOTICIAS")):js.rindex("]") + 1])
html = open(os.path.join(RAIZ, "index.html"), encoding="utf-8").read()
BASE = re.search(r'<link rel="canonical" href="([^"]+)"', html).group(1)
if not BASE.endswith("/"): BASE += "/"

def id_noticia(n):  # igual que idNoticia() de app.js
    if n.get("id"): return n["id"]
    t = unicodedata.normalize("NFD", str(n["es"]["n"]))
    t = re.sub(r"[̀-ͯ]", "", t).lower()
    t = re.sub(r"[^a-z0-9]+", "-", t).strip("-")[:50]
    return n["fecha"] + "-" + t

N = sorted(N, key=lambda n: n.get("fecha", ""), reverse=True)[:20]
items = []
for n in N:
    enlace = BASE + "#noticias/" + id_noticia(n)
    d = datetime.strptime(n["fecha"], "%Y-%m-%d").replace(hour=9, tzinfo=timezone.utc)
    items.append("<item><title>%s</title><link>%s</link><guid isPermaLink=\"true\">%s</guid><pubDate>%s</pubDate><description>%s</description></item>" % (
        escape(n["es"]["n"]), escape(enlace), escape(enlace), format_datetime(d), escape(n["es"].get("t", ""))))
xml = ('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>'
       '<title>Sociedad Española de Arcillas: noticias y convocatorias</title><link>%s</link>'
       '<atom:link href="%s2-ACTUALIZABLE/noticias.xml" rel="self" type="application/rss+xml"/>'
       '<description>Noticias, convocatorias y eventos de la Sociedad Española de Arcillas (SEA).</description>'
       '<language>es</language>%s</channel></rss>\n') % (escape(BASE), escape(BASE), "".join(items))
open(os.path.join(RAIZ, "2-ACTUALIZABLE", "noticias.xml"), "w", encoding="utf-8").write(xml)
print(len(items), "noticias en noticias.xml")
