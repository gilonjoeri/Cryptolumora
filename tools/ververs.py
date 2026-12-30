#!/usr/bin/env python3
"""Laat de sitemap-datum van nieuws- en dagarchiefpagina's meebewegen met de dagupdate.

Leest het iso-veld uit docs/assets/daily-en.js en zet <lastmod> van de zes
nieuwspagina-URL's en de zes dagarchiefpagina-URL's in docs/sitemap.xml op
die datum. Zo ziet Google in de sitemap dat beide vandaag zijn bijgewerkt.
Alle andere URL's blijven ongemoeid. Wordt dagelijks gedraaid door de
dagupdate-routine, direct na het vervangen van de daily-*.js-bestanden en
het vooraan zetten van het nieuwe dagobject in de dagarchief-*.js-bestanden.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
NEWS_URLS = [
    "https://www.cryptolumora.com/news.html",
    "https://www.cryptolumora.com/nl/nieuws.html",
    "https://www.cryptolumora.com/fr/actualites.html",
    "https://www.cryptolumora.com/es/noticias.html",
    "https://www.cryptolumora.com/de/nachrichten.html",
    "https://www.cryptolumora.com/it/notizie.html",
    "https://www.cryptolumora.com/day-archive.html",
    "https://www.cryptolumora.com/nl/dagarchief.html",
    "https://www.cryptolumora.com/fr/archives-quotidiennes.html",
    "https://www.cryptolumora.com/es/archivo-diario.html",
    "https://www.cryptolumora.com/de/tagesarchiv.html",
    "https://www.cryptolumora.com/it/archivio-giornaliero.html",
]


def daily_iso():
    text = (ROOT / "docs/assets/daily-en.js").read_text(encoding="utf-8")
    m = re.search(r'\biso:\s*"(\d{4}-\d{2}-\d{2})"', text)
    return m.group(1) if m else None


def main():
    iso = daily_iso()
    if not iso:
        sys.exit("Geen iso-veld gevonden in docs/assets/daily-en.js")
    sm_path = ROOT / "docs/sitemap.xml"
    sm = sm_path.read_text(encoding="utf-8")
    changed = 0
    for url in NEWS_URLS:
        pattern = re.compile(r"(<loc>" + re.escape(url) + r"</loc><lastmod>)\d{4}-\d{2}-\d{2}(</lastmod>)")
        sm, n = pattern.subn(r"\g<1>" + iso + r"\g<2>", sm, count=1)
        changed += n
    if changed != len(NEWS_URLS):
        sys.exit(f"Slechts {changed} van {len(NEWS_URLS)} nieuws-/dagarchief-URL's gevonden in sitemap.xml")
    sm_path.write_text(sm, encoding="utf-8")
    print(f"sitemap.xml: lastmod van 6 nieuws- en 6 dagarchiefpagina's -> {iso}")


if __name__ == "__main__":
    main()
