"""Download the local poster set described by movie-catalogue.json."""
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
import json
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image

FINAL = Path(__file__).resolve().parents[1]
ASSETS = FINAL / "src/assets"


def prepare(movie):
    key, title, short, year, tmdb, poster, tags = movie
    target = ASSETS / (key + ".webp")
    if not target.exists():
        url = poster if poster.startswith("https://") else f"https://image.tmdb.org/t/p/w500/{poster}.jpg"
        request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urlopen(request, timeout=20) as remote:
            image = Image.open(BytesIO(remote.read())).convert("RGB")
        image.thumbnail((380, 555), Image.Resampling.LANCZOS)
        image.save(target, "WEBP", quality=91)
    print(key, flush=True)


if __name__ == "__main__":
    data = json.loads((FINAL / "movie-catalogue.json").read_text(encoding="utf-8"))
    with ThreadPoolExecutor(8) as workers:
        list(workers.map(prepare, data))
