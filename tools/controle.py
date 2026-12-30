#!/usr/bin/env python3
"""Controleert de gebouwde site voor je ze publiceert. Gebruik: python3 tools/controle.py

Kijkt naar: interne links en ankers, ontbrekende bestanden, lege pagina's, dubbele id's, titels,
vertalingen, bronnen per bericht, gelijke structuur van de nieuwsbestanden in alle talen, en of de
rekenregels van de belastingvergelijker in Python en JavaScript hetzelfde zijn. Stopt met code 1 bij een fout.
"""
import collections
import html
import json
import pathlib
import re
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path[:0] = [str(ROOT), str(ROOT / "tools")]
import render as R
import vergelijk as V

DOCS = ROOT / "docs"
fouten, opmerkingen = [], []
pages = {p.relative_to(DOCS).as_posix(): p.read_text(encoding="utf-8") for p in DOCS.rglob("*.html")}
ids = {k: re.findall(r'\bid="([^"]+)"', v) for k, v in pages.items()}

titels = collections.defaultdict(list)
for naam, doc in pages.items():
    if naam == "404.html":
        continue
    for i, n in collections.Counter(ids[naam]).items():
        if n > 1:
            fouten.append(f"{naam}: id '{i}' komt {n} keer voor")
    for attr, doel in re.findall(r'\b(href|src)="([^"]*)"', doc):
        if re.match(r"[a-z]+:|//", doel):
            continue
        pad, _, anker = html.unescape(doel).partition("#")
        pad = pad.split("?")[0]
        f = (DOCS / naam).parent / pad if pad else DOCS / naam
        if f.is_dir():
            f = f / "index.html"
        if not f.exists():
            fouten.append(f"{naam}: {attr} naar onbestaand bestand {doel}")
        elif anker and f.suffix == ".html" and anker not in ids[f.resolve().relative_to(DOCS).as_posix()]:
            fouten.append(f"{naam}: anker #{anker} bestaat niet in {pad or naam}")
    main = re.search(r'<main id="main">(.*?)</main>', doc, re.S).group(1)
    tekst = re.sub(r"\s+", " ", html.unescape(re.sub(r"<(script|style|svg)\b.*?</\1>|<[^>]+>", " ", main, flags=re.S)))
    if len(tekst.split()) < 200:
        opmerkingen.append(f"{naam}: weinig tekst ({len(tekst.split())} woorden)")
    if len(re.findall(r"<h1\b", main)) != 1:
        fouten.append(f"{naam}: moet precies één h1 hebben")
    if re.search(r"\{\{|undefined|\bNaN\b|eigen domein", main):
        fouten.append(f"{naam}: overgebleven sjabloontekst")
    titels[re.search(r"<title>(.*?)</title>", doc).group(1)].append(naam)
    for blok in re.findall(r'<script type="application/ld\+json">(.*?)</script>', doc):
        json.loads(blok)
for t, waar in titels.items():
    if len(waar) > 1:
        fouten.append(f"zelfde titel '{t}' op {waar}")

# Nieuws: elke taal dezelfde berichten met dezelfde bronnen
en_per = {}
for soort in ("news", "daily", "dagarchief", "archive"):
    for l in R.LANGS:
        d = R.data(soort, l)
        items = (d["items"] if soort == "daily" else [i for x in (d["maanden"] if soort == "archive" else d) for i in x["items"]])
        vorm = sorted((i["cat"], i.get("land") or "", tuple(b["url"] for b in i["bronnen"])) for i in items)
        if l == "en":
            en_per[soort] = vorm
        elif vorm != en_per[soort]:
            fouten.append(f"{soort}-{l}.js: berichten, landen of bronnen verschillen van {soort}-en.js")
        for i in items:
            if not i["bronnen"]:
                fouten.append(f"{soort}-{l}.js: geen bron bij '{i['titel']}'")
if R.data("daily", "en")["iso"] != R.days("en")[0]["iso"]:
    fouten.append("dagupdate staat nog niet in het dagarchief")

# Rekenregels gelijk in Python en JavaScript
if shutil.which("node"):
    gevallen = [(0, 0, False, 30), (999, 10, False, 42), (1000, 0, False, 42), (15000, 30000, False, 30), (15000, 30000, True, 30), (400000, 900000, False, 45), (500, 200000, True, 14)]
    js = (DOCS / "assets/vergelijk.js").read_text(encoding="utf-8")
    kern = js[js.index("const GBP"):js.index("const num")] + js[js.index("CB.vergelijk"):js.index("const eur")]
    code = f"const CB={{}};{kern};console.log(JSON.stringify({json.dumps(gevallen)}.map(a=>CB.vergelijk(...a))))"
    uit = json.loads(subprocess.run(["node", "-e", code], capture_output=True, text=True, check=True).stdout)
    for g, u in zip(gevallen, uit):
        p = V.bereken(*g)
        if any(abs(p[k] - u[k]) > 0.005 for k in p):
            fouten.append(f"vergelijker: Python en JavaScript verschillen bij {g}")
else:
    opmerkingen.append("node niet gevonden: rekenregels van de vergelijker niet gecontroleerd")

for o in opmerkingen:
    print("let op:", o)
for f in fouten:
    print("FOUT:", f)
print(f"{len(pages)} pagina's gecontroleerd, {len(fouten)} fouten, {len(opmerkingen)} opmerkingen")
sys.exit(1 if fouten else 0)
