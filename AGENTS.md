# Werkafspraken voor CryptoLumora

Voor elke agent (Muse, Claude of een andere) en voor iedereen die deze repository aanpast.
De eigenaar is een beginner met technische hulpmiddelen: meld alles aan hem in eenvoudig Nederlands.

## Na elke wijziging van nieuws of teksten

```
git pull
# ... bestanden aanpassen ...
python3 tools/ververs.py     # bouwt, controleert en zet alles klaar
git commit -m "Dagupdate 31 december 2026"
git push
python3 tools/indexnow.py    # seintje aan Bing
```

`ververs.py` is verplicht, ook na een weekoverzicht. Alle nieuwsteksten staan als gewone tekst in de
HTML-pagina's. Wie alleen `docs/assets/*.js` aanpast, laat zoekmachines en AdSense de oude tekst zien.
Pas bestanden in `docs/*.html` nooit met de hand aan: ze worden bij elke bouw overschreven.

## Waar staat wat

| Wat | Bestand |
|---|---|
| Dagupdate van vandaag | `docs/assets/daily-<taal>.js` |
| Alle dagupdates | `docs/assets/dagarchief-<taal>.js` (nieuwste vooraan) |
| Weekoverzichten | `docs/assets/news-<taal>.js` (nieuwste vooraan, elke week krijgt een eigen pagina) |
| Jaararchief 2026 | `docs/assets/archive-<taal>.js` |
| Pagina's in het Engels en Nederlands | `src/pages/en`, `src/pages/nl` |
| Vertalingen fr, es, de, it | `src/seg/<taal>`, daarna `python3 tools/gen_pages.py` |
| Belastingvergelijker | `tools/vergelijk.py` en `docs/assets/vergelijk.js` (zelfde rekenregels) |
| Correcties, bronnenbeleid en veelgestelde vragen | `tools/teksten.py` |
| Naam en adres van de uitgever | `src/uitgever.json` |

Alle zes talen bevatten altijd dezelfde berichten met dezelfde bronnen. `tools/controle.py` bewaakt dat.

## Regels voor het nieuws

1. **Minstens één sterke bron per bericht.** Dat is de instantie of het bedrijf zelf (ESMA, FSMA, ECB,
   belastingdienst, een officiële blog) of een gevestigde redactie. Vind je alleen onbekende sites die
   elkaar overschrijven, plaats het bericht dan niet.
2. **Noem de datum van de gebeurtenis**, niet de dag waarop een site erover schreef.
3. **Voeg iets toe.** Leg uit wat het voor een lezer in Europa betekent, met een concreet gevolg of een
   concrete stap. Een samenvatting zonder eigen uitleg heeft geen waarde.
4. **Liever drie goede berichten dan vijf matige.** Is er weinig nieuws, dan is de update kort.
5. **Geen herhaling.** Een bericht dat gisteren al in de dagupdate stond, komt alleen terug met nieuwe feiten.
6. Geen koop- of verkoopadvies, geen koersdoelen, geen aanbeveling van een munt of platform.
7. Verzin nooit een auteur, een recensie, een ervaring of een bron.

## Fout gevonden?

Verbeter ze in alle talen waarin ze voorkomt en zet een regel bovenaan `CORRECTIES` in `tools/teksten.py`.

## Niet doen

- Geen extra pagina per dag, munt of zoekwoord. Google ziet veel bijna gelijke pagina's als massaproductie.
- Geen datums aanpassen zonder inhoudelijke wijziging. `build.py` houdt de datums zelf bij in `src/lastmod.json`.
- Geen advertentievakken toevoegen voor AdSense de site heeft goedgekeurd.
- Geen bezoekers automatisch naar een andere taal sturen, behalve op de hoofdpagina.

## Terugkerend werk

- **Begin januari:** december afsluiten in het jaararchief (`lopend` weghalen, eindcijfer van bitcoin invullen)
  en de landgidsen, `docs/assets/tools.js` en de vergelijker nakijken op de tarieven van het nieuwe jaar.
- **Elk kwartaal:** elke landgids nalezen bij de officiële bronnen die onderaan staan.
