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

Bezoekers krijgen automatisch hun taal (browserinstelling) en hun land (tijdzone en browsertaal, nooit hun IP-adres).
Landspecifieke uitleg is er voor België, Nederland, Frankrijk, Spanje, Duitsland en Italië; alle andere bezoekers zien de Europese regels.
Taal en land kunnen bovenaan elke pagina gewijzigd worden.

## Mappen

- `docs/` – de website zoals GitHub Pages ze toont (gebouwde HTML-pagina's, plus `docs/assets/` met CSS, JavaScript, logo's en de nieuwsdata).
- `src/pages/<taal>/` – de inhoud van elke pagina (zonder kop en voet).
- `src/seg/<taal>/` – vertalingen van de Engelse pagina's, per tekstblok genummerd.
- `src/data-tr/` – Duitse en Italiaanse vertaling van het nieuws en het archief.
- `tools/` – hulpscripts (vertalen, landblokken, rekentools).
- `build.py` – bouwt alle pagina's in `docs/`.

## Pagina's opnieuw bouwen

```
python3 tools/gen_pages.py   # Franse, Spaanse, Duitse en Italiaanse pagina's uit de Engelse bron + vertalingen
python3 build.py             # alle 91 pagina's, sitemap, robots.txt, ads.txt en CNAME
```

## Wekelijks nieuws

Elke week komt er een nieuw weekoverzicht bij in `docs/assets/news-<taal>.js` (zes talen). Een bericht met `land: "DE"` (of BE, NL, FR, ES, IT) is alleen zichtbaar voor bezoekers uit dat land.
Het archief staat in `docs/assets/archive-<taal>.js`.

## GitHub Pages

Instellingen > Pages > Source: *Deploy from a branch*, branch `main`, map `/docs`. Eigen domein: `www.cryptolumora.com` (staat ook in `docs/CNAME`).
