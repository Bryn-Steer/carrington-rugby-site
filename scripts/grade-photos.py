"""
Carrington v3 photographic grade.

Reads the untouched sources in assets-src/photos/ and writes web-ready JPEGs
to public/images/club/. Run from the project root:

    python3 scripts/grade-photos.py

The grade is deliberately restrained. The club's phone photography is very
saturated (the kit is red and bright yellow), so it is pulled back slightly
and tied together with a gentle split tone: cool navy in the shadows, warm
in the highlights. Skin tones stay natural. Some images also get a
monochrome "heritage" variant and some an editorial detail crop.

Requires Pillow.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps

SRC = Path("assets-src/photos")
OUT = Path("public/images/club")
OUT.mkdir(parents=True, exist_ok=True)

MAX_EDGE = 2400


def lut_channel(shadow_tint: float, highlight_tint: float, lift: float, gamma: float):
    """Tone curve for one channel: lifted blacks, soft shoulder, split-tone tint."""
    table = []
    for i in range(256):
        x = i / 255
        # Gentle S-curve, a soft shoulder so highlights never clip.
        y = x ** gamma
        y = y * (1 - lift) + lift
        # Split tone: weight tint by darkness / brightness.
        y += shadow_tint * (1 - x) ** 2 + highlight_tint * x ** 2
        table.append(max(0, min(255, round(y * 255))))
    return table


# Navy shadows (+blue, -red), warm highlights (+red, -blue).
LUT = (
    lut_channel(-0.010, 0.012, 0.022, 1.04)
    + lut_channel(0.000, 0.004, 0.024, 1.04)
    + lut_channel(0.030, -0.018, 0.034, 1.04)
)


def tame_greens(im: Image.Image, amount: float = 0.72) -> Image.Image:
    """Pull back only the pitch greens (hue ~70–160 degrees), leaving skin and kit alone."""
    h, s, v = im.convert("HSV").split()
    lo, hi = int(70 / 360 * 255), int(160 / 360 * 255)
    mask = h.point(lambda x: 255 if lo <= x <= hi else 0)
    s_tamed = s.point(lambda x: int(x * amount))
    s = Image.composite(s_tamed, s, mask)
    return Image.merge("HSV", (h, s, v)).convert("RGB")


def grade(im: Image.Image, saturation: float = 0.86) -> Image.Image:
    im = tame_greens(im)
    im = ImageEnhance.Color(im).enhance(saturation)
    im = ImageEnhance.Contrast(im).enhance(1.04)
    return im.point(LUT)


def mono(im: Image.Image) -> Image.Image:
    g = ImageOps.grayscale(im)
    g = ImageEnhance.Contrast(g).enhance(1.12)
    # Very slightly warm paper-toned monochrome, like an old programme.
    return ImageOps.colorize(g, black="#0b1220", white="#f6f1e7", mid="#7b7a76")


def save(im: Image.Image, name: str, quality: int = 84):
    im = im.copy()
    im.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
    im.save(OUT / name, quality=quality, optimize=True, progressive=True)
    print(f"{name:34} {im.size[0]}x{im.size[1]}")


# Every source gets the house grade under its existing name.
for path in sorted(SRC.glob("*.jpg")):
    src = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    save(grade(src), path.name)

# Monochrome heritage variants: history and archive moments.
for name in ["squad-photo.jpg", "team-huddle.jpg", "blog-4.jpg", "match-maul.jpg"]:
    src = Image.open(SRC / name).convert("RGB")
    save(mono(src), name.replace(".jpg", "-mono.jpg"))

# Editorial detail crops (box = left, top, right, bottom in source pixels).
crops = {
    "detail-boots.jpg": ("match-carry.jpg", (430, 760, 1368, 1369)),
    "detail-lineout.jpg": ("blog-2.jpg", (60, 0, 560, 574)),
    "detail-cones.jpg": ("training-dusk-coach.jpg", (300, 1900, 1975, 3000)),
    "detail-ball.jpg": ("training-dusk-coach.jpg", (700, 1050, 1500, 1650)),
}
for out_name, (name, box) in crops.items():
    src = Image.open(SRC / name).convert("RGB")
    save(grade(src.crop(box)), out_name)
