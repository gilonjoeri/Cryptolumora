#!/usr/bin/env python3
"""Vertaalt de Engelse nieuws- of archiefdata naar een andere taal via genummerde tekstsegmenten.

  data_tr.py extract news|archive            -> genummerde teksten uit docs/assets/news-en.js of archive-en.js
  data_tr.py apply news|archive SEG.txt LANG -> schrijft docs/assets/news-LANG.js of archive-LANG.js

Bronnamen blijven in het Engels; alleen de taalaanduiding '(in Dutch)' enz. wordt omgezet.
"""
import json, re, subprocess, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
A = ROOT / "docs" / "assets"
sys.path.insert(0, str(ROOT / "tools"))
from seg import read_segs

def load(kind, lang="en"):
    var = "CB_NIEUWS" if kind == "news" else "CB_ARCHIEF"
    out = subprocess.run(["node", "-e", f"global.window={{}};require({json.dumps(str(A / f'{kind}-{lang}.js'))});process.stdout.write(JSON.stringify(window.{var}))"],
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)

def walk(kind, data):
    """Geeft lijst van (container, sleutel) voor alle vertaalbare teksten, in vaste volgorde."""
    refs = []
    if kind == "news":
        for w in data:
            refs += [(w, "periode"), (w, "gepubliceerd"), (w, "titel"), (w, "kort")]
            for c in w.get("cijfers", []):
                refs += [(c, k) for k in ("label", "waarde", "sub") if c.get(k)]
            for it in w.get("items", []):
                refs += [(it, "titel"), (it, "tekst"), (it, "waarom")]
            for a in w.get("agenda", []):
                refs += [(a, "datum"), (a, "tekst")]
    else:
        refs.append((data, "noot"))
        for m in data["maanden"]:
            refs += [(m, "naam"), (m, "titel"), (m, "kort")]
            for it in m["items"]:
                refs += [(it, "titel"), (it, "tekst")]
    return refs

SUFFIX = {
 "de": {"(in Dutch)": "(auf Niederländisch)", "(in German)": "", "(in French)": "(auf Französisch)", "(in Spanish)": "(auf Spanisch)", "(in Italian)": "(auf Italienisch)"},
 "it": {"(in Dutch)": "(in olandese)", "(in German)": "(in tedesco)", "(in French)": "(in francese)", "(in Spanish)": "(in spagnolo)", "(in Italian)": ""},
}
HEAD = {
 "news": {"de": "/* CryptoLumora — Wochenüberblicke (Deutsch). Neueste Woche zuerst. Jede Woche aktualisiert.\n   Jede Meldung: eigene Zusammenfassung plus Quellen. Keine Kauf- oder Verkaufsempfehlung.\n   Das Feld \"cat\" behält den niederländischen Kategorieschlüssel; \"land\" begrenzt eine Meldung auf ein Land. */\n",
          "it": "/* CryptoLumora — riepiloghi settimanali (italiano). Settimana più recente per prima. Aggiornato ogni settimana.\n   Ogni notizia: nostro riassunto più fonti. Nessun consiglio di acquisto o vendita.\n   Il campo \"cat\" mantiene la chiave olandese; \"land\" limita una notizia a un paese. */\n"},
 "archive": {"de": "/* CryptoLumora — Archiv 2026, Monat für Monat (Deutsch). Neuester Monat zuerst.\n   Im Dezember 2026 nachträglich aus der damaligen Berichterstattung zusammengestellt, mit Quellen. */\n",
             "it": "/* CryptoLumora — archivio 2026, mese per mese (italiano). Mese più recente per primo.\n   Compilato a posteriori a dicembre 2026 dalle notizie dell'epoca, con fonti. */\n"},
}

def extract(kind):
    return "".join(f"### {i}\n{c[k]}\n" for i, (c, k) in enumerate(walk(kind, load(kind))))

def apply(kind, segf, lang):
    data = load(kind)
    refs = walk(kind, data)
    tr = read_segs(segf)
    miss = [i for i in range(len(refs)) if not tr.get(i)]
    if miss or len(tr) != len(refs):
        sys.exit(f"{segf}: {len(tr)} segmenten, verwacht {len(refs)}; ontbrekend {miss[:20]}")
    for i, (c, k) in enumerate(refs):
        c[k] = re.sub(r"(\d) (?=[$€%])", "\\1\u00a0", tr[i])
    def fix_src(o):
        if isinstance(o, dict):
            if "naam" in o and "url" in o:
                for a, b in SUFFIX[lang].items():
                    o["naam"] = o["naam"].replace(" " + a, (" " + b) if b else "")
            for v in o.values(): fix_src(v)
        elif isinstance(o, list):
            for v in o: fix_src(v)
    fix_src(data)
    var = "CB_NIEUWS" if kind == "news" else "CB_ARCHIEF"
    body = json.dumps(data, ensure_ascii=False, indent=1)
    (A / f"{kind}-{lang}.js").write_text(HEAD[kind][lang] + f"window.{var} = " + body + ";\n", encoding="utf-8")
    print("geschreven:", f"{kind}-{lang}.js", len(refs), "teksten")

if __name__ == "__main__":
    if sys.argv[1] == "extract":
        sys.stdout.write(extract(sys.argv[2]))
    else:
        apply(sys.argv[2], sys.argv[3], sys.argv[4])
