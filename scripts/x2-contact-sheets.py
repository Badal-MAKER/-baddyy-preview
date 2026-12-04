#!/usr/bin/env python3
"""Contact sheets for the catalogue x2 visual review (one JPEG per new template and sheet kind).

  python3 scripts/x2-contact-sheets.py <full-shots-dir> <evidence-dir> <template-id> [...]

<id>-compare.jpg  rows: demo / editor / HTML export / PHP export / Next export home page; columns 390, 768, 1280 px.
<id>-home-full.jpg / <id>-pages.jpg  home / other pages of the HTML export, full height, at 390 and 1280 px
                  (full-page shots from scripts/x2-fullpage.mjs); <id>-card.jpg  the catalogue card.
Each tile is labelled with the template, source and width. Full-size PNGs stay in the run folder (.e2e).
"""
import glob
import os
import re
import sys

from PIL import Image, ImageDraw, ImageFont

TILE_W = {390: 260, 768: 420, 1280: 560}
LABEL_H = 26
FONT = ImageFont.load_default()


def tile(path, width, label):
    im = Image.open(path).convert('RGB')
    h = int(im.height * width / im.width)
    im = im.resize((width, h), Image.LANCZOS)
    out = Image.new('RGB', (width, h + LABEL_H), 'white')
    out.paste(im, (0, LABEL_H))
    ImageDraw.Draw(out).text((6, 7), label, fill='black', font=FONT)
    return out


def sheet(rows, path):
    gap = 12
    width = max(sum(t.width for t in r) + gap * (len(r) + 1) for r in rows)
    height = sum(max(t.height for t in r) for r in rows) + gap * (len(rows) + 1)
    canvas = Image.new('RGB', (width, height), (232, 232, 232))
    y = gap
    for r in rows:
        x = gap
        for t in r:
            canvas.paste(t, (x, y))
            x += t.width + gap
        y += max(t.height for t in r) + gap
    canvas.save(path, 'JPEG', quality=72, optimize=True)


def main():
    src, out, ids = sys.argv[1], sys.argv[2], sys.argv[3:]
    os.makedirs(out, exist_ok=True)
    for tid in ids:
        rows = []
        for kind, pattern in [('demo', f'{tid}-demo-{{w}}.png'), ('editor', f'{tid}-editor-{{w}}.png'),
                              ('export HTML', f'{tid}-export-html-home-{{w}}.png'), ('export PHP', f'{tid}-export-php-home-{{w}}.png'),
                              ('export Next.js', f'{tid}-export-next-home-{{w}}.png')]:
            row = [tile(os.path.join(src, pattern.format(w=w)), TILE_W[w], f'{tid} · {kind} · {w}px') for w in (390, 768, 1280)
                   if os.path.exists(os.path.join(src, pattern.format(w=w)))]
            if row:
                rows.append(row)
        sheet(rows, os.path.join(out, f'{tid}-compare.jpg'))
        pages = sorted({re.sub(r'-(390|768|1280)\.png$', '', os.path.basename(p))[len(f'{tid}-full-'):]
                        for p in glob.glob(os.path.join(src, f'{tid}-full-*.png'))}, key=lambda n: (n != 'home', n))
        prow = []
        card = os.path.join(src, f'{tid}-card.png')
        if os.path.exists(card):
            prow.append([tile(card, 360, f'{tid} · catalogue card')])
        for pg in pages:
            prow.append([tile(os.path.join(src, f'{tid}-full-{pg}-{w}.png'), 200 if w == 390 else 420, f'{tid} · /{"" if pg == "home" else pg.replace("~", "/")} · {w}px') for w in (390, 1280)])
        if prow and len(prow[0]) == 1:
            sheet(prow[:1], os.path.join(out, f'{tid}-card.jpg'))
        body = [r for r in prow if len(r) > 1]  # pages sorted home first
        sheet(body[:1], os.path.join(out, f'{tid}-home-full.jpg'))
        rest = body[1:]
        merged = [sum(rest[i:i + 2], []) for i in range(0, len(rest), 2)]
        if merged:
            sheet(merged, os.path.join(out, f'{tid}-pages.jpg'))
        print(tid, 'ok')


if __name__ == '__main__':
    main()
