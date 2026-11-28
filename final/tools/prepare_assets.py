"""Extract cited original figures and tables and refresh the two cover/ID assets."""
from base64 import b64decode
from io import BytesIO
from pathlib import Path
from urllib.request import urlopen
import re
import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / "final/src/assets"
KEYS = "survey5 sas3 sas4 bert1 bert2 bert3 tig1 tig2 tigT1 tigT2 tig5 tig6 tigT6 fen2 fen3 fenT1 fenT2 fenT3 fen4 cram1 cramT1 cramT2 cramT3 cram2 cram3 cramT7".split()
PANELS = {
    "cram-scaling": ("cramT7", (0, 0.39, 1, 1)),
    "cram-request": ("cramT3", (0, 0.29, 1, 1)),
    "cram-encoder": ("cram3", (0, 0, 1, 0.65)),
    "cram-drop": ("cram2", (0, 0, 1, 0.65)),
    "fen-compatibility": ("fenT2", (0, 0, 1, 0.805)),
    "fen-length-yelp": ("fen4", (0.499, 0.407, 1, 0.808)),
    "fen-length-toys": ("fen4", (0, 0.407, 0.497, 0.808)),
    "fen-length-beauty": ("fen4", (0.499, 0, 1, 0.404)),
    "fen-length-sports": ("fen4", (0, 0, 0.497, 0.404)),
    "bert-main": ("bert1", (0.05, 0, .585, .879)),
    "tig-overview": ("tig1", (0, .018, 1, .726)),
    "tig-architecture": ("tig2", (0, 0, 1, .75)),
    "tig-shoe": ("tig1", (.708, .058, .862, .201)),
    "fen-distribution": ("fen2", (0, 0, 1, .64)),
    "fen-framework": ("fen3", (0, 0, 1, .817)),
    "cram-architecture": ("cram1", (0, 0, 1, .83)),
    "cram-recent": ("cramT1", (0, 0.113, 1, 0.554)),
    "cram-retail": ("cramT1", (0, 0.551, 1, 1)),
    "cram-cost-sas": ("cramT2", (.116, .50, .90, 1)),
    "cram-cost-bert": ("cramT6", (.30, .32, .71, .96)),
    "sas-benchmark": ("sas3", (0, .183, 1, 1)),
    "sas-abl": ("sas4", (0, .29, 1, 1)),
    "bert-cloze": ("bert3", (0, .12, 1, 1)),
    "tiger-benchmark": ("tigT1", (0, 0.145, 1, 0.955)),
    "tiger-abl": ("tigT2", (0, 0.254, 1, 0.99)),
    "fen-benchmark": ("fenT1", (0, .018, 1, .848)),
    "fen-abl": ("fenT3", (0, 0, 1, .675)),
}


def prepare():
    old = (ROOT / "reference/sequential-recommendation.html").read_text(encoding="utf-8")
    for key in KEYS:
        encoded = re.search(r'"' + key + r'":\{[^}]+?"uri":"data:image/png;base64,([A-Za-z0-9+/=]+)', old)[1]
        (ASSETS / f"{key}.png").write_bytes(b64decode(encoded))
    with pymupdf.open(ROOT / "papers/cramer.pdf") as pdf:
        page = pdf[17]
        caption = page.search_for("Table 6. Inference efficiency")[0]
        bottom = max(rect.y1 for rect in page.search_for("REARANK") if rect.y0 > caption.y0)
        page.get_pixmap(matrix=pymupdf.Matrix(6, 6), clip=pymupdf.Rect(47, caption.y0 - 2, 568, bottom + 23)).save(ASSETS / "cramT6.png")
    with pymupdf.open(next((ROOT / "reference").glob("*.pdf"))) as preview:
        preview[0].get_pixmap(matrix=pymupdf.Matrix(3, 3), clip=pymupdf.Rect(49, 40, 149, 138), alpha=False).save(ASSETS / "uet.png")
    for key, (source, bounds) in PANELS.items():
        with Image.open(ASSETS / (source + ".png")) as im:
            px = tuple(round(v * d) for v, d in zip(bounds, im.size * 2))
            im.crop(px).save(ASSETS / (key + ".png"), optimize=True)
    if (ASSETS / "lens35.webp").exists():
        return
    page = "https://asia.canon/en/consumer/rf35mm-f-1-8-macro-is-stm/product"
    with urlopen(page, timeout=20) as response:
        url = re.search(r'<meta property="og:image" content="([^"]+)', response.read().decode())[1]
    with urlopen(url, timeout=20) as response:
        image = Image.open(BytesIO(response.read())).convert("RGBA")
    alpha = image.getchannel("A")
    if alpha.getextrema()[0] == 0:
        image = image.crop(alpha.getbbox())
    white = Image.new("RGBA", image.size, "white")
    white.alpha_composite(image)
    white.thumbnail((690, 690))
    white.convert("RGB").save(ASSETS / "lens35.webp", quality=91)


if __name__ == "__main__":
    prepare()
