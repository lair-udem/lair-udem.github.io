"""Prepare images for the site: resize to max 2400 px, fix orientation, lowercase names, JPEG for photos.

usage:
  python scripts/images.py photo1.jpg photo2.png --to content/news/2026-12-01-my-news
  python scripts/images.py inbox/*.jpg --to content/projects/my-project/gallery --number
  python scripts/images.py inbox/main.jpg --to content/projects/my-project --name cover

Requires Pillow (pip install pillow).
"""
import argparse, os, re, sys
from PIL import Image, ImageOps

MAX = 2400

def clean_name(stem):
    stem = stem.lower()
    for a, b in (("à", "a"), ("â", "a"), ("é", "e"), ("è", "e"), ("ê", "e"), ("ë", "e"), ("î", "i"),
                 ("ï", "i"), ("ô", "o"), ("œ", "oe"), ("ù", "u"), ("û", "u"), ("ü", "u"), ("ç", "c")):
        stem = stem.replace(a, b)
    return re.sub(r"[^a-z0-9]+", "-", stem).strip("-") or "image"

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--to", required=True, help="destination folder")
    ap.add_argument("--name", help="output name (single file), e.g. cover")
    ap.add_argument("--number", action="store_true", help="prefix 01-, 02-... in the given order")
    a = ap.parse_args()
    os.makedirs(a.to, exist_ok=True)
    start = len([f for f in os.listdir(a.to) if re.match(r"\d\d-", f)]) if a.number else 0
    for i, f in enumerate(a.files, start + 1):
        im = ImageOps.exif_transpose(Image.open(f))
        stem = a.name or clean_name(os.path.splitext(os.path.basename(f))[0])
        if a.number:
            stem = "%02d-%s" % (i, stem)
        if max(im.size) > MAX:
            im.thumbnail((MAX, MAX), Image.LANCZOS)
        is_graphic = f.lower().endswith(".png") and (im.mode in ("RGBA", "LA", "P"))
        if is_graphic:
            out = os.path.join(a.to, stem + ".png")
            im.save(out, optimize=True)
        else:
            out = os.path.join(a.to, stem + ".jpg")
            im.convert("RGB").save(out, quality=84, optimize=True, progressive=True)
        print("%s -> %s (%dx%d, %d KB)" % (f, out, im.width, im.height, os.path.getsize(out) // 1024))

if __name__ == "__main__":
    sys.exit(main())
