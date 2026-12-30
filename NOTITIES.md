# CryptoLumora: stand op 30 december 2026
- Werkafspraken: AGENTS.md. Alles hieronder is het oude bouwlogboek van 21 december, alleen nog als achtergrond.
- Nieuws, archieven en woordenlijst staan sinds 30-12-2026 als gewone tekst in de HTML (tools/render.py). Elke week heeft een eigen pagina.
- Belastingvergelijker voor acht landen toegevoegd (tools/vergelijk.py).
- Landgidsen en calculators gelden voor 2026. Begin januari 2027 nakijken: NL box 3 (heffingsvrij 60.280, overige bezittingen 6,37% volgens PwC, nog te bevestigen), vrijstelling BE (geindexeerd), DE-hervorming.
- Groeipunt: dagarchief-<taal>.js wordt elke dag ongeveer 6 kB groter. Rond de zomer van 2027 splitsen per kwartaal.

# CryptoLumora — voortgang (bijgewerkt na elke stap)
Doel (gebruiker, 21 dec 2026): site cryptolumora.com in 6 talen (en root, nl/, fr/, es/, de/, it/) met landkeuze
BE NL FR ES DE IT + EU(=ander land). Landspecifieke uitleg alleen voor dat land (data-only). Logo's uit ZIP
(/tmp/logo-zip/x/*.png) gebruiken, duidelijk op licht/donker. GitHub-repo: gilonjoeri/Cryptolumora (bestaat, push via add_repo).
Daarna in het Nederlands uitleggen: wat ik nog doe + wat gebruiker moet doen (domein, DNS, AdSense, Pages).

## Klaar
- Onderzoek BE/NL/FR/ES/DE/IT (zie notities onderaan)
- app.js: CB.L 6 talen KLAAR; land 7 (DE,IT), CB.P, forMe, landName
- home/nieuws/archief.js filteren op land; tools.js calcs BE/NL/FR/ES + quiz FR/ES; woordenlijst FR/ES
- data: news-{nl,en,fr,es}.js, archive-{nl,en,fr,es}.js (47 items, land-tags), markt-data fr/es
- build.py 6 talen/7 landen KLAAR (PAGES+EXTRA+NEWGUIDES g-DE g-IT)
- CSS: keuzemenu (.loc), data-only regels (5 landen -> 7), .tag.land
- src/pages/en+nl/index.html: landkaarten via tools/home_country.py
- tools/risk_country.py (STAT, TRADE, REPORT per taal x land) — nog niet toegepast; DE/IT ontbreken
## Te doen
1. 6 talen/7 landen in build.py, app.js, CSS; JS-teksten de/it (tools/jstr2.py)
2. Logo + kleuren (teal #076963, navy #12223a, mint #27d6ab), favicon, og-images x6
3. Pagina's lean maken (styles -> site.css), segment-vertaling (tools/seg.py) fr/es/de/it
4. Gidsen: EN nl/fr/es/de/it/eu + lokale talen; calculators DE/IT
5. Data de/it (news, archive + DE/IT items), glossary/quiz de/it
6. Build, test, artifact, zip, GitHub push, geplande taak, eindbericht NL
## Notities onderzoek
DE: Haltefrist 1 jaar (§23 EStG), Freigrenze 1.000 €/jaar (alle priv. Veräußerungen), 256 € staking/lending (§22 Nr.3),
    persoonlijk tarief; Kabinett 3 jul 2026 plan: Haltefrist weg vanaf 2027, 25% Abgeltungsteuer voor na 31-12-2026 gekochte
    crypto (nog geen wet, CMS 9 dec 2026: hervorming stokt). KStTG (DAC8): BZSt krijgt meldingen 2026 tot 31-7-2027. BaFin; MiCA-overgang DE eind dec 2025.
IT: 33% imposta sostitutiva vanaf 1-1-2026 (euro-EMT 26%), vrijstelling 2.000 € weg sinds 2025, ruil tussen gelijksoortige crypto niet belast;
    CONSOB+Banca d'Italia; overgang: OAM-VASP tot 30-12-2025 / max 30-6-2026; 30-6-2026: 9 partijen in IT geautoriseerd.
    Fraude: Polizia Postale (commissariatodips.it), CONSOB, Guardia di Finanza.
NL: box3 2026 6,00% overige, 1,28% spaar (vrl.), heffingsvrij 59.357 (partners 118.714), 36%. WWR aangenomen EK 15-12-2026: vanaf 2029, crypto jaarlijks op waardeverandering, 35,5%/38,5% >60k, heffingsvrij rendement 1.800; crypto naar vermogenswinst vanaf 2030 (aparte wet). 2027: heffingsvrij 60.280, overige 6,37% (PwC).
FR: PFU 31,4% (12,8 IR + 18,6 PS) sinds 1-1-2026; vrijgesteld als cessions ≤305 €; crypto-crypto niet belast; 2086, 2042-C, 3916-bis; verlies alleen zelfde jaar; wet 25-6-2026 beslag crypto; PSAN-overgang tot 1-7-2026.
ES: base del ahorro 19/21/23/27/30 (0-6k/6-50k/50-200k/200-300k/>300k); permuta belast; FIFO; modelo 721 >50k buitenland; CNMV; overgang 18 mnd tot 1-7-2026; Sumar-voorstel 47% (voorstel).
BE: 10% boven 10.000 (+carry max 15.000), 33% speculatief; FSMA FR: "Monnaie virtuelle, risques réels. En crypto seul le risque est garanti."
- KLAAR: JS-teksten de/it (tools/jstr2.py toegepast, alle 144 L-calls 6 args), Q_DE/Q_IT, T_DE/T_IT, markt-data de/it,
  calculators DE (ids de-kurz de-lang de-andere de-satz -> de-frei de-pflicht de-taks de-status) en IT (it-pv it-emt -> it-aliq it-taks it-netto),
  NL (nl-crypto nl-overig nl-spaar nl-partner -> nl-grond nl-vrij nl-voordeel nl-taks nl-aandeel), FR (fr-cessions fr-pv -> fr-exo fr-ir fr-ps fr-taks),
  ES (es-gan es-otros -> es-base es-cuota es-tipo es-marg), BE (t-winst t-ander t-verlies t-overdracht -> t-netto t-vrij t-belastbaar t-taks). Alle: t-bar1/t-bar2.
- KLAAR: logo's (assets/logo-light.png, logo-dark.png 512x80; favicon.png, favicon-32.png, apple-touch-icon.png, icon-512.png),
  og-image-{6 talen}.jpg, kleuren teal/navy/mint in site.css, kop/voet gebruiken img (lg-l/lg-d), favicon.svg weg.
- GitHub: repo gilonjoeri/cryptolumora is PRIVÉ (Pages vereist publiek of betaald plan), gekloond in /home/claude/cryptolumora (alleen README).
- KLAAR: page <style>-blokken verplaatst naar site/assets/pages.css (gescoped op body[data-page=...]); src/pages bevatten geen <style> meer.
  build.py slaat ontbrekende bronpagina's over (meldt ze). Testserver: cd site && python3 -m http.server 8765. Screenshot-script /tmp/t2/shot2.py
- VOLGENDE: tools/seg.py (segmenten uit EN-pagina halen + vertaling invoegen), dan pagina's fr/es/de/it.
- KLAAR (sessie 3): tools/seg.py + tools/gen_pages.py; segmentvertalingen in src/seg/<taal>/<en-naam>.txt
  (fr: 12 + belgium/france/europe; es: 12 + spain/europe; de: 12 + germany/europe; it: 12 + italy/europe; nl: netherlands/europe).
  EN-gidsen netherlands/france/spain/germany/italy/europe geschreven. build.py macro's {{homecards}} {{toolcards}} {{stat}} {{trade}} {{report}}.
  Alle 91 pagina's bouwen. EN-pagina gewijzigd? -> seg.py extract, segmentbestanden bijwerken, gen_pages.py, build.py.
- VOLGENDE: data news-de/it.js, archive-de/it.js + DE/IT-landitems in alle archieven; testen; publiceren; GitHub; taak.
