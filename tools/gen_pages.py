#!/usr/bin/env python3
"""Maakt vertaalde bronpagina's uit de Engelse bron + segmentvertalingen.

  src/seg/<taal>/<engelse-bestandsnaam zonder .html>.txt  ->  src/pages/<taal>/<bestandsnaam in die taal>

Gebruik: python3 tools/gen_pages.py [taal ...]   (zonder argument: alle talen met een map in src/seg)
Na een wijziging in een Engelse pagina: python3 tools/seg.py extract src/pages/en/X.html en de segmentbestanden bijwerken.
"""
import os, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT)); sys.path.insert(0, str(ROOT / "tools"))
import build as B, seg

# Bronnen die ook in de taal van de lezer bestaan: (taal, bronpagina) -> {adres in de Engelse pagina: adres in die taal}
BRONLINKS = {("fr", "belgium"): {
    "https://www.wikifin.be/nl/de-meerwaardebelasting": "https://www.wikifin.be/fr/la-taxe-sur-les-plus-values",
    "https://fin.belgium.be/nl/particulieren/belastingaangifte/inkomsten/meerwaardebelasting": "https://fin.belgium.be/fr/particuliers/declaration-impot/revenus/taxe-plus-values",
    "https://www.test-aankoop.be/geld/belastingen/nieuws/cryptomunten": "https://www.test-achats.be/argent/impots/news/cryptomonnaies"}}

def main(langs):
    en2p = {p["en"]["file"]: p for p in B.PAGES if "en" in p}
    n = 0
    for lang in langs:
        for segf in sorted((ROOT / "src" / "seg" / lang).glob("*.txt")):
            p = en2p[segf.stem + ".html"]
            if lang not in p:
                sys.exit(f"{lang}: geen pagina '{p['key']}' in build.py")
            out = ROOT / "src" / "pages" / lang / p[lang]["file"]
            out.parent.mkdir(parents=True, exist_ok=True)
            doc = seg.apply(str(ROOT / "src" / "pages" / "en" / (segf.stem + ".html")), str(segf), lang)
            for oud, nieuw in BRONLINKS.get((lang, segf.stem), {}).items():
                assert oud in doc, (lang, segf.stem, oud)
                doc = doc.replace(oud, nieuw)
            out.write_text(doc, encoding="utf-8")
            n += 1
    print("gemaakt:", n, "pagina's")

if __name__ == "__main__":
    main(sys.argv[1:] or sorted(d.name for d in (ROOT / "src" / "seg").iterdir() if d.is_dir()))
