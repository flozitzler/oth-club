"""Regenerate the StudyFlow light-surface contrast block in src/index.css from the class tokens used in src/.

Usage (repo root): python3 scripts/gen_contrast.py src
Run it after adding new dark surfaces or pale text colours to components.
"""
import re, os, sys
SRC = sys.argv[1]
tokens = set()
for root, _, files in os.walk(SRC):
    for f in files:
        if f.endswith(('.jsx', '.js')):
            tokens |= set(re.findall(r"(?<![\w:\-\[])((?:bg|from|via|to|text)-[A-Za-z0-9\-\[\]#/.%]+)", open(os.path.join(root, f), encoding='utf-8').read()))
tokens = {t.rstrip('.') for t in tokens}

def hexlum(h):
    h = h.lstrip('#')
    if len(h) == 3: h = ''.join(c * 2 for c in h)
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b, max(r, g, b) - min(r, g, b)

def alpha_ok(tok, lo=0, hi=100):
    m = re.search(r"/\[?0?\.?(\d+)\]?$", tok)
    if not m: return True
    s = tok.split('/')[-1].strip('[]')
    v = float(s) * (100 if '.' in s else 1)
    return lo <= v <= hi

KEEP_HEX = {'090f1d'}  # dark SVG graph boxes stay dark
CHIP_HEX = {'1c1c1e', '2c2c2e', '1d1d1d', '1f2530', '1c222d', '1a2232', '1b2434', '161e2c'}
surf_white, surf_chip = [], []
for t in sorted(tokens):
    m = re.fullmatch(r"(bg|from)-\[#([0-9a-fA-F]{3,6})\](/\S+)?", t)
    if m:
        L, sat = hexlum(m.group(2))
        if m.group(2).lower() in KEEP_HEX or L >= 50 or sat > 40: continue
        if m.group(3) and not alpha_ok(t, 60): continue
        (surf_chip if m.group(2).lower() in CHIP_HEX else surf_white).append(t)
        continue
    m = re.fullmatch(r"(bg|from)-(slate|neutral|zinc|gray)-(700|800|900|950)(/\d+)?", t)
    if m:
        if m.group(4) and not alpha_ok(t, 40): continue
        (surf_chip if m.group(3) in ('700', '800') else surf_white).append(t)
        continue
    m = re.fullmatch(r"bg-black/(\d+)", t)
    if m and 15 <= int(m.group(1)) <= 60:
        surf_chip.append(t)
tint = [t for t in tokens if re.fullmatch(r"bg-white/(\[0?\.\d+\]|\d{1,2})", t) and alpha_ok(t, 0, 25)]

# CTA: solid coloured buttons/badges keep white text, darkened to an AA-safe shade
CTA = {
    'bg-sky-500': '#0369a1', 'bg-cyan-500': '#0e7490', 'bg-emerald-500': '#047857', 'bg-violet-500': '#6d28d9',
    'bg-indigo-500': '#4338ca', 'bg-indigo-600': '#4338ca', 'bg-rose-500': '#be123c', 'bg-amber-500': '#b45309',
    'bg-pink-500': '#be185d', 'bg-[#0a84ff]': '#0062cc', 'bg-[#0071e3]': '#0062cc', 'bg-[#b84a17]': '#b84a17', 'bg-[#2b7fff]': '#1d5fd6', 'bg-[#30d158]': '#15803d',
    'bg-[#ff375f]': '#be123c', 'bg-[#75c5b5]': '#0f766e', 'bg-[#ff9f0a]': '#b45309', 'bg-[#e8743b]': '#c2410c',
    'bg-[#0f6cbf]': '#0f6cbf', 'bg-[#5e5ce6]': '#4f46e5', 'bg-[#ca3120]': '#b42318',
}
CTA = {k: v for k, v in CTA.items() if k in tokens}
GRAD_CTA = [t for t in tokens if re.fullmatch(r"from-(sky|rose|pink|violet|indigo|emerald|cyan|amber)-500|from-\[#0a84ff\]", t)]
GRAD_COL = {'sky': '#0369a1', 'rose': '#be123c', 'pink': '#be185d', 'violet': '#6d28d9', 'indigo': '#4338ca', 'emerald': '#047857', 'cyan': '#0e7490', 'amber': '#b45309'}

DARK_CTA = [f'[class~="{b}"][class~="text-white"]' for b in ('bg-slate-900', 'bg-slate-950', 'bg-slate-800') if b in tokens]
if 'bg-black' in tokens: DARK_CTA.append('[class~="bg-black"]')
KEEP = ['.sf-keep-dark', '[class*="bg-[#090f1d]"]', '.sf-paper-sheet'] + DARK_CTA + [f'[class~="{t}"]' for t in CTA] + [f'[class~="{t}"]' for t in GRAD_CTA]
KEEP_IS = ':is(' + ', '.join(KEEP) + ')'

def text_tokens(pats):
    out = []
    for t in sorted(tokens):
        if not t.startswith('text-'): continue
        base = t.split('/')[0]
        if any(re.fullmatch(p, base) for p in pats): out.append(t)
    return out

GROUPS = [
    ('#0f172a', [r"text-white", r"text-\[#(f5f5f7|f4f6fa|e8f5f2|e2f5f0|e2f5f1|ffffff|fff)\]", r"text-(slate|neutral|gray|zinc)-(50|100)"]),
    ('#1e293b', [r"text-(slate|neutral|gray|zinc)-200", r"text-neutral-300", r"text-\[#(e5e5ea|e5e7eb|dadcd9|d1d1d6|d0d5dd|cbd5e1|c7c7cc)\]"]),
    ('#334155', [r"text-(slate|gray|zinc)-(300|400)", r"text-\[#(98989d|98a2b3|adb5bd|8b95a7)\]"]),
    ('#475569', [r"text-(slate|gray|zinc)-500", r"text-\[#8e8e93\]"]),
    ('#075985', [r"text-(sky|cyan|blue)-(50|100)"]),
    ('#075985', [r"text-(sky|cyan|blue)-(200|300|400)", r"text-\[#(64d2ff|7dd3fc|38bdf8|0a84ff|5ac8fa)\]"]),
    ('#065f46', [r"text-(emerald|green|teal)-(50|100)"]),
    ('#065f46', [r"text-(emerald|green|teal|lime)-(200|300|400)", r"text-\[#(75c5b5|a7f3d0|30d158|16a34a|34d399|6ee7b7)\]"]),
    ('#78350f', [r"text-(amber|yellow)-(50|100)", r"text-\[#(fef3c7|ffedd5|fed7aa)\]"]),
    ('#92400e', [r"text-(amber|yellow)-(200|300|400)", r"text-\[#(ffd60a|e5d84e|ff9f0a)\]"]),
    ('#9a3412', [r"text-orange-(200|300|400)", r"text-\[#(fb923c|e8743b|ffb088)\]"]),
    ('#4c1d95', [r"text-(violet|indigo|purple)-(50|100)"]),
    ('#5b21b6', [r"text-(violet|indigo|purple|fuchsia)-(200|300|400|500)", r"text-\[#(bf5af2|5e5ce6)\]"]),
    ('#881337', [r"text-(rose|pink|red)-(50|100)"]),
    ('#9f1239', [r"text-(rose|pink|red)-(200|300|400|500)", r"text-\[#(ff375f|ff6482|e83e8c)\]"]),
]

SCOPES = ['html.light-mode', '.sf-light-surface']
def sel(tok_list, extra=''):
    return ',\n'.join(f'{s} [class~="{t}"]{extra}' for s in SCOPES for t in tok_list)

css = ['/* ==== StudyFlow light-surface contrast system (generated by scripts/gen_contrast.py, do not edit by hand) ====',
       '   Scopes: global White Mode (html.light-mode) + embedded light surfaces (.sf-light-surface, Folien-Aufbau).',
       '   Dark surfaces turn light, pale text turns dark ink (WCAG AA), CTAs keep white text on AA-safe fills,',
       '   .sf-keep-dark / SVG graph boxes (#090f1d) / paper sheets are left alone. */']
NOT_SURF = ':not(:is(.sf-keep-dark, .sf-track, ' + ', '.join(DARK_CTA) + '))' + f':not({KEEP_IS} *)'
css.append(sel(surf_white, NOT_SURF) + ' {\n  background: #ffffff !important;\n  border-color: rgba(15, 23, 42, 0.14) !important;\n}')
css.append(sel(surf_chip, NOT_SURF) + ' {\n  background: #f1f5f9 !important;\n  border-color: rgba(15, 23, 42, 0.12) !important;\n}')
css.append(sel(tint, f':not({KEEP_IS} *)') + ' {\n  background-color: rgba(15, 23, 42, 0.05) !important;\n}')
css.append(',\n'.join(f'{s} [class*="border-white/"]:not({KEEP_IS} *)' for s in SCOPES) + ' {\n  border-color: rgba(15, 23, 42, 0.14) !important;\n}')
for color, pats in GROUPS:
    toks = text_tokens(pats)
    if toks:
        css.append(sel(toks, f':not({KEEP_IS} *):not({KEEP_IS})') + f' {{\n  color: {color} !important;\n}}')
# CTAs
for t, c in CTA.items():
    css.append(',\n'.join(f'{s} [class~="{t}"]' for s in SCOPES) + f' {{\n  background-color: {c} !important;\n  color: #ffffff !important;\n}}')
for t in GRAD_CTA:
    m = re.match(r"from-(\w+)-500", t); c = GRAD_COL.get(m.group(1), '#0062cc') if m else '#0062cc'
    css.append(',\n'.join(f'{s} [class~="{t}"]' for s in SCOPES) + f' {{\n  --tw-gradient-from: {c} !important;\n  color: #ffffff !important;\n}}')
TO_DARK = {'orange': '#c2410c', 'amber': '#b45309', 'indigo': '#4338ca', 'violet': '#6d28d9', 'sky': '#0369a1', 'cyan': '#0e7490', 'emerald': '#047857', 'teal': '#0f766e', 'pink': '#be185d', 'rose': '#be123c', 'blue': '#1d4ed8', 'purple': '#7e22ce', 'fuchsia': '#a21caf', 'green': '#15803d', 'yellow': '#a16207', 'red': '#b91c1c'}
grad_is = ':is(' + ', '.join(f'[class~="{t}"]' for t in GRAD_CTA) + ')'
for t in sorted(tokens):
    m = re.fullmatch(r"(to|via)-(\w+)-(300|400|500)", t)
    if m and m.group(2) in TO_DARK and GRAD_CTA:
        css.append(',\n'.join(f'{s} {grad_is}[class~="{t}"]' for s in SCOPES) + f' {{\n  --tw-gradient-{m.group(1)}: {TO_DARK[m.group(2)]} !important;\n}}')
cta_all = [f'[class~="{t}"]' for t in list(CTA) + GRAD_CTA] + DARK_CTA
css.append(',\n'.join(f'{s} {c}' for s in SCOPES for c in DARK_CTA) + ' {\n  color: #ffffff !important;\n}')
css.append(',\n'.join(f'{s} {c} :not(.sf-keep-light):not(.sf-keep-light *)' for s in SCOPES for c in cta_all) + ' {\n  color: #ffffff !important;\n}')
css.append(',\n'.join(f'{s} {c}:hover' for s in SCOPES for c in cta_all) + ' {\n  filter: brightness(1.1);\n}')
# progress tracks need a visible groove on light panels
css.append(',\n'.join(f'{s} .sf-track' for s in SCOPES) + ' {\n  background-color: #dbe2ea !important;\n}')
# keep-dark containers: guarantee light ink
css.append(',\n'.join(f'{s} .sf-keep-dark' for s in SCOPES) + ' {\n  color: #ffffff;\n}')
css.append('.sf-ink {\n  color: var(--sf-ink);\n}\n' + ',\n'.join(f'{s} .sf-ink' for s in SCOPES) + ' {\n  color: color-mix(in oklab, var(--sf-ink) 45%, #0f172a) !important;\n}')
block = '\n\n'.join(css) + f'\n/* tokens: white={len(surf_white)} chip={len(surf_chip)} tint={len(tint)} cta={len(CTA)}+{len(GRAD_CTA)} */\n'
css_path = os.path.join(SRC, 'index.css')
doc = open(css_path, encoding='utf-8').read()
a = doc.index('/* ==== StudyFlow light-surface contrast system')
b = doc.index('/* StudyFlow subtle minimal scrollbar')
open(css_path, 'w', encoding='utf-8').write(doc[:a] + block + '\n' + doc[b:])
print('updated', css_path)
