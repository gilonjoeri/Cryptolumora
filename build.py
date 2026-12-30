#!/usr/bin/env python3
"""Bouwt CryptoLumora in zes talen: Engels in de hoofdmap, Nederlands in nl/, Frans in fr/, Spaans in es/, Duits in de/ en Italiaans in it/.
Kop, menu, taal- en landkeuze en voettekst worden rond elke pagina uit src/pages/<taal>/ geplakt.

Landspecifieke inhoud: elk element met data-only="BE NL ..." is alleen zichtbaar voor die landen
(BE, NL, FR, ES, DE, IT, AT, GB of EU = elk ander land). Het land wordt in de kop gekozen: eigen keuze > tijdzone > taalregio.

Macro's in de pagina's (worden bij het bouwen ingevuld, per land):
  {{reg}}             naam van de toezichthouder (FSMA, AFM, AMF, CNMV of 'je nationale toezichthouder')
  {{guide:tekst %s}}  link naar de landgids, %s = 'in België', 'in Nederland', ...
  {{guide#calc:...}}  idem, maar naar de belastingcalculator in de gids
  {{ghref:BE}}        adres van de gids voor één land (in deze taal, anders Engels)
  {{in:BE}}           'in België' / 'in Belgium' / 'en Belgique' / 'en Bélgica'
  {{homecards}} {{toolcards}}   landkaarten startpagina (tools/home_country.py)
  {{stat}} {{trade}} {{report}} landzinnen gevarenpagina/strategie (tools/risk_country.py)
"""
import json, sys, os, pathlib, html, re, hashlib
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "tools"))
import home_country as HC, risk_country as RC

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src" / "pages"
OUT = ROOT / "docs"   # GitHub Pages: branch main, map /docs
SITE = "https://www.cryptolumora.com/"
DOMAIN = "cryptolumora.com"
PUB = "ca-pub-3975623197483325"
BRAND = "CryptoLumora"
EMAIL = "info@cryptolumora.com"
# IndexNow (Bing e.a.): publieke verificatiesleutel, geen geheim. Het sleutelbestand
# docs/<sleutel>.txt hoort openbaar op de site te staan; tools/indexnow.py meldt
# gewijzigde URL's aan. Zie https://www.indexnow.org/documentation
INDEXNOW_KEY = "3306e16ba340858689d68e03c2a2c8f0"

# Cache-busting voor statische CSS/JS: de URL krijgt een korte inhoudshash
# (site.css?v=abcd1234). Zo haalt de browser na een wijziging meteen de nieuwe
# versie op in plaats van een oude uit de cache bij nieuwe HTML te plakken —
# dat gaf op 30-12-2026 een kapotte navigatie (nieuwe HTML, oude CSS).
# Nieuwsdata (daily/news/archive/dagarchief/markt-data) krijgt bewust GEEN
# versie: die bestanden veranderen dagelijks zonder herbouw van de HTML.
_ASSET_V = {}
def asset_v(name):
    if name not in _ASSET_V:
        f = OUT / "assets" / name
        _ASSET_V[name] = hashlib.sha256(f.read_bytes()).hexdigest()[:8] if f.exists() else "0"
    return f"{name}?v={_ASSET_V[name]}"

LANGS = ["en", "nl", "fr", "es", "de", "it"]
DIRS = {"en": "", "nl": "nl/", "fr": "fr/", "es": "es/", "de": "de/", "it": "it/"}
LANGNAME = {"en": "English", "nl": "Nederlands", "fr": "Français", "es": "Español", "de": "Deutsch", "it": "Italiano"}
OGLOC = {"en": "en_GB", "nl": "nl_BE", "fr": "fr_FR", "es": "es_ES", "de": "de_DE", "it": "it_IT"}
COUNTRIES = ["BE", "NL", "FR", "ES", "DE", "IT", "AT", "GB", "EU"]

LOGO = ('<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#1652f0"/>'
        '<path d="M18 13 4 8v12l14-5z" fill="#fdda24" opacity=".85"/><path d="M22 13l14-5v12l-14-5z" fill="#fdda24" opacity=".85"/>'
        '<rect x="16.5" y="11" width="7" height="6" rx="1.2" fill="#fdda24"/><path d="M15.5 11 20 6.5l4.5 4.5z" fill="#fff"/>'
        '<rect x="15" y="17" width="10" height="2" rx=".8" fill="#fff"/><path d="M16.2 19h7.6l1.8 14H14.4z" fill="#fff"/>'
        '<path d="M15.43 25h9.14l.31 2.4h-9.76z" fill="#ef3340"/><rect x="19" y="29.5" width="2" height="3.5" rx=".6" fill="#1652f0"/>'
        '<rect x="12" y="33" width="16" height="2.2" rx="1.1" fill="#fff"/></svg>')
WORDMARK = '<span>Crypto<b>Lumora</b></span>'

# Landnamen en 'in <land>' per taal
CN = {
    "en": {"BE": "Belgium", "NL": "the Netherlands", "FR": "France", "ES": "Spain", "DE": "Germany", "IT": "Italy", "AT": "Austria", "GB": "the United Kingdom", "EU": "Europe"},
    "nl": {"BE": "België", "NL": "Nederland", "FR": "Frankrijk", "ES": "Spanje", "DE": "Duitsland", "IT": "Italië", "AT": "Oostenrijk", "GB": "het Verenigd Koninkrijk", "EU": "Europa"},
    "fr": {"BE": "Belgique", "NL": "Pays-Bas", "FR": "France", "ES": "Espagne", "DE": "Allemagne", "IT": "Italie", "AT": "Autriche", "GB": "le Royaume-Uni", "EU": "Europe"},
    "es": {"BE": "Bélgica", "NL": "Países Bajos", "FR": "Francia", "ES": "España", "DE": "Alemania", "IT": "Italia", "AT": "Austria", "GB": "el Reino Unido", "EU": "Europa"},
    "de": {"BE": "Belgien", "NL": "Niederlande", "FR": "Frankreich", "ES": "Spanien", "DE": "Deutschland", "IT": "Italien", "AT": "Österreich", "GB": "das Vereinigte Königreich", "EU": "Europa"},
    "it": {"BE": "Belgio", "NL": "Paesi Bassi", "FR": "Francia", "ES": "Spagna", "DE": "Germania", "IT": "Italia", "AT": "Austria", "GB": "il Regno Unito", "EU": "Europa"},
}
CN_SHORT = {  # in het keuzemenu
    "en": {"BE": "Belgium", "NL": "Netherlands", "FR": "France", "ES": "Spain", "DE": "Germany", "IT": "Italy", "AT": "Austria", "GB": "United Kingdom", "EU": "Other country"},
    "nl": {"BE": "België", "NL": "Nederland", "FR": "Frankrijk", "ES": "Spanje", "DE": "Duitsland", "IT": "Italië", "AT": "Oostenrijk", "GB": "Verenigd Koninkrijk", "EU": "Ander land"},
    "fr": {"BE": "Belgique", "NL": "Pays-Bas", "FR": "France", "ES": "Espagne", "DE": "Allemagne", "IT": "Italie", "AT": "Autriche", "GB": "Royaume-Uni", "EU": "Autre pays"},
    "es": {"BE": "Bélgica", "NL": "Países Bajos", "FR": "Francia", "ES": "España", "DE": "Alemania", "IT": "Italia", "AT": "Austria", "GB": "Reino Unido", "EU": "Otro país"},
    "de": {"BE": "Belgien", "NL": "Niederlande", "FR": "Frankreich", "ES": "Spanien", "DE": "Deutschland", "IT": "Italien", "AT": "Österreich", "GB": "Vereinigtes Königreich", "EU": "Anderes Land"},
    "it": {"BE": "Belgio", "NL": "Paesi Bassi", "FR": "Francia", "ES": "Spagna", "DE": "Germania", "IT": "Italia", "AT": "Austria", "GB": "Regno Unito", "EU": "Altro paese"},
}
IN = {
    "en": {"BE": "in Belgium", "NL": "in the Netherlands", "FR": "in France", "ES": "in Spain", "DE": "in Germany", "IT": "in Italy", "AT": "in Austria", "GB": "in the United Kingdom", "EU": "in Europe"},
    "nl": {"BE": "in België", "NL": "in Nederland", "FR": "in Frankrijk", "ES": "in Spanje", "DE": "in Duitsland", "IT": "in Italië", "AT": "in Oostenrijk", "GB": "in het Verenigd Koninkrijk", "EU": "in Europa"},
    "fr": {"BE": "en Belgique", "NL": "aux Pays-Bas", "FR": "en France", "ES": "en Espagne", "DE": "en Allemagne", "IT": "en Italie", "AT": "en Autriche", "GB": "au Royaume-Uni", "EU": "en Europe"},
    "es": {"BE": "en Bélgica", "NL": "en los Países Bajos", "FR": "en Francia", "ES": "en España", "DE": "en Alemania", "IT": "en Italia", "AT": "en Austria", "GB": "en el Reino Unido", "EU": "en Europa"},
    "de": {"BE": "in Belgien", "NL": "in den Niederlanden", "FR": "in Frankreich", "ES": "in Spanien", "DE": "in Deutschland", "IT": "in Italien", "AT": "in Österreich", "GB": "im Vereinigten Königreich", "EU": "in Europa"},
    "it": {"BE": "in Belgio", "NL": "nei Paesi Bassi", "FR": "in Francia", "ES": "in Spagna", "DE": "in Germania", "IT": "in Italia", "AT": "in Austria", "GB": "nel Regno Unito", "EU": "in Europa"},
}
REG = {"BE": "FSMA", "NL": "AFM", "FR": "AMF", "ES": "CNMV", "DE": "BaFin", "IT": "CONSOB", "AT": "FMA", "GB": "FCA",
       "EU": {"en": "your national regulator", "nl": "je nationale toezichthouder", "fr": "votre autorité nationale", "es": "tu supervisor nacional",
              "de": "Ihrer nationalen Aufsichtsbehörde", "it": "la tua autorità nazionale"}}

T = {  # vaste teksten per taal
    "en": dict(skip="Skip to content", riskl="Read about the risks", home="to the home page", menu="Open menu",
               riskBE="Virtual currencies, real risks. The only guarantee in crypto is the risk.",
               risk="Crypto is high-risk: you can lose all the money you put in.",
               about="Independent information about crypto for readers across Europe, made in Belgium. New every week.",
               h1="Explore", h2="Learn", h3="About", consent="Cookie settings",
               l1="You can lose all the money you put in.", l2="More about the risks",
               l3="CryptoLumora provides general information, not personal investment advice. Ads on this site are not recommendations. Prices are indicative.",
               theme="Theme", lang="Language", country="Country", locl="Language and country",
               locnote="Chosen automatically from your time zone and browser language. Your choice is remembered.", inen=" (in English)"),
    "nl": dict(skip="Naar de inhoud", riskl="Lees de risico's", home="naar de startpagina", menu="Menu openen",
               riskBE="Virtuele munten, reële risico's. De enige garantie in crypto is het risico.",
               risk="Crypto is risicovol: je kunt je volledige inleg verliezen.",
               about="Onafhankelijke informatie over crypto voor lezers in heel Europa, gemaakt in België. Elke week nieuw.",
               h1="Ontdek", h2="Leren", h3="Over", consent="Cookie-instellingen",
               l1="Je kunt je volledige inleg verliezen.", l2="Meer over de risico's",
               l3="CryptoLumora geeft algemene informatie en geen persoonlijk beleggingsadvies. Advertenties op deze site zijn geen aanbeveling. Koersen zijn indicatief.",
               theme="Thema", lang="Taal", country="Land", locl="Taal en land",
               locnote="Automatisch gekozen op basis van je tijdzone en browsertaal. Je keuze wordt onthouden.", inen=" (in het Engels)"),
    "fr": dict(skip="Aller au contenu", riskl="Lire les risques", home="vers la page d'accueil", menu="Ouvrir le menu",
               riskBE="Monnaie virtuelle, risques réels. En crypto seul le risque est garanti.",
               risk="Les crypto-actifs sont risqués : vous pouvez perdre la totalité de votre mise.",
               about="Une information indépendante sur la crypto pour les lecteurs de toute l'Europe, réalisée en Belgique. Nouveau chaque semaine.",
               h1="Découvrir", h2="Apprendre", h3="À propos", consent="Paramètres des cookies",
               l1="Vous pouvez perdre la totalité de votre mise.", l2="En savoir plus sur les risques",
               l3="CryptoLumora fournit des informations générales, pas de conseil en investissement personnalisé. Les publicités sur ce site ne sont pas des recommandations. Les cours sont indicatifs.",
               theme="Thème", lang="Langue", country="Pays", locl="Langue et pays",
               locnote="Choisis automatiquement selon votre fuseau horaire et la langue du navigateur. Votre choix est mémorisé.", inen=" (en anglais)"),
    "es": dict(skip="Ir al contenido", riskl="Lee los riesgos", home="a la página de inicio", menu="Abrir el menú",
               riskBE="Monedas virtuales, riesgos reales. La única garantía en cripto es el riesgo.",
               risk="Los criptoactivos son de alto riesgo: puedes perder todo el dinero invertido.",
               about="Información independiente sobre cripto para lectores de toda Europa, hecha en Bélgica. Novedades cada semana.",
               h1="Explorar", h2="Aprender", h3="Sobre nosotros", consent="Configuración de cookies",
               l1="Puedes perder todo el dinero invertido.", l2="Más sobre los riesgos",
               l3="CryptoLumora ofrece información general, no asesoramiento de inversión personalizado. Los anuncios de esta web no son recomendaciones. Los precios son orientativos.",
               theme="Tema", lang="Idioma", country="País", locl="Idioma y país",
               locnote="Elegidos automáticamente según tu zona horaria y el idioma del navegador. Tu elección se recuerda.", inen=" (en inglés)"),
    "de": dict(skip="Zum Inhalt", riskl="Mehr über die Risiken", home="zur Startseite", menu="Menü öffnen",
               riskBE="Virtuelle Währungen, reale Risiken. Die einzige Garantie bei Krypto ist das Risiko.",
               risk="Kryptowerte sind riskant: Sie können Ihren gesamten Einsatz verlieren.",
               about="Unabhängige Informationen über Krypto für Leserinnen und Leser in ganz Europa, gemacht in Belgien. Jede Woche neu.",
               h1="Entdecken", h2="Lernen", h3="Über uns", consent="Cookie-Einstellungen",
               l1="Sie können Ihren gesamten Einsatz verlieren.", l2="Mehr über die Risiken",
               l3="CryptoLumora bietet allgemeine Informationen und keine persönliche Anlageberatung. Werbung auf dieser Website ist keine Empfehlung. Kurse sind Richtwerte.",
               theme="Design", lang="Sprache", country="Land", locl="Sprache und Land",
               locnote="Automatisch nach Zeitzone und Browsersprache gewählt. Ihre Auswahl wird gespeichert.", inen=" (auf Englisch)"),
    "it": dict(skip="Vai al contenuto", riskl="Leggi i rischi", home="alla pagina iniziale", menu="Apri il menu",
               riskBE="Valute virtuali, rischi reali. L'unica garanzia nelle cripto è il rischio.",
               risk="Le cripto-attività sono rischiose: puoi perdere tutto il capitale investito.",
               about="Informazione indipendente sulle cripto per lettori in tutta Europa, realizzata in Belgio. Novità ogni settimana.",
               h1="Esplora", h2="Impara", h3="Chi siamo", consent="Impostazioni cookie",
               l1="Puoi perdere tutto il capitale investito.", l2="Di più sui rischi",
               l3="CryptoLumora fornisce informazioni generali, non consulenza personalizzata sugli investimenti. Gli annunci su questo sito non sono raccomandazioni. Le quotazioni sono indicative.",
               theme="Tema", lang="Lingua", country="Paese", locl="Lingua e paese",
               locnote="Scelti automaticamente in base al fuso orario e alla lingua del browser. La tua scelta viene ricordata.", inen=" (in inglese)"),
}
NAVLBL = {"en": "Crypto %s", "nl": "Crypto %s", "fr": "Crypto %s", "es": "Cripto %s", "de": "Krypto %s", "it": "Cripto %s"}
NAVCOUNTRIES = {"en": "Countries", "nl": "Landen", "fr": "Pays", "es": "Países", "de": "Länder", "it": "Paesi"}

def P(key, js=(), hot=False, stack=False, **langs):
    return dict(key=key, js=list(js), hot=hot, stack=stack, **langs)

def M(file, title, desc, search):
    return dict(file=file, title=title, desc=desc, search=search)

PAGES = [
    P("home", ["home.js"],
      en=M("index.html", "CryptoLumora | Crypto news, prices and plain explanations for Europe",
           "The week's most important crypto news, live prices in euro, honest guides to bitcoin and crypto, the tax rules of your country and the risks.",
           "European crypto information site in six languages, styled like a modern crypto exchange with a teal header and dark mode. Visitors read a weekly news round-up, check prices in euro and learn about bitcoin, wallets, taxes in their own country and risks. Resembles a crypto news site or exchange portal, without buy advice."),
      nl=M("index.html", "CryptoLumora | Cryptonieuws, koersen en heldere uitleg",
           "Elke week het belangrijkste cryptonieuws, live koersen in euro, eerlijke gidsen over bitcoin en crypto, de belastingregels van jouw land en de risico's.",
           "Europese informatiesite over crypto in zes talen, in de stijl van een moderne cryptobeurs met groenblauwe kop en donkere modus. Bezoekers lezen een weekoverzicht, bekijken koersen in euro en leren over bitcoin, wallets, belastingen in hun land en risico's. Lijkt op een cryptonieuwssite of beursportaal, zonder koopadvies."),
      fr=M("index.html", "CryptoLumora | Actualité crypto, cours et explications claires",
           "Chaque semaine l'essentiel de l'actualité crypto, les cours en euros, des guides honnêtes sur le bitcoin et la crypto, la fiscalité de votre pays et les risques.",
           "Site européen d'information sur la crypto en six langues, au style d'une plateforme d'échange moderne avec en-tête bleu-vert et mode sombre. Résumé hebdomadaire, cours en euros, guides sur le bitcoin, les portefeuilles, la fiscalité de chaque pays et les risques, sans conseil d'achat."),
      es=M("index.html", "CryptoLumora | Noticias cripto, precios y explicaciones claras",
           "Cada semana lo más importante de la actualidad cripto, precios en euros, guías honestas sobre bitcoin y cripto, la fiscalidad de tu país y los riesgos.",
           "Web europea de información sobre cripto en seis idiomas, con el estilo de un exchange moderno, cabecera verde azulada y modo oscuro. Resumen semanal, precios en euros, guías sobre bitcoin, monederos, impuestos de cada país y riesgos, sin consejos de compra.")),
    P("news", ["nieuws.js"],
      en=M("news.html", "This week in crypto | CryptoLumora", "The weekly crypto news in plain English: markets, regulation, security and technology, with sources and what it means for you.", "Weekly crypto news round-up with key figures, stories by category, sources, a calendar and an archive."),
      nl=M("nieuws.html", "Cryptonieuws van de week | CryptoLumora", "Het wekelijkse cryptonieuws: markt, regelgeving, veiligheid en technologie, met bronnen en wat het voor jou betekent.", "Weekoverzicht van het cryptonieuws met kerncijfers, berichten per categorie, bronnen, agenda en archief."),
      fr=M("actualites.html", "L'actualité crypto de la semaine | CryptoLumora", "L'actualité crypto de la semaine : marchés, réglementation, sécurité et technologie, avec les sources et ce que cela signifie pour vous.", "Résumé hebdomadaire de l'actualité crypto avec chiffres clés, articles par catégorie, sources, agenda et archives."),
      es=M("noticias.html", "La semana cripto | CryptoLumora", "Las noticias cripto de la semana: mercados, regulación, seguridad y tecnología, con fuentes y qué significan para ti.", "Resumen semanal de noticias cripto con cifras clave, noticias por categoría, fuentes, agenda y archivo.")),
    P("archive", ["archief.js"],
      en=M("archive.html", "The 2026 crypto year, month by month | CryptoLumora", "The 2026 crypto year in one overview: the key events of each month, bitcoin's monthly moves, regulation and hacks, with sources.", "Archive of the 2026 crypto news, month by month, with a bar chart of bitcoin's monthly returns."),
      nl=M("archief.html", "Cryptojaar 2026 maand per maand | CryptoLumora", "Het cryptojaar 2026 in één overzicht: per maand de belangrijkste gebeurtenissen, de bitcoinkoers, regelgeving en hacks, met bronnen.", "Archief van het cryptonieuws van 2026, maand per maand, met een staafgrafiek van de maandelijkse bitcoinkoers."),
      fr=M("archives.html", "L'année crypto 2026, mois par mois | CryptoLumora", "L'année crypto 2026 en un coup d'œil : les faits marquants de chaque mois, le bitcoin, la réglementation et les piratages, avec sources.", "Archives de l'actualité crypto 2026 mois par mois, avec un graphique en barres des résultats mensuels du bitcoin."),
      es=M("archivo.html", "El año cripto 2026, mes a mes | CryptoLumora", "El año cripto 2026 de un vistazo: lo más importante de cada mes, el bitcoin, la regulación y los hackeos, con fuentes.", "Archivo de noticias cripto de 2026 mes a mes, con un gráfico de barras de los resultados mensuales del bitcoin.")),
    P("dayarchive", ["dagarchief.js"],
      en=M("day-archive.html", "Crypto news day by day: the day archive | CryptoLumora", "Every daily crypto update since 22 December 2026 in full: figures, stories with sources and what they meant. Searchable, with filters by month, country and topic.", "Day archive of daily crypto news updates since 22 December 2026, newest first, each day in full with figures, stories, sources, search and filters by month, country and topic."),
      nl=M("dagarchief.html", "Cryptonieuws dag per dag: het dagarchief | CryptoLumora", "Elke dagelijkse crypto-update sinds 22 december 2026 volledig: cijfers, berichten met bronnen en wat ze betekenden. Doorzoekbaar, met filters op maand, land en onderwerp.", "Dagarchief van dagelijkse crypto-updates sinds 22 december 2026, nieuwste eerst, elke dag volledig met cijfers, berichten, bronnen, zoekfunctie en filters op maand, land en onderwerp."),
      fr=M("archives-quotidiennes.html", "L'actualité crypto jour par jour : les archives quotidiennes | CryptoLumora", "Chaque mise à jour crypto quotidienne depuis le 22 décembre 2026 en intégralité : chiffres, articles avec sources et leur signification. Avec recherche et filtres par mois, pays et thème.", "Archives quotidiennes des mises à jour crypto depuis le 22 décembre 2026, les plus récentes d'abord, chaque jour en intégralité avec chiffres, articles, sources, recherche et filtres par mois, pays et thème."),
      es=M("archivo-diario.html", "Noticias cripto día a día: el archivo diario | CryptoLumora", "Cada actualización cripto diaria desde el 22 de diciembre de 2026 completa: cifras, noticias con fuentes y lo que significaban. Con buscador y filtros por mes, país y tema.", "Archivo diario de actualizaciones cripto desde el 22 de diciembre de 2026, lo más reciente primero, cada día completo con cifras, noticias, fuentes, buscador y filtros por mes, país y tema.")),
    P("prices", ["koersen.js"], hot=True, stack=True,
      en=M("prices.html", "Crypto prices in euro and watchlist | CryptoLumora", "Live prices of the 50 largest cryptocurrencies in euro, with search, a watchlist, market sentiment and a converter.", "Table of crypto prices in euro with search, sorting, a star watchlist, market sentiment and a converter."),
      nl=M("koersen.html", "Cryptokoersen in euro en volglijst | CryptoLumora", "Live koersen van de 50 grootste cryptomunten in euro, met zoekfunctie, volglijst, marktsentiment en omrekentool.", "Koersentabel van cryptomunten in euro met zoeken, sorteren, een volglijst met sterren, marktsentiment en een omrekentool."),
      fr=M("cours.html", "Cours des cryptos en euros et liste de suivi | CryptoLumora", "Les cours en direct des 50 plus grandes cryptomonnaies en euros, avec recherche, liste de suivi, sentiment du marché et convertisseur.", "Tableau des cours des cryptos en euros avec recherche, tri, liste de suivi, sentiment du marché et convertisseur."),
      es=M("precios.html", "Precios cripto en euros y lista de seguimiento | CryptoLumora", "Precios en directo de las 50 mayores criptomonedas en euros, con buscador, lista de seguimiento, sentimiento del mercado y conversor.", "Tabla de precios cripto en euros con buscador, orden, lista de seguimiento, sentimiento del mercado y conversor.")),
    P("portfolio", ["portefeuille.js"], hot=True, stack=True,
      en=M("portfolio.html", "Track your portfolio and check your spread | CryptoLumora", "Track your crypto portfolio privately in your own browser: value, profit or loss, allocation and a diversification check.", "Private crypto portfolio tracker in the browser with allocation bars and diversification warnings."),
      nl=M("portefeuille.html", "Portefeuille opvolgen en spreiding checken | CryptoLumora", "Volg je cryptoportefeuille privé in je eigen browser: waarde, winst of verlies, verdeling en een spreidingscheck.", "Privé portefeuilletracker voor crypto in de browser met verdeling in balken en waarschuwingen bij te weinig spreiding."),
      fr=M("portefeuille.html", "Suivre son portefeuille et vérifier sa diversification | CryptoLumora", "Suivez votre portefeuille crypto en privé dans votre navigateur : valeur, gain ou perte, répartition et contrôle de diversification.", "Outil privé de suivi de portefeuille crypto dans le navigateur, avec barres de répartition et alertes de diversification."),
      es=M("cartera.html", "Sigue tu cartera y revisa tu diversificación | CryptoLumora", "Sigue tu cartera cripto de forma privada en tu navegador: valor, ganancia o pérdida, reparto y revisión de la diversificación.", "Seguimiento privado de cartera cripto en el navegador, con barras de reparto y avisos de poca diversificación.")),
    P("learn",
      en=M("learn.html", "Learn crypto: from bitcoin to wallets | CryptoLumora", "A complete guide: what crypto is, how a blockchain works, bitcoin, ethereum, altcoins, stablecoins and how to store crypto safely.", "Long beginner's guide to crypto with chapters on blockchain, bitcoin, ethereum, altcoins, stablecoins and wallets."),
      nl=M("leren.html", "Crypto leren: van bitcoin tot wallets | CryptoLumora", "Een complete gids: wat crypto is, hoe blockchain werkt, bitcoin, ethereum, altcoins, stablecoins en hoe je crypto veilig bewaart.", "Lange gids over crypto voor beginners met hoofdstukken over blockchain, bitcoin, ethereum, altcoins, stablecoins en wallets."),
      fr=M("apprendre.html", "Apprendre la crypto : du bitcoin aux portefeuilles | CryptoLumora", "Un guide complet : ce qu'est la crypto, le fonctionnement d'une blockchain, bitcoin, ethereum, altcoins, stablecoins et comment conserver ses cryptos en sécurité.", "Long guide pour débutants avec des chapitres sur la blockchain, le bitcoin, ethereum, les altcoins, les stablecoins et les portefeuilles."),
      es=M("aprender.html", "Aprende cripto: del bitcoin a los monederos | CryptoLumora", "Una guía completa: qué es la cripto, cómo funciona una blockchain, bitcoin, ethereum, altcoins, stablecoins y cómo guardar tus criptomonedas con seguridad.", "Guía larga para principiantes con capítulos sobre blockchain, bitcoin, ethereum, altcoins, stablecoins y monederos.")),
    P("strategies", ["tools.js"], hot=True,
      en=M("strategies.html", "Crypto strategies explained and DCA calculator | CryptoLumora", "Dollar-cost averaging, buy and hold, rebalancing and taking profit with a plan: strategies explained honestly, with a calculator and a checklist.", "Explanation of crypto strategies such as DCA, buy and hold and rebalancing, with a DCA calculator and a checklist. No buy advice."),
      nl=M("strategie.html", "Cryptostrategieën uitgelegd en DCA-calculator | CryptoLumora", "Spreiden in de tijd (DCA), kopen en vasthouden, herbalanceren en winst nemen met een plan: eerlijk uitgelegd, met rekentool en checklist.", "Uitleg van cryptostrategieën zoals DCA, kopen en vasthouden en herbalanceren, met een DCA-calculator en een checklist. Geen koopadvies."),
      fr=M("strategies.html", "Stratégies crypto expliquées et calculateur DCA | CryptoLumora", "Investissement programmé (DCA), acheter et conserver, rééquilibrage et prise de bénéfices planifiée : des stratégies expliquées honnêtement, avec calculateur et checklist.", "Explication des stratégies crypto comme le DCA, l'achat-conservation et le rééquilibrage, avec calculateur DCA et checklist. Aucun conseil d'achat."),
      es=M("estrategias.html", "Estrategias cripto explicadas y calculadora DCA | CryptoLumora", "Inversión periódica (DCA), comprar y mantener, reequilibrar y recoger beneficios con un plan: estrategias explicadas con honestidad, con calculadora y checklist.", "Explicación de estrategias cripto como el DCA, comprar y mantener y reequilibrar, con calculadora DCA y checklist. Sin consejos de compra.")),
    P("risks", ["tools.js"], hot=True,
      en=M("risks.html", "Crypto risks and how to spot scams | CryptoLumora", "The real risks of crypto: crashes, everything in one coin, leverage, scams, phishing and hacks. With red flags, a self-test and where to report fraud in your country.", "Page about the risks of crypto and scams with red flags, a self-test quiz and where to report fraud in your country."),
      nl=M("gevaren.html", "Gevaren van crypto en oplichting herkennen | CryptoLumora", "De echte risico's van crypto: koersdalingen, alles op één munt, hefboom, oplichting, phishing en hacks. Met rode vlaggen, een zelftest en waar je fraude meldt in jouw land.", "Pagina over de risico's van crypto en oplichting met rode vlaggen, een zelftest en waar je fraude meldt in jouw land."),
      fr=M("risques.html", "Les risques de la crypto et comment repérer les arnaques | CryptoLumora", "Les vrais risques de la crypto : krachs, tout sur une seule crypto, effet de levier, arnaques, hameçonnage et piratages. Avec signaux d'alerte, auto-test et où signaler une fraude dans votre pays.", "Page sur les risques de la crypto et les arnaques avec signaux d'alerte, un auto-test et où signaler une fraude dans votre pays."),
      es=M("riesgos.html", "Los riesgos de la cripto y cómo detectar estafas | CryptoLumora", "Los riesgos reales de la cripto: desplomes, todo en una moneda, apalancamiento, estafas, phishing y hackeos. Con señales de alerta, un autotest y dónde denunciar un fraude en tu país.", "Página sobre los riesgos de la cripto y las estafas con señales de alerta, un autotest y dónde denunciar un fraude en tu país.")),
    P("glossary", ["woordenlijst.js"], hot=True,
      en=M("glossary.html", "Crypto glossary from A to Z | CryptoLumora", "More than sixty crypto terms explained in plain English, from airdrop to zero-knowledge proof.", "Searchable glossary of crypto terms sorted from A to Z with short explanations."),
      nl=M("woordenlijst.html", "Crypto-woordenlijst van A tot Z | CryptoLumora", "Meer dan zestig cryptotermen helder uitgelegd, van airdrop tot zero-knowledge proof.", "Doorzoekbare woordenlijst met cryptotermen, gesorteerd van A tot Z met korte uitleg."),
      fr=M("glossaire.html", "Glossaire crypto de A à Z | CryptoLumora", "Plus de soixante termes crypto expliqués simplement, d'airdrop à preuve à divulgation nulle.", "Glossaire consultable de termes crypto, classés de A à Z avec de courtes explications."),
      es=M("glosario.html", "Glosario cripto de la A a la Z | CryptoLumora", "Más de sesenta términos cripto explicados con claridad, de airdrop a prueba de conocimiento cero.", "Glosario de términos cripto con buscador, ordenado de la A a la Z con explicaciones breves.")),
    P("tips",
      en=M("tips.html", "Crypto tips & tricks: eight safety checklists | CryptoLumora", "Practical crypto tips you can tick off: keep your recovery phrase safe, spot phishing, compare costs, send a test first, keep tax records and stay calm.", "Practical tips and checklists for crypto users: wallet safety, phishing, costs, test transactions, tax records, 2FA, what to do after fraud and staying calm. No buy advice."),
      nl=M("tips-en-trucs.html", "Crypto tips en trucs: acht veiligheidschecklists | CryptoLumora", "Praktische cryptotips om af te vinken: herstelzin veilig bewaren, phishing herkennen, kosten vergelijken, eerst een test sturen, administratie voor de belasting en rustig blijven.", "Praktische tips en checklists voor cryptogebruikers: walletveiligheid, phishing, kosten, testtransacties, belastingadministratie, 2FA, wat te doen bij fraude en rustig blijven. Geen koopadvies."),
      fr=M("conseils.html", "Conseils crypto : huit checklists de sécurité | CryptoLumora", "Des conseils pratiques à cocher : protéger sa phrase de récupération, repérer l'hameçonnage, comparer les frais, envoyer d'abord un test, tenir ses registres fiscaux et rester calme.", "Conseils pratiques et checklists pour les utilisateurs de crypto : sécurité du portefeuille, hameçonnage, frais, transaction test, registres fiscaux, 2FA, que faire en cas de fraude et garder son calme. Aucun conseil d'achat."),
      es=M("consejos.html", "Consejos cripto: ocho listas de seguridad | CryptoLumora", "Consejos prácticos para marcar: guarda bien tu frase de recuperación, detecta el phishing, compara costes, envía primero una prueba, lleva registros para impuestos y mantén la calma.", "Consejos prácticos y listas de comprobación para usuarios de cripto: seguridad del monedero, phishing, costes, transacción de prueba, registros fiscales, 2FA, qué hacer ante un fraude y mantener la calma. Sin consejos de compra.")),
    P("about",
      en=M("about.html", "About CryptoLumora and contact", "Who we are, how the weekly round-up is made, how we earn money and how to reach us.", "About page of a European crypto information site with its working method, independence, advertising and contact details."),
      nl=M("over.html", "Over CryptoLumora en contact", "Wie we zijn, hoe het weekoverzicht tot stand komt, hoe we geld verdienen en hoe je ons bereikt.", "Over-ons-pagina van een Europese cryptoinformatiesite met werkwijze, onafhankelijkheid, advertenties en contact."),
      fr=M("a-propos.html", "À propos de CryptoLumora et contact", "Qui nous sommes, comment le résumé hebdomadaire est réalisé, comment nous gagnons de l'argent et comment nous joindre.", "Page à propos d'un site européen d'information crypto : méthode, indépendance, publicité et contact."),
      es=M("sobre-nosotros.html", "Sobre CryptoLumora y contacto", "Quiénes somos, cómo se hace el resumen semanal, cómo ganamos dinero y cómo contactarnos.", "Página sobre nosotros de una web europea de información cripto: método, independencia, publicidad y contacto.")),
    P("privacy",
      en=M("privacy.html", "Privacy and cookie policy | CryptoLumora", "What data CryptoLumora processes, which cookies Google AdSense uses and how to manage your consent.", "Privacy and cookie policy of a website with Google AdSense ads, local browser storage and GDPR rights."),
      nl=M("privacy.html", "Privacy- en cookiebeleid | CryptoLumora", "Welke gegevens CryptoLumora verwerkt, welke cookies Google AdSense gebruikt en hoe je je toestemming beheert.", "Privacy- en cookiebeleid van een website met advertenties van Google AdSense, lokale opslag in de browser en rechten onder de AVG."),
      fr=M("confidentialite.html", "Politique de confidentialité et cookies | CryptoLumora", "Quelles données CryptoLumora traite, quels cookies Google AdSense utilise et comment gérer votre consentement.", "Politique de confidentialité d'un site avec publicités Google AdSense, stockage local du navigateur et droits RGPD."),
      es=M("privacidad.html", "Política de privacidad y cookies | CryptoLumora", "Qué datos trata CryptoLumora, qué cookies usa Google AdSense y cómo gestionar tu consentimiento.", "Política de privacidad de una web con anuncios de Google AdSense, almacenamiento local del navegador y derechos del RGPD.")),
    P("disclaimer",
      en=M("disclaimer.html", "Disclaimer | CryptoLumora", "CryptoLumora provides general information, not investment advice. Read the full disclaimer here.", "Legal disclaimer of a crypto information site: no investment advice, risks, liability and advertising."),
      nl=M("disclaimer.html", "Disclaimer | CryptoLumora", "CryptoLumora geeft algemene informatie en geen beleggingsadvies. Lees hier de volledige disclaimer.", "Juridische disclaimer van een cryptoinformatiesite: geen beleggingsadvies, risico's, aansprakelijkheid en advertenties."),
      fr=M("avertissement.html", "Avertissement | CryptoLumora", "CryptoLumora fournit des informations générales, pas de conseil en investissement. Lisez ici l'avertissement complet.", "Avertissement juridique d'un site d'information crypto : pas de conseil en investissement, risques, responsabilité et publicité."),
      es=M("aviso-legal.html", "Aviso legal | CryptoLumora", "CryptoLumora ofrece información general, no asesoramiento de inversión. Lee aquí el aviso legal completo.", "Aviso legal de una web de información cripto: sin asesoramiento de inversión, riesgos, responsabilidad y publicidad.")),
    # ---- landgidsen ----
    P("g-BE", ["tools.js"], hot=True,
      en=M("belgium.html", "Crypto in Belgium: buying, rules and taxes 2026 | CryptoLumora", "Everything about crypto in Belgium: buying safely, MiCA and the FSMA, the 10% capital gains tax since 2026, the exemption and your tax return.", "Guide to crypto for people in Belgium: buying safely, MiCA licences, FSMA warnings and the 10% capital gains tax with a calculator."),
      nl=M("belgie.html", "Crypto in België: kopen, regels en belastingen 2026 | CryptoLumora", "Alles over crypto in België: veilig kopen, MiCA en de FSMA, de meerwaardebelasting van 10% sinds 2026, de vrijstelling en je aangifte.", "Gids over crypto voor Belgen: veilig kopen, MiCA-vergunningen, FSMA-waarschuwingen en de meerwaardebelasting van 10% met rekentool."),
      fr=M("belgique.html", "La crypto en Belgique : achat, règles et fiscalité 2026 | CryptoLumora", "Tout sur la crypto en Belgique : acheter en sécurité, MiCA et la FSMA, la taxe de 10 % sur les plus-values depuis 2026, l'exonération et votre déclaration.", "Guide de la crypto pour les résidents belges : achat sûr, agréments MiCA, mises en garde de la FSMA et taxe de 10 % sur les plus-values avec calculateur.")),
    P("g-NL", ["tools.js"], hot=True,
      en=M("netherlands.html", "Crypto in the Netherlands: rules and box 3 tax 2026 | CryptoLumora", "Crypto in the Netherlands: buying safely, MiCA and the AFM, how box 3 taxes crypto in 2026 and what changes from 2029.", "Guide to crypto for people in the Netherlands: AFM supervision, MiCA, the box 3 wealth tax with a calculator and the new system from 2029."),
      nl=M("nederland.html", "Crypto in Nederland: regels en box 3 in 2026 | CryptoLumora", "Crypto in Nederland: veilig kopen, MiCA en de AFM, hoe box 3 crypto belast in 2026 en wat er vanaf 2029 verandert.", "Gids over crypto voor Nederlanders: toezicht door de AFM, MiCA, de box 3-heffing met rekentool en het nieuwe stelsel vanaf 2029.")),
    P("g-FR", ["tools.js"], hot=True,
      en=M("france.html", "Crypto in France: rules and the 31.4% flat tax 2026 | CryptoLumora", "Crypto in France: buying safely, MiCA and the AMF, the 31.4% flat tax on gains, the €305 threshold and declaring foreign accounts.", "Guide to crypto for people in France: AMF supervision, MiCA, the flat tax with a calculator and the forms 2086 and 3916-bis."),
      fr=M("france.html", "La crypto en France : règles et flat tax de 31,4 % en 2026 | CryptoLumora", "La crypto en France : acheter en sécurité, MiCA et l'AMF, la flat tax de 31,4 % sur les plus-values, le seuil de 305 € et la déclaration des comptes à l'étranger.", "Guide de la crypto pour les résidents français : supervision de l'AMF, MiCA, flat tax avec calculateur et formulaires 2086 et 3916-bis.")),
    P("g-ES", ["tools.js"], hot=True,
      en=M("spain.html", "Crypto in Spain: rules and tax 2026 | CryptoLumora", "Crypto in Spain: buying safely, MiCA and the CNMV, how crypto gains are taxed at 19 to 30%, form 721 and what Hacienda sees.", "Guide to crypto for people in Spain: CNMV supervision, MiCA, the savings tax brackets with a calculator and form 721."),
      es=M("espana.html", "Cripto en España: normas e impuestos 2026 | CryptoLumora", "Cripto en España: comprar con seguridad, MiCA y la CNMV, cómo tributan las ganancias del 19 al 30 %, el modelo 721 y lo que ve Hacienda.", "Guía de cripto para residentes en España: supervisión de la CNMV, MiCA, tramos de la base del ahorro con calculadora y modelo 721.")),
    P("g-EU",
      en=M("europe.html", "Crypto in Europe: MiCA, DAC8 and your rights | CryptoLumora", "The European rules every crypto user should know: MiCA licences, DAC8 tax reporting, the travel rule and how to check a platform, wherever you live in the EU.", "Guide to the EU rules for crypto: MiCA, DAC8, the travel rule and links to tax authorities and regulators per country."),
      nl=M("europa.html", "Crypto in Europa: MiCA, DAC8 en je rechten | CryptoLumora", "De Europese regels die elke cryptogebruiker moet kennen: MiCA-vergunningen, DAC8, de travel rule en hoe je een platform controleert, waar je ook woont in de EU.", "Gids over de EU-regels voor crypto: MiCA, DAC8, de travel rule en links naar belastingdiensten en toezichthouders per land."),
      fr=M("europe.html", "La crypto en Europe : MiCA, DAC8 et vos droits | CryptoLumora", "Les règles européennes que tout utilisateur de crypto doit connaître : agréments MiCA, déclaration DAC8, règle de voyage et comment vérifier une plateforme, où que vous viviez dans l'UE.", "Guide des règles européennes sur la crypto : MiCA, DAC8, règle de voyage et liens vers les administrations fiscales et régulateurs."),
      es=M("europa.html", "Cripto en Europa: MiCA, DAC8 y tus derechos | CryptoLumora", "Las normas europeas que todo usuario de cripto debe conocer: licencias MiCA, DAC8, la regla de viaje y cómo comprobar una plataforma, vivas donde vivas en la UE.", "Guía de las normas europeas sobre cripto: MiCA, DAC8, la regla de viaje y enlaces a haciendas y supervisores por país.")),
]

# ---- Duits en Italiaans (en de gidsen voor Duitsland en Italië) ----
EXTRA = {
 "home": dict(
   de=M("index.html", "CryptoLumora | Krypto-News, Kurse und klare Erklärungen", "Jede Woche die wichtigsten Krypto-News, Kurse in Euro, ehrliche Ratgeber zu Bitcoin und Krypto, die Steuerregeln Ihres Landes und die Risiken.", "Europäische Krypto-Informationsseite auf Deutsch, Englisch, Französisch, Spanisch, Italienisch und Niederländisch im Stil einer modernen Kryptobörse, mit Wochenüberblick, Kursen in Euro, Ratgebern zu Bitcoin, Wallets, Steuern je Land und Risiken, ohne Kaufempfehlungen."),
   it=M("index.html", "CryptoLumora | Notizie cripto, quotazioni e spiegazioni chiare", "Ogni settimana le notizie cripto più importanti, le quotazioni in euro, guide oneste su bitcoin e cripto, le regole fiscali del tuo paese e i rischi.", "Sito europeo di informazione sulle cripto in italiano, inglese, francese, spagnolo, tedesco e olandese, nello stile di un exchange moderno, con riepilogo settimanale, quotazioni in euro, guide su bitcoin, wallet, tasse per paese e rischi, senza consigli di acquisto.")),
 "news": dict(
   de=M("nachrichten.html", "Krypto-News der Woche | CryptoLumora", "Die Krypto-News der Woche: Märkte, Regulierung, Sicherheit und Technologie, mit Quellen und was es für Sie bedeutet.", "Wöchentlicher Überblick über Krypto-News mit Kennzahlen, Meldungen nach Kategorie, Quellen, Terminen und Archiv."),
   it=M("notizie.html", "Le notizie cripto della settimana | CryptoLumora", "Le notizie cripto della settimana: mercati, regole, sicurezza e tecnologia, con fonti e cosa significano per te.", "Riepilogo settimanale delle notizie cripto con cifre chiave, notizie per categoria, fonti, agenda e archivio.")),
 "archive": dict(
   de=M("archiv.html", "Das Krypto-Jahr 2026, Monat für Monat | CryptoLumora", "Das Krypto-Jahr 2026 im Überblick: die wichtigsten Ereignisse jedes Monats, Bitcoin, Regulierung und Hacks, mit Quellen.", "Archiv der Krypto-News 2026 Monat für Monat, mit Balkendiagramm der monatlichen Bitcoin-Entwicklung."),
   it=M("archivio.html", "L'anno cripto 2026, mese per mese | CryptoLumora", "L'anno cripto 2026 in sintesi: i fatti principali di ogni mese, il bitcoin, le regole e gli attacchi hacker, con fonti.", "Archivio delle notizie cripto del 2026 mese per mese, con un grafico a barre dei risultati mensili del bitcoin.")),
 "dayarchive": dict(
   de=M("tagesarchiv.html", "Krypto-News Tag für Tag: das Tagesarchiv | CryptoLumora", "Jede tägliche Krypto-Aktualisierung seit dem 22. Dezember 2026 vollständig: Zahlen, Meldungen mit Quellen und was sie bedeuteten. Mit Suche und Filtern nach Monat, Land und Thema.", "Tagesarchiv der täglichen Krypto-Aktualisierungen seit dem 22. Dezember 2026, neueste zuerst, jeder Tag vollständig mit Zahlen, Meldungen, Quellen, Suche und Filtern nach Monat, Land und Thema."),
   it=M("archivio-giornaliero.html", "Notizie cripto giorno per giorno: l'archivio giornaliero | CryptoLumora", "Ogni aggiornamento cripto quotidiano dal 22 dicembre 2026 per intero: cifre, notizie con fonti e cosa significavano. Con ricerca e filtri per mese, paese e argomento.", "Archivio giornaliero degli aggiornamenti cripto dal 22 dicembre 2026, i più recenti prima, ogni giorno per intero con cifre, notizie, fonti, ricerca e filtri per mese, paese e argomento.")),
 "prices": dict(
   de=M("kurse.html", "Kryptokurse in Euro und Merkliste | CryptoLumora", "Live-Kurse der 50 größten Kryptowährungen in Euro, mit Suche, Merkliste, Marktstimmung und Umrechner.", "Tabelle mit Kryptokursen in Euro, Suche, Sortierung, Merkliste, Marktstimmung und Umrechner."),
   it=M("quotazioni.html", "Quotazioni cripto in euro e lista preferiti | CryptoLumora", "Quotazioni in tempo reale delle 50 maggiori criptovalute in euro, con ricerca, lista preferiti, sentiment di mercato e convertitore.", "Tabella delle quotazioni cripto in euro con ricerca, ordinamento, preferiti, sentiment e convertitore.")),
 "portfolio": dict(
   de=M("portfolio.html", "Portfolio verfolgen und Streuung prüfen | CryptoLumora", "Verfolgen Sie Ihr Krypto-Portfolio privat im eigenen Browser: Wert, Gewinn oder Verlust, Aufteilung und ein Streuungs-Check.", "Privater Krypto-Portfolio-Tracker im Browser mit Aufteilungsbalken und Warnungen bei zu wenig Streuung."),
   it=M("portafoglio.html", "Monitora il portafoglio e la diversificazione | CryptoLumora", "Segui il tuo portafoglio cripto in privato nel browser: valore, guadagno o perdita, ripartizione e controllo della diversificazione.", "Strumento privato per monitorare il portafoglio cripto nel browser, con barre di ripartizione e avvisi di scarsa diversificazione.")),
 "learn": dict(
   de=M("lernen.html", "Krypto lernen: von Bitcoin bis Wallet | CryptoLumora", "Ein vollständiger Ratgeber: was Krypto ist, wie eine Blockchain funktioniert, Bitcoin, Ethereum, Altcoins, Stablecoins und sichere Aufbewahrung.", "Ausführlicher Einsteiger-Ratgeber mit Kapiteln zu Blockchain, Bitcoin, Ethereum, Altcoins, Stablecoins und Wallets."),
   it=M("impara.html", "Impara le cripto: da bitcoin ai wallet | CryptoLumora", "Una guida completa: cosa sono le cripto, come funziona una blockchain, bitcoin, ethereum, altcoin, stablecoin e come custodirle in sicurezza.", "Lunga guida per principianti con capitoli su blockchain, bitcoin, ethereum, altcoin, stablecoin e wallet.")),
 "strategies": dict(
   de=M("strategien.html", "Krypto-Strategien erklärt und Sparplan-Rechner | CryptoLumora", "Sparplan (DCA), Kaufen und Halten, Rebalancing und Gewinne mit Plan mitnehmen: ehrlich erklärt, mit Rechner und Checkliste.", "Erklärung von Krypto-Strategien wie Sparplan, Kaufen und Halten und Rebalancing, mit Rechner und Checkliste. Keine Kaufempfehlung."),
   it=M("strategie.html", "Strategie cripto spiegate e calcolatore PAC | CryptoLumora", "Piano di accumulo (DCA), comprare e tenere, ribilanciare e prendere profitto con un piano: spiegati con onestà, con calcolatore e checklist.", "Spiegazione delle strategie cripto come PAC, comprare e tenere e ribilanciamento, con calcolatore e checklist. Nessun consiglio di acquisto.")),
 "risks": dict(
   de=M("risiken.html", "Krypto-Risiken und Betrug erkennen | CryptoLumora", "Die echten Risiken von Krypto: Kursstürze, alles auf eine Coin, Hebel, Betrug, Phishing und Hacks. Mit Warnsignalen, Selbsttest und wo Sie Betrug in Ihrem Land melden.", "Seite über Krypto-Risiken und Betrug mit Warnsignalen, Selbsttest und Meldestellen im eigenen Land."),
   it=M("rischi.html", "I rischi delle cripto e come riconoscere le truffe | CryptoLumora", "I veri rischi delle cripto: crolli, tutto su una moneta, leva, truffe, phishing e attacchi. Con segnali d'allarme, autotest e dove denunciare una frode nel tuo paese.", "Pagina sui rischi delle cripto e sulle truffe con segnali d'allarme, autotest e dove denunciare nel proprio paese.")),
 "glossary": dict(
   de=M("glossar.html", "Krypto-Glossar von A bis Z | CryptoLumora", "Über sechzig Krypto-Begriffe verständlich erklärt, von Airdrop bis Zero-Knowledge-Beweis.", "Durchsuchbares Glossar mit Krypto-Begriffen von A bis Z und kurzen Erklärungen."),
   it=M("glossario.html", "Glossario cripto dalla A alla Z | CryptoLumora", "Oltre sessanta termini cripto spiegati con chiarezza, da airdrop a prova a conoscenza zero.", "Glossario consultabile di termini cripto dalla A alla Z con brevi spiegazioni.")),
 "tips": dict(
   de=M("tipps.html", "Krypto-Tipps: acht Sicherheits-Checklisten | CryptoLumora", "Praktische Tipps zum Abhaken: Wiederherstellungsphrase sicher aufbewahren, Phishing erkennen, Kosten vergleichen, zuerst einen Test senden, Steuerunterlagen führen und ruhig bleiben.", "Praktische Tipps und Checklisten für Krypto-Nutzer: Wallet-Sicherheit, Phishing, Kosten, Testtransaktion, Steuerunterlagen, 2FA, was bei Betrug zu tun ist und ruhig bleiben. Keine Kaufempfehlung."),
   it=M("consigli.html", "Consigli cripto: otto checklist di sicurezza | CryptoLumora", "Consigli pratici da spuntare: custodire la frase di recupero, riconoscere il phishing, confrontare i costi, inviare prima un test, tenere i registri per le tasse e restare calmi.", "Consigli pratici e checklist per chi usa le cripto: sicurezza del wallet, phishing, costi, transazione di prova, registri fiscali, 2FA, cosa fare in caso di frode e restare calmi. Nessun consiglio di acquisto.")),
 "about": dict(
   de=M("ueber-uns.html", "Über CryptoLumora und Kontakt", "Wer wir sind, wie der Wochenüberblick entsteht, wie wir Geld verdienen und wie Sie uns erreichen.", "Über-uns-Seite einer europäischen Krypto-Informationsseite mit Arbeitsweise, Unabhängigkeit, Werbung und Kontakt."),
   it=M("chi-siamo.html", "Chi siamo e contatti | CryptoLumora", "Chi siamo, come nasce il riepilogo settimanale, come guadagniamo e come contattarci.", "Pagina chi siamo di un sito europeo di informazione cripto: metodo, indipendenza, pubblicità e contatti.")),
 "privacy": dict(
   de=M("datenschutz.html", "Datenschutz und Cookies | CryptoLumora", "Welche Daten CryptoLumora verarbeitet, welche Cookies Google AdSense nutzt und wie Sie Ihre Einwilligung verwalten.", "Datenschutzerklärung einer Website mit Google-AdSense-Werbung, lokalem Browserspeicher und DSGVO-Rechten."),
   it=M("privacy.html", "Privacy e cookie | CryptoLumora", "Quali dati tratta CryptoLumora, quali cookie usa Google AdSense e come gestire il tuo consenso.", "Informativa privacy di un sito con annunci Google AdSense, memoria locale del browser e diritti GDPR.")),
 "disclaimer": dict(
   de=M("haftungsausschluss.html", "Haftungsausschluss | CryptoLumora", "CryptoLumora bietet allgemeine Informationen und keine Anlageberatung. Hier lesen Sie den vollständigen Haftungsausschluss.", "Rechtlicher Hinweis einer Krypto-Informationsseite: keine Anlageberatung, Risiken, Haftung und Werbung."),
   it=M("note-legali.html", "Note legali | CryptoLumora", "CryptoLumora fornisce informazioni generali, non consulenza sugli investimenti. Leggi qui le note legali complete.", "Note legali di un sito di informazione cripto: nessuna consulenza, rischi, responsabilità e pubblicità.")),
 "g-EU": dict(
   de=M("europa.html", "Krypto in Europa: MiCA, DAC8 und Ihre Rechte | CryptoLumora", "Die europäischen Regeln, die jede Krypto-Nutzerin und jeder Nutzer kennen sollte: MiCA-Zulassungen, DAC8-Meldungen, Travel Rule und wie Sie eine Plattform prüfen.", "Ratgeber zu den EU-Regeln für Krypto: MiCA, DAC8, Travel Rule und Links zu Steuerbehörden und Aufsichten je Land."),
   it=M("europa.html", "Cripto in Europa: MiCA, DAC8 e i tuoi diritti | CryptoLumora", "Le regole europee che ogni utente di cripto dovrebbe conoscere: autorizzazioni MiCA, comunicazioni DAC8, travel rule e come verificare una piattaforma.", "Guida alle regole UE sulle cripto: MiCA, DAC8, travel rule e link a fisco e autorità per paese.")),
}
NEWGUIDES = [
    P("g-DE", ["tools.js"], hot=True,
      en=M("germany.html", "Crypto in Germany: rules and tax 2026 | CryptoLumora", "Crypto in Germany: buying safely, MiCA and BaFin, the one-year holding period, the €1,000 exemption limit and the planned reform.", "Guide to crypto for people in Germany: BaFin supervision, MiCA, the holding period and exemption limit with a calculator."),
      de=M("deutschland.html", "Krypto in Deutschland: Regeln und Steuern 2026 | CryptoLumora", "Krypto in Deutschland: sicher kaufen, MiCA und BaFin, die einjährige Haltefrist, die Freigrenze von 1.000 € und die geplante Reform.", "Ratgeber zu Krypto für Menschen in Deutschland: BaFin-Aufsicht, MiCA, Haltefrist und Freigrenze mit Rechner.")),
    P("g-IT", ["tools.js"], hot=True,
      en=M("italy.html", "Crypto in Italy: rules and the 33% tax 2026 | CryptoLumora", "Crypto in Italy: buying safely, MiCA, CONSOB and the Bank of Italy, the 33% tax on crypto gains since 2026 and what to declare.", "Guide to crypto for people in Italy: CONSOB supervision, MiCA, the 33% substitute tax with a calculator and the RW and RT sections."),
      it=M("italia.html", "Cripto in Italia: regole e tassa del 33% nel 2026 | CryptoLumora", "Cripto in Italia: comprare in sicurezza, MiCA, CONSOB e Banca d'Italia, l'imposta del 33% sulle plusvalenze dal 2026 e cosa dichiarare.", "Guida alle cripto per chi vive in Italia: vigilanza CONSOB, MiCA, imposta sostitutiva del 33% con calcolatore e quadri RW e RT.")),
    P("g-AT", ["tools.js"], hot=True,
      en=M("austria.html", "Crypto in Austria: rules and the 27.5% tax 2026 | CryptoLumora", "Crypto in Austria: buying safely, MiCA and the FMA, the flat 27.5% tax on gains with no tax-free holding period, and what to declare.", "Guide to crypto for people in Austria: FMA supervision, MiCA, the 27.5% special tax rate with a calculator and annex E 1kv."),
      de=M("oesterreich.html", "Krypto in Österreich: Regeln und 27,5 % Steuer 2026 | CryptoLumora", "Krypto in Österreich: sicher kaufen, MiCA und FMA, die pauschale Steuer von 27,5 % auf Gewinne ohne steuerfreie Haltefrist und was Sie erklären müssen.", "Ratgeber zu Krypto für Menschen in Österreich: FMA-Aufsicht, MiCA, der besondere Steuersatz von 27,5 % mit Rechner und Beilage E 1kv.")),
    P("g-GB", ["tools.js"], hot=True,
      en=M("united-kingdom.html", "Crypto in the United Kingdom: FCA rules and tax 2026 | CryptoLumora", "Crypto in the United Kingdom: no MiCA, FCA registration and advert rules, no FSCS protection, Capital Gains Tax at 18%/24% above a £3,000 allowance, and the new regime from 25 October 2027.", "Guide to crypto for people in the United Kingdom: FCA registration and financial promotion rules, no FSCS cover, Capital Gains Tax with a calculator, Self Assessment and CARF reporting."))
]
for _p in PAGES:
    _p.update(EXTRA.get(_p["key"], {}))
_i = [i for i, _p in enumerate(PAGES) if _p["key"] == "g-EU"][0]
PAGES[_i:_i] = NEWGUIDES

BY = {p["key"]: p for p in PAGES}
GUIDE = {c: BY["g-" + c] for c in COUNTRIES}

NAV = {
    "en": [("news", "News"), ("prices", "Prices"), ("portfolio", "Portfolio"), ("learn", "Learn"), ("GUIDE", ""), ("strategies", "Strategies"), ("risks", "Risks")],
    "nl": [("news", "Nieuws"), ("prices", "Koersen"), ("portfolio", "Portefeuille"), ("learn", "Leren"), ("GUIDE", ""), ("strategies", "Strategieën"), ("risks", "Gevaren")],
    "fr": [("news", "Actualité"), ("prices", "Cours"), ("portfolio", "Portefeuille"), ("learn", "Apprendre"), ("GUIDE", ""), ("strategies", "Stratégies"), ("risks", "Risques")],
    "es": [("news", "Noticias"), ("prices", "Precios"), ("portfolio", "Cartera"), ("learn", "Aprender"), ("GUIDE", ""), ("strategies", "Estrategias"), ("risks", "Riesgos")],
    "de": [("news", "News"), ("prices", "Kurse"), ("portfolio", "Portfolio"), ("learn", "Lernen"), ("GUIDE", ""), ("strategies", "Strategien"), ("risks", "Risiken")],
    "it": [("news", "Notizie"), ("prices", "Quotazioni"), ("portfolio", "Portafoglio"), ("learn", "Impara"), ("GUIDE", ""), ("strategies", "Strategie"), ("risks", "Rischi")],
}
FOOT = {
    "en": [[("news", "This week's news"), ("archive", "2026 archive"), ("dayarchive", "Day archive"), ("prices", "Prices and watchlist"), ("portfolio", "Portfolio tracker"), ("glossary", "Glossary")],
           [("learn", "Crypto for beginners"), ("GUIDE", "Rules and taxes %s"), ("strategies", "Strategies and DCA"), ("risks", "Risks and scams"), ("tips", "Tips & tricks")],
           [("about", "About and contact"), ("privacy", "Privacy and cookies"), ("disclaimer", "Disclaimer")]],
    "nl": [[("news", "Nieuws van de week"), ("archive", "Archief 2026"), ("dayarchive", "Dagarchief"), ("prices", "Koersen en volglijst"), ("portfolio", "Portefeuille opvolgen"), ("glossary", "Woordenlijst")],
           [("learn", "Crypto voor beginners"), ("GUIDE", "Regels en belastingen %s"), ("strategies", "Strategieën en DCA"), ("risks", "Gevaren en oplichting"), ("tips", "Tips en trucs")],
           [("about", "Over ons en contact"), ("privacy", "Privacy en cookies"), ("disclaimer", "Disclaimer")]],
    "fr": [[("news", "L'actualité de la semaine"), ("archive", "Archives 2026"), ("dayarchive", "Archives quotidiennes"), ("prices", "Cours et liste de suivi"), ("portfolio", "Suivi de portefeuille"), ("glossary", "Glossaire")],
           [("learn", "La crypto pour débutants"), ("GUIDE", "Règles et fiscalité %s"), ("strategies", "Stratégies et DCA"), ("risks", "Risques et arnaques"), ("tips", "Conseils pratiques")],
           [("about", "À propos et contact"), ("privacy", "Confidentialité et cookies"), ("disclaimer", "Avertissement")]],
    "es": [[("news", "Noticias de la semana"), ("archive", "Archivo 2026"), ("dayarchive", "Archivo diario"), ("prices", "Precios y lista"), ("portfolio", "Seguimiento de cartera"), ("glossary", "Glosario")],
           [("learn", "Cripto para principiantes"), ("GUIDE", "Normas e impuestos %s"), ("strategies", "Estrategias y DCA"), ("risks", "Riesgos y estafas"), ("tips", "Consejos prácticos")],
           [("about", "Sobre nosotros y contacto"), ("privacy", "Privacidad y cookies"), ("disclaimer", "Aviso legal")]],
    "de": [[("news", "News der Woche"), ("archive", "Archiv 2026"), ("dayarchive", "Tagesarchiv"), ("prices", "Kurse und Merkliste"), ("portfolio", "Portfolio-Tracker"), ("glossary", "Glossar")],
           [("learn", "Krypto für Einsteiger"), ("GUIDE", "Regeln und Steuern %s"), ("strategies", "Strategien und Sparplan"), ("risks", "Risiken und Betrug"), ("tips", "Tipps und Tricks")],
           [("about", "Über uns und Kontakt"), ("privacy", "Datenschutz und Cookies"), ("disclaimer", "Haftungsausschluss")]],
    "it": [[("news", "Notizie della settimana"), ("archive", "Archivio 2026"), ("dayarchive", "Archivio giornaliero"), ("prices", "Quotazioni e lista"), ("portfolio", "Monitora il portafoglio"), ("glossary", "Glossario")],
           [("learn", "Cripto per principianti"), ("GUIDE", "Regole e tasse %s"), ("strategies", "Strategie e PAC"), ("risks", "Rischi e truffe"), ("tips", "Consigli pratici")],
           [("about", "Chi siamo e contatti"), ("privacy", "Privacy e cookie"), ("disclaimer", "Note legali")]],
}
DATA = lambda lang: [f"news-{lang}.js", f"archive-{lang}.js", "markt-data.js"]

HOT = """<script type="module">const h=self.claude?.hot,$=i=>document.getElementById(i),v=e=>/checkbox|radio/.test(e.type)?e.checked:e.value,was={},t={},L=new Promise(r=>addEventListener('DOMContentLoaded',r)).then(()=>document.querySelectorAll('input,textarea,select').forEach(e=>{if(/^[cr]|-o/.test(e.type)||!/[^a-z](file|select-m.*|pass(wd|words?|code|phrase|port)?|pwd|[a-z]*(secret|token)|(api|private)[\\W_]*keys?|cc(n.*)?|(credit|debit)?card(n.*)?|cv[vc]|security[\\W_]*(code|num.*)|ssn|iban|pin(code)?|t?otp|(account|routing)[\\W_]*n(um(ber)?|o)|one-time)[^a-z]/i.test(['',e.type,e.id,e.name,e.autocomplete,e.ariaLabel,e.placeholder,e.labels?.[0]?.textContent,''].join().replace(/[A-Z]+/g,c=>' '+c)))was[e.id]=v(e)}));let n=0;for(const x of['keydown','pointerdown'])addEventListener(x,e=>e.isTrusted&&(n=0),true);addEventListener('input',e=>{t[e.target.id]=1;h?.snapshot(()=>({_:Object.keys(t).filter(i=>i in was&&$(i)).map(i=>[i,was[i],v($(i))]),n:n+1}))},true);h?.ready(async d=>{await L;if((n=d.n|0)<9)d._?.forEach(([i,a,b])=>{const e=$(i),c=e&&v(e);if(e&&was[i]===a&&c!==b)if(b===!!b)e.click();else if(e.value=b,e.value!==b)e.value=c;else for(const x of['input','change'])e.dispatchEvent(new Event(x,{bubbles:true}))})})</script>"""
STACK = """<script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script>"""

# ---------- adressen ----------
def langs_of(p):
    return [l for l in LANGS if l in p]

def rel(frm, to, file):
    """Relatief adres van een pagina in taal 'to', gezien vanuit een pagina in taal 'frm'."""
    f = "" if file == "index.html" else file
    if frm == to:
        return file
    up = "" if frm == "en" else "../"
    path = up + DIRS[to] + f
    return path or "./"

def url_of(p, lang):
    f = p[lang]["file"]
    return SITE + DIRS[lang] + ("" if f == "index.html" else f)

def guide_href(c, lang):
    g = GUIDE[c]
    if lang in g:
        return g[lang]["file"], False
    return rel(lang, "en", g["en"]["file"]), True

def guide_links(lang, text, anchor="", cls="", current_key=None):
    out = []
    for c in COUNTRIES:
        href, en = guide_href(c, lang)
        label = html.escape(text % IN[lang][c]) + (T[lang]["inen"] if en else "")
        cur = ' aria-current="page"' if current_key == "g-" + c else ""
        out.append(f'<a data-only="{c}" href="{href}{anchor}"{cls}{cur}>{label}</a>')
    return "".join(out)

def guide_menu(lang, current_key=None):
    """Alle landgidsen onder één uitklapknop in het hoofdmenu.

    Vroeger stond er per land een verborgen link in het menu en toonde CSS
    alleen het eigen land. Toen GB erbij kwam zonder CSS-regel, werden alle
    links tegelijk zichtbaar en overlapte het menu. Eén korte knop met een
    uitklappaneel blijft leesbaar, ook als er later landen bijkomen.
    """
    links = []
    for c in COUNTRIES:
        href, en = guide_href(c, lang)
        label = html.escape(CN[lang][c] if c == "EU" else CN_SHORT[lang][c]) + (T[lang]["inen"] if en else "")
        cur = ' aria-current="page"' if current_key == "g-" + c else ""
        links.append(f'<a href="{href}"{cur}>{label}</a>')
    cur = " cur" if (current_key or "").startswith("g-") else ""
    chev = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '
            'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>')
    return (f'<div class="nav-drop"><button class="nav-drop-btn{cur}" id="countries-btn" type="button" '
            f'aria-expanded="false" aria-controls="countries-menu">{NAVCOUNTRIES[lang]}{chev}</button>'
            f'<div class="nav-drop-p" id="countries-menu">{"".join(links)}</div></div>')

def expand(body, lang, key):
    def reg(_):
        return "".join(f'<span data-only="{c}">{REG[c] if c != "EU" else REG["EU"][lang]}</span>' for c in COUNTRIES)
    body = body.replace("{{reg}}", reg(None))
    body = re.sub(r"\{\{ghref:(\w\w)\}\}", lambda m: guide_href(m.group(1), lang)[0], body)
    body = re.sub(r"\{\{in:(\w\w)\}\}", lambda m: IN[lang][m.group(1)], body)
    body = re.sub(r"\{\{guide(#[\w-]+)?:([^}]*)\}\}", lambda m: guide_links(lang, m.group(2), m.group(1) or ""), body)
    body = body.replace("{{email}}", EMAIL)
    body = body.replace("{{homecards}}", HC.country_cards(lang)).replace("{{toolcards}}", HC.tool_cards(lang))
    body = body.replace("{{stat}}", RC.spans(RC.STAT, lang)).replace("{{trade}}", RC.spans(RC.TRADE, lang))
    body = body.replace("{{report}}", RC.report_html(lang))
    body = re.sub(r"\{\{(?:ghref|guide|in|reg)[^}]*\}\}", lambda m: expand(m.group(0), lang, key), body) if "{{" in body else body
    assert "{{" not in body, (lang, key, body[body.index("{{"):body.index("{{") + 60])
    return body

# ---------- vroege script in de kop: thema, land en taal ----------
def early_script(p, lang):
    alts = {l: rel(lang, l, p[l]["file"]) for l in langs_of(p) if l != lang}
    return ("<script>(function(){var d=document.documentElement,ls=null;try{ls=localStorage}catch(e){}"
            "try{var t=ls&&(ls.getItem('cb-theme')||sessionStorage.getItem('cb-theme'));if(t){d.setAttribute('data-cb',t);d.style.setProperty('color-scheme',t,'important')}}catch(e){}"
            # land: eigen keuze > tijdzone > regio van de browsertaal > EU
            "var C=null;try{C=ls&&ls.getItem('cb-country')}catch(e){}"
            "if(!/^(BE|NL|FR|ES|DE|IT|AT|GB|EU)$/.test(C||'')){var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}"
            "C={'Europe/Brussels':'BE','Europe/Amsterdam':'NL','Europe/Paris':'FR','Europe/Madrid':'ES','Atlantic/Canary':'ES','Africa/Ceuta':'ES','Europe/Berlin':'DE','Europe/Busingen':'DE','Europe/Rome':'IT','Europe/Vienna':'AT','Europe/London':'GB'}[z]||'';"
            "if(!C){var L=navigator.languages||[navigator.language||''];for(var i=0;i<L.length&&!C;i++){var r=(String(L[i]).split('-')[1]||'').toUpperCase();if(/^(BE|NL|FR|ES|DE|IT|AT|GB)$/.test(r))C=r}}"
            "C=C||'EU'}d.setAttribute('data-country',C);"
            # taal: eigen keuze > browsertaal; zoekrobots worden niet doorgestuurd
            "var ua=navigator.userAgent||'';if(/bot|crawl|spider|slurp|mediapartners|adsbot|lighthouse|headless|preview/i.test(ua))return;"
            f"var A={json.dumps(alts)},s=null;try{{s=ls&&ls.getItem('cb-lang')}}catch(e){{}}"
            "var want=s;if(!want){var N=navigator.languages||[navigator.language||''];for(var j=0;j<N.length&&!want;j++){var x=String(N[j]).slice(0,2).toLowerCase();if(/^(nl|en|fr|es|de|it)$/.test(x))want=x}}"
            f"if(want&&want!=='{lang}'&&A[want])location.replace(A[want]+location.hash)}})()</script>")

def head(p, lang):
    m = p[lang]
    t, d = html.escape(m["title"]), html.escape(m["desc"])
    pre = "" if lang == "en" else "../"
    alts = "".join(f'<link rel="alternate" hreflang="{l}" href="{url_of(p, l)}">\n' for l in langs_of(p))
    xdef = url_of(p, "en" if "en" in p else langs_of(p)[0])
    ld = ""
    if p["key"] == "home":
        ld = '<script type="application/ld+json">' + json.dumps({
            "@context": "https://schema.org", "@type": "WebSite", "name": BRAND, "url": url_of(p, lang),
            "inLanguage": lang, "description": m["desc"],
            "publisher": {"@type": "Organization", "name": BRAND, "url": SITE, "logo": SITE + "assets/icon-512.png"}
        }, ensure_ascii=False) + '</script>\n'
    pages = {k: rel(lang, lang, BY[k][lang]["file"]) for k in ("news", "archive", "dayarchive", "risks", "prices")}
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t}</title>
<meta name="claude:search" content="{html.escape(m['search'])}">
{early_script(p, lang)}
<meta name="description" content="{d}">
<link rel="canonical" href="{url_of(p, lang)}">
{alts}<link rel="alternate" hreflang="x-default" href="{xdef}">
<meta name="google-adsense-account" content="{PUB}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{BRAND}">
<meta property="og:locale" content="{OGLOC[lang]}">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:url" content="{url_of(p, lang)}">
<meta property="og:image" content="{SITE}assets/og-image-{lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#12223a">
<link rel="icon" href="{pre}assets/favicon.png" type="image/png" sizes="64x64">
<link rel="icon" href="{pre}assets/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="{pre}assets/apple-touch-icon.png">
<link rel="stylesheet" href="{pre}assets/{asset_v('site.css')}">
<link rel="stylesheet" href="{pre}assets/{asset_v('pages.css')}">
<script>window.CB_PAGES={json.dumps(pages)}</script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={PUB}" crossorigin="anonymous"></script>
{ld}{STACK if p.get('stack') else ''}
</head>
<body data-page="{p['key']}">
"""

def switcher(p, lang):
    tx = T[lang]
    links = []
    for l in LANGS:
        if l in p:
            href = rel(lang, l, p[l]["file"])
        else:  # deze pagina bestaat niet in die taal: naar de startpagina van die taal
            href = rel(lang, l, "index.html")
        cur = ' aria-current="true"' if l == lang else ""
        links.append(f'<a href="{href}" hreflang="{l}" lang="{l}" data-setlang="{l}"{cur}>{LANGNAME[l]}</a>')
    btns = "".join(f'<button type="button" data-setcountry="{c}">{html.escape(CN_SHORT[lang][c])}</button>' for c in COUNTRIES)
    return f"""<details class="loc" id="loc">
<summary class="lang" aria-label="{tx['locl']}" title="{tx['locl']}"><span>{lang.upper()}</span><span class="cc" aria-hidden="true"></span></summary>
<div class="loc-p">
<p class="loc-h">{tx['lang']}</p>
<div class="loc-g">{''.join(links)}</div>
<p class="loc-h">{tx['country']}</p>
<div class="loc-g">{btns}</div>
<p class="loc-n">{tx['locnote']}</p>
</div>
</details>"""

def header(p, lang):
    tx, pre = T[lang], ("" if lang == "en" else "../")
    nav = []
    for k, n in NAV[lang]:
        if k == "GUIDE":
            nav.append(guide_menu(lang, current_key=p["key"]))
        else:
            cur = " aria-current=page" if k == p["key"] else ""
            nav.append(f'<a href="{BY[k][lang]["file"]}"{cur}>{n}</a>')
    risks = BY["risks"][lang]["file"] if p["key"] in BY and lang in p else BY["risks"][lang]["file"]
    return f"""<a class="sr" href="#main">{tx['skip']}</a>
<div class="risk"><span data-only="BE">{tx['riskBE']}</span> <span data-only="NL FR ES DE IT AT GB EU">{tx['risk']}</span> <a href="{risks}">{tx['riskl']}</a></div>
<header class="top"><div class="wrap">
<a class="logo" href="index.html" aria-label="{BRAND}, {tx['home']}"><img class="lg-l" src="{pre}assets/logo-light.png" alt="" width="218" height="34"><img class="lg-d" src="{pre}assets/logo-dark.png" alt="" width="218" height="34"></a>
<nav class="nav" id="nav" aria-label="Menu">
{chr(10).join(nav)}
</nav>
<button class="icon-btn menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="{tx['menu']}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
{switcher(p, lang)}
<button class="icon-btn" id="theme-btn" type="button" aria-label="{tx['theme']}"></button>
</div></header>
<main id="main">
"""

def footer(p, lang):
    tx, pre = T[lang], ("" if lang == "en" else "../")
    cols = []
    for i, (h, links) in enumerate(zip([tx["h1"], tx["h2"], tx["h3"]], FOOT[lang])):
        items = []
        for k, n in links:
            if k == "GUIDE":
                items.append("<li>" + guide_links(lang, n) + "</li>")
            else:
                items.append(f'<li><a href="{BY[k][lang]["file"]}">{n}</a></li>')
        if i == 2:
            items.append(f'<li><button class="linkish" type="button" data-consent>{tx["consent"]}</button></li>')
        cols.append(f'<div><h4>{h}</h4><ul>{"".join(items)}</ul></div>')
    data_files = DATA(lang) + ([f"daily-{lang}.js"] if p["key"] == "news" else []) + ([f"dagarchief-{lang}.js"] if p["key"] == "dayarchive" else [])
    data = "".join(f'<script src="{pre}assets/{f}"></script>\n' for f in data_files)
    scripts = "".join(f'<script src="{pre}assets/{asset_v(j)}"></script>\n' for j in p["js"])
    return f"""</main>
<footer class="foot"><div class="wrap">
<div class="cols">
<div><a class="logo" href="index.html" aria-label="{BRAND}, {tx['home']}"><img src="{pre}assets/logo-dark.png" alt="" width="230" height="36"></a>
<p style="margin-top:14px;font-size:15px">{tx['about']}</p></div>
{''.join(cols)}
</div>
<div class="legal">
<p><strong style="color:#fff"><span data-only="BE">{tx['riskBE']}</span> <span data-only="NL FR ES DE IT AT GB EU">{tx['risk']}</span></strong> <span data-only="BE">{tx['l1']}</span> <a href="{BY['risks'][lang]['file']}">{tx['l2']}</a>.</p>
<p>{tx['l3']}</p>
<p>&copy; 2026 {BRAND} &middot; {DOMAIN}</p>
</div>
</div></footer>
{data}<script src="{pre}assets/{asset_v('app.js')}"></script>
{scripts}{HOT + chr(10) if p.get('hot') else ''}</body>
</html>
"""

def build():
    for l in LANGS:
        if DIRS[l]:
            (OUT / DIRS[l]).mkdir(exist_ok=True)
    urls, count, missing = [], 0, []
    for p in PAGES:
        for lang in langs_of(p):
            src = SRC / lang / p[lang]["file"]
            if not src.exists():
                missing.append(f"{lang}/{p[lang]['file']}")
                continue
            body = expand(src.read_text(encoding="utf-8"), lang, p["key"])
            doc = head(p, lang) + header(p, lang) + body + footer(p, lang)
            (OUT / DIRS[lang] / p[lang]["file"]).write_text(doc, encoding="utf-8")
            urls.append((p, lang))
            count += 1
    sm = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    # nieuwspagina's: lastmod = datum van de dagupdate (iso-veld in daily-en.js),
    # zodat een rebuild de dagelijkse sitemap-verversing niet terugdraait
    daily = OUT / "assets/daily-en.js"
    m = re.search(r'\biso:\s*"(\d{4}-\d{2}-\d{2})"', daily.read_text(encoding="utf-8")) if daily.exists() else None
    news_lastmod = m.group(1) if m else "2026-12-22"
    for p, lang in urls:
        alts = "".join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{url_of(p, l)}"/>' for l in langs_of(p))
        lastmod = news_lastmod if p["key"] in ("news", "dayarchive") else ("2026-12-30" if p["key"] == "g-GB" else ("2026-12-25" if p["key"] in ("g-AT", "g-EU") else "2026-12-22"))
        sm.append(f"<url><loc>{url_of(p, lang)}</loc><lastmod>{lastmod}</lastmod>{alts}</url>")
    sm.append("</urlset>")
    (OUT / "sitemap.xml").write_text("\n".join(sm) + "\n", encoding="utf-8")
    (OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n", encoding="utf-8")
    (OUT / "ads.txt").write_text(f"google.com, {PUB.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n", encoding="utf-8")
    (OUT / "CNAME").write_text(f"www.{DOMAIN}\n", encoding="utf-8")
    (OUT / f"{INDEXNOW_KEY}.txt").write_text(INDEXNOW_KEY, encoding="utf-8")
    print("gebouwd:", count, "pagina's", ("| ONTBREEKT: " + " ".join(missing)) if missing else "")

if __name__ == "__main__":
    build()
