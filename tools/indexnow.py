#!/usr/bin/env python3
"""Meldt gewijzigde URL's aan bij IndexNow (Bing en andere deelnemende zoekmachines).

IndexNow is een open protocol: in plaats van te wachten tot een zoekmachine de
site opnieuw bezoekt, geven wij zelf een seintje dat een pagina nieuw of
gewijzigd is. De zoekmachine deelt dat seintje met de andere deelnemers.
Google doet niet mee aan IndexNow.

Bewijs van eigenaarschap: het publieke sleutelbestand docs/<sleutel>.txt in de
root van de site, met alleen de sleutel als inhoud. De sleutel is geen geheim;
hij hoort openbaar te zijn. De sleutel staat ook als INDEXNOW_KEY in build.py,
zodat het bestand elke herbouw overleeft.

Gebruik:
  python3 tools/indexnow.py                 # standaard: zes nieuws- en zes dagarchiefpagina's + sitemap
  python3 tools/indexnow.py URL [URL ...]   # opgegeven URL's (alleen www.cryptolumora.com)
  python3 tools/indexnow.py --sitemap       # alle URL's uit docs/sitemap.xml
  python3 tools/indexnow.py --droog         # toon alleen wat er verstuurd zou worden

Statuscodes van IndexNow: 200 = ontvangen, 202 = ontvangen (sleutelcontrole
loopt nog, normaal bij de eerste melding), 400 = formaatfout, 403 = sleutel
niet gevonden of klopt niet, 422 = URL hoort niet bij de host of sleutelformaat
fout, 429 = te veel meldingen, even wachten.

Het script breekt nooit een routine: bij een netwerkfout of een afwijzing print
het een waarschuwing en eindigt het toch met exitcode 0. Alleen bij verkeerd
gebruik (bv. een URL van een ander domein) eindigt het met exitcode 2.
"""
import json
import pathlib
import re
import sys
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOST = "www.cryptolumora.com"
SITE = f"https://{HOST}/"
ENDPOINT = "https://api.indexnow.org/indexnow"
MAX_URLS = 10000  # grens van het protocol per melding

STANDAARD = [
    SITE + "news.html",
    SITE + "nl/nieuws.html",
    SITE + "fr/actualites.html",
    SITE + "es/noticias.html",
    SITE + "de/nachrichten.html",
    SITE + "it/notizie.html",
    SITE + "day-archive.html",
    SITE + "nl/dagarchief.html",
    SITE + "fr/archives-quotidiennes.html",
    SITE + "es/archivo-diario.html",
    SITE + "de/tagesarchiv.html",
    SITE + "it/archivio-giornaliero.html",
    SITE + "sitemap.xml",
]


def lees_sleutel():
    """Haal de sleutel uit build.py (INDEXNOW_KEY) en controleer het sleutelbestand."""
    m = re.search(r'INDEXNOW_KEY\s*=\s*"([A-Za-z0-9-]{8,128})"',
                  (ROOT / "build.py").read_text(encoding="utf-8"))
    if not m:
        raise SystemExit("INDEXNOW_KEY niet gevonden in build.py")
    key = m.group(1)
    bestand = ROOT / "docs" / f"{key}.txt"
    if not bestand.exists() or bestand.read_text(encoding="utf-8").strip() != key:
        print(f"waarschuwing: {bestand} ontbreekt of klopt niet; "
              "draai eerst python3 build.py", file=sys.stderr)
    return key


def sitemap_urls():
    tekst = (ROOT / "docs" / "sitemap.xml").read_text(encoding="utf-8")
    return re.findall(r"<loc>([^<]+)</loc>", tekst)


def meld(urls, droog=False):
    key = lees_sleutel()
    fout = [u for u in urls if not u.startswith(SITE)]
    if fout:
        print("alleen URL's van " + SITE + " kunnen gemeld worden, niet: "
              + ", ".join(fout), file=sys.stderr)
        return 2
    if len(urls) > MAX_URLS:
        print(f"te veel URL's ({len(urls)}), maximum is {MAX_URLS}", file=sys.stderr)
        return 2
    payload = {
        "host": HOST,
        "key": key,
        "keyLocation": f"{SITE}{key}.txt",
        "urlList": urls,
    }
    if droog:
        print("droogloop, niets verstuurd. Melding zou zijn:")
        print(json.dumps(payload, indent=2))
        return 0
    verzoek = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(verzoek, timeout=30) as antwoord:
            status, tekst = antwoord.status, antwoord.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        status, tekst = e.code, e.read().decode("utf-8", "replace")
    except Exception as e:  # netwerkfout e.d.: routine niet breken
        print(f"waarschuwing: IndexNow-melding mislukt ({e}); "
              "de site zelf is wel bijgewerkt", file=sys.stderr)
        return 0
    uitleg = {
        200: "ontvangen",
        202: "ontvangen, sleutelcontrole loopt nog (normaal bij de eerste melding)",
        400: "formaatfout in de melding",
        403: "sleutel niet gevonden of klopt niet (staat het sleutelbestand live?)",
        422: "URL hoort niet bij de host of sleutelformaat fout",
        429: "te veel meldingen, even wachten",
    }.get(status, "onbekende status")
    print(f"IndexNow: {len(urls)} URL('s) gemeld, status {status} ({uitleg})"
          + (f" - {tekst.strip()}" if tekst.strip() else ""))
    if status not in (200, 202):
        print("waarschuwing: melding niet aanvaard; zie status hierboven. "
              "De site zelf is wel bijgewerkt.", file=sys.stderr)
    return 0


def main(argv):
    droog = "--droog" in argv
    args = [a for a in argv if a != "--droog"]
    if args == ["--sitemap"]:
        urls = sitemap_urls()
    elif args:
        urls = args
    else:
        urls = STANDAARD
    return meld(urls, droog=droog)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
