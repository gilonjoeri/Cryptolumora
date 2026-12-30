#!/usr/bin/env python3
"""Leest de nieuwsdata (docs/assets/*.js) in vanuit Python, zonder Node of extra pakketten.

De databestanden zijn gewone JavaScript-objecten: sleutels met of zonder aanhalingstekens,
tekst tussen "...", '...' of `...`, commentaar en een komma na het laatste element.
Deze lezer begrijpt precies dat, en niets meer. Er wordt nooit code uitgevoerd.
"""
import pathlib
import re

WS = re.compile(r"(?:\s+|//[^\n]*|/\*.*?\*/)*", re.S)
IDENT = re.compile(r"[A-Za-z_$][\w$]*")
NUM = re.compile(r"-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?")
ESC = {"n": "\n", "t": "\t", "r": "\r", "b": "\b", "f": "\f", "0": "\0"}
WORDS = {"true": True, "false": False, "null": None, "undefined": None}


class DataFout(ValueError):
    pass


def _fout(s, i, wat):
    regel = s.count("\n", 0, i) + 1
    return DataFout(f"regel {regel}: {wat} (bij: {s[i:i + 40]!r})")


def _string(s, i):
    q, i, out = s[i], i + 1, []
    while True:
        if i >= len(s):
            raise _fout(s, i, "tekst niet afgesloten")
        c = s[i]
        if c == q:
            return "".join(out), i + 1
        if c == "\\":
            n = s[i + 1]
            if n == "u":
                if s[i + 2] == "{":
                    j = s.index("}", i)
                    out.append(chr(int(s[i + 3:j], 16)))
                    i = j + 1
                else:
                    out.append(chr(int(s[i + 2:i + 6], 16)))
                    i += 6
                continue
            if n == "x":
                out.append(chr(int(s[i + 2:i + 4], 16)))
                i += 4
                continue
            out.append("" if n == "\n" else ESC.get(n, n))
            i += 2
            continue
        if c == "\n" and q != "`":
            raise _fout(s, i, "regeleinde midden in een tekst")
        out.append(c)
        i += 1


def _value(s, i):
    i = WS.match(s, i).end()
    if i >= len(s):
        raise _fout(s, i, "onverwacht einde")
    c = s[i]
    if c in "\"'`":
        return _string(s, i)
    if c == "[":
        out, i = [], WS.match(s, i + 1).end()
        while s[i] != "]":
            v, i = _value(s, i)
            out.append(v)
            i = WS.match(s, i).end()
            if s[i] == ",":
                i = WS.match(s, i + 1).end()
            elif s[i] != "]":
                raise _fout(s, i, "komma of ] verwacht")
        return out, i + 1
    if c == "{":
        out, i = {}, WS.match(s, i + 1).end()
        while s[i] != "}":
            if s[i] in "\"'":
                k, i = _string(s, i)
            else:
                m = IDENT.match(s, i)
                if not m:
                    raise _fout(s, i, "sleutel verwacht")
                k, i = m.group(0), m.end()
            i = WS.match(s, i).end()
            if s[i] != ":":
                raise _fout(s, i, "dubbelepunt verwacht")
            out[k], i = _value(s, i + 1)
            i = WS.match(s, i).end()
            if s[i] == ",":
                i = WS.match(s, i + 1).end()
            elif s[i] != "}":
                raise _fout(s, i, "komma of } verwacht")
        return out, i + 1
    m = NUM.match(s, i)
    if m:
        t = m.group(0)
        return (float(t) if re.search(r"[.eE]", t) else int(t)), m.end()
    m = IDENT.match(s, i)
    if m and m.group(0) in WORDS:
        return WORDS[m.group(0)], m.end()
    raise _fout(s, i, "onbekende waarde")


def lees(pad, naam):
    """Geeft de waarde achter 'naam =' in het JavaScript-bestand 'pad' (bv. 'window.CB_NIEUWS' of 'const T_NL')."""
    s = pathlib.Path(pad).read_text(encoding="utf-8")
    m = re.search(re.escape(naam) + r"\s*=(?!=)", s)
    if not m:
        raise DataFout(f"{pad}: '{naam} =' niet gevonden")
    try:
        return _value(s, m.end())[0]
    except DataFout as e:
        raise DataFout(f"{pad}: {e}") from None
