#!/usr/bin/env python3
"""Ikoner för Stadens vatten: en droppe med en våg, på blå botten."""
import os
from PIL import Image, ImageDraw

ACC = (47, 111, 138)
PAPER = (251, 243, 234)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACC)
    d = ImageDraw.Draw(im)
    cx = S // 2
    top = int(S * (0.20 if maskable else 0.12))
    r = int(S * (0.26 if maskable else 0.30))
    cy = int(S * (0.62 if maskable else 0.60))
    # droppe: cirkel + spets
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=PAPER)
    d.polygon([(cx, top), (cx - r * 0.72, cy - r * 0.62), (cx + r * 0.72, cy - r * 0.62)], fill=PAPER)
    # våg inuti
    lw = max(4, int(S * 0.055))
    pts = []
    for i in range(0, 101):
        x = cx - r * 0.62 + (r * 1.24) * i / 100
        y = cy + int(r * 0.18) * (1 if (i // 17) % 2 == 0 else -1) * min(1.0, (i % 17) / 8.0)
        pts.append((x, y))
    d.line(pts, fill=ACC, width=lw, joint="curve")
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
