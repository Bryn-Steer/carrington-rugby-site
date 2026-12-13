"""
Carrington photographic pipeline (house grade, restrained enhancement, crops).

Run from the project root:

    python3 scripts/grade-photos.py            # build web derivatives
    python3 scripts/grade-photos.py --prepare  # also refresh working sources
                                               # from assets-src/originals/

Folders
  assets-src/originals/  Full-resolution camera exports, copied byte-for-byte
                         from the photographer's archive. Local only (the repo
                         is public), git-ignored, never modified.
  assets-src/photos/     Working sources: sRGB, metadata stripped. The dusk
                         training set is prepared from the originals above; the
                         rest are the largest surviving copies (the v1 site).
  public/photos/    Web masters written by this script. next/image makes
                         the AVIF/WebP sizes from these at request time.

Grade: unchanged from the approved design (tamed pitch greens, gentle split
tone, natural skin).

Enhancement (photographic, not generative): chroma-only deblocking to remove
JPEG colour blocking, Lanczos resampling at a conservative 1.5-2x, and a
modest luma-only unsharp mask. Nothing is invented, retouched or removed: no
face or body changes, no outpainting, no background changes. Sources that
already have enough pixels (the dusk set) are not upscaled at all.

Art direction: landscape photos used full-bleed also get a portrait crop
(`-portrait.jpg`) for portrait screens, taken at full source height around a
chosen focal x. Detail crops come from the highest-resolution source.

Requires Pillow.
"""
import io
import sys
from pathlib import Path

from PIL import Image, ImageCms, ImageEnhance, ImageFilter, ImageOps

ORIG = Path("assets-src/originals")
SRC = Path("assets-src/photos")
OUT = Path("public/photos")
OUT.mkdir(parents=True, exist_ok=True)

MAX_EDGE = 4400


# --------------------------------------------------------------------------
# Working sources from the camera originals (--prepare)
# --------------------------------------------------------------------------

PREPARE = {
    # working source               <- original (assets-src/originals)
    "training-dusk-coach.jpg": "dusk-coach_carrington0-2.jpg",      # 2858x4341 Lightroom export
    "training-dusk-player.jpg": "dusk-player_carrington0.jpg",      # 3181x4771 Lightroom export
    "training-coach-wide.jpg": "dusk-coach-wide_IMG_8858.jpg",      # 2126x3779 Camera Raw export (Adobe RGB)
}


def to_srgb(im: Image.Image) -> Image.Image:
    icc = im.info.get("icc_profile")
    if icc:
        src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
        if "sRGB" not in ImageCms.getProfileDescription(src):
            im = ImageCms.profileToProfile(im, src, ImageCms.createProfile("sRGB"), outputMode="RGB")
    return im.convert("RGB")


def prepare():
    for out_name, orig in PREPARE.items():
        im = to_srgb(ImageOps.exif_transpose(Image.open(ORIG / orig)))
        edge = MAX_EDGE_FOR.get(out_name)
        if edge:
            im.thumbnail((edge, edge), Image.LANCZOS)
        im.save(SRC / out_name, quality=95, subsampling=0, optimize=True)  # no EXIF, no GPS
        print(f"prepared {out_name:30} {im.size[0]}x{im.size[1]}")


# --------------------------------------------------------------------------
# House grade (unchanged)
# --------------------------------------------------------------------------

def lut_channel(shadow_tint: float, highlight_tint: float, lift: float, gamma: float):
    table = []
    for i in range(256):
        x = i / 255
        y = x ** gamma
        y = y * (1 - lift) + lift
        y += shadow_tint * (1 - x) ** 2 + highlight_tint * x ** 2
        table.append(max(0, min(255, round(y * 255))))
    return table


LUT = (
    lut_channel(-0.010, 0.012, 0.022, 1.04)
    + lut_channel(0.000, 0.004, 0.024, 1.04)
    + lut_channel(0.030, -0.018, 0.034, 1.04)
)


def tame_greens(im: Image.Image, amount: float = 0.72) -> Image.Image:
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
    return ImageOps.colorize(g, black="#0b1220", white="#f6f1e7", mid="#7b7a76")


# --------------------------------------------------------------------------
# Enhancement
# --------------------------------------------------------------------------

def enhance(im: Image.Image, factor: float) -> Image.Image:
    """Deblock colour, resample, then restore edge contrast on luma only."""
    if factor <= 1:
        return im
    y, cb, cr = im.convert("YCbCr").split()
    # JPEG colour blocking lives in the chroma channels; luma (detail, skin
    # texture) is left untouched here.
    cb = cb.filter(ImageFilter.GaussianBlur(0.9))
    cr = cr.filter(ImageFilter.GaussianBlur(0.9))
    size = (round(im.width * factor), round(im.height * factor))
    y, cb, cr = (c.resize(size, Image.LANCZOS) for c in (y, cb, cr))
    # Modest, thresholded unsharp mask: crisper edges, no halos, grain kept.
    y = y.filter(ImageFilter.UnsharpMask(radius=1.1 * factor, percent=55, threshold=3))
    return Image.merge("YCbCr", (y, cb, cr)).convert("RGB")


# Photos not used on any page stay at their previous size.
MAX_EDGE_FOR = {"training-dusk-player.jpg": 3000}


def save(im: Image.Image, name: str, quality: int = 88):
    im = im.copy()
    edge = MAX_EDGE_FOR.get(name, MAX_EDGE)
    im.thumbnail((edge, edge), Image.LANCZOS)
    im.save(OUT / name, quality=quality, optimize=True, progressive=True, subsampling=0 if quality >= 90 else 2)
    print(f"{name:34} {im.size[0]}x{im.size[1]}")
    return im


def portrait_crop(im: Image.Image, cx: float, aspect: float = 3 / 4) -> Image.Image:
    """Full-height crop of the given aspect, centred on cx (0-1), kept inside the frame."""
    w = round(im.height * aspect)
    left = round(min(max(cx * im.width - w / 2, 0), im.width - w))
    return im.crop((left, 0, left + w, im.height))


# --------------------------------------------------------------------------
# The set
# --------------------------------------------------------------------------

# name: (upscale factor, portrait crop focal x or None)
PHOTOS = {
    "team-huddle.jpg": (1.5, 0.50),
    "squad-photo.jpg": (1.5, 0.50),
    "match-maul.jpg": (2, 0.44),
    "match-tackle.jpg": (2, 0.36),
    "match-carry.jpg": (1.5, 0.42),
    "blog-2.jpg": (2, None),
    "blog-3.jpg": (2, 0.52),
    "blog-4.jpg": (2, None),
    "social-summer.jpg": (2, None),
    "training-dusk-coach.jpg": (1, None),
    "training-dusk-player.jpg": (1, None),
}

MONO = {
    # mono name: (source, upscale, portrait focal x or None)
    "squad-photo-mono.jpg": ("squad-photo.jpg", 1.5, None),
    "team-huddle-mono.jpg": ("team-huddle.jpg", 1.5, None),
    "blog-4-mono.jpg": ("blog-4.jpg", 2, 0.50),
    "match-maul-mono.jpg": ("match-maul.jpg", 2, 0.44),
}

# Detail crops (left, top, right, bottom in working-source pixels). Taken at
# native resolution from the dusk session so the pair on /training matches.
CROPS = {
    "detail-ball.jpg": ("training-dusk-coach.jpg", (1200, 1520, 2020, 2545)),
    "detail-boots.jpg": ("training-coach-wide.jpg", (830, 2700, 1650, 3725)),
    "detail-cones.jpg": ("training-dusk-coach.jpg", (650, 2700, 2450, 4050)),
}


def main():
    if "--prepare" in sys.argv:
        prepare()

    for name, (factor, px) in PHOTOS.items():
        src = to_srgb(ImageOps.exif_transpose(Image.open(SRC / name)))
        g = grade(src)
        save(enhance(g, factor), name)
        if px is not None:
            save(enhance(portrait_crop(g, px), 2 if factor > 1 else 1), name.replace(".jpg", "-portrait.jpg"))

    for name, (src_name, factor, px) in MONO.items():
        src = to_srgb(Image.open(SRC / src_name))
        m = mono(src)
        save(enhance(m, factor), name)
        if px is not None:
            save(enhance(portrait_crop(m, px), 2), name.replace(".jpg", "-portrait.jpg"))

    for out_name, (name, box) in CROPS.items():
        src = to_srgb(Image.open(SRC / name))
        save(grade(src.crop(box)), out_name)

    # Retired v4 crop, no longer used anywhere.
    (OUT / "detail-lineout.jpg").unlink(missing_ok=True)


if __name__ == "__main__":
    main()
