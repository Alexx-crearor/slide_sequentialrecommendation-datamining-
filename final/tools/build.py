"""Assemble the editable 30-slide deck and the self-contained HTML."""
from argparse import ArgumentParser
from base64 import b64encode
import json
from pathlib import Path
import re

FINAL = Path(__file__).resolve().parents[1]
ROOT = FINAL.parent
SOURCE = FINAL / "src"
SECTION = re.compile(r'(?ms)^[ \t]*<section class="slide [^"]+" data-slide="(\d{2})".*?(?=^[ \t]*<section class="slide |^[ \t]*<footer class="slide-footer"|$(?![\s\S]))')
MIME = {"png": "image/png", "webp": "image/webp", "woff2": "font/woff2", "ttf": "font/ttf"}


def file_text(path):
    return path.read_text(encoding="utf-8")


def json_script(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")


def data_uri(path):
    payload = b64encode(path.read_bytes()).decode("ascii")
    return f"data:{MIME[path.suffix[1:]]};base64,{payload}"


def inline_styles(name):
    path = SOURCE / name
    css = re.sub(r"url\(([^)]+)\)", lambda m: f"url({data_uri(path.parent / m[1])})", file_text(path))
    return "<style>\n" + css + "\n</style>"


def make_source(include_experiments, experimental_path):
    scaffold = file_text(SOURCE / "base.html")
    sections = {}
    for name in ("base", "chapter-intro", "chapter-methods", "chapter-end"):
        for match in SECTION.finditer(file_text(SOURCE / (name + ".html"))):
            if match[1] in sections:
                raise ValueError(f"Duplicate slide {match[1]}")
            sections[match[1]] = match[0].strip()
    expected = [f"{n:02d}" for n in range(1, 31)]
    if sorted(sections) != expected:
        raise ValueError(f"Expected slides 01–30, found {sorted(sections)}")
    sections["02"] = sections["02"].replace('aria-labelledby="title-02">', 'aria-labelledby="title-02" hidden>')
    start = scaffold.index('    <section class="slide ')
    end = scaffold.index('    <footer class="slide-footer">')
    html = scaffold[:start] + "\n".join(sections[number] for number in expected) + "\n" + scaffold[end:]
    html = html.replace("· Pilot</title>", "· Data Mining</title>")
    html = html.replace("  <script src=\"slides.js\" defer></script>", "\n".join(
        f'  <script src="{name}.js" defer></script>'
        for name in ("full-data", "evidence-data", "slides", "motion", "motion-scenarios", "motion-models", "full-ui", "movie-demo", "full-motions", "film-intro-motion", "full-sequence", "full-methods", "full-evaluation")
    ))
    html = html.replace('  <script src="content.js" defer></script>', '  <script src="movie-system.js" defer></script>\n  <script src="content.js" defer></script>')
    styles = "\n".join(f'  <link rel="stylesheet" href="{name}.css">' for name in ("motion", "full-layout", "film-layout", "methods-layout"))
    html = html.replace("</head>", styles + "\n</head>")
    config = {"includeExperiments": include_experiments}
    data = json.loads(file_text(experimental_path))
    if data.get("schemaVersion") != 1:
        raise ValueError("Unsupported experimental data schema")
    html = html.replace("<body>", '<body>\n<script id="deck-config" type="application/json">' + json_script(config)
                        + '</script>\n<script id="experimental-data" type="application/json">' + json_script(data) + '</script>'
                        + '\n<script id="movie-catalogue" type="application/json">'
                        + json_script(json.loads(file_text(FINAL / "movie-catalogue.json"))) + '</script>')
    return html


def build(include_experiments=False, experimental_path=FINAL / "experimental-data.json"):
    source = make_source(include_experiments, experimental_path)
    (SOURCE / "index.html").write_text(source, encoding="utf-8", newline="\n")
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: inline_styles(m[1]), source)
    script_tag = r'\s*<script src="([^"]+)" defer></script>'
    scripts = []
    for match in re.finditer(script_tag, html):
        script = file_text(SOURCE / match[1]).replace("../../papers/", "papers/").replace("../../reference/", "reference/")
        scripts.append(re.sub(r"(?m)^//# sourceMappingURL=.*$", "", script))
    html = re.sub(script_tag, "", html)
    html = re.sub(r'src="assets/([^"]+)\.png"', r'data-asset="\1"', html)
    movie_ids = {row[0] for row in json.loads(file_text(FINAL / "movie-catalogue.json"))}
    replaced_tables = set("tigT1 tigT2 tigT6 tiger-benchmark tiger-abl fenT1 fenT2 fenT3 fen-benchmark fen-compatibility fen-abl cramT1 cramT2 cramT3 cramT6 cramT7 cram-recent cram-retail cram-cost-sas cram-cost-bert cram-request cram-scaling".split())
    embedded = {path.stem: data_uri(path) for path in sorted((SOURCE / "assets").iterdir())
                if path.suffix == ".png" and path.stem not in replaced_tables | {"tig-shoe"} or path.suffix == ".webp" and path.stem in movie_ids | {"matrix", "interstellar", "martian", "arrival"}}
    scripts.insert(0, "window.deckAssets = " + json_script(embedded) + ";")
    notices = "\n\n".join(file_text(SOURCE / "vendor" / name) for name in ("LICENSE-KaTeX.txt", "OFL-BeVietnamPro.txt"))
    inline = "\n".join("<script>\n" + script + "\n</script>" for script in scripts)
    output = ROOT / "sequential-recommendation-final.html"
    output.write_text(html.replace("</body>", "<!--\n" + notices + "\n-->\n" + inline + "\n</body>"), encoding="utf-8", newline="\n")
    print(f"{output.name} · {output.stat().st_size:,} bytes")


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--include-experiments", action="store_true", help="Include slides 25–27 in keyboard navigation.")
    parser.add_argument("--data", type=Path, default=FINAL / "experimental-data.json", help="Experimental data to embed.")
    args = parser.parse_args()
    build(args.include_experiments, args.data)
