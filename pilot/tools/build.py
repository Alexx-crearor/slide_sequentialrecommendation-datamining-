"""Bundle the editable pilot into one HTML file for offline presentation."""

from base64 import b64encode
import argparse
import json
from pathlib import Path
import re


PILOT = Path(__file__).resolve().parents[1]
SOURCE = PILOT / "src"
MIME = {"png": "image/png", "webp": "image/webp", "woff2": "font/woff2", "ttf": "font/ttf"}


def data_uri(path):
    payload = b64encode(path.read_bytes()).decode("ascii")
    return f"data:{MIME[path.suffix[1:]]};base64,{payload}"


def inline_styles(name):
    path = SOURCE / name
    css = re.sub(r"url\(([^)]+)\)", lambda m: f"url({data_uri(path.parent / m[1])})", path.read_text(encoding="utf-8"))
    return "<style>\n" + css + "\n</style>"


def read_script(match):
    text = (SOURCE / match[1]).read_text(encoding="utf-8")
    text = text.replace("../../papers/", "../papers/").replace("../../reference/", "../reference/")
    return re.sub(r"(?m)^//# sourceMappingURL=.*$", "", text)


def build(motion=False):
    html = (SOURCE / "index.html").read_text(encoding="utf-8")
    if motion:
        html = html.replace("· Pilot</title>", "· Pilot Motion</title>")
        html = html.replace('  <link rel="stylesheet" href="slides.css">', '  <link rel="stylesheet" href="slides.css">\n  <link rel="stylesheet" href="motion.css">')
        for name in ("motion.js", "motion-scenarios.js", "motion-models.js"):
            html = html.replace("</head>", f'  <script src="{name}" defer></script>\n</head>')
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: inline_styles(m[1]), html)
    script_tag = r'\s*<script src="([^"]+)" defer></script>'
    scripts = [read_script(m) for m in re.finditer(script_tag, html)]
    html = re.sub(script_tag, "", html)
    html = re.sub(r'src="(assets/[^"]+\.png)"', lambda m: f'src="{data_uri(SOURCE / m[1])}"', html)
    embedded = {path.stem: data_uri(path) for path in sorted((SOURCE / "assets").glob("*.webp"))}
    library_licenses = "\n\n".join(
        (SOURCE / "vendor" / name).read_text(encoding="utf-8")
        for name in ["LICENSE-KaTeX.txt", "OFL-BeVietnamPro.txt"]
    )
    scripts.insert(0, "window.embeddedMedia = " + json.dumps(embedded) + ";")
    inline_scripts = "\n".join("<script>\n" + s + "\n</script>" for s in scripts)
    html = html.replace("</body>", "<!--\n" + library_licenses + "\n-->\n" + inline_scripts + "\n</body>")
    output = PILOT / ("sequential-recommendation-pilot-motion.html" if motion else "sequential-recommendation-pilot.html")
    output.write_text(html, encoding="utf-8")
    print(f"{output.name} ({output.stat().st_size:,} bytes)")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--motion", action="store_true", help="Write the motion pilot as a separate file.")
    build(parser.parse_args().motion)
