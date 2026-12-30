# CryptoLumora

Europese informatiesite over crypto in zes talen: www.cryptolumora.com

| Taal | Map |
|---|---|
| Engels | `docs/` (hoofdmap van de site) |
| Nederlands | `docs/nl/` |
| Frans | `docs/fr/` |
| Spaans | `docs/es/` |
| Duits | `docs/de/` |
| Italiaans | `docs/it/` |

Bezoekers van de hoofdpagina gaan automatisch naar hun taal (browserinstelling); op andere pagina's krijgen ze een voorstel. Hun land volgt uit tijdzone en browsertaal, nooit uit hun IP-adres.
Landspecifieke uitleg is er voor België, Nederland, Frankrijk, Spanje, Duitsland, Italië, Oostenrijk en het Verenigd Koninkrijk; alle andere bezoekers zien de Europese regels.
Taal en land kunnen bovenaan elke pagina gewijzigd worden.

## Mappen

- `docs/` – de website zoals GitHub Pages ze toont (gebouwde HTML-pagina's, plus `docs/assets/` met CSS, JavaScript, logo's en de nieuwsdata).
- `src/pages/<taal>/` – de inhoud van elke pagina (zonder kop en voet).
- `src/seg/<taal>/` – vertalingen van de Engelse pagina's, per tekstblok genummerd.
- `src/data-tr/` – Duitse en Italiaanse vertaling van het nieuws en het archief.
- `tools/` – hulpscripts (vertalen, landblokken, rekentools).
- `build.py` – bouwt alle pagina's in `docs/`.

## Site bijwerken

```
python3 tools/gen_pages.py   # alleen nodig na een wijziging in src/pages/en of src/seg
python3 tools/ververs.py     # bouwt alle pagina's, controleert ze en zet ze klaar voor de commit
```

De volledige werkafspraken, ook voor de dagelijkse en wekelijkse updates, staan in [AGENTS.md](AGENTS.md).

## Nieuws

De nieuwsdata staat in `docs/assets/` (`daily-`, `dagarchief-`, `news-` en `archive-<taal>.js`). `build.py` zet die
teksten in de HTML-pagina's en maakt per week een eigen pagina. Een bericht met `land: "DE"` (of BE, NL, FR, ES, IT, AT, GB)
is op de nieuwspagina alleen zichtbaar voor bezoekers uit dat land; op de weekpagina staan alle landen.

## GitHub Pages

Instellingen > Pages > Source: *Deploy from a branch*, branch `main`, map `/docs`. Eigen domein: `www.cryptolumora.com` (staat ook in `docs/CNAME`).
