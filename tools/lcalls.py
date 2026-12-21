"""Vindt alle L(...)-aanroepen in een JS-bestand en geeft de argumenten terug (bron-tekst)."""
import re, sys, json

def scan_string(s, i):
    q = s[i]; j = i + 1
    while j < len(s):
        c = s[j]
        if c == '\\': j += 2; continue
        if q == '`' and c == '$' and s[j+1:j+2] == '{':
            j = scan_expr(s, j + 2, '}') + 1; continue
        if c == q: return j + 1
        j += 1
    raise ValueError('unterminated string')

def scan_expr(s, i, end):
    depth = 0; j = i
    while j < len(s):
        c = s[j]
        if c in '\'"`': j = scan_string(s, j); continue
        if c in '([{': depth += 1
        elif c in ')]}':
            if depth == 0 and c == end: return j
            depth -= 1
        j += 1
    raise ValueError('unterminated expr')

def split_args(s, i):
    """s[i] is just after '('; returns (list of (start,end) per arg, index of ')')."""
    args = []; depth = 0; j = i; start = i
    while j < len(s):
        c = s[j]
        if c in '\'"`': j = scan_string(s, j); continue
        if c in '([{': depth += 1
        elif c in ')]}':
            if depth == 0:
                args.append((start, j)); return args, j
            depth -= 1
        elif c == ',' and depth == 0:
            args.append((start, j)); start = j + 1
        j += 1
    raise ValueError('unterminated call')

def calls(src):
    out = []
    for m in re.finditer(r'(?<![\w.$])(?:CB\.)?L\(', src):
        if src[m.start()-1:m.start()] == '.' and not src[m.start():].startswith('CB.L'): continue
        args, end = split_args(src, m.end())
        out.append(dict(start=m.start(), open=m.end(), close=end, args=[src[a:b].strip() for a, b in args], spans=args))
    return out

if __name__ == '__main__':
    for f in sys.argv[1:]:
        src = open(f, encoding='utf-8').read()
        for k, c in enumerate(calls(src)):
            print(json.dumps([f.split('/')[-1], k, c['args']], ensure_ascii=False))
