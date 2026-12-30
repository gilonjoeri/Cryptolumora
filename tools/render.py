#!/usr/bin/env python3
"""Zet nieuws, archieven en woordenlijst rechtstreeks in de HTML van de pagina's.

Waarom: vroeger stonden die teksten alleen in JavaScript-bestanden. Wie de pagina zonder
JavaScript las (veel zoek- en advertentierobots), zag een bijna lege pagina. Google noemt dat
'content van weinig waarde'. Nu staat alle tekst in de HTML zelf en voegt JavaScript alleen
nog zoeken, filteren en live koersen toe.

Elk weekoverzicht krijgt ook een eigen, vaste pagina (week_pages), zodat het vindbaar blijft.
Gebruikt door build.py. De data blijft staan waar ze stond: docs/assets/*.js.
"""
import datetime
import html
import pathlib
import re
import unicodedata

import jsdata

ROOT = pathlib.Path(__file__).resolve().parent.parent
ASSETS = ROOT / "docs" / "assets"
SITE = "https://www.cryptolumora.com/"
LANGS = ["en", "nl", "fr", "es", "de", "it"]
esc = lambda s: html.escape(str("" if s is None else s), quote=True)

CATS = {
    "nl": {},
    "en": dict(Markt="Markets", Macro="Macro", Regelgeving="Regulation", Veiligheid="Security", Technologie="Technology", Bedrijven="Companies"),
    "fr": dict(Markt="Marchés", Macro="Macro", Regelgeving="Réglementation", Veiligheid="Sécurité", Technologie="Technologie", Bedrijven="Entreprises"),
    "es": dict(Markt="Mercados", Macro="Macro", Regelgeving="Regulación", Veiligheid="Seguridad", Technologie="Tecnología", Bedrijven="Empresas"),
    "de": dict(Markt="Märkte", Macro="Makro", Regelgeving="Regulierung", Veiligheid="Sicherheit", Technologie="Technologie", Bedrijven="Unternehmen"),
    "it": dict(Markt="Mercati", Macro="Macro", Regelgeving="Regole", Veiligheid="Sicurezza", Technologie="Tecnologia", Bedrijven="Aziende"),
}
LAND = {
    "nl": dict(BE="België", NL="Nederland", FR="Frankrijk", ES="Spanje", DE="Duitsland", IT="Italië", AT="Oostenrijk", GB="Verenigd Koninkrijk", EU="Europa"),
    "en": dict(BE="Belgium", NL="Netherlands", FR="France", ES="Spain", DE="Germany", IT="Italy", AT="Austria", GB="United Kingdom", EU="Europe"),
    "fr": dict(BE="Belgique", NL="Pays-Bas", FR="France", ES="Espagne", DE="Allemagne", IT="Italie", AT="Autriche", GB="Royaume-Uni", EU="Europe"),
    "es": dict(BE="Bélgica", NL="Países Bajos", FR="Francia", ES="España", DE="Alemania", IT="Italia", AT="Austria", GB="Reino Unido", EU="Europa"),
    "de": dict(BE="Belgien", NL="Niederlande", FR="Frankreich", ES="Spanien", DE="Deutschland", IT="Italien", AT="Österreich", GB="Vereinigtes Königreich", EU="Europa"),
    "it": dict(BE="Belgio", NL="Paesi Bassi", FR="Francia", ES="Spagna", DE="Germania", IT="Italia", AT="Austria", GB="Regno Unito", EU="Europa"),
}
MAAND_EN = "January February March April May June July August September October November December".split()
MN = {
    "nl": "jan feb mrt apr mei jun jul aug sep okt nov dec".split(),
    "en": "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(),
    "fr": "janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.".split(),
    "es": "ene feb mar abr may jun jul ago sep oct nov dic".split(),
    "de": "Jan Feb Mär Apr Mai Jun Jul Aug Sep Okt Nov Dez".split(),
    "it": "gen feb mar apr mag giu lug ago set ott nov dic".split(),
}
WEEKFILE = {"en": "news-%d-week-%02d.html", "nl": "nieuws-%d-week-%02d.html", "fr": "actualites-%d-semaine-%02d.html",
            "es": "noticias-%d-semana-%02d.html", "de": "nachrichten-%d-woche-%02d.html", "it": "notizie-%d-settimana-%02d.html"}

U = {
    "nl": dict(why="Wat betekent dit voor jou?", src="Bronnen", week="Week", today="Vandaag", pub="gepubliceerd op",
               by="Samengesteld door", ai="met hulp van AI-hulpmiddelen", how="zo werken we", kicker="Nieuws",
               h1="Cryptonieuws: vandaag en deze week",
               lead="Elke ochtend een korte update en elke maandag een weekoverzicht. In eigen woorden samengevat, met de bronnen erbij en wat het voor jou betekent.",
               full="Lees het volledige weekoverzicht", all="Alle weekoverzichten", agenda="Agenda", perland="Nieuws per land",
               perlandp="Belastingen en toezicht verschillen per land. Deze berichten gelden alleen voor het land op het label.",
               prev="Vorige week", next="Volgende week", back="Naar het nieuws van vandaag", year="Het cryptojaar 2026, maand per maand",
               days="Het dagarchief", errh="Fout gezien?", err="Mail ons op %s. We verbeteren fouten en vermelden dat op de pagina <a href=\"%s\">Over ons</a>.",
               note="Dit is informatie en geen koop- of verkoopadvies. Bedragen in dollar zijn zoals gemeld door de bronnen.",
               upto=" (tot 19 dec.)", share="Weekoverzicht crypto", newpill="Week %s · %s: het overzicht staat online", more="Meer nieuws"),
    "en": dict(why="What does this mean for you?", src="Sources", week="Week", today="Today", pub="published on",
               by="Compiled by", ai="with the help of AI tools", how="how we work", kicker="News",
               h1="Crypto news: today and this week",
               lead="A short update every morning and a weekly round-up every Monday. Summarised in our own words, with the sources and what it means for you.",
               full="Read the full weekly round-up", all="All weekly round-ups", agenda="Calendar", perland="News by country",
               perlandp="Taxes and supervision differ per country. These stories only apply to the country on the label.",
               prev="Previous week", next="Next week", back="To today's news", year="The 2026 crypto year, month by month",
               days="The day archive", errh="Spotted a mistake?", err="Email us at %s. We correct mistakes and list them on the <a href=\"%s\">About page</a>.",
               note="This is information, not buy or sell advice. Dollar amounts are as reported by the sources.",
               upto=" (to 19 Dec)", share="Weekly crypto round-up", newpill="Week %s · %s: the round-up is live", more="More news"),
    "fr": dict(why="Qu'est-ce que cela signifie pour vous ?", src="Sources", week="Semaine", today="Aujourd'hui", pub="publié le",
               by="Réalisé par", ai="avec l'aide d'outils d'IA", how="notre méthode", kicker="Actualité",
               h1="Actualité crypto : aujourd'hui et cette semaine",
               lead="Chaque matin une brève mise à jour et chaque lundi un résumé de la semaine. Rédigés avec nos propres mots, avec les sources et ce que cela signifie pour vous.",
               full="Lire le résumé complet de la semaine", all="Tous les résumés hebdomadaires", agenda="Agenda", perland="Actualité par pays",
               perlandp="La fiscalité et la supervision varient selon les pays. Ces articles ne valent que pour le pays indiqué.",
               prev="Semaine précédente", next="Semaine suivante", back="Vers l'actualité du jour", year="L'année crypto 2026, mois par mois",
               days="Les archives quotidiennes", errh="Une erreur ?", err="Écrivez-nous à %s. Nous corrigeons les erreurs et les mentionnons sur la page <a href=\"%s\">À propos</a>.",
               note="Ceci est une information, pas un conseil d'achat ou de vente. Les montants en dollars sont ceux indiqués par les sources.",
               upto=" (au 19 déc.)", share="Résumé crypto de la semaine", newpill="Semaine %s · %s : le résumé est en ligne", more="Plus d'actualité"),
    "es": dict(why="¿Qué significa para ti?", src="Fuentes", week="Semana", today="Hoy", pub="publicado el",
               by="Elaborado por", ai="con ayuda de herramientas de IA", how="así trabajamos", kicker="Noticias",
               h1="Noticias cripto: hoy y esta semana",
               lead="Cada mañana una breve actualización y cada lunes un resumen semanal. Con nuestras propias palabras, con las fuentes y lo que significa para ti.",
               full="Leer el resumen semanal completo", all="Todos los resúmenes semanales", agenda="Agenda", perland="Noticias por país",
               perlandp="Los impuestos y la supervisión varían según el país. Estas noticias solo valen para el país indicado.",
               prev="Semana anterior", next="Semana siguiente", back="A las noticias de hoy", year="El año cripto 2026, mes a mes",
               days="El archivo diario", errh="¿Has visto un error?", err="Escríbenos a %s. Corregimos los errores y los indicamos en la página <a href=\"%s\">Sobre nosotros</a>.",
               note="Esto es información, no un consejo de compra o venta. Los importes en dólares son los que indican las fuentes.",
               upto=" (hasta el 19 dic.)", share="Resumen cripto de la semana", newpill="Semana %s · %s: el resumen ya está publicado", more="Más noticias"),
    "de": dict(why="Was bedeutet das für Sie?", src="Quellen", week="Woche", today="Heute", pub="veröffentlicht am",
               by="Zusammengestellt von", ai="mit Hilfe von KI-Werkzeugen", how="so arbeiten wir", kicker="News",
               h1="Krypto-News: heute und diese Woche",
               lead="Jeden Morgen ein kurzes Update und jeden Montag ein Wochenüberblick. In eigenen Worten zusammengefasst, mit Quellen und was es für Sie bedeutet.",
               full="Den ganzen Wochenüberblick lesen", all="Alle Wochenüberblicke", agenda="Termine", perland="News nach Land",
               perlandp="Steuern und Aufsicht unterscheiden sich je Land. Diese Meldungen gelten nur für das Land auf dem Etikett.",
               prev="Vorige Woche", next="Nächste Woche", back="Zu den News von heute", year="Das Krypto-Jahr 2026, Monat für Monat",
               days="Das Tagesarchiv", errh="Fehler entdeckt?", err="Schreiben Sie uns an %s. Wir berichtigen Fehler und führen sie auf der Seite <a href=\"%s\">Über uns</a> auf.",
               note="Das ist Information und keine Kauf- oder Verkaufsempfehlung. Dollarbeträge stammen aus den Quellen.",
               upto=" (bis 19. Dez.)", share="Krypto-Wochenüberblick", newpill="Woche %s · %s: der Überblick ist online", more="Mehr News"),
    "it": dict(why="Cosa significa per te?", src="Fonti", week="Settimana", today="Oggi", pub="pubblicato il",
               by="A cura di", ai="con l'aiuto di strumenti di IA", how="come lavoriamo", kicker="Notizie",
               h1="Notizie cripto: oggi e questa settimana",
               lead="Ogni mattina un breve aggiornamento e ogni lunedì un riepilogo settimanale. Riassunti con parole nostre, con le fonti e cosa significa per te.",
               full="Leggi il riepilogo settimanale completo", all="Tutti i riepiloghi settimanali", agenda="Agenda", perland="Notizie per paese",
               perlandp="Tasse e vigilanza variano da paese a paese. Queste notizie valgono solo per il paese indicato.",
               prev="Settimana precedente", next="Settimana successiva", back="Alle notizie di oggi", year="L'anno cripto 2026, mese per mese",
               days="L'archivio giornaliero", errh="Hai visto un errore?", err="Scrivici a %s. Correggiamo gli errori e li indichiamo nella pagina <a href=\"%s\">Chi siamo</a>.",
               note="Queste sono informazioni, non un consiglio di acquisto o vendita. Gli importi in dollari sono quelli riportati dalle fonti.",
               upto=" (fino al 19 dic.)", share="Riepilogo cripto della settimana", newpill="Settimana %s · %s: il riepilogo è online", more="Altre notizie"),
}


# ---------- data ----------
_CACHE = {}


def data(soort, lang):
    naam = {"news": "window.CB_NIEUWS", "archive": "window.CB_ARCHIEF", "daily": "window.CB_DAG", "dagarchief": "window.CB_DAGARCHIEF"}[soort]
    if (soort, lang) not in _CACHE:
        _CACHE[soort, lang] = jsdata.lees(ASSETS / f"{soort}-{lang}.js", naam)
    return _CACHE[soort, lang]


def weeks(lang):
    return sorted(data("news", lang), key=lambda w: (-w["jaar"], -w["week"]))


def days(lang):
    return sorted(data("dagarchief", lang), key=lambda d: d["iso"], reverse=True)


def week_id(w):
    return f"week-{w['week']}-{w['jaar']}"


def week_file(w, lang):
    return WEEKFILE[lang] % (w["jaar"], w["week"])


def week_iso(w):
    """Publicatiedatum als jjjj-mm-dd, uit de Engelse tekst ('28 December 2026') van dezelfde week."""
    e = next(x for x in weeks("en") if week_id(x) == week_id(w))
    m = re.search(r"(\d{1,2})\s+(" + "|".join(MAAND_EN) + r")\s+(\d{4})", e["gepubliceerd"])
    if not m:
        raise SystemExit(f"news-en.js, week {w['week']}: datum '{e['gepubliceerd']}' niet begrepen (verwacht bv. '28 December 2026')")
    return datetime.date(int(m[3]), MAAND_EN.index(m[2]) + 1, int(m[1])).isoformat()


def slug(s):
    """Zelfde regel als CB.slug in app.js, zodat links naar berichten blijven werken."""
    s = unicodedata.normalize("NFD", str(s).lower())
    s = re.sub(r"[\u0300-\u036f]", "", s)
    return re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", s))[:60]


def cat(c, lang):
    return CATS[lang].get(c, c)


# ---------- bouwstenen ----------
def meter(c):
    label, waarde, sub = (str(c.get(k) or "") for k in ("label", "waarde", "sub"))
    if re.search(r"fear|greed", waarde + " " + sub, re.I) or re.match(r"^(sentiment|stimmung|sentimiento)$", label.strip(), re.I):
        m = re.search(r"\b(\d{1,3})\b", waarde)
        return f'<div class="meter gauge" aria-hidden="true"><i style="left:{min(100, int(m[1]))}%"></i></div>' if m else ""
    m = re.search(r"([+\u2212-])\s?(\d+(?:[.,]\d+)?)\s?%", sub)
    if not m:
        return ""
    p = float(m[2].replace(",", ".")) * (1 if m[1] == "+" else -1)
    w = min(abs(p), 10) / 10 * 50
    left = 50 if p >= 0 else 50 - w
    return f'<div class="meter delta" aria-hidden="true"><i class="{"up" if p >= 0 else "down"}" style="left:{left:g}%;width:{w:g}%"></i></div>'


def figs(cijfers, met_meter=True):
    return "".join(f'<div><small>{esc(c["label"])}</small><b>{esc(c["waarde"])}</b><span>{esc(c["sub"])}</span>{meter(c) if met_meter else ""}</div>' for c in cijfers or [])


def tags(it, lang):
    t = f'<span class="tag {esc(it["cat"])}">{esc(cat(it["cat"], lang))}</span>'
    for c in str(it.get("land") or "").split():
        t += f'<span class="tag land">{esc(LAND[lang].get(c, c))}</span>'
    return t


def bronnen(it, lang):
    links = " · ".join(f'<a href="{esc(b["url"])}" target="_blank" rel="noopener">{esc(b["naam"])}</a>' for b in it.get("bronnen") or [])
    return f'<div class="src">{U[lang]["src"]}: {links}</div>'


def only(it):
    """Berichten over één land zijn alleen zichtbaar voor dat land (CSS, net als de rest van de site)."""
    return f' data-only="{esc(it["land"])}"' if it.get("land") else ""


def article(it, lang, h="h2", with_id=False, per_land=False):
    i = f' id="{slug(it["titel"])}"' if with_id else ""
    return (f'<article class="art" data-cat="{esc(it["cat"])}"{i}{"" if per_land else only(it)}>{tags(it, lang)}'
            f'<{h}>{esc(it["titel"])}</{h}><p>{esc(it["tekst"])}</p>'
            f'<div class="why"><b>{esc(U[lang]["why"])}</b>{esc(it["waarom"])}</div>{bronnen(it, lang)}</article>')


def news_cards(w, lang, href, n=6):
    """Kaartjes met titel en uitleg. Meer dan n algemene berichten tonen heeft geen zin: de link leidt naar alles."""
    out = []
    for it in w["items"]:
        if not it.get("land") and sum("data-only" not in x for x in out) >= n:
            continue
        out.append(f'<a class="card ncard" href="{href}#{slug(it["titel"])}"{only(it)}>{tags(it, lang)}<h3>{esc(it["titel"])}</h3><p>{esc(it["waarom"])}</p></a>')
    return "\n".join(out)


def agenda(w, lang, alle=False):
    return "".join(f'<li{"" if alle else only(a)}><b>{esc(a["datum"])}</b><span>{esc(a["tekst"])}'
                   + (f' <small class="muted">({esc(LAND[lang].get(a["land"], a["land"]))})</small>' if alle and a.get("land") else "")
                   + "</span></li>" for a in w.get("agenda") or [])


# ---------- nieuwspagina ----------
def daily_section(lang):
    d, u = data("daily", lang), U[lang]
    return f"""<section class="band dband" id="d-wrap" data-iso="{esc(d['iso'])}">
<div class="wrap">
<div class="kicker" id="d-k">{esc(u['today'])} · <time datetime="{esc(d['iso'])}">{esc(d['datum'])}</time></div>
<h2 id="d-h">{esc(d['titel'])}</h2>
<p class="lead" id="d-kort">{esc(d['kort'])}</p>
<div class="nfigs" id="d-figs">{figs(d.get('cijfers'))}</div>
<div id="d-list">{"".join(article(it, lang, 'h3') for it in d['items'])}</div>
</div>
</section>"""


def news_top(lang, pages):
    """Bovenste deel van de nieuwspagina: titel, dagupdate, weekoverzicht en lijst van alle weken."""
    ws, u = weeks(lang), U[lang]
    w = ws[0]
    f = week_file(w, lang)
    lijst = "".join(f'<a href="{week_file(x, lang)}">{esc(u["week"])} {x["week"]} · {esc(x["periode"])}<small>{esc(x["titel"])}</small></a>' for x in ws)
    return f"""<section class="nhead">
<div class="wrap">
<div class="kicker">{esc(u['kicker'])}</div>
<h1>{esc(u['h1'])}</h1>
<p class="lead">{esc(u['lead'])}</p>
</div>
</section>

{daily_section(lang)}

<section class="band alt" id="n-week" data-week="{week_id(w)}">
<div class="wrap">
<div class="sec-head"><div><div class="kicker" id="n-k">{esc(u['week'])} {w['week']} · {esc(w['periode'])}</div><h2 id="n-h">{esc(w['titel'])}</h2></div><a class="btn pri" id="n-full" href="{f}">{esc(u['full'])}</a></div>
<p class="lead" id="n-kort">{esc(w['kort'])}</p>
<div class="nfigs" id="n-figs">{figs(w.get('cijfers'))}</div>
<div class="grid" id="n-list" style="margin-top:22px">{news_cards(w, lang, f)}</div>
</div>
</section>

<section class="band">
<div class="wrap grid ncols">
<div class="card archive"><h2>{esc(u['all'])}</h2><div id="n-archive">{lijst}</div>
<p class="small" style="margin:14px 0 0"><a href="{pages['dayarchive']}">{esc(u['days'])}</a> · <a href="{pages['archive']}">{esc(u['year'])}</a></p></div>
<div class="card"><h2>{esc(u['agenda'])}</h2><ul class="agenda" id="n-agenda">{agenda(w, lang)}</ul></div>
</div>
</section>"""


# ---------- vaste pagina per week ----------
def kort_desc(t, n=158):
    if len(t) <= n:
        return t
    return t[:n].rsplit(" ", 1)[0].rstrip(",;:–—") + "…"


def week_body(w, lang, pages, email, auteur, uitgever=""):
    ws, u = weeks(lang), U[lang]
    i = [week_id(x) for x in ws].index(week_id(w))
    nieuwer, ouder = (ws[i - 1] if i else None), (ws[i + 1] if i + 1 < len(ws) else None)
    algemeen = [it for it in w["items"] if not it.get("land")]
    perland = [it for it in w["items"] if it.get("land")]
    land = (f'<h2 class="landh">{esc(u["perland"])}</h2><p class="muted">{esc(u["perlandp"])}</p>'
            + "".join(article(it, lang, "h3", True, True) for it in perland)) if perland else ""
    nav = "".join(f'<a class="btn ghost" href="{week_file(x, lang)}">{pijl}</a>' for x, pijl in
                  ((ouder, "&larr; " + esc(u["prev"])), (nieuwer, esc(u["next"]) + " &rarr;")) if x)
    mail = f'<a href="mailto:{email}">{email}</a>'
    lijst = "".join(f'<a href="{week_file(x, lang)}"{" aria-current=page" if x is w else ""}>{esc(u["week"])} {x["week"]} · {esc(x["periode"])}</a>' for x in ws[:12])
    return f"""<article>
<header class="nhead">
<div class="wrap">
<div class="kicker">{esc(u['week'])} {w['week']} · {esc(w['periode'])}</div>
<h1>{esc(w['titel'])}</h1>
<p class="lead">{esc(w['kort'])}</p>
<p class="byline">{esc(u['by'])} {auteur}, {esc(u['ai'])} (<a href="{pages['about']}#werkwijze">{esc(u['how'])}</a>) · {esc(u['pub'])} <time datetime="{week_iso(w)}">{esc(w['gepubliceerd'])}</time>{" · " + uitgever if uitgever else ""}</p>
<div class="nfigs">{figs(w.get('cijfers'))}</div>
</div>
</header>
<div class="band">
<div class="wrap layout">
<div>
<div class="filters" role="group" id="w-filters" hidden></div>
<div id="w-list">
{"".join(article(it, lang, "h2", True) for it in algemeen)}
{land}
</div>
<p class="note small" style="margin-top:28px">{esc(u['note'])} <strong>{esc(u['errh'])}</strong> {u['err'] % (mail, pages['about'] + '#correcties')}</p>
<div class="share" data-share="{esc(u['share'])}: {esc(w['titel'])}"></div>
<nav class="btns weeknav" aria-label="{esc(u['all'])}">{nav}<a class="btn ghost" href="{pages['news']}">{esc(u['back'])}</a></nav>
</div>
<aside class="aside">
<div class="card"><h2>{esc(u['agenda'])}</h2><ul class="agenda">{agenda(w, lang, True)}</ul></div>
<div class="card archive"><h2>{esc(u['all'])}</h2>{lijst}</div>
</aside>
</div>
</div>
</article>
"""


# ---------- vullen van lege vakken in bestaande pagina's ----------
def vul(body, eid, inhoud):
    """Zet 'inhoud' in het element met dit id (dat alleen tekst of eenvoudige plaatshouders bevat)."""
    pat = re.compile(r'(<(\w+)\b[^>]*\bid="' + re.escape(eid) + r'"[^>]*>)(.*?)(</\2>)', re.S)
    nieuw, n = pat.subn(lambda m: m[1] + inhoud + m[4], body, count=1)
    if n != 1:
        raise SystemExit(f"vak '{eid}' niet gevonden")
    return nieuw


def bars(maanden, lang, href=""):
    ms = list(reversed(maanden))
    top = max([abs(m["btc"]) for m in ms] + [1])
    out = []
    for m in ms:
        h, up = max(3, abs(m["btc"]) / top * 100), m["btc"] >= 0
        ster = "*" if m.get("lopend") else ""
        boven = f'<b>+{m["btc"]}%</b><i style="height:{h:.4g}%"></i>' if up else ""
        onder = "" if up else f'<i style="height:{h:.4g}%"></i><b>−{abs(m["btc"])}%{ster}</b>'
        out.append(f'<a class="yb" href="{href}#m-{esc(m["id"])}" title="{esc(m["naam"])}: {esc(m["titel"])}"><span class="col"><span class="u">{boven}</span><span class="d">{onder}</span></span>'
                   f'<span class="m">{MN[lang][int(m["id"][5:]) - 1]}</span></a>')
    return "".join(out)


def home(body, lang, pages):
    w, u = weeks(lang)[0], U[lang]
    f = week_file(w, lang)
    body = body.replace(f'href="{pages["news"]}" id="hero-pill"', f'href="{f}" id="hero-pill"')
    body = re.sub(r'(id="hero-pill"[^>]*><i></i><span>).*?(</span>)', lambda m: m[1] + esc(u["newpill"] % (w["week"], w["periode"])) + m[2], body, count=1)
    body = vul(body, "week-k", f'{esc(u["week"])} {w["week"]} · {esc(w["periode"])}')
    body = vul(body, "week-h", esc(w["titel"]))
    body = vul(body, "week-kort", esc(w["kort"]))
    body = vul(body, "week-figs", "".join(f'<div class="fig"><small>{esc(c["label"])}</small><b>{esc(c["waarde"])}</b><span>{esc(c["sub"])}</span></div>' for c in w["cijfers"]))
    body = vul(body, "week-cards", news_cards(w, lang, f))
    return vul(body, "year-bars", bars(data("archive", lang)["maanden"], lang, pages["archive"]))


def archive(body, lang, pages):
    ar, u = data("archive", lang), U[lang]
    body = vul(body, "a-bars", bars(ar["maanden"], lang))
    body = vul(body, "a-toc", "".join(f'<a href="#m-{esc(m["id"])}">{esc(m["naam"])}</a>' for m in ar["maanden"]))
    body = vul(body, "a-noot", esc(ar.get("noot")))
    out = []
    for m in ar["maanden"]:
        up = m["btc"] >= 0
        kaarten = "".join(f'<div class="card"{only(it)}>{tags(it, lang)}<h4>{esc(it["titel"])}</h4><p>{esc(it["tekst"])}</p>{bronnen(it, lang)}</div>' for it in m["items"])
        out.append(f'<section class="month" id="m-{esc(m["id"])}"><div class="mhead"><h2>{esc(m["naam"])}</h2><span class="badge {"pos" if up else "neg"}">Bitcoin {"+" if up else "−"}{abs(m["btc"])}%{u["upto"] if m.get("lopend") else ""}</span></div>'
                   f'<h3 class="t">{esc(m["titel"])}</h3><p class="kort">{esc(m["kort"])}</p><div class="mitems">{kaarten}</div></section>')
    return vul(body, "a-list", "\n".join(out))


def dayarchive(body, lang, n=14):
    out = []
    for d in days(lang)[:n]:
        items = "".join(article(it, lang, "h3", per_land=True) for it in d["items"])
        out.append(f'<article class="day" id="dag-{esc(d["iso"])}"><div class="kicker"><time datetime="{esc(d["iso"])}">{esc(d["datum"])}</time></div><h2>{esc(d["titel"])}</h2>'
                   f'<p class="lead">{esc(d["kort"])}</p><div class="nfigs">{figs(d.get("cijfers"))}</div>{items}</article>')
    return vul(body, "da-list", "\n".join(out))


def glossary(body, lang):
    kaal = lambda s: re.sub(r"[\u0300-\u036f]", "", unicodedata.normalize("NFD", s)).lower()
    terms = sorted(jsdata.lees(ASSETS / "woordenlijst.js", f"const T_{lang.upper()}"), key=lambda t: kaal(t[0]))
    out, letters = [], []
    for term, uitleg in terms:
        l = kaal(term)[0].upper()
        if l not in letters:
            letters.append(l)
            out.append(f'<div class="letter" id="l-{l}">{l}</div>')
        out.append(f'<div class="card" id="{slug(term)}"><dt>{esc(term)}</dt><dd>{esc(uitleg)}</dd></div>')
    body = vul(body, "w-az", "".join(f'<a href="#l-{l}">{l}</a>' for l in letters))
    return vul(body, "w-list", "\n".join(out))
