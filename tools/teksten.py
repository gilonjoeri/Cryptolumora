#!/usr/bin/env python3
"""Vaste teksten in zes talen die op meer dan één pagina of buiten de bronpagina's nodig zijn:
bronnenbeleid en correcties (Over ons), uitgeversgegevens, taalvoorstel en de 404-pagina."""

BRONNEN = {
    "nl": ("Welke bronnen we gebruiken", "Voor belastingen en regels vertrekken we van officiële bronnen: belastingdiensten, toezichthouders en Europese wetgeving. Die staan onderaan elke landgids. Voor marktnieuws gebruiken we vakmedia, en waar het kan verwijzen we ook naar het oorspronkelijke bericht van het bedrijf of de overheid."),
    "en": ("Which sources we use", "For taxes and rules we start from official sources: tax authorities, supervisors and European legislation. They are listed at the bottom of each country guide. For market news we use trade media, and where possible we also link to the original announcement by the company or authority."),
    "fr": ("Quelles sources nous utilisons", "Pour la fiscalité et les règles, nous partons de sources officielles : administrations fiscales, régulateurs et législation européenne. Elles figurent en bas de chaque guide pays. Pour l'actualité des marchés, nous utilisons la presse spécialisée et renvoyons si possible à l'annonce d'origine de l'entreprise ou de l'autorité."),
    "es": ("Qué fuentes usamos", "Para impuestos y normas partimos de fuentes oficiales: agencias tributarias, supervisores y legislación europea. Están al final de cada guía de país. Para las noticias de mercado usamos medios especializados y, cuando es posible, enlazamos también al anuncio original de la empresa o la autoridad."),
    "de": ("Welche Quellen wir nutzen", "Bei Steuern und Regeln gehen wir von amtlichen Quellen aus: Steuerbehörden, Aufsichten und europäische Gesetze. Sie stehen am Ende jedes Länderratgebers. Für Marktnachrichten nutzen wir Fachmedien und verlinken wenn möglich auch die ursprüngliche Mitteilung des Unternehmens oder der Behörde."),
    "it": ("Quali fonti usiamo", "Per tasse e regole partiamo da fonti ufficiali: agenzie fiscali, autorità di vigilanza e normativa europea. Sono in fondo a ogni guida paese. Per le notizie di mercato usiamo la stampa di settore e, quando possibile, rimandiamo anche all'annuncio originale dell'azienda o dell'autorità."),
}

# Nieuwste correctie bovenaan. Elke fout die we verbeteren komt hier bij, in alle zes talen.
CORRECTIES = {
    "nl": ("Correcties", "Fouten verbeteren we zo snel mogelijk. Hier staat wat we inhoudelijk aanpasten.", [
        ('30 december 2026', 'Gids België: we schreven dat je elk buitenlands cryptoplatform moet melden bij de Nationale Bank. Dat was te stellig: de plicht hangt af van het soort platform.'),
        ("30 december 2026", "Gids Nederland: we schreven dat een koersdaling tijdens het jaar je box 3-heffing niet verandert. Dat was onvolledig. Is je werkelijke rendement lager dan het forfaitaire, dan betaal je via de tegenbewijsregeling over het werkelijke rendement."),
        ("30 december 2026", "Gids België: toegevoegd dat je bij een verkoop tot eind 2030 van je hogere aankoopprijs mag uitgaan voor crypto die je vóór 2026 kocht."),
        ("30 december 2026", "Dagupdate: het ESMA-advies over stablecoins dateert van 8 oktober 2026. We noemden alleen 29 december, de dag waarop een medium erover schreef.")]),
    "en": ("Corrections", "We correct mistakes as soon as possible. This is what we changed in our content.", [
        ('30 December 2026', 'Belgium guide: we wrote that every foreign crypto platform must be reported to the National Bank. That was too firm: the obligation depends on the type of platform.'),
        ("30 December 2026", "Netherlands guide: we wrote that a price fall during the year does not change your box 3 tax. That was incomplete. If your actual return is lower than the deemed return, you pay on the actual return through the counter-evidence scheme."),
        ("30 December 2026", "Belgium guide: added that for sales up to the end of 2030 you may use your higher purchase price for crypto bought before 2026."),
        ("30 December 2026", "Daily update: the ESMA opinion on stablecoins dates from 8 October 2026. We only mentioned 29 December, the day a news outlet wrote about it.")]),
    "fr": ("Corrections", "Nous corrigeons les erreurs dès que possible. Voici ce que nous avons modifié sur le fond.", [
        ('30 décembre 2026', "Guide Belgique : nous écrivions que toute plateforme crypto étrangère doit être signalée à la Banque nationale. C'était trop catégorique : l'obligation dépend du type de plateforme."),
        ("30 décembre 2026", "Guide Pays-Bas : nous écrivions qu'une baisse des cours en cours d'année ne change rien à l'impôt box 3. C'était incomplet. Si votre rendement réel est inférieur au rendement forfaitaire, vous êtes imposé sur le rendement réel grâce au régime de la preuve contraire."),
        ("30 décembre 2026", "Guide Belgique : ajout de la possibilité d'utiliser, pour les ventes jusqu'à fin 2030, votre prix d'achat plus élevé pour les cryptos achetées avant 2026."),
        ("30 décembre 2026", "Mise à jour quotidienne : l'avis de l'ESMA sur les stablecoins date du 8 octobre 2026. Nous ne mentionnions que le 29 décembre, jour où un média en a parlé.")]),
    "es": ("Correcciones", "Corregimos los errores lo antes posible. Esto es lo que hemos cambiado en el contenido.", [
        ('30 de diciembre de 2026', 'Guía de Bélgica: escribimos que toda plataforma cripto extranjera debe comunicarse al Banco Nacional. Era demasiado tajante: la obligación depende del tipo de plataforma.'),
        ("30 de diciembre de 2026", "Guía de Países Bajos: escribimos que una caída del precio durante el año no cambia el impuesto de box 3. Era incompleto. Si tu rendimiento real es menor que el estimado, pagas por el rendimiento real mediante el régimen de contraprueba."),
        ("30 de diciembre de 2026", "Guía de Bélgica: añadido que en ventas hasta finales de 2030 puedes usar tu precio de compra más alto para criptos compradas antes de 2026."),
        ("30 de diciembre de 2026", "Actualización diaria: la opinión de la ESMA sobre stablecoins es del 8 de octubre de 2026. Solo mencionábamos el 29 de diciembre, el día en que un medio informó de ella.")]),
    "de": ("Berichtigungen", "Fehler berichtigen wir so schnell wie möglich. Das haben wir inhaltlich geändert.", [
        ('30. Dezember 2026', 'Ratgeber Belgien: Wir schrieben, jede ausländische Krypto-Plattform müsse der Nationalbank gemeldet werden. Das war zu pauschal: Die Pflicht hängt von der Art der Plattform ab.'),
        ("30. Dezember 2026", "Ratgeber Niederlande: Wir schrieben, ein Kursrückgang im Laufe des Jahres ändere nichts an der Box-3-Steuer. Das war unvollständig. Ist die tatsächliche Rendite niedriger als die fiktive, wird über die Gegenbeweisregelung die tatsächliche Rendite besteuert."),
        ("30. Dezember 2026", "Ratgeber Belgien: ergänzt, dass bei Verkäufen bis Ende 2030 der höhere Kaufpreis für vor 2026 gekaufte Kryptowerte angesetzt werden darf."),
        ("30. Dezember 2026", "Tagesupdate: Die ESMA-Stellungnahme zu Stablecoins stammt vom 8. Oktober 2026. Wir nannten nur den 29. Dezember, den Tag, an dem ein Medium darüber berichtete.")]),
    "it": ("Correzioni", "Correggiamo gli errori il prima possibile. Ecco cosa abbiamo modificato nei contenuti.", [
        ('30 dicembre 2026', "Guida Belgio: scrivevamo che ogni piattaforma cripto estera va segnalata alla Banca nazionale. Era troppo categorico: l'obbligo dipende dal tipo di piattaforma."),
        ("30 dicembre 2026", "Guida Paesi Bassi: scrivevamo che un calo dei prezzi durante l'anno non cambia l'imposta box 3. Era incompleto. Se il rendimento effettivo è inferiore a quello presunto, paghi sul rendimento effettivo tramite il regime della prova contraria."),
        ("30 dicembre 2026", "Guida Belgio: aggiunto che per le vendite fino alla fine del 2030 puoi usare il tuo prezzo di acquisto più alto per le cripto comprate prima del 2026."),
        ("30 dicembre 2026", "Aggiornamento quotidiano: il parere dell'ESMA sulle stablecoin è dell'8 ottobre 2026. Citavamo solo il 29 dicembre, il giorno in cui un giornale ne ha scritto.")]),
}

UITGEVER = {"nl": ("Verantwoordelijke uitgever", "Ondernemingsnummer"), "en": ("Publisher", "Company number"), "fr": ("Éditeur responsable ", "Numéro d'entreprise "),
            "es": ("Editor responsable", "Número de empresa"), "de": ("Verantwortlich für den Inhalt", "Unternehmensnummer"), "it": ("Editore responsabile", "Numero d'impresa")}

NIET_GEVONDEN = {"en": ("Page not found", "This page does not exist (any more). Go to the home page"), "nl": ("Pagina niet gevonden", "Deze pagina bestaat niet (meer). Ga naar de startpagina"),
                 "fr": ("Page introuvable", "Cette page n'existe pas ou plus. Aller à la page d'accueil"), "es": ("Página no encontrada", "Esta página no existe o ya no está. Ir a la página de inicio"),
                 "de": ("Seite nicht gefunden", "Diese Seite gibt es nicht (mehr). Zur Startseite"), "it": ("Pagina non trovata", "Questa pagina non esiste (più). Vai alla pagina iniziale")}


# Veelgestelde vragen per gids: titel, dan (vraag, antwoord). Taal zonder vragen = niets tonen.
FAQ = {"g-BE": {
    "nl": ("Veelgestelde vragen", [
        ("Hoeveel belasting betaal je op crypto in België?", "Als gewone belegger betaal je 10% op de winst die je verzilvert boven € 10.000 per jaar. Verzilver je in 2026 € 13.000 winst, dan betaal je 10% op € 3.000, dus € 300. Bij speculatie is het tarief 33%."),
        ("Betaal je belasting als je crypto gewoon bijhoudt?", "Nee. Zolang je niet verkoopt, ruilt of ermee betaalt, is er geen meerwaarde en dus geen belasting, ook niet als de koers sterk stijgt."),
        ("Is bitcoin ruilen voor een andere munt belast?", "Ja. Fiscaal verkoop je de ene munt en koop je de andere. De winst op dat moment telt mee, ook als er geen euro op je rekening komt. Noteer daarom ook bij elke ruil de waarde in euro."),
        ("Hebben koppels samen recht op € 20.000 vrijstelling?", "De vrijstelling geldt per persoon. Bij een gezamenlijke aangifte heeft elke partner recht op € 10.000, maar alleen voor de meerwaarden die hij of zij zelf moet aangeven. Je kunt je ongebruikte deel dus niet zomaar aan je partner geven."),
        ("Mag je verliezen op crypto aftrekken?", "Ja, van je winsten in hetzelfde jaar. Blijft er een verlies over, dan kun je dat niet meenemen naar het volgende jaar. Dat is een verschil met de vrijstelling, waarvan je wel een klein deel kunt overdragen."),
        ("Welke prijs gebruik je voor crypto van vóór 2026?", "In principe de waarde op 31 december 2025. Kocht je duurder, dan mag je tot eind 2030 van je echte aankoopprijs uitgaan als je die kunt bewijzen. Voorbeeld: je kocht voor € 9.000, op 31 december 2025 was dat € 6.000 waard en je verkoopt in 2027 voor € 8.000. Je hebt dan geen belastbare winst."),
        ("Wanneer geef je je cryptowinst aan?", "Winst uit 2026 geef je zelf aan in de aangifte die je in 2027 indient. Een cryptoplatform houdt geen Belgische belasting in. De vrijstelling en de aftrek van verliezen krijg je ook via die aangifte.")]),
    "fr": ("Questions fréquentes", [
        ("Combien d'impôt paie-t-on sur la crypto en Belgique ?", "Un investisseur ordinaire paie 10 % sur les plus-values réalisées au-delà de 10 000 € par an. Si vous réalisez 13 000 € de plus-values en 2026, vous payez 10 % sur 3 000 €, soit 300 €. En cas de spéculation, le taux est de 33 %."),
        ("Faut-il payer un impôt si l'on garde simplement ses cryptos ?", "Non. Tant que vous ne vendez pas, n'échangez pas et ne payez pas avec vos cryptos, il n'y a pas de plus-value réalisée et donc pas d'impôt, même si le cours monte fortement."),
        ("Échanger du bitcoin contre une autre crypto est-il imposable ?", "Oui. Fiscalement, vous vendez une crypto et en achetez une autre. Le gain à ce moment-là compte, même si aucun euro n'arrive sur votre compte. Notez donc aussi la valeur en euros à chaque échange."),
        ("Un couple a-t-il droit à 20 000 € d'exonération ?", "L'exonération s'applique par personne. En cas de déclaration commune, chaque partenaire a droit à 10 000 €, mais seulement pour les plus-values qu'il ou elle doit déclarer. Vous ne pouvez donc pas simplement céder la partie inutilisée à votre partenaire."),
        ("Peut-on déduire ses pertes en crypto ?", "Oui, des plus-values de la même année. S'il reste une perte, elle ne se reporte pas à l'année suivante. C'est différent de l'exonération, dont une petite partie peut être reportée."),
        ("Quel prix utiliser pour les cryptos achetées avant 2026 ?", "En principe, la valeur au 31 décembre 2025. Si vous avez payé plus cher, vous pouvez utiliser votre prix d'achat réel jusqu'à fin 2030, à condition de pouvoir le prouver. Exemple : vous avez acheté pour 9 000 €, cela valait 6 000 € au 31 décembre 2025 et vous vendez en 2027 pour 8 000 €. Vous n'avez alors pas de plus-value imposable."),
        ("Quand déclarer ses gains en crypto ?", "Vous déclarez vous-même les gains de 2026 dans la déclaration introduite en 2027. Une plateforme crypto ne retient pas d'impôt belge. L'exonération et la déduction des pertes s'obtiennent aussi par cette déclaration.")]),
}}


def faq_html(key, lang, esc):
    if lang not in FAQ.get(key, {}):
        return ""
    titel, vragen = FAQ[key][lang]
    return f'<h2 id="faq">{esc(titel)}</h2>\n' + "".join(f"<h3>{esc(v)}</h3>\n<p>{esc(a)}</p>\n" for v, a in vragen) + "\n"


def vertrouwen(lang, esc):
    t, p = BRONNEN[lang]
    ct, cp, lijst = CORRECTIES[lang]
    return (f'<h2 id="bronnen">{esc(t)}</h2>\n<p>{esc(p)}</p>\n<h2 id="correcties">{esc(ct)}</h2>\n<p>{esc(cp)}</p>\n<ul>'
            + "".join(f"<li><strong>{esc(d)}.</strong> {esc(x)}</li>" for d, x in lijst) + "</ul>")
