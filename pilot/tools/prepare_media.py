"""Download cited media and render high-resolution crops from the papers."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import html
import io
import json
from pathlib import Path
import re
from urllib.parse import quote, urljoin
from urllib.request import Request, urlopen

from PIL import Image, ImageOps

PILOT = Path(__file__).resolve().parents[1]
ASSETS = PILOT / "src/assets"
COMMONS = "https://commons.wikimedia.org/wiki/File:"
POSTERS = "https://www.impawards.com/"
PRODUCT_FILES = {
    "sd": ("Sandisk Extreme SD-Card.jpg", "Giftzwerg 88", "3.0"),
    "reader": ("SanDisk Extreme Pro SD UHS-II USB-C Reader.jpg", "© 2017 Adryan R. Villanueva", "4.0"),
}
MAKER_PRODUCTS = {
    "camera": ("Canon", "https://asia.canon/en/consumer/eos-r50-body/product"),
    "lens": ("Canon", "https://asia.canon/en/consumer/rf50mm-f-1-8-stm/product"),
    "battery": ("Canon", "https://asia.canon/en/consumer/battery-pack-lp-e17/main/product"),
    "tripod": ("Manfrotto", "https://www.manfrotto.com/us-en/compact-action-aluminium-tripod-with-hybrid-head-black-mkcompactacn-bk/"),
}
POSTER_PAGES = {
    "pride": "2005/pride_and_prejudice", "sunrise": "1995/before_sunrise", "lalaland": "2016/la_la_land_ver3",
    "sunset": "2004/before_sunset", "notting": "1999/notting_hill", "roman": "1953/roman_holiday",
    "dredd": "2012/dredd_ver2", "bourne": "2007/bourne_ultimatum", "predator": "1987/predator",
}


def fetch(url):
    request = Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/133.0 Safari/537.36"})
    with urlopen(request, timeout=20) as response:
        return response.read()


def save_image(key, raw, bounds):
    original = ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert("RGBA")
    if original.getchannel("A").getextrema()[0] < 255:
        original = original.crop(original.getchannel("A").getbbox())
    white = Image.new("RGBA", original.size, "white")
    white.alpha_composite(original)
    image = white.convert("RGB")
    image.thumbnail(bounds, Image.Resampling.LANCZOS)
    image.save(ASSETS / f"{key}.webp", quality=91)


def product(entry):
    key, (file, credit, version) = entry
    name = file.replace(" ", "_")
    encoded_name = quote(name)
    if not (ASSETS / f"{key}.webp").exists():
        digest = hashlib.md5(name.encode()).hexdigest()
        location = f"{digest[0]}/{digest[:2]}/{encoded_name}"
        source = f"https://upload.wikimedia.org/wikipedia/commons/{location}"
        save_image(key, fetch(source), (720, 720))
    return key, {
        "url": COMMONS + encoded_name,
        "credit": f"{credit} · thu nhỏ và chuyển WebP",
        "licenses": [f"https://creativecommons.org/licenses/by-sa/{version}/"],
    }


def poster(entry):
    key, path = entry
    page = POSTERS + path + ".html"
    source = urljoin(page, re.search(r'src="(posters/[^"]+)"', fetch(page).decode())[1])
    save_image(key, fetch(source), (560, 840))
    return key, {"url": page, "credit": "Poster gốc qua IMP Awards"}


def maker_product(entry):
    key, (maker, page) = entry
    media = re.search(r'<meta property="og:image" content="([^"]+)', fetch(page).decode())[1]
    if key == "tripod":
        media = "https://www.manfrotto.com/media/catalog/product/m/k/mkcompactacn-bk.jpg"
    save_image(key, fetch(html.unescape(media)), (720, 720))
    return key, {"url": page, "credit": maker}


def figures():
    import pymupdf

    for pdf, page, name, crop in [
        ("sas4rec.pdf", 1, "sasrec-figure-1", (319.130, 155.652, 553.913, 326.957)),
        ("tiger.pdf", 4, "tiger-figure-3", (104.783, 73.043, 502.174, 229.130)),
        ("fen4rec.pdf", 1, "fenrec-figure-1", (317.826, 213.043, 558.696, 273.043)),
    ]:
        with pymupdf.open(PILOT.parent / "papers" / pdf) as document:
            image = document[page - 1].get_pixmap(matrix=pymupdf.Matrix(9, 9), clip=pymupdf.Rect(crop), alpha=False)
            image.save(ASSETS / f"{name}.png")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--figures-only", action="store_true", help="Render paper crops without requesting product or poster assets.")
    args = parser.parse_args()
    figures()
    if not args.figures_only:
        with ThreadPoolExecutor(6) as pool:
            product_jobs = list(pool.map(product, PRODUCT_FILES.items()))
            maker_jobs = list(pool.map(maker_product, MAKER_PRODUCTS.items()))
            poster_jobs = list(pool.map(poster, POSTER_PAGES.items()))
        credits = dict(product_jobs + maker_jobs + poster_jobs)
        (ASSETS / "media-credits.js").write_text("window.mediaCredits = " + json.dumps(credits, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
