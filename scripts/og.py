"""Gera as imagens de prévia (public/og-pt.png, og-en.png, og-es.png).
Rode de novo depois de trocar o nome em src/site.config.ts:  python3 scripts/og.py
"""
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parent.parent
name = re.search(r"name: '([^']+)'", (root / "src/site.config.ts").read_text()).group(1)
ui = (root / "src/i18n/ui.ts").read_text()
roles = re.findall(r"role: '([^']+)'", ui)  # ordem: pt, en, es
font = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
mono = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

for lang, role in zip(["pt", "en", "es"], roles):
    img = Image.new("RGB", (1200, 630), "#0b1014")
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, 1200, 10], fill="#2dd4cf")
    d.text((90, 210), "</>", font=ImageFont.truetype(mono, 44), fill="#2dd4cf")
    d.text((90, 280), name, font=ImageFont.truetype(font, 84), fill="#e3ebf0")
    # quebra "Full-stack (...) & Game Dev (...)" em duas linhas
    lines = re.sub(r" (&|y) ", r" \1\n", role, count=1)
    d.multiline_text((90, 400), lines, font=ImageFont.truetype(mono, 40), fill="#8d9ba5", spacing=14)
    img.save(root / f"public/og-{lang}.png")
    print(f"public/og-{lang}.png")
