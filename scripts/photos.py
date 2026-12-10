"""Make web versions of the client photographs in PHOTO/ (run: npm run photos)."""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images"
# output name -> (source file, crop box as fractions l, t, r, b)
SOURCES = {
    "lamp": ("file.png", None),            # seated with the brief, lamp-lit
    "desk": ("file (1).png", None),        # reading at the glass desk
    "portrait": ("file (2).png", None),    # black-and-white profile
    "study": ("file (3).png", None),       # standing in the study
    "robes": ("1727154845032.jfif", (0, 0.06, 1, 1)),  # in court dress, at chambers
}

OUT.mkdir(parents=True, exist_ok=True)
for name, (src, box) in SOURCES.items():
    im = ImageOps.exif_transpose(Image.open(ROOT / "PHOTO" / src)).convert("RGB")
    if box:
        w, h = im.size
        im = im.crop((int(box[0] * w), int(box[1] * h), int(box[2] * w), int(box[3] * h)))
    for tag, width in (("lg", 1080), ("sm", 640)):
        w = min(width, im.width)
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(OUT / f"{name}-{tag}.webp", quality=82, method=6)
    print(name, im.size)
