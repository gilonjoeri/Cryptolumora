#!/usr/bin/env python3
"""Werkt de hele site bij na een wijziging van de nieuwsdata. Draai dit na ELKE dagupdate en ELK weekoverzicht.

Gebruik: python3 tools/ververs.py

Wat het doet:
  1. bouwt alle pagina's opnieuw, zodat het nieuwe bericht als gewone tekst in de HTML staat
     en een nieuwe week meteen haar eigen pagina en een plaats in de sitemap krijgt;
  2. controleert de site (tools/controle.py) en stopt met code 1 als er iets niet klopt;
  3. zet alle gewijzigde bestanden klaar voor de volgende commit (git add).

Daarna: git commit en git push, zoals altijd. Vroeger paste dit script alleen datums in
sitemap.xml aan; dat doet build.py nu zelf, op basis van wat er echt veranderd is.
"""
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def main():
    for stap in ("build.py", "tools/controle.py"):
        r = subprocess.run([sys.executable, str(ROOT / stap)], cwd=ROOT)
        if r.returncode:
            sys.exit(f"{stap} meldt een fout (zie hierboven). Los die eerst op en draai dit script opnieuw.")
    r = subprocess.run(["git", "add", "-A", "docs", "src/lastmod.json"], cwd=ROOT, capture_output=True, text=True)
    if r.returncode:
        print("let op: git add lukte niet; voeg zelf alles in docs/ en src/lastmod.json toe aan de commit")
    else:
        n = subprocess.run(["git", "diff", "--cached", "--name-only"], cwd=ROOT, capture_output=True, text=True).stdout.split()
        print(f"klaar: {len(n)} gewijzigde bestanden staan klaar voor de commit")


if __name__ == "__main__":
    main()
