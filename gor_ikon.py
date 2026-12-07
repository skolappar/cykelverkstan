#!/usr/bin/env python3
"""Ikoner för Cykelverkstan: ett cykelhjul med nav och ekrar, i appens rostfärg.
Kör: python3 gor_ikon.py"""
import math
import os
from PIL import Image, ImageDraw

INK = (181, 80, 47)
DARK = (125, 53, 32)
PAPER = (247, 242, 230)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    m = int(S * 0.22) if maskable else int(S * 0.15)
    w = S - 2 * m
    cx = cy = S // 2
    r = int(w * 0.40)
    t = max(2, int(S * 0.035))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=PAPER, width=int(t * 2.2))
    for i in range(8):
        a = i * math.pi / 4
        d.line([cx, cy, cx + math.cos(a) * (r - t * 2), cy + math.sin(a) * (r - t * 2)],
               fill=PAPER, width=t)
    d.ellipse([cx - t * 2.6, cy - t * 2.6, cx + t * 2.6, cy + t * 2.6], fill=PAPER)
    if not maskable:
        g = int(S * 0.075)
        d.ellipse([S - m - 2 * g, m, S - m, m + 2 * g], fill=DARK)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    print("ikoner klara")


main()
