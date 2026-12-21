#!/usr/bin/env python3
"""Eenmalig: voegt Duitse en Italiaanse landitems (+ ESMA-waarschuwing) toe aan nieuws- en archiefbestanden (en, nl, fr, es).
de/it worden daarna vertaald uit het Engelse bestand (tools/data_tr.py)."""
import json, re, pathlib, sys
A = pathlib.Path(__file__).resolve().parent.parent / "docs" / "assets"

def js(o):
    return json.dumps(o, ensure_ascii=False)

SRC = {
 "cms": {"url": "https://cms.law/de/deu/publication/2027-themen-die-sie-bewegen-werden/haltefrist-fuer-kryptowerte-vor-dem-aus",
         "en": "CMS – Holding period for crypto on the way out? (in German)", "nl": "CMS – Houdperiode voor crypto op de schop? (Duits)",
         "fr": "CMS – La durée de détention des cryptos bientôt supprimée ? (en allemand)", "es": "CMS – ¿Adiós al periodo de tenencia de las cripto? (en alemán)"},
 "stz": {"url": "https://www.stuttgarter-zeitung.de/wirtschaft/steuern-auf-kryptowaehrungen-wie-werden-bitcoin-und-co-ab-2027-versteuert-79872024.html",
         "en": "Stuttgarter Zeitung – How bitcoin will be taxed from 2027 (in German)", "nl": "Stuttgarter Zeitung – Zo wordt bitcoin vanaf 2027 belast (Duits)",
         "fr": "Stuttgarter Zeitung – Comment le bitcoin sera imposé dès 2027 (en allemand)", "es": "Stuttgarter Zeitung – Cómo tributará bitcoin desde 2027 (en alemán)"},
 "msa": {"url": "https://ms-aktuell.de/welt/krypto-steuer-haltefrist-17-10-2026/",
         "en": "ms-aktuell – Crypto tax ahead of reform (in German)", "nl": "ms-aktuell – Cryptobelasting voor de hervorming (Duits)",
         "fr": "ms-aktuell – La taxe crypto avant la réforme (en allemand)", "es": "ms-aktuell – El impuesto cripto antes de la reforma (en alemán)"},
 "etf": {"url": "https://extraetf.com/de/news/etf-news/krypto-schock-fuer-anleger-bundesregierung-will-steuerfreiheit-abschaffen",
         "en": "extraETF – Government wants to end tax-free crypto gains (in German)", "nl": "extraETF – Regering wil belastingvrije cryptowinst afschaffen (Duits)",
         "fr": "extraETF – Le gouvernement veut supprimer l'exonération (en allemand)", "es": "extraETF – El Gobierno quiere acabar con la exención (en alemán)"},
 "io":  {"url": "https://www.investireoggi.it/?p=219070",
         "en": "Investire Oggi – Crypto tax at 33% from 2026 (in Italian)", "nl": "Investire Oggi – Cryptobelasting van 33% vanaf 2026 (Italiaans)",
         "fr": "Investire Oggi – Taxe crypto à 33 % dès 2026 (en italien)", "es": "Investire Oggi – Impuesto cripto del 33 % desde 2026 (en italiano)"},
 "money": {"url": "https://www.money.it/tasse-bitcoin-criptovalute-guida-dichiarazione",
         "en": "Money.it – Taxes on bitcoin in 2026 (in Italian)", "nl": "Money.it – Belasting op bitcoin in 2026 (Italiaans)",
         "fr": "Money.it – L'imposition du bitcoin en 2026 (en italien)", "es": "Money.it – Impuestos sobre bitcoin en 2026 (en italiano)"},
 "consob": {"url": "https://www.consob.it/documents/11973/11177247/comunicato+stampa+del+30+giugno+2026.pdf/7ab65371-4f21-7dae-14e5-7067ab63a84f?t=1782834383496",
         "en": "CONSOB – Press release of 30 June 2026 (in Italian)", "nl": "CONSOB – Persbericht van 30 juni 2026 (Italiaans)",
         "fr": "CONSOB – Communiqué du 30 juin 2026 (en italien)", "es": "CONSOB – Comunicado del 30 de junio de 2026 (en italiano)"},
 "tb630": {"url": "https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/termina-il-periodo-transitorio-del-micar-sulle-cripto-in-italia-9-soggetti-abilitati-255_2026-06-30_TLB.html?lang=it",
         "en": "Teleborsa – MiCA transition ends: nine firms in Italy (in Italian)", "nl": "Teleborsa – Einde MiCA-overgang: negen partijen in Italië (Italiaans)",
         "fr": "Teleborsa – Fin de la transition MiCA : neuf acteurs en Italie (en italien)", "es": "Teleborsa – Fin de la transición MiCA: nueve entidades en Italia (en italiano)"},
 "tb1029": {"url": "https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/abusivismo-finanziario-consob-oscura-8-siti-legati-a-cripto-totale-sale-a-1861-145_2026-10-29_TLB.html?lang=it",
         "en": "Teleborsa – CONSOB blocks 8 crypto sites (in Italian)", "nl": "Teleborsa – CONSOB blokkeert 8 cryptosites (Italiaans)",
         "fr": "Teleborsa – La CONSOB bloque 8 sites crypto (en italien)", "es": "Teleborsa – La CONSOB bloquea 8 webs cripto (en italiano)"},
 "tb1215": {"url": "https://www.borsaitaliana.it/borsa/notizie/teleborsa/finanza/cripto-l-esma-avverte-i-risparmiatori-verificate-che-il-vostro-operatore-sia-autorizzato-189_2026-12-15_TLB.html?lang=it",
         "en": "Teleborsa – ESMA warns savers to check their provider (in Italian)", "nl": "Teleborsa – ESMA waarschuwt spaarders (Italiaans)",
         "fr": "Teleborsa – L'ESMA met en garde les épargnants (en italien)", "es": "Teleborsa – ESMA avisa a los ahorradores (en italiano)"},
 "soldi": {"url": "https://www.soldionline.it/notizie/economia-politica/cripto-lallarme-esma-perche-non-basta-che-loperatore-sia-famoso",
         "en": "Soldionline – Why a famous name is not enough (in Italian)", "nl": "Soldionline – Waarom een bekende naam niet volstaat (Italiaans)",
         "fr": "Soldionline – Pourquoi un nom connu ne suffit pas (en italien)", "es": "Soldionline – Por qué no basta un nombre conocido (en italiano)"},
}
def src(lang, *keys):
    return [{"naam": SRC[k][lang], "url": SRC[k]["url"]} for k in keys]

# ---------- archief: (maand-id, land, titel, tekst, bronnen) ----------
ARCH = {
 "en": [
  ("2026-12", "DE", "Germany: crypto tax reform stalls", "The Finance Ministry's draft to end the tax-free holding period for crypto bought from 2027 did not reach a cabinet decision by 16 December. For now the one-year rule stays.", ("stz", "cms")),
  ("2026-10", "IT", "CONSOB blocks more illegal crypto sites", "At the end of October the Italian supervisor had eight more crypto-related websites blocked. Of the 1,861 sites it has blocked so far, 250 concern crypto.", ("tb1029",)),
  ("2026-09", "DE", "Germany: draft bill to end the holding period", "On 30 September the Finance Ministry published a draft bill. Crypto bought after 31 December 2026 would be taxed as capital income at a flat 25%, however long you hold it.", ("msa",)),
  ("2026-07", "DE", "Germany wants to end tax-free crypto gains", "With its 2027 budget plans the federal government announced that crypto gains should no longer become tax-free after one year. A draft bill was to follow.", ("etf",)),
  ("2026-06", "IT", "Italy: nine firms authorised under MiCA", "At the end of the transition period on 30 June, CONSOB and the Bank of Italy had authorised eight crypto providers, and one bank had notified its crypto services. Customers of other providers were urged to move their crypto.", ("consob", "tb630")),
  ("2026-01", "IT", "Italy: crypto tax rises to 33%", "Since 1 January gains on crypto in Italy are taxed at 33% instead of 26%. E-money tokens in euro stay at 26%, and the old €2,000 exemption is gone.", ("io", "money")),
 ],
 "nl": [
  ("2026-12", "DE", "Duitsland: hervorming cryptobelasting stokt", "Het ontwerp van het Duitse ministerie van Financiën om de belastingvrije houdperiode af te schaffen voor crypto gekocht vanaf 2027, haalde tot 16 december geen kabinetsbesluit. Voorlopig blijft de regel van één jaar gelden.", ("stz", "cms")),
  ("2026-10", "IT", "CONSOB blokkeert nog meer illegale cryptosites", "Eind oktober liet de Italiaanse toezichthouder nog acht websites rond crypto blokkeren. Van de 1.861 sites die ze tot nu toe blokkeerde, gaan er 250 over crypto.", ("tb1029",)),
  ("2026-09", "DE", "Duitsland: wetsontwerp om de houdperiode te schrappen", "Op 30 september publiceerde het Duitse ministerie van Financiën een wetsontwerp. Crypto gekocht na 31 december 2026 zou als inkomen uit vermogen worden belast tegen een vast tarief van 25%, hoe lang je ze ook houdt.", ("msa",)),
  ("2026-07", "DE", "Duitsland wil belastingvrije cryptowinst afschaffen", "Met haar begrotingsplannen voor 2027 kondigde de Duitse regering aan dat cryptowinst niet langer belastingvrij mag worden na één jaar. Een wetsontwerp zou volgen.", ("etf",)),
  ("2026-06", "IT", "Italië: negen partijen vergund onder MiCA", "Aan het einde van de overgangsperiode op 30 juni hadden CONSOB en de Banca d'Italia acht cryptoaanbieders vergund, en had één bank haar cryptodiensten aangemeld. Klanten van andere aanbieders kregen de raad hun crypto te verhuizen.", ("consob", "tb630")),
  ("2026-01", "IT", "Italië: cryptobelasting stijgt naar 33%", "Sinds 1 januari wordt cryptowinst in Italië belast aan 33% in plaats van 26%. E-money tokens in euro blijven op 26%, en de oude vrijstelling van € 2.000 is weg.", ("io", "money")),
 ],
 "fr": [
  ("2026-12", "DE", "Allemagne : la réforme de la fiscalité crypto s'enlise", "Le projet du ministère allemand des Finances visant à supprimer la durée de détention exonérée pour les cryptos achetées à partir de 2027 n'a pas été adopté en conseil des ministres au 16 décembre. Pour l'instant, la règle d'un an reste en vigueur.", ("stz", "cms")),
  ("2026-10", "IT", "La CONSOB bloque encore des sites crypto illégaux", "Fin octobre, l'autorité italienne a fait bloquer huit sites de plus liés à la crypto. Sur les 1 861 sites qu'elle a bloqués jusqu'ici, 250 concernent la crypto.", ("tb1029",)),
  ("2026-09", "DE", "Allemagne : un projet de loi pour supprimer la durée de détention", "Le 30 septembre, le ministère allemand des Finances a publié un projet de loi. Les cryptos achetées après le 31 décembre 2026 seraient imposées comme revenus de capitaux, à un taux forfaitaire de 25 %, quelle que soit la durée de détention.", ("msa",)),
  ("2026-07", "DE", "L'Allemagne veut mettre fin aux gains crypto exonérés", "Avec son projet de budget 2027, le gouvernement allemand a annoncé que les gains crypto ne devraient plus être exonérés après un an. Un projet de loi devait suivre.", ("etf",)),
  ("2026-06", "IT", "Italie : neuf acteurs agréés sous MiCA", "À la fin de la période de transition, le 30 juin, la CONSOB et la Banque d'Italie avaient agréé huit prestataires crypto, et une banque avait notifié ses services crypto. Les clients d'autres prestataires ont été invités à transférer leurs cryptos.", ("consob", "tb630")),
  ("2026-01", "IT", "Italie : la taxe crypto passe à 33 %", "Depuis le 1er janvier, les plus-values crypto sont taxées à 33 % en Italie au lieu de 26 %. Les jetons de monnaie électronique en euros restent à 26 %, et l'ancienne exonération de 2 000 € a disparu.", ("io", "money")),
 ],
 "es": [
  ("2026-12", "DE", "Alemania: se atasca la reforma fiscal de las cripto", "El borrador del Ministerio de Finanzas alemán para eliminar el periodo de tenencia exento en las cripto compradas desde 2027 no logró la aprobación del Gobierno hasta el 16 de diciembre. De momento sigue la regla de un año.", ("stz", "cms")),
  ("2026-10", "IT", "La CONSOB bloquea más webs cripto ilegales", "A finales de octubre el supervisor italiano hizo bloquear ocho webs más relacionadas con las cripto. De las 1.861 webs que ha bloqueado hasta ahora, 250 tienen que ver con cripto.", ("tb1029",)),
  ("2026-09", "DE", "Alemania: proyecto de ley para eliminar el periodo de tenencia", "El 30 de septiembre el Ministerio de Finanzas alemán publicó un proyecto de ley. Las cripto compradas después del 31 de diciembre de 2026 tributarían como rendimientos del capital a un tipo fijo del 25 %, sin importar cuánto tiempo se tengan.", ("msa",)),
  ("2026-07", "DE", "Alemania quiere acabar con las ganancias cripto exentas", "Con sus presupuestos para 2027, el Gobierno alemán anunció que las ganancias cripto ya no deberían quedar exentas después de un año. Iba a seguir un proyecto de ley.", ("etf",)),
  ("2026-06", "IT", "Italia: nueve entidades autorizadas con MiCA", "Al terminar el periodo transitorio el 30 de junio, la CONSOB y el Banco de Italia habían autorizado a ocho proveedores cripto, y un banco había notificado sus servicios cripto. A los clientes de otros proveedores se les pidió trasladar sus cripto.", ("consob", "tb630")),
  ("2026-01", "IT", "Italia: el impuesto cripto sube al 33 %", "Desde el 1 de enero las ganancias cripto en Italia tributan al 33 % en lugar del 26 %. Los tokens de dinero electrónico en euros siguen al 26 % y la antigua exención de 2.000 € ha desaparecido.", ("io", "money")),
 ],
}

# ---------- nieuws week 51 ----------
NEWS = {
 "en": [
  dict(cat="Regelgeving", titel="ESMA: check that your crypto provider is authorised",
       tekst="On 15 December the European supervisor ESMA issued a new warning to consumers, which national supervisors such as CONSOB passed on. Since 1 July 2026 only authorised providers may offer crypto services to EU customers, and only they come with MiCA's protection. A well-known name is not enough.",
       waarom="Before you open an account or move coins, look up the exact name of the platform in the ESMA register. It takes two minutes and can save you a lot of money.", b=("tb1215", "soldi")),
  dict(cat="Regelgeving", land="DE", titel="Germany: crypto tax reform misses the cabinet",
       tekst="The Finance Ministry's draft to tax crypto bought from 2027 as capital income, at a flat 25% and without the one-year holding period, did not reach a cabinet decision by the meeting of 16 December. It is open whether and how the plan will return in 2027. Until then the current rules apply: gains on coins held for more than a year stay tax-free.",
       waarom="Nothing changes for now. Keep your purchase dates and transaction reports: they prove how long you have held your coins, whatever happens with the reform.", b=("stz", "cms")),
 ],
 "nl": [
  dict(cat="Regelgeving", titel="ESMA: controleer of je cryptoaanbieder een vergunning heeft",
       tekst="Op 15 december gaf de Europese toezichthouder ESMA een nieuwe waarschuwing aan consumenten, die nationale toezichthouders zoals CONSOB doorgaven. Sinds 1 juli 2026 mogen alleen vergunde aanbieders cryptodiensten aan EU-klanten leveren, en alleen bij hen geldt de bescherming van MiCA. Een bekende naam is niet genoeg.",
       waarom="Zoek de exacte naam van het platform op in het ESMA-register voor je een account opent of munten verplaatst. Dat duurt twee minuten en kan je veel geld besparen.", b=("tb1215", "soldi")),
  dict(cat="Regelgeving", land="DE", titel="Duitsland: hervorming cryptobelasting haalt kabinet niet",
       tekst="Het ontwerp van het Duitse ministerie van Financiën om crypto gekocht vanaf 2027 als inkomen uit vermogen te belasten, aan een vast tarief van 25% en zonder de houdperiode van één jaar, haalde tot de ministerraad van 16 december geen besluit. Of en hoe het plan in 2027 terugkomt, is onzeker. Tot dan gelden de huidige regels: winst op munten die je langer dan een jaar hebt, blijft belastingvrij.",
       waarom="Voorlopig verandert er niets. Bewaar je aankoopdata en transactieoverzichten: daarmee bewijs je hoe lang je je munten hebt, wat er ook gebeurt met de hervorming.", b=("stz", "cms")),
 ],
 "fr": [
  dict(cat="Regelgeving", titel="ESMA : vérifiez que votre prestataire crypto est agréé",
       tekst="Le 15 décembre, l'autorité européenne ESMA a publié une nouvelle mise en garde aux consommateurs, relayée par des autorités nationales comme la CONSOB. Depuis le 1er juillet 2026, seuls les prestataires agréés peuvent offrir des services crypto aux clients de l'UE, et eux seuls offrent la protection de MiCA. Un nom connu ne suffit pas.",
       waarom="Avant d'ouvrir un compte ou de déplacer des cryptos, cherchez le nom exact de la plateforme dans le registre de l'ESMA. Cela prend deux minutes et peut vous éviter de grosses pertes.", b=("tb1215", "soldi")),
  dict(cat="Regelgeving", land="DE", titel="Allemagne : la réforme fiscale crypto n'est pas adoptée",
       tekst="Le projet du ministère allemand des Finances visant à imposer les cryptos achetées à partir de 2027 comme revenus de capitaux, à un taux forfaitaire de 25 % et sans la durée de détention d'un an, n'a pas été adopté lors du conseil des ministres du 16 décembre. On ne sait pas si et comment le projet reviendra en 2027. D'ici là, les règles actuelles s'appliquent : les gains sur des cryptos détenues plus d'un an restent exonérés.",
       waarom="Rien ne change pour l'instant. Conservez vos dates d'achat et vos relevés de transactions : ils prouvent depuis combien de temps vous détenez vos cryptos, quoi qu'il advienne de la réforme.", b=("stz", "cms")),
 ],
 "es": [
  dict(cat="Regelgeving", titel="ESMA: comprueba que tu proveedor cripto está autorizado",
       tekst="El 15 de diciembre el supervisor europeo ESMA publicó un nuevo aviso a los consumidores, que supervisores nacionales como la CONSOB difundieron. Desde el 1 de julio de 2026 solo los proveedores autorizados pueden ofrecer servicios cripto a clientes de la UE, y solo con ellos tienes la protección de MiCA. Un nombre conocido no basta.",
       waarom="Antes de abrir una cuenta o mover monedas, busca el nombre exacto de la plataforma en el registro de ESMA. Son dos minutos y pueden ahorrarte mucho dinero.", b=("tb1215", "soldi")),
  dict(cat="Regelgeving", land="DE", titel="Alemania: la reforma fiscal de las cripto no pasa por el Gobierno",
       tekst="El borrador del Ministerio de Finanzas alemán para gravar las cripto compradas desde 2027 como rendimientos del capital, a un tipo fijo del 25 % y sin el periodo de tenencia de un año, no fue aprobado en el Consejo de Ministros del 16 de diciembre. No está claro si el plan volverá en 2027 ni cómo. Hasta entonces siguen las normas actuales: las ganancias con monedas mantenidas más de un año siguen exentas.",
       waarom="De momento no cambia nada. Guarda tus fechas de compra y tus informes de operaciones: demuestran cuánto tiempo has tenido tus monedas, pase lo que pase con la reforma.", b=("stz", "cms")),
 ],
}
AGENDA = {"en": ("31 Jul 2027", "Germany's Federal Central Tax Office receives the first DAC8 crypto reports, covering 2026."),
          "nl": ("31 jul 2027", "Het Duitse Bundeszentralamt für Steuern ontvangt de eerste DAC8-cryptomeldingen, over 2026."),
          "fr": ("31 juil. 2027", "L'office fédéral allemand des impôts reçoit les premières déclarations crypto DAC8, portant sur 2026."),
          "es": ("31 jul 2027", "La oficina federal tributaria alemana recibe los primeros informes cripto DAC8, sobre 2026.")}

def news_obj(lang, d):
    o = {"cat": d["cat"]}
    if "land" in d: o["land"] = d["land"]
    o.update(titel=d["titel"], tekst=d["tekst"], waarom=d["waarom"], bronnen=src(lang, *d["b"]))
    return "      " + js(o) + ",\n"

def run(lang):
    f = A / f"news-{lang}.js"; s = f.read_text(encoding="utf-8")
    if "ESMA" in s and "16" in s and '"land": "DE"' in s:
        print(lang, "nieuws al bijgewerkt"); return
    m = re.search(r'\n      \{\n        cat: "Regelgeving",\n        titel: "[^"]*Bybit', s)
    assert m, lang
    ins = "".join(news_obj(lang, d) for d in NEWS[lang])
    s = s[:m.start() + 1] + ins + s[m.start() + 1:]
    m = re.search(r'(\{ datum: "[^"]*", land: "BE", tekst: "[^"]*" \})', s)
    assert m, lang
    d, t = AGENDA[lang]
    s = s[:m.end()] + f',\n      {{ datum: {js(d)}, land: "DE", tekst: {js(t)} }}' + s[m.end():]
    f.write_text(s, encoding="utf-8")
    # archief
    f = A / f"archive-{lang}.js"; s = f.read_text(encoding="utf-8")
    for mid, land, titel, tekst, b in ARCH[lang]:
        if js(titel) in s or f'"{titel}"' in s:
            continue
        m = re.search(r'id: "' + mid + r'".*?items: \[\n', s, flags=re.S)
        assert m, (lang, mid)
        o = {"cat": "Regelgeving", "land": land, "titel": titel, "tekst": tekst, "bronnen": src(lang, *b)}
        s = s[:m.end()] + "        " + js(o) + ",\n" + s[m.end():]
    f.write_text(s, encoding="utf-8")
    print(lang, "ok")

if __name__ == "__main__":
    for l in sys.argv[1:] or ["en", "nl", "fr", "es"]:
        run(l)
