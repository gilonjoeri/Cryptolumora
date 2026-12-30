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
        ("30 december 2026", "Gids Nederland: we schreven dat een koersdaling tijdens het jaar je box 3-heffing niet verandert. Dat was onvolledig. Is je werkelijke rendement lager dan het forfaitaire, dan betaal je via de tegenbewijsregeling over het werkelijke rendement."),
        ("30 december 2026", "Gids België: toegevoegd dat je bij een verkoop tot eind 2030 van je hogere aankoopprijs mag uitgaan voor crypto die je vóór 2026 kocht."),
        ("30 december 2026", "Dagupdate: het ESMA-advies over stablecoins dateert van 8 oktober 2026. We noemden alleen 29 december, de dag waarop een medium erover schreef.")]),
    "en": ("Corrections", "We correct mistakes as soon as possible. This is what we changed in our content.", [
        ("30 December 2026", "Netherlands guide: we wrote that a price fall during the year does not change your box 3 tax. That was incomplete. If your actual return is lower than the deemed return, you pay on the actual return through the counter-evidence scheme."),
        ("30 December 2026", "Belgium guide: added that for sales up to the end of 2030 you may use your higher purchase price for crypto bought before 2026."),
        ("30 December 2026", "Daily update: the ESMA opinion on stablecoins dates from 8 October 2026. We only mentioned 29 December, the day a news outlet wrote about it.")]),
    "fr": ("Corrections", "Nous corrigeons les erreurs dès que possible. Voici ce que nous avons modifié sur le fond.", [
        ("30 décembre 2026", "Guide Pays-Bas : nous écrivions qu'une baisse des cours en cours d'année ne change rien à l'impôt box 3. C'était incomplet. Si votre rendement réel est inférieur au rendement forfaitaire, vous êtes imposé sur le rendement réel grâce au régime de la preuve contraire."),
        ("30 décembre 2026", "Guide Belgique : ajout de la possibilité d'utiliser, pour les ventes jusqu'à fin 2030, votre prix d'achat plus élevé pour les cryptos achetées avant 2026."),
        ("30 décembre 2026", "Mise à jour quotidienne : l'avis de l'ESMA sur les stablecoins date du 8 octobre 2026. Nous ne mentionnions que le 29 décembre, jour où un média en a parlé.")]),
    "es": ("Correcciones", "Corregimos los errores lo antes posible. Esto es lo que hemos cambiado en el contenido.", [
        ("30 de diciembre de 2026", "Guía de Países Bajos: escribimos que una caída del precio durante el año no cambia el impuesto de box 3. Era incompleto. Si tu rendimiento real es menor que el estimado, pagas por el rendimiento real mediante el régimen de contraprueba."),
        ("30 de diciembre de 2026", "Guía de Bélgica: añadido que en ventas hasta finales de 2030 puedes usar tu precio de compra más alto para criptos compradas antes de 2026."),
        ("30 de diciembre de 2026", "Actualización diaria: la opinión de la ESMA sobre stablecoins es del 8 de octubre de 2026. Solo mencionábamos el 29 de diciembre, el día en que un medio informó de ella.")]),
    "de": ("Berichtigungen", "Fehler berichtigen wir so schnell wie möglich. Das haben wir inhaltlich geändert.", [
        ("30. Dezember 2026", "Ratgeber Niederlande: Wir schrieben, ein Kursrückgang im Laufe des Jahres ändere nichts an der Box-3-Steuer. Das war unvollständig. Ist die tatsächliche Rendite niedriger als die fiktive, wird über die Gegenbeweisregelung die tatsächliche Rendite besteuert."),
        ("30. Dezember 2026", "Ratgeber Belgien: ergänzt, dass bei Verkäufen bis Ende 2030 der höhere Kaufpreis für vor 2026 gekaufte Kryptowerte angesetzt werden darf."),
        ("30. Dezember 2026", "Tagesupdate: Die ESMA-Stellungnahme zu Stablecoins stammt vom 8. Oktober 2026. Wir nannten nur den 29. Dezember, den Tag, an dem ein Medium darüber berichtete.")]),
    "it": ("Correzioni", "Correggiamo gli errori il prima possibile. Ecco cosa abbiamo modificato nei contenuti.", [
        ("30 dicembre 2026", "Guida Paesi Bassi: scrivevamo che un calo dei prezzi durante l'anno non cambia l'imposta box 3. Era incompleto. Se il rendimento effettivo è inferiore a quello presunto, paghi sul rendimento effettivo tramite il regime della prova contraria."),
        ("30 dicembre 2026", "Guida Belgio: aggiunto che per le vendite fino alla fine del 2030 puoi usare il tuo prezzo di acquisto più alto per le cripto comprate prima del 2026."),
        ("30 dicembre 2026", "Aggiornamento quotidiano: il parere dell'ESMA sulle stablecoin è dell'8 ottobre 2026. Citavamo solo il 29 dicembre, il giorno in cui un giornale ne ha scritto.")]),
}

UITGEVER = {"nl": ("Verantwoordelijke uitgever", "Ondernemingsnummer"), "en": ("Publisher", "Company number"), "fr": ("Éditeur responsable ", "Numéro d'entreprise "),
            "es": ("Editor responsable", "Número de empresa"), "de": ("Verantwortlich für den Inhalt", "Unternehmensnummer"), "it": ("Editore responsabile", "Numero d'impresa")}

NIET_GEVONDEN = {"en": ("Page not found", "This page does not exist (any more). Go to the home page"), "nl": ("Pagina niet gevonden", "Deze pagina bestaat niet (meer). Ga naar de startpagina"),
                 "fr": ("Page introuvable", "Cette page n'existe pas ou plus. Aller à la page d'accueil"), "es": ("Página no encontrada", "Esta página no existe o ya no está. Ir a la página de inicio"),
                 "de": ("Seite nicht gefunden", "Diese Seite gibt es nicht (mehr). Zur Startseite"), "it": ("Pagina non trovata", "Questa pagina non esiste (più). Vai alla pagina iniziale")}


def vertrouwen(lang, esc):
    t, p = BRONNEN[lang]
    ct, cp, lijst = CORRECTIES[lang]
    return (f'<h2 id="bronnen">{esc(t)}</h2>\n<p>{esc(p)}</p>\n<h2 id="correcties">{esc(ct)}</h2>\n<p>{esc(cp)}</p>\n<ul>'
            + "".join(f"<li><strong>{esc(d)}.</strong> {esc(x)}</li>" for d, x in lijst) + "</ul>")
