#!/usr/bin/env python3
"""Render assets/img/og-card.png, the 1200x630 link-preview image.

Colors follow the site's dark theme tokens in assets/css/site.css. Needs Pillow and
the Noto Sans fonts (fonts-noto on Debian/Ubuntu); Inter is not assumed to be installed.
Run: python3 scripts/og_card.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "img" / "og-card.png"
FONTS = Path("/usr/share/fonts/truetype/noto")
W, H = 1200, 630
BG, SURFACE, BORDER = "#131312", "#1b1b1a", "#33322f"
TEXT, TEXT_2, ACCENT = "#efede9", "#b0aca5", "#4d9bf0"


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / name), size)


def main() -> None:
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    pad = 80
    d.rounded_rectangle((40, 40, W - 40, H - 40), radius=28, fill=SURFACE, outline=BORDER, width=2)
    d.rectangle((40 + 2, 120, 48, H - 120), fill=ACCENT)

    # Monogram, same mark as the favicon.
    m = 96
    x0, y0 = W - pad - m, pad
    d.rounded_rectangle((x0, y0, x0 + m, y0 + m), radius=22, fill="#257de0")
    d.text((x0 + m / 2, y0 + m / 2 + 2), "CC", font=font("NotoSans-Bold.ttf", 44), fill="white", anchor="mm")

    d.text((pad, pad + 6), "pegahcarter.github.io", font=font("NotoSansMono-Medium.ttf", 28), fill=ACCENT)
    d.text((pad - 4, 228), "Carter Carlson", font=font("NotoSans-Bold.ttf", 96), fill=TEXT, anchor="ls")
    d.text((pad, 300), "Senior Software Engineer · AI Engineer", font=font("NotoSans-Medium.ttf", 42), fill=TEXT_2, anchor="ls")
    body = font("NotoSans-Regular.ttf", 34)
    d.text((pad, 410), "Production systems where mistakes cost real money,", font=body, fill=TEXT, anchor="ls")
    d.text((pad, 458), "and the agent workflows that help ship them safely.", font=body, fill=TEXT, anchor="ls")
    d.text((pad, H - pad - 4), "Solidity · TypeScript · Rust · Python · Go", font=font("NotoSansMono-Regular.ttf", 26), fill=TEXT_2, anchor="ls")

    img.save(OUT, optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
