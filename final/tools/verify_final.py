"""Validate the complete deck in offline Edge and generate handoff assets."""
import argparse
import json
import re
from math import isclose
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import expect, sync_playwright
import pymupdf

FINAL = Path(__file__).resolve().parents[1]
ROOT = FINAL.parent
ENTRY = ROOT / "sequential-recommendation-final.html"
REPORT = FINAL / "qa"
SHOTS = REPORT / "screenshots"
PDF = FINAL / "sequential-recommendation-final.pdf"
EDGE = Path("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe")
NUMBERS = tuple(f"{number:02d}" for number in range(1, 31))
REGULAR = tuple(n for n in NUMBERS if n not in {"25", "26", "27"})
NEW_DEMOS = ("01", "02", "03", "04", "05", "07", "08", "09", "11", "13", "15", "17", "20", "23", "24", "28", "29")
VIEWPORT = {"width": 1920, "height": 1080}


def open_slide(page, number):
    page.evaluate("(number) => { location.hash = number; }", number)
    slide = page.locator(f'.slide[data-slide="{number}"]')
    expect(slide).to_be_visible()
    page.evaluate("document.fonts.ready")
    page.evaluate("Promise.all([...document.querySelectorAll('.slide:not([hidden]) img')].filter(img => !img.closest('[hidden]')).map(img => img.decode()))")
    return slide


def register_errors(page):
    errors, network = [], []
    page.on("pageerror", lambda error: errors.append(error.stack))
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.on("request", lambda request: network.append(request.url) if request.url.startswith(("http://", "https://")) else None)
    return errors, network


LAYOUT = """(slide) => {
 const frame = slide.getBoundingClientRect();
 const scale = frame.width / 1920;
 return [...slide.querySelectorAll('h1,h2,h3,figure,p,table,.equation,.demo-name,ol,.evidence-controls')].flatMap(el => {
   const r = el.getBoundingClientRect();
   const outside = r.bottom > frame.bottom - 42 * scale || r.right > frame.right - 42 * scale || r.left < frame.left + 42 * scale;
   return r.width > 0 && (outside || el.scrollWidth > el.clientWidth + 4) ?
     [[el.tagName, el.textContent.trim().slice(0, 38), Math.round((r.bottom - frame.top) / scale), el.scrollWidth, el.clientWidth]] : [];
 });
}"""


def layout_check(page, number, slide):
    problems = slide.evaluate(LAYOUT)
    assert not problems, (number, page.viewport_size, problems)
    assert page.evaluate("document.scrollingElement.scrollHeight === window.innerHeight")
    assert page.evaluate('document.fonts.check("800 64px Be Vietnam Pro", "Gợi ý tuần tự")')
    assert slide.locator(".katex-error").count() == 0


def export_notes(page):
    metadata = page.evaluate("""() => ({
      slides: Object.fromEntries(panels.map(panel => {
        const number = panel.dataset.slide;
        const title = number === '01' ? 'Sequential Recommendation' : panel.querySelector('h1').textContent;
        return [number, {title, ...slidesMetadata[number], inDefaultFlow: !panel.hasAttribute('data-experiment')}];
      })),
      papers: paper,
      arxiv: paperArxiv,
      originalAssets
    })""")
    (FINAL / "source-metadata.json").write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    lines = [
        "# Ghi chú thuyết trình", "",
        "Luồng mặc định có 27 slide và 17 phút 20 giây nội dung. Ba slide thực nghiệm dành 2 phút khi bật. Dự phòng 40 giây.", "",
    ]
    for number in NUMBERS:
        slide = metadata["slides"][number]
        lines.extend([f'## {number} · {slide["title"]}', "", slide["time"] + ".", ""])
        lines.extend("- " + note for note in slide["notes"])
        lines.append("")
    (FINAL / "speaker-notes.md").write_text("\n".join(lines), encoding="utf-8")


def check_static(browser):
    context = browser.new_context(offline=True, viewport=VIEWPORT, device_scale_factor=1, reduced_motion="reduce")
    page = context.new_page()
    errors, network = register_errors(page)
    page.goto(ENTRY.as_uri(), wait_until="networkidle")
    actual = page.locator(".slide").evaluate_all("nodes => nodes.map(node => node.dataset.slide)")
    assert actual == list(NUMBERS)
    export_notes(page)
    expect(page.locator(".slide:visible")).to_have_attribute("data-slide", "01")
    for viewport in (VIEWPORT, {"width": 1280, "height": 720}):
        page.set_viewport_size(viewport)
        page.wait_for_function("(width) => Math.abs(document.querySelector('#deck').getBoundingClientRect().width - width) < 2", arg=viewport["width"])
        for number in NUMBERS:
            slide = open_slide(page, number)
            layout_check(page, number, slide)
            if viewport == VIEWPORT:
                page.mouse.move(5, 5)
                slide.screenshot(path=SHOTS / f"{number}.png", animations="disabled")
                page.keyboard.press("n")
                expect(page.locator("#overlay .notes-time")).to_contain_text("giây")
                page.keyboard.press("Escape")
                page.keyboard.press("s")
                expect(page.locator("#overlay-title")).to_contain_text(number)
                for url in page.locator("#overlay-body a").evaluate_all("nodes => nodes.map(a => a.getAttribute('href'))"):
                    if url.startswith(("papers/", "reference/")):
                        assert (ROOT / url.split("#")[0]).exists(), (number, url)
                page.keyboard.press("Escape")
        print(f"PASS {len(NUMBERS)} layouts at {viewport['width']} × {viewport['height']}", flush=True)

    open_slide(page, "01")
    for number in REGULAR[1:]:
        page.keyboard.press("ArrowRight")
        expect(page.locator(".slide:visible")).to_have_attribute("data-slide", number)
    page.keyboard.press("o")
    expect(page.locator(".full-overview button")).to_have_count(30)
    for number in ("25", "26", "27"):
        candidate = page.locator(f'.full-overview [data-overview-slide="{number}"]')
        candidate.click()
        expect(page.locator(".slide:visible")).to_have_attribute("data-slide", number)
        assert page.locator('.slide:visible table tbody td:not(:empty)').count() == 0
        page.keyboard.press("o")
    page.keyboard.press("Escape")
    open_slide(page, "28")
    page.keyboard.press("ArrowLeft")
    expect(page.locator(".slide:visible")).to_have_attribute("data-slide", "24")

    for number in ("10", "14", "18", "22"):
        slide = open_slide(page, number)
        controls = slide.locator(".evidence-controls")
        for index in range(controls.locator("button").count()):
            controls.locator("button").nth(index).click()
            page.locator(".slide:visible .evidence-gallery").evaluate("root => Promise.all([...root.querySelectorAll('img')].map(img => img.decode()))")
            layout_check(page, number, slide)
            slide.locator(".evidence-surface").first.click()
            expect(page.locator("#overlay svg image")).to_have_count(1)
            page.keyboard.press("Escape")
    open_slide(page, "14")
    page.locator(".slide:visible .evidence-select").select_option("Toys and Games")
    assert page.locator(".slide:visible .evidence-mark").count() == 2

    for number in NUMBERS:
        slide = open_slide(page, number)
        if slide.get_attribute("data-motion-state") is not None:
            play_demo(page, slide)
            expect(slide.locator(".motion-overlay *")).to_have_count(0)
    print("PASS default sequence, 25–27 overview, 30 notes/sources, evidence views and zoom, reduced motion", flush=True)
    assert not errors, errors
    assert not network, network

    # Reopen to restore every slide to its static presentation state for printing.
    page.set_viewport_size(VIEWPORT)
    page.goto(ENTRY.as_uri() + "#01", wait_until="networkidle")
    page.reload(wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.evaluate("Promise.all([...document.images].map(img => img.decode()))")
    page.pdf(path=PDF, print_background=True, prefer_css_page_size=True, tagged=True)
    context.close()
    with pymupdf.open(PDF) as pdf:
        assert len(pdf) == 27, len(pdf)
        assert all(isclose(p.rect.width / p.rect.height, 16 / 9) for p in pdf)
        assert "Sequential" in pdf[0].get_text()
        assert "Q&A" in pdf[-1].get_text()
        assert "7.1." in pdf[24].get_text()
    print("PASS printable 27-slide PDF", flush=True)


def watch_state(page, number, state, timeout=8000):
    expect(page.locator(f'.slide[data-slide="{number}"]')).to_have_attribute("data-motion-state", state, timeout=timeout)


def next_demo_step(page, slide, *, settled=True):
    page.keyboard.press("p")
    if settled:
        expect(slide).to_have_attribute("data-motion-state", re.compile("^(paused|done)$"), timeout=8000)


def play_demo(page, slide, pause_ms=0):
    for _ in range(12):
        next_demo_step(page, slide)
        if slide.get_attribute("data-motion-state") == "done":
            return
        if pause_ms:
            page.wait_for_timeout(pause_ms)
    raise AssertionError("Demo did not finish for slide " + slide.get_attribute("data-slide"))


def ids(page, selector, attribute="item"):
    return page.locator(selector).evaluate_all("(nodes, key) => nodes.map(node => node.dataset[key])", attribute)


def exercise_motion(browser):
    context = browser.new_context(offline=True, viewport={"width": 1280, "height": 720})
    page = context.new_page()
    errors, network = register_errors(page)
    page.goto(ENTRY.as_uri() + "#02", wait_until="networkidle")
    slide = open_slide(page, "02")
    expect(page.locator(".motion-play")).to_have_count(0)
    expect(page.locator("#movie-demo-pool li")).to_have_count(15)
    assert page.locator("#movie-demo-pool li").evaluate_all("cards => new Set(cards.map(card => card.offsetTop)).size") == 2
    assert page.locator("#movie-demo-pool [aria-pressed=true] img").evaluate_all("images => images.every(image => getComputedStyle(image).filter.includes('grayscale(1)'))")
    expect(page.locator("#movie-demo-results li")).to_have_count(5)
    history_selector = "#movie-demo-history [data-film]"
    results_selector = "#movie-demo-results [data-film]"
    start = ids(page, history_selector, "film")
    before = ids(page, results_selector, "film")
    first = page.locator(history_selector).first.locator(".film-face")
    last = page.locator(history_selector).last.locator(".film-face")
    a, b = first.bounding_box(), last.bounding_box()
    page.mouse.move(a["x"] + a["width"] / 2, a["y"] + a["height"] / 2)
    page.mouse.down()
    page.mouse.move(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2, steps=12)
    expect(page.locator("#movie-demo-history .film-lift")).to_have_count(1)
    page.mouse.up()
    watch_state(page, "02", "done")
    assert ids(page, history_selector, "film") == start[1:] + start[:1]
    assert ids(page, results_selector, "film") != before

    for movie in ("titanic", "infinity"):
        page.locator(f'#movie-demo-pool [data-film="{movie}"] button').click()
    expect(page.locator(history_selector)).to_have_count(5)
    expect(page.locator('#movie-demo-pool [data-film="endgame"] button')).to_have_attribute("aria-disabled", "true")
    page.locator('#movie-demo-pool [data-film="endgame"] button').click(force=True)
    expect(page.locator(history_selector)).to_have_count(5)
    page.locator('#movie-demo-history [data-film="titanic"] .film-remove').click()
    expect(page.locator(history_selector)).to_have_count(4)
    watched = ids(page, history_selector, "film")
    assert not set(watched) & set(ids(page, results_selector, "film"))
    page.keyboard.press("ArrowRight")
    expect(page.locator(".slide:visible")).to_have_attribute("data-slide", "03")
    assert ids(page, "#film-problem-history .demo-item") == watched
    expect(page.locator("#film-problem-candidates .demo-item")).to_have_count(15)
    expect(page.locator("#film-problem-next .demo-item")).to_have_count(5)
    assert ids(page, "#film-problem-next .demo-item") == ids(page, results_selector, "film")
    open_slide(page, "02")
    page.keyboard.press("r")
    next_demo_step(page, slide)
    assert ids(page, history_selector, "film") == start[1:] + start[:1]
    page.wait_for_timeout(570)
    assert ids(page, history_selector, "film") == start[1:] + start[:1]
    next_demo_step(page, slide)
    expect(page.locator(history_selector)).to_have_count(4)
    next_demo_step(page, slide)
    watch_state(page, "02", "done")
    expect(page.locator(history_selector)).to_have_count(3)

    slide = open_slide(page, "05")
    stage = page.locator("#attention-stage")
    assert page.locator(".attention-topline .katex").count() == 1
    assert page.locator(".attention-legend").count() == 0
    row = page.locator(".attention-dot-table td[data-row='2']")
    next_demo_step(page, slide)
    expect(stage).to_have_text("1. Tích vô hướng")
    numbers = [float(value) for value in row.evaluate_all("cells => cells.map(cell => cell.dataset.value)")]
    widths = row.evaluate_all("cells => cells.map(cell => parseFloat(cell.firstChild.style.width))")
    assert numbers.index(max(numbers)) == widths.index(max(widths))
    page.wait_for_timeout(550)
    expect(stage).to_have_text("1. Tích vô hướng")
    next_demo_step(page, slide)
    expect(stage).to_have_text("2. Chia tỉ lệ")
    scaled = [float(value) for value in row.evaluate_all("cells => cells.map(cell => cell.dataset.value)")]
    assert all(isclose(a / (2 ** .5), b) for a, b in zip(numbers, scaled))
    next_demo_step(page, slide)
    expect(stage).to_have_text("3. Áp dụng mask")
    expect(row.last).to_have_attribute("data-value", "-Infinity")
    next_demo_step(page, slide)
    expect(stage).to_have_text("4. Softmax theo hàng")
    expect(row.last).to_have_attribute("data-value", "0")
    weights = [float(value) for value in row.evaluate_all("cells => cells.map(cell => cell.dataset.value)")]
    assert isclose(sum(weights), 1.0)
    next_demo_step(page, slide)
    expect(page.locator("#attention-values .attention-value")).to_have_count(4)
    layout_check(page, "05", slide)
    next_demo_step(page, slide)
    expect(stage).to_have_text("6. Cộng thành vector đầu ra")
    assert len(json.loads(page.locator("#attention-values").get_attribute("data-output"))) == 2
    page.locator('[data-attention-mode="both"]').click()
    assert float(row.last.get_attribute("data-value")) > 0
    page.keyboard.press("r")
    next_demo_step(page, slide, settled=False)
    next_demo_step(page, slide, settled=False)
    expect(stage).to_have_text("2. Chia tỉ lệ")
    page.keyboard.press("ArrowRight")
    expect(page.locator(".slide:visible")).to_have_attribute("data-slide", "06")
    expect(page.locator(".slide:visible .motion-trail")).to_have_count(0)

    slide = open_slide(page, "07")
    expect(page.locator("#sas-target-lane")).to_be_hidden()
    next_demo_step(page, slide)
    expect(page.locator("#sas-target-lane")).to_be_hidden()
    next_demo_step(page, slide)
    expect(page.locator("#sas-target-lane")).to_be_visible()
    assert ids(page, "#sas-input .demo-item")[1:] == ids(page, "#sas-targets .demo-item")[:3]
    next_demo_step(page, slide)
    expect(page.locator("#sas-sample-pool .is-selected")).to_have_count(4)
    assert set(ids(page, "#sas-negatives .demo-item")).isdisjoint(
        ids(page, "#sas-input .demo-item") + ids(page, "#sas-targets .demo-item"))
    layout_check(page, "07", slide)
    next_demo_step(page, slide)
    expect(page.locator("#sas-rank [data-score]")).to_have_count(5)
    assert ids(page, "#sas-rank .demo-item")[0] == "titanic"
    next_demo_step(page, slide)
    order = [float(value) for value in ids(page, "#sas-rank .demo-item", "score")]
    assert order == sorted(order, reverse=True)
    assert ids(page, "#sas-rank .demo-item")[0] == "rises"

    open_slide(page, "08")
    page.locator('#cloze-items [data-item="inception"]').click()
    watch_state(page, "08", "done")
    expect(page.locator("#cloze-truth")).to_have_text("Inception")
    expect(page.locator("#cloze-loss-demo")).to_contain_text("0,545")
    page.locator('[data-cloze-mode="infer"]').click()
    watch_state(page, "08", "done")
    expect(page.locator(".end-mask")).to_be_visible()
    expect(page.locator(".cloze-items .masked")).to_have_count(0)

    slide = open_slide(page, "13")
    assert page.locator("#beam-lookup").get_attribute("data-score") == "0.273"
    assert page.locator('#beam-tree [data-depth="2"] .beam-score').evaluate_all("nodes => nodes.map(node => node.firstChild.textContent)") == ["0,390", "0,260", "0,245", "0,105"]
    play_demo(page, slide)

    play_demo(page, open_slide(page, "16"))
    assert page.locator(".bar-row").evaluate_all("nodes => nodes.map(node => Number(node.dataset.weight))") == [4/7, 2/7, 1/7]

    slide = open_slide(page, "17")
    slider = page.locator("#mix-slider")
    initial_norm = float(page.locator("#negative-plane").get_attribute("data-norm"))
    initial_dot = float(page.locator("#negative-plane").get_attribute("data-dot"))
    slider.fill("0.70")
    assert isclose(float(page.locator("#negative-plane").get_attribute("data-norm")), initial_norm, abs_tol=1e-12)
    assert float(page.locator("#negative-plane").get_attribute("data-dot")) > initial_dot
    play_demo(page, slide)

    slide = open_slide(page, "21")
    original = page.locator("#original-weights [role=cell]").all_text_contents()
    play_demo(page, slide)
    expect(page.locator("#gate-count")).to_have_text("4/6")
    expect(page.locator("#mask-count")).to_have_text("4/9")
    assert page.locator("#original-weights [role=cell]").all_text_contents() == original

    open_slide(page, "23")
    expect(page.locator("#metric-ndcg")).to_have_text("0,5")
    expect(page.locator("#metric-rr")).to_have_text("1/3")
    target = page.locator("#metric-items .ground-truth")
    a, b = target.bounding_box(), page.locator("#metric-items .demo-item").first.bounding_box()
    page.mouse.move(a["x"] + a["width"]/2, a["y"] + a["height"]/2)
    page.mouse.down()
    page.mouse.move(b["x"] + b["width"]/2, a["y"] + a["height"]/2 - 18, steps=13)
    expect(target).to_have_class("demo-item ground-truth rank-dragged")
    expect(page.locator("#metric-ndcg")).to_have_text("1")
    page.mouse.up()
    watch_state(page, "23", "done")
    assert page.locator("#metric-items .demo-item").first.get_attribute("data-item") == "titanic"
    page.locator("#rank-slider").fill("4")
    watch_state(page, "23", "done")
    page.locator("#cut-slider").fill("2")
    for metric in ("hr", "recall", "ndcg", "rr"):
        expect(page.locator("#metric-" + metric)).to_have_text("0")
    page.keyboard.press("r")
    expect(page.locator("#metric-rr")).to_have_text("1/3")

    for number in ("03", "04", "09", "11", "12", "15", "19", "20", "24", "28", "29"):
        slide = open_slide(page, number)
        play_demo(page, slide)
        layout_check(page, number, slide)
        page.keyboard.press("r")
        watch_state(page, number, "ready")
    page.keyboard.press("f")
    page.wait_for_function("Boolean(document.fullscreenElement)")
    page.keyboard.press("f")
    page.wait_for_function("!document.fullscreenElement")
    assert not errors, errors
    assert not network, network
    context.close()
    print("PASS movie selection and drag, per-press steps, attention arithmetic, sampling, Top-K, metrics, and fullscreen", flush=True)


def contact_sheet():
    font = ImageFont.truetype(str(FINAL / "src/vendor/BeVietnamPro-Bold.ttf"), 17)
    gap, width, height, label = 12, 392, 220, 27
    sheet = Image.new("RGB", (gap + 5 * (width + gap), gap + 6 * (height + gap + label)), "#e8eff0")
    canvas = ImageDraw.Draw(sheet)
    for index, number in enumerate(NUMBERS):
        x = gap + index % 5 * (width + gap)
        y = gap + index // 5 * (height + gap + label)
        with Image.open(SHOTS / (number + ".png")) as image:
            assert image.size == (1920, 1080)
            sheet.paste(image.resize((width, height), Image.Resampling.LANCZOS), (x, y + label))
        canvas.text((x, y), number + (" · Thực nghiệm" if number not in REGULAR else ""), font=font, fill="#10364a")
    sheet.save(REPORT / "contact-sheet.jpg", quality=94, subsampling=0)


def record(browser, numbers=NEW_DEMOS):
    folder = REPORT / "video"
    for number in numbers:
        context = browser.new_context(offline=True, viewport={"width": 1280, "height": 720}, device_scale_factor=1,
                                      record_video_dir=folder, record_video_size={"width": 1280, "height": 720})
        page = context.new_page()
        page.goto(ENTRY.as_uri() + "#" + number, wait_until="networkidle")
        slide = open_slide(page, number)
        page.wait_for_timeout(330)
        play_demo(page, slide, pause_ms=270)
        page.wait_for_timeout(630)
        video = page.video
        context.close()
        video.path().replace(folder / (number + ".webm"))
        print("REC", number, flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--previews", action="store_true")
    parser.add_argument("--record-only", action="store_true")
    args = parser.parse_args()
    SHOTS.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=str(EDGE) if EDGE.exists() else None, headless=True)
        if not args.record_only:
            check_static(browser)
            contact_sheet()
            exercise_motion(browser)
        if args.previews or args.record_only:
            record(browser)
        browser.close()
