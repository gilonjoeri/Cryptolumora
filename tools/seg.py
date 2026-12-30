#!/usr/bin/env python3
"""Segmentvertaling van een bronpagina (meestal Engels) naar een andere taal.

  seg.py extract SRC.html            -> drukt genummerde tekstsegmenten af ("### n" + tekst)
  seg.py apply SRC.html SEG.txt LANG -> drukt de vertaalde pagina af (links omgezet naar LANG)

Een segment is een stuk lopende tekst tussen blokelementen. Inline-tags in een segment worden
vervangen door [n]...[/n] of [n/]; de vertaler laat die staan. Vertaalbare attributen
(data-share, placeholder, aria-label, title, alt) zijn aparte segmenten.
"""
import re, sys, os, html as H

INLINE = {"a", "strong", "em", "b", "i", "span", "br", "code", "small", "sup", "sub", "abbr", "mark",
          "u", "s", "time", "q", "cite", "input", "label", "button", "kbd", "wbr"}
VOID = {"br", "input", "wbr", "img"}
ATTRS = ("data-share", "placeholder", "aria-label", "title", "alt")
TOK = re.compile(r"(<!--.*?-->|<script\b.*?</script>|<svg\b.*?</svg>|<[^>]+>)", re.S)
MACRO_ONLY = re.compile(r"^(\s*\{\{(?:newstop|vertrouwen|uitgever|reg|email|homecards|toolcards|stat|trade|report|ghref:\w\w|in:\w\w)\}\}\s*)+$")

def has_text(t):
    t = re.sub(r"\[\d+/?\]|\[/\d+\]", "", t)
    t = re.sub(r"\{\{(?:newstop|vertrouwen|uitgever|reg|email|homecards|toolcards|stat|trade|report|ghref:\w\w|in:\w\w)\}\}", "", t)
    return bool(re.search(r"[A-Za-zÀ-ÿ]", t)) or bool(re.search(r"€|\d[.,]\d", t))

def tagname(tag):
    m = re.match(r"</?\s*([a-zA-Z0-9-]+)", tag)
    return m.group(1).lower() if m else ""

def parse(src):
    """Geeft (sjabloon, segmenten). Sjabloon bevat \x00n\x00 op de plek van segment n."""
    parts = TOK.split(src)
    out, segs = [], []
    run = []  # lopende inline-inhoud: lijst van ('t', tekst) of ('tag', tag)

    def attr_segments(tag):
        def rep(m):
            name, q, val = m.group(1), m.group(2), m.group(3)
            if not has_text(H.unescape(val)):
                return m.group(0)
            segs.append(("attr", H.unescape(val), None))
            return f'{name}={q}\x00{len(segs) - 1}\x00{q}'
        return re.sub(r'\b(' + "|".join(ATTRS) + r')=(["\'])(.*?)\2', rep, tag)

    def flush():
        if not run:
            return
        raw = "".join(x for _, x in run)
        textonly = "".join(x for k, x in run if k == "t")
        if not has_text(textonly) or MACRO_ONLY.match(textonly):
            out.append(raw)
            run.clear()
            return
        # leidende/volgende witruimte en tags zonder tekst buiten het segment houden
        items = list(run)
        lead, trail = [], []
        while items and items[0][0] == "t" and not items[0][1].strip():
            lead.append(items.pop(0)[1])
        while items and items[-1][0] == "t" and not items[-1][1].strip():
            trail.insert(0, items.pop()[1])
        if items and items[0][0] == "t":
            m = re.match(r"\s*", items[0][1]); lead.append(m.group(0)); items[0] = ("t", items[0][1][m.end():])
        if items and items[-1][0] == "t":
            m = re.search(r"\s*$", items[-1][1]); trail.insert(0, m.group(0)); items[-1] = ("t", items[-1][1][:m.start()])
        tags, txt, stack = [], [], []
        for k, x in items:
            if k == "t":
                txt.append(x)
                continue
            name = tagname(x)
            if x.startswith("</"):
                n = next((n for nm, n in reversed(stack) if nm == name), None)
                if n is None:
                    tags.append(x); txt.append(f"[{len(tags)}/]"); continue
                while stack and stack[-1][0] != name:
                    stack.pop()
                stack.pop()
                txt.append(f"[/{n}]")
            elif name in VOID or x.endswith("/>"):
                tags.append(attr_segments(x)); txt.append(f"[{len(tags)}/]")
            else:
                tags.append(attr_segments(x)); stack.append((name, len(tags))); txt.append(f"[{len(tags)}]")
        text = re.sub(r"\s+", " ", "".join(txt))
        segs.append(("text", text, tags))
        out.append("".join(lead) + f"\x00{len(segs) - 1}\x00" + "".join(trail))
        run.clear()

    for i, p in enumerate(parts):
        if not p:
            continue
        if i % 2 == 0:
            run.append(("t", p))
            continue
        if p.startswith("<!--") or p.startswith("<script") or p.startswith("<svg"):
            flush(); out.append(p); continue
        name = tagname(p)
        if name in INLINE:
            run.append(("tag", p))
        else:
            flush(); out.append(attr_segments(p))
    flush()
    return "".join(out), segs

def extract(path):
    _, segs = parse(open(path, encoding="utf-8").read())
    return "".join(f"### {i}\n{t}\n" for i, (_, t, _) in enumerate(segs))

def read_segs(path):
    d, cur = {}, None
    for line in open(path, encoding="utf-8").read().split("\n"):
        m = re.match(r"### (\d+)\s*$", line)
        if m:
            cur = int(m.group(1)); d[cur] = []
        elif cur is not None:
            d[cur].append(line)
    return {k: "\n".join(v).strip() for k, v in d.items()}

def apply(path, segpath, lang):
    tpl, segs = parse(open(path, encoding="utf-8").read())
    tr = read_segs(segpath)
    missing = [i for i in range(len(segs)) if i not in tr or not tr[i]]
    if missing:
        sys.exit(f"{segpath}: ontbrekende segmenten {missing[:20]}")
    if len(tr) != len(segs):
        sys.exit(f"{segpath}: {len(tr)} vertaalde segmenten, bron heeft {len(segs)}")
    def fill(i):
        kind, src, tags = segs[i]
        t = tr[i]
        if kind == "attr":
            return H.escape(t, quote=True)
        want = sorted(set(re.findall(r"\[/?(\d+)/?\]", src)))
        got = sorted(set(re.findall(r"\[/?(\d+)/?\]", t)))
        if want != got:
            sys.exit(f"{segpath} segment {i}: plaatshouders {want} != {got}\n  {t}")
        def tagrep(m):
            n = int(m.group(2))
            tag = tags[n - 1]
            if m.group(1):  # sluittag
                return f"</{tagname(tag)}>"
            return re.sub(r"\x00(\d+)\x00", lambda mm: fill(int(mm.group(1))), tag)
        t = re.sub(r"(\d) (?=[$€%])", "\\1\u00a0", t)  # bedrag en teken niet scheiden
        return re.sub(r"\[(/)?(\d+)/?\]", tagrep, t)
    doc = re.sub(r"\x00(\d+)\x00", lambda m: fill(int(m.group(1))), tpl)
    return relink(doc, lang)

def relink(doc, lang):
    sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    import build as B
    m = {}
    for p in B.PAGES:
        if "en" in p:
            to = lang if lang in p else "en"
            m[p["en"]["file"]] = B.rel(lang, to, p[to]["file"])
    def rep(mm):
        f, rest = mm.group(1), mm.group(2) or ""
        return f'href="{m.get(f, f)}{rest}"'
    return re.sub(r'href="([\w-]+\.html)(#[^"]*)?"', rep, doc)

if __name__ == "__main__":
    if sys.argv[1] == "extract":
        sys.stdout.write(extract(sys.argv[2]))
    elif sys.argv[1] == "apply":
        sys.stdout.write(apply(sys.argv[2], sys.argv[3], sys.argv[4]))
