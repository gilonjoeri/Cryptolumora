#!/usr/bin/env python3
"""Pagina 'Crypto-belasting vergelijken': dezelfde winst in acht landen, in zes talen.

De rekenregels staan op twee plaatsen die gelijk moeten blijven: hier (voor de voorbeeldcijfers
die al in de HTML staan) en in docs/assets/vergelijk.js (voor de rekentool in de browser).
tools/controle.py vergelijkt beide. Verandert een tarief? Pas dan ook de landgids, tools.js en
de tekst hieronder aan.
"""
import html

esc = lambda s: html.escape(str(s), quote=True)
ORDER = ["BE", "NL", "FR", "ES", "DE", "IT", "AT", "GB"]
VOORBEELD = dict(winst=15000, waarde=30000, lang=False, tarief=30)
GBP = 1.15  # aanname: 1 pond is ongeveer 1,15 euro

FILES = {"en": "crypto-tax-comparison.html", "nl": "crypto-belasting-vergelijken.html", "fr": "comparer-fiscalite-crypto.html",
         "es": "comparar-impuestos-cripto.html", "de": "krypto-steuern-vergleich.html", "it": "confronto-tasse-cripto.html"}

ES_SCALE = [(6000, .19), (50000, .21), (200000, .23), (300000, .27), (float("inf"), .30)]


def bereken(winst, waarde, lang, tarief):
    es, prev = 0, 0
    for top, r in ES_SCALE:
        if winst > prev:
            es += (min(winst, top) - prev) * r
        prev = top
    gb = max(0, winst - 3000 * GBP)
    return {
        "BE": max(0, winst - 10000) * .10,
        "NL": min(max(0, waarde - 59357) * .06, winst) * .36,
        "FR": winst * .314,
        "ES": es,
        "DE": 0 if lang or winst < 1000 else winst * min(45, max(0, tarief)) / 100,
        "IT": winst * .33,
        "AT": winst * .275,
        "GB": gb * .24, "GB_laag": gb * .18,
    }


def getal(v, lang):
    s = f"{round(v):,}"
    if lang == "en":
        return "€" + s
    s = s.replace(",", "\u202f" if lang == "fr" else ".")
    return f"€\u00a0{s}" if lang == "nl" else f"{s}\u00a0€"


X = {
 "nl": dict(
  title="Crypto-belasting vergelijken: 8 Europese landen | CryptoLumora",
  desc="Hoeveel belasting betaal je op dezelfde cryptowinst in België, Nederland, Frankrijk, Spanje, Duitsland, Italië, Oostenrijk en het VK? Met rekentool en uitleg.",
  kicker="Eigen vergelijking · regels van 2026", h1="Dezelfde cryptowinst, acht landen: wie betaalt wat?",
  lead="Vul je winst in en zie naast elkaar wat een particuliere belegger er in 2026 op betaalt. Het verschil loopt op van niets tot een derde van je winst.",
  calc="Vergelijk met je eigen bedragen", winst="Winst die je dit jaar verzilverde (€)", waarde="Waarde van je crypto op 1 januari (€)",
  waardeh="Telt alleen voor Nederland", lang="Hoe lang had je de crypto?", kort="Een jaar of korter", langer="Langer dan een jaar", langh="Telt alleen voor Duitsland",
  tarief="Persoonlijk tarief in Duitsland (%)", tariefh="Tussen 14 en 45",
  land="Land", taks="Geschatte belasting", deel="Deel van je winst", gids="Gids", lees="Bekijk de regels",
  gbnote="18% in de basisschijf, 24% daarboven", cap="Geschatte belasting per land, van laag naar hoog",
  est="Vereenvoudigde schatting voor een particulier zonder andere beleggingswinsten. Geen belastingadvies.",
  h_verschil="Waarin de landen echt verschillen",
  p_verschil="Het tarief is maar de helft van het verhaal. Of ruilen telt, of er een vrijstelling is en of lang bewaren helpt, maakt vaak meer verschil.",
  th=["Land", "Vrijstelling", "Ruil van munt naar munt", "Lang bewaren helpt?", "Verlies aftrekken"],
  rows=dict(
   BE=["€ 10.000 per jaar, samen met aandelen en fondsen", "Belast", "Nee", "Ja, in hetzelfde jaar"],
   NL=["€ 59.357 vermogen (peildatum 1 januari)", "Geen gevolg", "Nee", "Ja, via het werkelijke rendement"],
   FR=["Alleen als je verkopen samen hoogstens € 305 zijn", "Niet belast", "Nee", "Ja, in hetzelfde jaar"],
   ES=["Geen", "Belast", "Nee", "Ja, daarna nog vier jaar"],
   DE=["Winst onder € 1.000 (vrijgrens)", "Belast", "Ja: na een jaar belastingvrij", "Ja, ook vorig jaar en later"],
   IT=["Geen", "Niet belast bij gelijksoortige munten", "Nee", "Ja, daarna nog vier jaar"],
   AT=["Geen (alleen een algemene grens van € 22)", "Niet belast", "Nee", "Ja, in hetzelfde jaar"],
   GB=["£ 3.000 per belastingjaar", "Belast", "Nee", "Ja, ook in latere jaren"]),
  h_valt="Drie dingen die opvallen",
  valt=["<strong>Lang bewaren loont alleen in Duitsland.</strong> Na meer dan een jaar is de winst daar belastingvrij. In de zeven andere landen is er zo'n termijn niet. In België kan heel kortlopend handelen wel als speculatie gelden, en dan is het tarief hoger.",
        "<strong>Nederland belast vermogen, geen winst.</strong> Met minder dan € 59.357 aan totaal vermogen in box 3 betaal je niets, hoe groot je winst ook was. Daarboven kun je ook belasting betalen in een jaar zonder verkoop.",
        "<strong>Een ruil kan een belastbare verkoop zijn.</strong> In België, Spanje, Duitsland en het VK telt bitcoin omwisselen voor ether als verkopen. Wie dat niet bijhoudt, komt bij de aangifte voor verrassingen te staan."],
  h_hoe="Zo rekenen we",
  hoe=["<strong>België:</strong> 10% boven € 10.000, bij normaal beheer. Bij speculatie geldt 33%.",
       "<strong>Nederland:</strong> box 3 zonder fiscale partner en zonder ander vermogen. We nemen het laagste van het forfaitaire rendement (6,00%) en je ingevulde winst, maal 36%.",
       "<strong>Frankrijk:</strong> flat tax van 31,4%, in de veronderstelling dat je voor meer dan € 305 verkocht.",
       "<strong>Spanje:</strong> schijven van 19, 21, 23, 27 en 30%, zonder ander spaarinkomen.",
       "<strong>Duitsland:</strong> je persoonlijke tarief als de winst € 1.000 of meer is en je de crypto een jaar of korter had, zonder kerkbelasting.",
       "<strong>Italië:</strong> 33%. De jaarlijkse heffing van 0,2% op de waarde komt daar nog bij en zit niet in dit bedrag.",
       "<strong>Oostenrijk:</strong> 27,5%, voor crypto gekocht na 28 februari 2021.",
       "<strong>Verenigd Koninkrijk:</strong> 18 of 24% boven £ 3.000, omgerekend aan £ 1 = € 1,15 (een aanname). De balk toont 24%."],
  warn="<strong>Je kiest niet zelf waar je belasting betaalt.</strong> Dat hangt af van het land waar je fiscaal woont, niet van je platform. Gebruik deze pagina om te begrijpen hoe jouw land zich verhoudt tot de buren, niet als reden om te verhuizen.",
  src="De officiële bronnen staan onderaan elke landgids. Laatst nagekeken op 30 december 2026.",
  card="Vergelijk 8 landen", cardp="Zie wat dezelfde winst kost in België, Nederland, Duitsland en vijf andere landen.", foot="Belasting vergelijken"),
 "en": dict(
  title="Compare crypto tax in 8 European countries | CryptoLumora",
  desc="How much tax do you pay on the same crypto gain in Belgium, the Netherlands, France, Spain, Germany, Italy, Austria and the UK? With calculator and explanation.",
  kicker="Our own comparison · 2026 rules", h1="The same crypto gain, eight countries: who pays what?",
  lead="Enter your gain and see side by side what a private investor pays on it in 2026. The difference runs from nothing to a third of your profit.",
  calc="Compare with your own amounts", winst="Gain you realised this year (€)", waarde="Value of your crypto on 1 January (€)",
  waardeh="Only matters for the Netherlands", lang="How long did you hold the crypto?", kort="A year or less", langer="More than a year", langh="Only matters for Germany",
  tarief="Personal tax rate in Germany (%)", tariefh="Between 14 and 45",
  land="Country", taks="Estimated tax", deel="Share of your gain", gids="Guide", lees="See the rules",
  gbnote="18% in the basic-rate band, 24% above it", cap="Estimated tax per country, from low to high",
  est="Simplified estimate for a private person without other investment gains. Not tax advice.",
  h_verschil="Where the countries really differ",
  p_verschil="The rate is only half the story. Whether swaps count, whether there is an exemption and whether holding for longer helps often makes more difference.",
  th=["Country", "Exemption", "Swapping coin for coin", "Does holding longer help?", "Deducting losses"],
  rows=dict(
   BE=["€10,000 a year, shared with shares and funds", "Taxed", "No", "Yes, in the same year"],
   NL=["€59,357 of wealth (on 1 January)", "No effect", "No", "Yes, through your actual return"],
   FR=["Only if your sales total €305 or less", "Not taxed", "No", "Yes, in the same year"],
   ES=["None", "Taxed", "No", "Yes, and four years after"],
   DE=["Gains below €1,000 (a cliff, not an allowance)", "Taxed", "Yes: tax-free after a year", "Yes, also last year and later"],
   IT=["None", "Not taxed for similar coins", "No", "Yes, and four years after"],
   AT=["None (only a general €22 limit)", "Not taxed", "No", "Yes, in the same year"],
   GB=["£3,000 per tax year", "Taxed", "No", "Yes, also in later years"]),
  h_valt="Three things that stand out",
  valt=["<strong>Holding for longer only pays off in Germany.</strong> After more than a year the gain is tax-free there. The seven other countries have no such period. In Belgium, very short-term trading can count as speculation, and then the rate is higher.",
        "<strong>The Netherlands taxes wealth, not gains.</strong> With less than €59,357 of total wealth in box 3 you pay nothing, however large your gain. Above that you can owe tax even in a year without a sale.",
        "<strong>A swap can be a taxable sale.</strong> In Belgium, Spain, Germany and the UK, exchanging bitcoin for ether counts as selling. Anyone who does not keep track of that is in for a surprise at tax time."],
  h_hoe="How we calculate",
  hoe=["<strong>Belgium:</strong> 10% above €10,000 under normal management. Speculation is taxed at 33%.",
       "<strong>Netherlands:</strong> box 3 without a tax partner and without other wealth. We take the lower of the deemed return (6.00%) and the gain you entered, times 36%.",
       "<strong>France:</strong> flat tax of 31.4%, assuming you sold for more than €305.",
       "<strong>Spain:</strong> bands of 19, 21, 23, 27 and 30%, without other savings income.",
       "<strong>Germany:</strong> your personal rate if the gain is €1,000 or more and you held the crypto for a year or less, without church tax.",
       "<strong>Italy:</strong> 33%. The yearly 0.2% tax on the value comes on top and is not included in this amount.",
       "<strong>Austria:</strong> 27.5%, for crypto bought after 28 February 2021.",
       "<strong>United Kingdom:</strong> 18 or 24% above £3,000, converted at £1 = €1.15 (an assumption). The bar shows 24%."],
  warn="<strong>You do not choose where you pay tax.</strong> That depends on the country where you are tax resident, not on your platform. Use this page to understand how your country compares with its neighbours, not as a reason to move.",
  src="The official sources are listed at the bottom of each country guide. Last checked on 30 December 2026.",
  card="Compare 8 countries", cardp="See what the same gain costs in Belgium, the Netherlands, Germany and five other countries.", foot="Compare crypto tax"),
 "fr": dict(
  title="Comparer la fiscalité crypto de 8 pays européens | CryptoLumora",
  desc="Combien d'impôt paie-t-on sur le même gain crypto en Belgique, aux Pays-Bas, en France, en Espagne, en Allemagne, en Italie, en Autriche et au Royaume-Uni ?",
  kicker="Notre comparaison · règles de 2026", h1="Le même gain crypto, huit pays : qui paie quoi ?",
  lead="Indiquez votre gain et comparez ce qu'un investisseur particulier paie en 2026. L'écart va de zéro à un tiers de votre gain.",
  calc="Comparez avec vos propres montants", winst="Gain réalisé cette année (€)", waarde="Valeur de vos cryptos au 1er janvier (€)",
  waardeh="Ne compte que pour les Pays-Bas", lang="Combien de temps avez-vous détenu les cryptos ?", kort="Un an ou moins", langer="Plus d'un an", langh="Ne compte que pour l'Allemagne",
  tarief="Taux d'imposition personnel en Allemagne (%)", tariefh="Entre 14 et 45",
  land="Pays", taks="Impôt estimé", deel="Part de votre gain", gids="Guide", lees="Voir les règles",
  gbnote="18 % dans la tranche de base, 24 % au-delà", cap="Impôt estimé par pays, du plus bas au plus élevé",
  est="Estimation simplifiée pour un particulier sans autres gains de placement. Pas un conseil fiscal.",
  h_verschil="Là où les pays diffèrent vraiment",
  p_verschil="Le taux ne dit pas tout. L'imposition des échanges, l'existence d'une exonération et l'effet d'une longue détention comptent souvent davantage.",
  th=["Pays", "Exonération", "Échange crypto contre crypto", "Une longue détention aide-t-elle ?", "Déduction des pertes"],
  rows=dict(
   BE=["10 000 € par an, partagés avec les actions et les fonds", "Imposé", "Non", "Oui, la même année"],
   NL=["59 357 € de patrimoine (au 1er janvier)", "Sans effet", "Non", "Oui, via le rendement réel"],
   FR=["Seulement si vos ventes ne dépassent pas 305 € au total", "Non imposé", "Non", "Oui, la même année"],
   ES=["Aucune", "Imposé", "Non", "Oui, puis pendant quatre ans"],
   DE=["Gains inférieurs à 1 000 € (seuil, pas abattement)", "Imposé", "Oui : exonéré après un an", "Oui, aussi l'année précédente et ensuite"],
   IT=["Aucune", "Non imposé entre cryptos similaires", "Non", "Oui, puis pendant quatre ans"],
   AT=["Aucune (seulement une limite générale de 22 €)", "Non imposé", "Non", "Oui, la même année"],
   GB=["3 000 £ par année fiscale", "Imposé", "Non", "Oui, aussi les années suivantes"]),
  h_valt="Trois points à retenir",
  valt=["<strong>Conserver longtemps n'est récompensé qu'en Allemagne.</strong> Après plus d'un an, le gain y est exonéré. Les sept autres pays n'ont pas de tel délai. En Belgique, des opérations à très court terme peuvent toutefois passer pour de la spéculation, avec un taux plus élevé.",
        "<strong>Les Pays-Bas imposent le patrimoine, pas le gain.</strong> Avec moins de 59 357 € de patrimoine total en box 3, vous ne payez rien, quel que soit votre gain. Au-delà, vous pouvez devoir de l'impôt même sans avoir vendu.",
        "<strong>Un échange peut être une vente imposable.</strong> En Belgique, en Espagne, en Allemagne et au Royaume-Uni, échanger du bitcoin contre de l'ether revient à vendre. Sans suivi, la déclaration réserve des surprises."],
  h_hoe="Notre méthode de calcul",
  hoe=["<strong>Belgique :</strong> 10 % au-delà de 10 000 €, en gestion normale. La spéculation est imposée à 33 %.",
       "<strong>Pays-Bas :</strong> box 3 sans partenaire fiscal ni autre patrimoine. Nous prenons le plus bas entre le rendement forfaitaire (6,00 %) et le gain indiqué, multiplié par 36 %.",
       "<strong>France :</strong> flat tax de 31,4 %, en supposant plus de 305 € de ventes.",
       "<strong>Espagne :</strong> tranches de 19, 21, 23, 27 et 30 %, sans autres revenus de l'épargne.",
       "<strong>Allemagne :</strong> votre taux personnel si le gain atteint 1 000 € et si vous avez détenu les cryptos un an ou moins, sans impôt d'église.",
       "<strong>Italie :</strong> 33 %. L'impôt annuel de 0,2 % sur la valeur s'y ajoute et n'est pas compris dans ce montant.",
       "<strong>Autriche :</strong> 27,5 %, pour les cryptos achetées après le 28 février 2021.",
       "<strong>Royaume-Uni :</strong> 18 ou 24 % au-delà de 3 000 £, convertis à 1 £ = 1,15 € (hypothèse). La barre montre 24 %."],
  warn="<strong>Vous ne choisissez pas où vous payez l'impôt.</strong> Cela dépend de votre pays de résidence fiscale, pas de votre plateforme. Utilisez cette page pour situer votre pays par rapport à ses voisins, pas comme une raison de déménager.",
  src="Les sources officielles figurent en bas de chaque guide pays. Dernière vérification le 30 décembre 2026.",
  card="Comparer 8 pays", cardp="Voyez ce que coûte le même gain en Belgique, en France, en Allemagne et dans cinq autres pays.", foot="Comparer la fiscalité"),
 "es": dict(
  title="Comparar impuestos cripto en 8 países europeos | CryptoLumora",
  desc="¿Cuánto se paga por la misma ganancia cripto en Bélgica, Países Bajos, Francia, España, Alemania, Italia, Austria y Reino Unido? Con calculadora y explicación.",
  kicker="Comparación propia · normas de 2026", h1="La misma ganancia cripto, ocho países: ¿quién paga qué?",
  lead="Indica tu ganancia y compara lo que paga un inversor particular en 2026. La diferencia va de nada a un tercio de tu ganancia.",
  calc="Compara con tus propios importes", winst="Ganancia obtenida este año (€)", waarde="Valor de tus criptos el 1 de enero (€)",
  waardeh="Solo cuenta para Países Bajos", lang="¿Cuánto tiempo tuviste las criptos?", kort="Un año o menos", langer="Más de un año", langh="Solo cuenta para Alemania",
  tarief="Tipo impositivo personal en Alemania (%)", tariefh="Entre 14 y 45",
  land="País", taks="Impuesto estimado", deel="Parte de tu ganancia", gids="Guía", lees="Ver las normas",
  gbnote="18 % en el tramo básico, 24 % por encima", cap="Impuesto estimado por país, de menor a mayor",
  est="Estimación simplificada para un particular sin otras ganancias de inversión. No es asesoramiento fiscal.",
  h_verschil="En qué se diferencian de verdad los países",
  p_verschil="El tipo es solo la mitad de la historia. Que los intercambios tributen, que haya exención o que ayude esperar suele influir más.",
  th=["País", "Exención", "Cambiar una moneda por otra", "¿Ayuda mantener más tiempo?", "Restar pérdidas"],
  rows=dict(
   BE=["10.000 € al año, compartidos con acciones y fondos", "Tributa", "No", "Sí, en el mismo año"],
   NL=["59.357 € de patrimonio (a 1 de enero)", "Sin efecto", "No", "Sí, a través del rendimiento real"],
   FR=["Solo si tus ventas suman 305 € o menos", "No tributa", "No", "Sí, en el mismo año"],
   ES=["Ninguna", "Tributa", "No", "Sí, y cuatro años después"],
   DE=["Ganancias inferiores a 1.000 € (límite, no reducción)", "Tributa", "Sí: exento tras un año", "Sí, también el año anterior y después"],
   IT=["Ninguna", "No tributa entre criptos similares", "No", "Sí, y cuatro años después"],
   AT=["Ninguna (solo un límite general de 22 €)", "No tributa", "No", "Sí, en el mismo año"],
   GB=["3.000 £ por año fiscal", "Tributa", "No", "Sí, también en años posteriores"]),
  h_valt="Tres cosas que llaman la atención",
  valt=["<strong>Mantener más tiempo solo compensa en Alemania.</strong> Pasado más de un año, allí la ganancia está exenta. Los otros siete países no tienen un plazo así. En Bélgica, operar a muy corto plazo sí puede considerarse especulación, con un tipo más alto.",
        "<strong>Países Bajos grava el patrimonio, no la ganancia.</strong> Con menos de 59.357 € de patrimonio total en box 3 no pagas nada, por grande que sea tu ganancia. Por encima puedes deber impuestos incluso sin vender.",
        "<strong>Un intercambio puede ser una venta que tributa.</strong> En Bélgica, España, Alemania y Reino Unido, cambiar bitcoin por ether cuenta como vender. Quien no lo anota se lleva una sorpresa en la declaración."],
  h_hoe="Cómo calculamos",
  hoe=["<strong>Bélgica:</strong> 10 % por encima de 10.000 €, con gestión normal. La especulación tributa al 33 %.",
       "<strong>Países Bajos:</strong> box 3 sin pareja fiscal ni otro patrimonio. Tomamos el menor entre el rendimiento estimado (6,00 %) y la ganancia indicada, por el 36 %.",
       "<strong>Francia:</strong> flat tax del 31,4 %, suponiendo ventas de más de 305 €.",
       "<strong>España:</strong> tramos del 19, 21, 23, 27 y 30 %, sin otras rentas del ahorro.",
       "<strong>Alemania:</strong> tu tipo personal si la ganancia es de 1.000 € o más y tuviste las criptos un año o menos, sin impuesto eclesiástico.",
       "<strong>Italia:</strong> 33 %. El impuesto anual del 0,2 % sobre el valor se suma aparte y no está incluido.",
       "<strong>Austria:</strong> 27,5 %, para criptos compradas después del 28 de febrero de 2021.",
       "<strong>Reino Unido:</strong> 18 o 24 % por encima de 3.000 £, convertidas a 1 £ = 1,15 € (suposición). La barra muestra el 24 %."],
  warn="<strong>No eliges dónde pagas impuestos.</strong> Depende del país donde tienes tu residencia fiscal, no de tu plataforma. Usa esta página para entender cómo se compara tu país con sus vecinos, no como motivo para mudarte.",
  src="Las fuentes oficiales están al final de cada guía de país. Última revisión: 30 de diciembre de 2026.",
  card="Comparar 8 países", cardp="Mira cuánto cuesta la misma ganancia en España, Francia, Alemania y otros cinco países.", foot="Comparar impuestos"),
 "de": dict(
  title="Krypto-Steuern im Vergleich: 8 Länder Europas | CryptoLumora",
  desc="Wie viel Steuer fällt auf denselben Krypto-Gewinn in Belgien, den Niederlanden, Frankreich, Spanien, Deutschland, Italien, Österreich und Großbritannien an?",
  kicker="Eigener Vergleich · Regeln 2026", h1="Derselbe Krypto-Gewinn, acht Länder: Wer zahlt was?",
  lead="Geben Sie Ihren Gewinn ein und sehen Sie nebeneinander, was Privatanleger 2026 darauf zahlen. Der Unterschied reicht von nichts bis zu einem Drittel des Gewinns.",
  calc="Mit eigenen Beträgen vergleichen", winst="In diesem Jahr realisierter Gewinn (€)", waarde="Wert Ihrer Kryptowerte am 1. Januar (€)",
  waardeh="Zählt nur für die Niederlande", lang="Wie lange haben Sie die Kryptowerte gehalten?", kort="Ein Jahr oder kürzer", langer="Länger als ein Jahr", langh="Zählt nur für Deutschland",
  tarief="Persönlicher Steuersatz in Deutschland (%)", tariefh="Zwischen 14 und 45",
  land="Land", taks="Geschätzte Steuer", deel="Anteil am Gewinn", gids="Ratgeber", lees="Regeln ansehen",
  gbnote="18 % im Basissatz, 24 % darüber", cap="Geschätzte Steuer je Land, von niedrig nach hoch",
  est="Vereinfachte Schätzung für Privatpersonen ohne andere Anlagegewinne. Keine Steuerberatung.",
  h_verschil="Worin sich die Länder wirklich unterscheiden",
  p_verschil="Der Steuersatz ist nur die halbe Wahrheit. Ob ein Tausch zählt, ob es eine Freigrenze gibt und ob langes Halten hilft, macht oft mehr aus.",
  th=["Land", "Freibetrag oder Freigrenze", "Tausch von Coin zu Coin", "Hilft langes Halten?", "Verluste verrechnen"],
  rows=dict(
   BE=["10.000 € pro Jahr, gemeinsam mit Aktien und Fonds", "Steuerpflichtig", "Nein", "Ja, im selben Jahr"],
   NL=["59.357 € Vermögen (Stichtag 1. Januar)", "Ohne Folgen", "Nein", "Ja, über die tatsächliche Rendite"],
   FR=["Nur bei Verkäufen von zusammen höchstens 305 €", "Steuerfrei", "Nein", "Ja, im selben Jahr"],
   ES=["Keine", "Steuerpflichtig", "Nein", "Ja, danach noch vier Jahre"],
   DE=["Gewinne unter 1.000 € (Freigrenze)", "Steuerpflichtig", "Ja: nach einem Jahr steuerfrei", "Ja, auch im Vorjahr und später"],
   IT=["Keine", "Steuerfrei bei gleichartigen Coins", "Nein", "Ja, danach noch vier Jahre"],
   AT=["Keine (nur eine allgemeine Grenze von 22 €)", "Steuerfrei", "Nein", "Ja, im selben Jahr"],
   GB=["3.000 £ pro Steuerjahr", "Steuerpflichtig", "Nein", "Ja, auch in späteren Jahren"]),
  h_valt="Drei Dinge, die auffallen",
  valt=["<strong>Langes Halten lohnt sich nur in Deutschland.</strong> Nach mehr als einem Jahr ist der Gewinn dort steuerfrei. Die sieben anderen Länder kennen keine solche Frist. In Belgien kann sehr kurzfristiges Handeln allerdings als Spekulation gelten, dann ist der Satz höher.",
        "<strong>Die Niederlande besteuern Vermögen, nicht Gewinne.</strong> Mit weniger als 59.357 € Gesamtvermögen in Box 3 zahlen Sie nichts, egal wie hoch der Gewinn war. Darüber kann auch in einem Jahr ohne Verkauf Steuer anfallen.",
        "<strong>Ein Tausch kann ein steuerpflichtiger Verkauf sein.</strong> In Belgien, Spanien, Deutschland und Großbritannien gilt der Tausch von Bitcoin in Ether als Verkauf. Wer das nicht festhält, erlebt bei der Steuererklärung Überraschungen."],
  h_hoe="So rechnen wir",
  hoe=["<strong>Belgien:</strong> 10 % über 10.000 € bei normaler Verwaltung. Spekulation wird mit 33 % besteuert.",
       "<strong>Niederlande:</strong> Box 3 ohne Steuerpartner und ohne anderes Vermögen. Wir nehmen den niedrigeren Wert aus fiktiver Rendite (6,00 %) und eingegebenem Gewinn, mal 36 %.",
       "<strong>Frankreich:</strong> Flat Tax von 31,4 %, unter der Annahme von Verkäufen über 305 €.",
       "<strong>Spanien:</strong> Stufen von 19, 21, 23, 27 und 30 %, ohne andere Sparerträge.",
       "<strong>Deutschland:</strong> Ihr persönlicher Satz, wenn der Gewinn 1.000 € oder mehr beträgt und Sie die Kryptowerte höchstens ein Jahr hielten, ohne Kirchensteuer.",
       "<strong>Italien:</strong> 33 %. Die jährliche Steuer von 0,2 % auf den Wert kommt hinzu und ist hier nicht enthalten.",
       "<strong>Österreich:</strong> 27,5 %, für Kryptowerte, die nach dem 28. Februar 2021 gekauft wurden.",
       "<strong>Großbritannien:</strong> 18 oder 24 % über 3.000 £, umgerechnet zu 1 £ = 1,15 € (Annahme). Der Balken zeigt 24 %."],
  warn="<strong>Sie wählen nicht selbst, wo Sie Steuern zahlen.</strong> Das richtet sich nach dem Land Ihres steuerlichen Wohnsitzes, nicht nach der Plattform. Nutzen Sie diese Seite, um Ihr Land mit den Nachbarn zu vergleichen, nicht als Grund für einen Umzug.",
  src="Die amtlichen Quellen stehen am Ende jedes Länderratgebers. Zuletzt geprüft am 30. Dezember 2026.",
  card="8 Länder vergleichen", cardp="Sehen Sie, was derselbe Gewinn in Deutschland, Österreich, Belgien und fünf anderen Ländern kostet.", foot="Steuern vergleichen"),
 "it": dict(
  title="Confronto tasse cripto in 8 paesi europei | CryptoLumora",
  desc="Quante tasse si pagano sullo stesso guadagno cripto in Belgio, Paesi Bassi, Francia, Spagna, Germania, Italia, Austria e Regno Unito? Con calcolatore e spiegazione.",
  kicker="Confronto originale · regole 2026", h1="Lo stesso guadagno cripto, otto paesi: chi paga cosa?",
  lead="Inserisci il tuo guadagno e confronta quanto paga un investitore privato nel 2026. La differenza va da zero a un terzo del guadagno.",
  calc="Confronta con i tuoi importi", winst="Guadagno realizzato quest'anno (€)", waarde="Valore delle tue cripto al 1° gennaio (€)",
  waardeh="Conta solo per i Paesi Bassi", lang="Per quanto tempo hai tenuto le cripto?", kort="Un anno o meno", langer="Più di un anno", langh="Conta solo per la Germania",
  tarief="Aliquota personale in Germania (%)", tariefh="Tra 14 e 45",
  land="Paese", taks="Imposta stimata", deel="Quota del guadagno", gids="Guida", lees="Vedi le regole",
  gbnote="18% nello scaglione base, 24% oltre", cap="Imposta stimata per paese, dalla più bassa alla più alta",
  est="Stima semplificata per un privato senza altri guadagni da investimenti. Non è consulenza fiscale.",
  h_verschil="In cosa differiscono davvero i paesi",
  p_verschil="L'aliquota è solo metà della storia. Se gli scambi contano, se c'è un'esenzione e se tenere a lungo aiuta, spesso pesa di più.",
  th=["Paese", "Esenzione", "Scambio tra monete", "Tenere più a lungo aiuta?", "Dedurre le perdite"],
  rows=dict(
   BE=["10.000 € all'anno, condivisi con azioni e fondi", "Tassato", "No", "Sì, nello stesso anno"],
   NL=["59.357 € di patrimonio (al 1° gennaio)", "Nessun effetto", "No", "Sì, tramite il rendimento effettivo"],
   FR=["Solo se le vendite totali non superano 305 €", "Non tassato", "No", "Sì, nello stesso anno"],
   ES=["Nessuna", "Tassato", "No", "Sì, e nei quattro anni successivi"],
   DE=["Guadagni sotto 1.000 € (soglia, non franchigia)", "Tassato", "Sì: esente dopo un anno", "Sì, anche nell'anno precedente e dopo"],
   IT=["Nessuna", "Non tassato tra cripto simili", "No", "Sì, e nei quattro anni successivi"],
   AT=["Nessuna (solo un limite generale di 22 €)", "Non tassato", "No", "Sì, nello stesso anno"],
   GB=["3.000 £ per anno fiscale", "Tassato", "No", "Sì, anche negli anni successivi"]),
  h_valt="Tre cose che colpiscono",
  valt=["<strong>Tenere a lungo conviene solo in Germania.</strong> Dopo più di un anno lì il guadagno è esente. Gli altri sette paesi non prevedono un termine simile. In Belgio, però, operare a brevissimo termine può essere considerato speculazione, con un'aliquota più alta.",
        "<strong>I Paesi Bassi tassano il patrimonio, non il guadagno.</strong> Con meno di 59.357 € di patrimonio totale in box 3 non paghi nulla, per quanto grande sia il guadagno. Oltre quella soglia puoi dovere imposte anche senza vendere.",
        "<strong>Uno scambio può essere una vendita tassabile.</strong> In Belgio, Spagna, Germania e Regno Unito cambiare bitcoin in ether equivale a vendere. Chi non ne tiene traccia avrà sorprese nella dichiarazione."],
  h_hoe="Come calcoliamo",
  hoe=["<strong>Belgio:</strong> 10% oltre 10.000 €, con gestione normale. La speculazione è tassata al 33%.",
       "<strong>Paesi Bassi:</strong> box 3 senza partner fiscale e senza altro patrimonio. Prendiamo il minore tra il rendimento presunto (6,00%) e il guadagno inserito, per il 36%.",
       "<strong>Francia:</strong> flat tax del 31,4%, supponendo vendite oltre 305 €.",
       "<strong>Spagna:</strong> scaglioni del 19, 21, 23, 27 e 30%, senza altri redditi da risparmio.",
       "<strong>Germania:</strong> la tua aliquota personale se il guadagno è di 1.000 € o più e hai tenuto le cripto un anno o meno, senza imposta ecclesiastica.",
       "<strong>Italia:</strong> 33%. L'imposta annua dello 0,2% sul valore si aggiunge e non è inclusa in questo importo.",
       "<strong>Austria:</strong> 27,5%, per cripto acquistate dopo il 28 febbraio 2021.",
       "<strong>Regno Unito:</strong> 18 o 24% oltre 3.000 £, convertite a 1 £ = 1,15 € (ipotesi). La barra mostra il 24%."],
  warn="<strong>Non scegli tu dove pagare le tasse.</strong> Dipende dal paese in cui hai la residenza fiscale, non dalla piattaforma. Usa questa pagina per capire come si colloca il tuo paese rispetto ai vicini, non come motivo per trasferirti.",
  src="Le fonti ufficiali sono in fondo a ogni guida paese. Ultima verifica: 30 dicembre 2026.",
  card="Confronta 8 paesi", cardp="Guarda quanto costa lo stesso guadagno in Italia, Austria, Germania e in altri cinque paesi.", foot="Confronta le tasse"),
}


def pct(v, w, lang):
    p = round(v / w * 100, 1) if w else 0
    s = f"{p:.1f}"
    return s + "%" if lang == "en" else s.replace(".", ",") + ("%" if lang in ("nl", "it") else "\u00a0%")


def body(lang, namen, gids):
    """namen: landcode -> naam; gids: functie landcode -> adres van de landgids."""
    x, v = X[lang], VOORBEELD
    r = bereken(**v)
    top = max(r[c] for c in ORDER) or 1
    rijen = ""
    for c in sorted(ORDER, key=lambda c: (r[c], ORDER.index(c))):
        bedrag = getal(r[c], lang)
        if c == "GB" and round(r["GB_laag"]) != round(r["GB"]):
            bedrag = f'{getal(r["GB_laag"], lang)} – {getal(r["GB"], lang)}'
        extra = f'<small class="muted">{esc(x["gbnote"])}</small>' if c == "GB" else ""
        rijen += (f'<tr data-c="{c}"><th scope="row"><a href="{gids(c)}">{esc(namen[c])}</a>{extra}</th>'
                  f'<td class="barcel"><span class="tbar" aria-hidden="true"><i style="width:{r[c] / top * 100:.1f}%"></i></span></td>'
                  f'<td class="num"><b>{bedrag}</b></td><td class="num pc">{pct(r[c], v["winst"], lang)}</td></tr>')
    tabel2 = "".join(f'<tr><th scope="row"><a href="{gids(c)}">{esc(namen[c])}</a></th>' + "".join(f'<td data-l="{esc(h.strip(" ?¿"))}">{esc(t)}</td>' for h, t in zip(x["th"][1:], x["rows"][c])) + "</tr>" for c in ORDER)
    return f"""<section class="nhead">
<div class="wrap">
<div class="kicker">{esc(x['kicker'])}</div>
<h1>{esc(x['h1'])}</h1>
<p class="lead">{esc(x['lead'])}</p>
</div>
</section>

<section class="band">
<div class="wrap">
<div class="calc" id="calc">
<h2>{esc(x['calc'])}</h2>
<div class="fields">
<div><label for="v-winst">{esc(x['winst'])}</label><input id="v-winst" type="number" inputmode="decimal" min="0" step="any" value="{v['winst']}"></div>
<div><label for="v-waarde">{esc(x['waarde'])}</label><input id="v-waarde" type="number" inputmode="decimal" min="0" step="any" value="{v['waarde']}" aria-describedby="v-h1"><small class="muted" id="v-h1">{esc(x['waardeh'])}</small></div>
<div><label for="v-lang">{esc(x['lang'])}</label><select id="v-lang" aria-describedby="v-h2"><option value="0">{esc(x['kort'])}</option><option value="1">{esc(x['langer'])}</option></select><small class="muted" id="v-h2">{esc(x['langh'])}</small></div>
<div><label for="v-tarief">{esc(x['tarief'])}</label><input id="v-tarief" type="number" inputmode="decimal" min="14" max="45" step="any" value="{v['tarief']}" aria-describedby="v-h3"><small class="muted" id="v-h3">{esc(x['tariefh'])}</small></div>
</div>
<table class="vgl">
<caption>{esc(x['cap'])}</caption>
<thead><tr><th scope="col">{esc(x['land'])}</th><th scope="col" class="barcel"><span class="sr">{esc(x['taks'])}</span></th><th scope="col" class="num">{esc(x['taks'])}</th><th scope="col" class="num pc">{esc(x['deel'])}</th></tr></thead>
<tbody id="v-body">{rijen}</tbody>
</table>
<p class="small muted" style="margin:12px 0 0">{esc(x['est'])}</p>
</div>

<h2>{esc(x['h_verschil'])}</h2>
<p class="lead">{esc(x['p_verschil'])}</p>
<div class="scroll"><table class="regels"><thead><tr>{"".join(f'<th scope="col">{esc(t)}</th>' for t in x['th'])}</tr></thead><tbody>{tabel2}</tbody></table></div>
</div>
</section>

<section class="band alt">
<div class="wrap">
<h2>{esc(x['h_valt'])}</h2>
<div class="grid">{"".join(f'<div class="card"><p>{t}</p></div>' for t in x['valt'])}</div>
</div>
</section>

<section class="band">
<div class="wrap">
<article class="prose">
<h2>{esc(x['h_hoe'])}</h2>
<ul>{"".join(f'<li>{t}</li>' for t in x['hoe'])}</ul>
<div class="note warn">{x['warn']}</div>
<p class="small muted">{esc(x['src'])}</p>
</article>
<div class="share" data-share="{esc(x['h1'])}"></div>
</div>
</section>
"""
