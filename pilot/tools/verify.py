"""Exercise the offline pilot in Edge via Playwright and capture its two states."""
from math import isclose
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import Browser, Page, expect, sync_playwright

PILOT = Path(__file__).resolve().parents[1]
SCREENSHOTS = PILOT / "qa/screenshots"
ENTRY = PILOT / "sequential-recommendation-pilot.html"
EDGE = Path("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe")
SLIDES = ["02", "06", "12", "16", "19", "21"]


def take(page: Page, number: str, state: str):
    page.mouse.move(8, 8)
    page.screenshot(path=SCREENSHOTS / f"{number}-{state}.png", animations="disabled")


def open_slide(page: Page, number: str):
    page.evaluate("(number) => { location.hash = number; }", number)
    expect(page.locator(".slide:visible")).to_have_attribute("data-slide", number)
    page.evaluate("document.fonts.ready")
    page.evaluate("Promise.all(Array.from(document.querySelectorAll('.slide:not([hidden]) img'), img => img.decode()))")


def keys_in(page: Page, selector: str, attribute: str):
    return page.locator(selector).evaluate_all("(nodes, name) => nodes.map(node => node.dataset[name])", attribute)


def test_sequence(page: Page):
    assert keys_in(page, "#products li", "item") == ["camera", "lens", "sd"]
    assert keys_in(page, "#products-ranked li", "item")[0] == "reader"
    page.locator('#products [data-item="lens"] button').click()
    page.locator('#products [data-item="sd"] button').click()
    assert keys_in(page, "#products li", "item") == ["camera", "sd", "lens"]
    assert keys_in(page, "#products-ranked li", "item")[0] == "tripod"
    take(page, "02", "interacted")
    page.keyboard.press("R")
    page.locator('#products [data-item="camera"] button').drag_to(page.locator('#products [data-item="sd"] button'))
    assert keys_in(page, "#products li", "item") == ["sd", "lens", "camera"]
    assert keys_in(page, "#products-ranked li", "item")[0] == "battery"
    page.locator("#rotate-sequence").click()
    assert keys_in(page, "#products li", "item") == ["camera", "sd", "lens"]
    page.keyboard.press("R")
    assert keys_in(page, "#products li", "item") == ["camera", "lens", "sd"]


def test_sas(page: Page):
    for name in ["embedding", "prediction", "attention"]:
        spot = page.locator(f'#sas-figure [data-part="{name}"]')
        spot.click()
        expect(spot).to_have_attribute("aria-pressed", "true")
        expect(page.locator(f'[data-sas-part="{name}"]')).to_have_class("explanation is-active")
        assert page.locator("#sas-figure .figure-overlay path").count() >= 1
    take(page, "06", "interacted")
    page.locator('[data-zoom="sas"]').click()
    expect(page.locator("#overlay")).to_be_visible()
    assert page.locator("#overlay svg").get_attribute("viewBox") == "164 154 445 157"
    page.get_by_role("button", name="Xem toàn hình").click()
    assert page.locator("#overlay svg").get_attribute("viewBox") == "28 34 584 426"
    page.keyboard.press("Escape")
    expect(page.locator("#overlay")).to_be_hidden()
    page.keyboard.press("R")
    assert page.locator("#sas-figure .figure-overlay *").count() == 0


def test_tiger(page: Page):
    for index, example in enumerate([r"(7,\_,\_)", r"(7,1,\_)", r"(7,1,4)\;\longmapsto\;(7,1,4,0)"], 1):
        spot = page.locator(f'#tiger-figure [data-part="{index}"]')
        spot.click()
        expect(spot).to_have_attribute("aria-pressed", "true")
        assert page.locator("#tiger-figure .figure-overlay path").count() == 2
        assert page.locator("#tiger-code annotation").text_content() == example
        if index == 2:
            take(page, "12", "interacted")
    page.keyboard.press("R")
    assert page.locator("#tiger-figure .figure-overlay *").count() == 0


def test_fen(page: Page):
    def weights():
        return [float(value) for value in keys_in(page, ".bar-row", "weight")]
    assert weights() == [4 / 7, 2 / 7, 1 / 7]
    for index, fraction in enumerate(["4/7", "2/7", "1/7"]):
        assert fraction in page.locator(".bar-row output").nth(index).text_content()
    gamma = page.locator("#gamma")
    gamma.focus()
    gamma.press("ArrowRight")
    expect(page.locator(".slide:visible")).to_have_attribute("data-slide", "16")
    assert gamma.input_value() == "0.55"
    for value, expected in [("1", [1 / 3] * 3), ("0", [1, 0, 0]), ("0.8", [1 / 2.44, 0.8 / 2.44, 0.64 / 2.44])]:
        gamma.fill(value)
        assert all(isclose(a, b) for a, b in zip(weights(), expected))
        assert isclose(sum(weights()), 1)
    gamma.fill("0.5")
    page.locator('[data-label-mode="hard"]').click()
    assert weights() == [1, 0, 0]
    expect(gamma).to_be_disabled()
    assert page.locator("#fen-figure .figure-overlay > rect").last.get_attribute("x") == "88"
    take(page, "16", "interacted")
    page.keyboard.press("R")
    expect(gamma).to_be_enabled()
    assert weights() == [4 / 7, 2 / 7, 1 / 7]


def test_movies(page: Page):
    history = keys_in(page, "#movies-watched li", "film")
    assert history == ["pride", "sunrise", "lalaland"]
    assert keys_in(page, "#movies-ranked li", "film") == ["sunset", "notting", "roman"]
    page.locator('[data-movie-mode="request"]').focus()
    page.keyboard.press("Space")
    expect(page.locator(".slide:visible")).to_have_attribute("data-slide", "19")
    assert keys_in(page, "#movies-watched li", "film") == history
    assert keys_in(page, "#movies-ranked li", "film") == ["dredd", "bourne", "predator"]
    page.evaluate("Promise.all(Array.from(document.querySelectorAll('#movies-ranked img'), img => img.decode()))")
    take(page, "19", "interacted")
    page.locator('[data-movie-mode="history"]').click()
    assert keys_in(page, "#movies-ranked li", "film") == ["sunset", "notting", "roman"]


def test_cramer(page: Page):
    def values(selector):
        return [int(text.replace("−", "-")) for text in page.locator(f"#{selector} [role=cell]").all_text_contents()]
    expect(page.locator("#gate-count")).to_have_text("4/6")
    expect(page.locator("#mask-count")).to_have_text("4/9")
    assert values("binary-mask") == [1, 0, 1, 0, 0, 0, 1, 0, 1]
    assert values("effective-weights") == [2, 0, 3, 0, 0, 0, 1, 0, 5]
    page.get_by_role("button", name="Gate hàng 2").click()
    expect(page.locator("#gate-count")).to_have_text("5/6")
    expect(page.locator("#mask-count")).to_have_text("6/9")
    assert values("effective-weights") == [2, 0, 3, 4, 0, -2, 1, 0, 5]
    take(page, "21", "interacted")
    page.get_by_role("button", name="Gate cột 2").click()
    assert values("effective-weights") == values("original-weights")
    page.locator("[data-detail=cramer]").click()
    expect(page.locator("#overlay .katex")).to_have_count(2)
    page.keyboard.press("Escape")
    page.keyboard.press("R")
    expect(page.locator("#gate-count")).to_have_text("4/6")
    expect(page.locator("#mask-count")).to_have_text("4/9")
    checked = page.evaluate("""() => {
      const buttons = [...document.querySelectorAll('.gate-line button')];
      const cells = id => [...document.querySelectorAll('#' + id + ' [role=cell]')].map(
        cell => Number(cell.textContent.replace('−','-'))
      );
      const original = cells('original-weights');
      for (let value = 0; value < 64; value++) {
        const bits = buttons.map((_, index) => (value >> index) & 1);
        buttons.forEach((button, index) => {
          if ((button.getAttribute('aria-pressed') === 'true') !== Boolean(bits[index])) button.click();
        });
        const actual = cells('binary-mask');
        const expected = original.map((_, index) => bits[index % 3] * bits[3 + Math.floor(index / 3)]);
        const effective = cells('effective-weights');
        if (!actual.every((bit, i) => bit === expected[i] && effective[i] === bit * original[i])) return value;
      }
      return 64;
    }""")
    assert checked == 64
    page.keyboard.press("R")


def test_navigation(page: Page):
    page.locator(".slide:visible h1").click()
    page.keyboard.press("ArrowLeft")
    expect(page.locator(".slide:visible")).to_have_attribute("data-slide", "19")
    page.keyboard.press("Space")
    expect(page.locator(".slide:visible")).to_have_attribute("data-slide", "21")
    page.keyboard.press("O")
    expect(page.locator(".overview-grid button")).to_have_count(6)
    page.locator(".overview-grid button").filter(has_text="2.2. SASRec").click()
    expect(page.locator(".slide:visible")).to_have_attribute("data-slide", "06")
    expect(page.locator("#sas-figure [aria-pressed=true]")).to_have_count(0)
    page.keyboard.press("N")
    expect(page.locator("#overlay")).to_contain_text("45 giây")
    page.keyboard.press("Escape")
    page.locator(".slide:visible h1").click()
    page.keyboard.press("F")
    page.wait_for_function("Boolean(document.fullscreenElement)")
    page.keyboard.press("F")
    page.wait_for_function("!document.fullscreenElement")
    page.mouse.move(950, 1045)
    expect(page.locator("#deck-navigation")).to_have_class("deck-navigation is-visible")
    expect(page.locator("#deck-navigation")).to_have_class("deck-navigation", timeout=4000)


def verify_resizing(page: Page):
    for width, height in [(1280, 720), (1366, 768), (390, 844)]:
        page.set_viewport_size({"width": width, "height": height})
        page.wait_for_function("""([width, height]) => {
          const rect = document.querySelector('#deck').getBoundingClientRect();
          return rect.width <= width + 1 && rect.height <= height + 1;
        }""", arg=[width, height])
        open_slide(page, "12")
        deck = page.locator("#deck").bounding_box()
        assert isclose(deck["width"] / deck["height"], 16 / 9, rel_tol=0.0001)
        assert deck["width"] <= width + 1 and deck["height"] <= height + 1
        bounds = page.locator("#tiger-figure img").bounding_box()
        spot = page.locator('#tiger-figure [data-part="2"]')
        box = spot.bounding_box()
        assert isclose((box["x"] - bounds["x"]) / bounds["width"], (378 - 2) / 884, abs_tol=0.003)
        assert isclose((box["y"] - bounds["y"]) / bounds["height"], (63 - 7) / 347, abs_tol=0.003)
        spot.click()
        expect(spot).to_have_attribute("aria-pressed", "true")
        assert page.evaluate("document.scrollingElement.scrollHeight === window.innerHeight")
        page.locator('[data-zoom="tiger"]').click()
        dialog = page.locator("#overlay").bounding_box()
        assert dialog["x"] >= -1 and dialog["y"] >= -1
        assert dialog["x"] + dialog["width"] <= width + 1
        assert dialog["y"] + dialog["height"] <= height + 1
        page.keyboard.press("Escape")


def verify_animation(page: Page):
    page.emulate_media(reduced_motion="no-preference")
    open_slide(page, "02")
    animations = page.evaluate("""() => {
      document.querySelector('#rotate-sequence').click();
      return [...document.querySelectorAll('#products .product')]
        .filter(item => item.getAnimations().some(animation => animation.playState === 'running')).length;
    }""")
    assert animations == 3
    open_slide(page, "19")
    playing = page.evaluate("""() => {
      document.querySelector('[data-movie-mode="request"]').click();
      return document.querySelector('#movies-ranked').getAnimations().some(a => a.playState === 'running');
    }""")
    assert playing
    page.emulate_media(reduced_motion="reduce")


def validate_slide(page: Page, path: Path, number: str):
    expect(page.locator(".slide:not([hidden])")).to_have_count(1)
    assert page.evaluate('document.fonts.check("800 64px Be Vietnam Pro", "Gợi ý tuần tự")')
    problems = page.locator(".slide:visible").evaluate("""(slide) => {
      const frame = slide.getBoundingClientRect();
      const scale = frame.width / 1920;
      const content = slide.querySelectorAll('h1,h2,h3,p,figure,.matrix-demo,.equation,ol,.label-chart');
      return [...content].filter(node => {
        const r = node.getBoundingClientRect();
        return r.width && (r.bottom > frame.bottom - 50 * scale || r.right > frame.right - 30 * scale || r.left < frame.left + 30 * scale);
      }).map(node => node.textContent.trim().slice(0, 60));
    }""")
    assert not problems, (number, problems)
    if number != "02":
        assert page.locator(".slide:visible .katex").count() >= 1
    page.keyboard.press("S")
    paper_url = page.locator("#overlay-body a").first.get_attribute("href")
    assert (path.parent / paper_url.split("#")[0]).is_file()
    page.keyboard.press("Escape")


def contact_sheet():
    tile_width, tile_height = 800, 450
    gap, label_height = 20, 37
    sheet = Image.new("RGB", (tile_width * 2 + gap * 3, len(SLIDES) * (tile_height + label_height + gap) + gap), "#e8eff0")
    font = ImageFont.truetype(str(PILOT / "src/vendor/BeVietnamPro-SemiBold.ttf"), 19)
    draw = ImageDraw.Draw(sheet)
    for row, number in enumerate(SLIDES):
        y = gap + row * (tile_height + label_height + gap)
        for col, (state, label) in enumerate([("default", "Mặc định"), ("interacted", "Sau tương tác")]):
            x = gap + col * (tile_width + gap)
            with Image.open(SCREENSHOTS / f"{number}-{state}.png") as screenshot:
                assert screenshot.size == (1920, 1080)
                sheet.paste(screenshot.resize((tile_width, tile_height), Image.Resampling.LANCZOS), (x, y + label_height))
            draw.text((x, y + 4), f"{number}  ·  {label}", font=font, fill="#10364a")
    sheet.save(PILOT / "qa/contact-sheet.jpg", quality=93, subsampling=0)


def run(browser: Browser):
    context = browser.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=1, reduced_motion="reduce", offline=True)
    page = context.new_page()
    faults = []
    remote_requests = []
    page.on("pageerror", lambda error: faults.append(str(error)))
    page.on("console", lambda message: faults.append(message.text) if message.type == "error" else None)
    page.on("request", lambda request: remote_requests.append(request.url) if request.url.startswith(("http://", "https://")) else None)
    page.goto(ENTRY.as_uri(), wait_until="networkidle")
    expect(page.locator(".slide")).to_have_count(6)
    tests = [test_sequence, test_sas, test_tiger, test_fen, test_movies, test_cramer]
    for number, test in zip(SLIDES, tests):
        open_slide(page, number)
        validate_slide(page, ENTRY, number)
        take(page, number, "default")
        test(page)
        print(f"PASS slide {number} · render, sources and interaction", flush=True)
    test_navigation(page)
    verify_resizing(page)
    verify_animation(page)
    source = PILOT / "src/index.html"
    page.goto(source.as_uri() + "#06", wait_until="networkidle")
    open_slide(page, "06")
    validate_slide(page, source, "06")
    page.locator('#sas-figure [data-part="embedding"]').click()
    expect(page.locator('[data-sas-part="embedding"]')).to_have_class("explanation is-active")
    assert not faults, faults
    assert not remote_requests, remote_requests
    print(f"PASS Chromium {browser.version} · offline standalone/source, navigation, 3 responsive viewports, zero runtime/network errors")
    context.close()


if __name__ == "__main__":
    SCREENSHOTS.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=str(EDGE) if EDGE.exists() else None, headless=True)
        run(browser)
        browser.close()
    contact_sheet()
