"""Verify the motion pilot in offline Edge and record browser previews."""

import argparse
from math import isclose
from pathlib import Path

from playwright.sync_api import Page, expect, sync_playwright

PILOT = Path(__file__).resolve().parents[1]
ENTRY = PILOT / "sequential-recommendation-pilot-motion.html"
OUTPUT = PILOT / "qa/motion"
EDGE = Path("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe")
NUMBERS = ("02", "06", "12", "16", "19", "21")
VIEWPORT = {"width": 1920, "height": 1080}


def visible(page: Page):
    return page.locator(".slide:not([hidden])")


def open_slide(page: Page, number: str):
    page.evaluate("(number) => { location.hash = number; }", number)
    expect(visible(page)).to_have_attribute("data-slide", number)
    page.evaluate("document.fonts.ready")
    page.evaluate("Promise.all([...document.querySelectorAll('.slide:not([hidden]) img')].map(img => img.decode()))")


def state(page: Page, expected: str):
    expect(visible(page)).to_have_attribute("data-motion-state", expected, timeout=7500)


def stage(page: Page, text: str):
    expect(visible(page).locator(".motion-status")).to_contain_text(text, timeout=6500)


def keys(page: Page, selector: str, key: str):
    return page.locator(selector).evaluate_all("(nodes, key) => nodes.map(node => node.dataset[key])", key)


def drag_product(page: Page, recording: bool = False):
    product = page.locator('#products [data-item="lens"] button')
    other = page.locator('#products [data-item="sd"] button')
    a, b = product.bounding_box(), other.bounding_box()
    sx, sy = a["x"] + a["width"] / 2, a["y"] + a["height"] / 2
    dx, dy = b["x"] + b["width"] / 2, sy - a["height"] * .17
    page.mouse.move(sx, sy)
    page.mouse.down()
    if recording:
        for sample in range(1, 19):
            t = sample / 18
            page.mouse.move(sx + (dx - sx) * t, sy + (dy - sy) * t)
            page.wait_for_timeout(24)
    else:
        page.mouse.move(dx, dy, steps=13)
    expect(product).to_have_class("product motion-dragged")
    page.wait_for_timeout(250)
    moved = product.bounding_box()
    neighbor = other.bounding_box()
    assert isclose(moved["x"] + moved["width"] / 2, dx, abs_tol=2)
    assert isclose(moved["y"] + moved["height"] / 2, dy, abs_tol=2)
    assert isclose(neighbor["x"], a["x"], abs_tol=2)
    assert keys(page, "#products li", "item") == ["camera", "lens", "sd"]
    page.mouse.up()
    assert keys(page, "#products li", "item") == ["camera", "sd", "lens"]


def sequence(page: Page):
    page.evaluate("window.productIdentity = [...document.querySelectorAll('#products-ranked .product')]")
    drag_product(page)
    assert keys(page, "#products-ranked li", "item")[0] == "reader"
    stage(page, "scoring")
    assert keys(page, "#products-ranked li", "item")[0] == "reader"
    pulse = visible(page).locator(".motion-dot").first
    x = float(pulse.get_attribute("cx"))
    page.wait_for_timeout(100)
    assert float(pulse.get_attribute("cx")) > x
    stage(page, "Sắp lại")
    assert page.evaluate("window.productIdentity.every(node => node.isConnected)")
    transforms = page.locator("#products-ranked .product").evaluate_all("nodes => nodes.map(node => node.style.transform)")
    assert any(transforms)
    state(page, "done")
    assert keys(page, "#products-ranked li", "item")[0] == "tripod"
    take_final(page, "02")
    page.keyboard.press("r")
    assert keys(page, "#products li", "item") == ["camera", "lens", "sd"]
    page.keyboard.press("p")
    state(page, "done")
    assert keys(page, "#products-ranked li", "item")[0] == "tripod"
    page.keyboard.press("r")
    page.locator('#products [data-item="sd"] button').click()
    page.locator('#products [data-item="camera"] button').click()
    state(page, "done")
    assert keys(page, "#products-ranked li", "item")[0] == "battery"


def sas(page: Page):
    page.keyboard.press("p")
    stage(page, "embedding")
    dot = page.locator("#sas-figure .motion-dot").first
    expect(page.locator("#sas-figure .motion-dot")).to_have_count(3)
    initial_y = float(dot.get_attribute("cy"))
    page.wait_for_timeout(105)
    assert float(dot.get_attribute("cy")) < initial_y
    page.keyboard.press("p")
    state(page, "paused")
    held_y = dot.get_attribute("cy")
    page.wait_for_timeout(260)
    assert dot.get_attribute("cy") == held_y
    page.keyboard.press(".")
    stage(page, "Attention")
    state(page, "paused")
    edges = page.locator("#sas-figure .motion-trail").evaluate_all("paths => paths.map(path => path.getAttribute('d'))")
    assert len(edges) == 6
    assert all(int(edge[1:4]) <= int(edge.split("L")[1].split()[0]) for edge in edges)
    expect(page.locator("[data-sas-part=attention]")).to_have_class("explanation is-active")
    page.keyboard.press(".")
    stage(page, "FFN")
    page.keyboard.press("p")
    state(page, "done")
    expect(page.locator("[data-sas-part=prediction]")).to_have_class("explanation is-active")
    take_final(page, "06")
    page.locator('[data-zoom="sas"]').click()
    zoom = page.locator("#overlay svg")
    page.wait_for_function("""() => document.querySelector('#overlay svg').getAttribute('viewBox') === '174 44 425 111'""")
    page.get_by_role("button", name="Xem toàn hình").click()
    page.wait_for_function("""() => {
      const value = document.querySelector('#overlay svg').viewBox.baseVal.width;
      return value > 427 && value < 582;
    }""")
    expect(zoom).to_have_attribute("viewBox", "28 34 584 426")
    page.keyboard.press("Escape")
    page.locator('#sas-figure [data-part="embedding"]').click()
    expect(page.locator("[data-sas-part=embedding]")).to_have_class("explanation is-active")


def tiger(page: Page):
    page.evaluate("""() => {
      window.tigerFrames = new Map();
      window.watchTiger = new MutationObserver(changes => {
        changes.forEach(({target}) => {
          if (!target.matches('.tiger-flying-token')) return;
          const key = target.dataset.token;
          if (!window.tigerFrames.has(key)) window.tigerFrames.set(key, new Set());
          window.tigerFrames.get(key).add(target.getAttribute('transform'));
        });
      });
      window.watchTiger.observe(document.querySelector('.tiger'), {
        subtree: true, attributes: true, attributeFilter: ['transform']
      });
    }""")
    page.keyboard.press("p")
    dock = page.locator(".tiger-dock")
    state(page, "done")
    frames = page.evaluate("""() => {
      window.watchTiger.disconnect();
      return [...window.tigerFrames].map(([token, transforms]) => [token, transforms.size]);
    }""")
    assert [token for token, _ in frames] == ["7", "1", "4", "0"]
    assert all(count >= 4 for _, count in frames)
    assert dock.locator(".landed").all_text_contents() == ["7", "1", "4", "0"]
    take_final(page, "12")
    page.keyboard.press("r")
    expect(dock).to_be_hidden()
    expect(page.locator("#tiger-code")).to_be_visible()
    page.locator('#tiger-figure [data-part="2"]').click()
    expect(page.locator('.tiger-flying-token[data-token="1"]')).to_be_visible()
    state(page, "done")
    assert dock.locator(".landed").all_text_contents() == ["7", "1"]


def distribution(page: Page):
    return [float(value) for value in keys(page, ".bar-row", "weight")]


def fen(page: Page):
    page.keyboard.press("p")
    assert distribution(page) == [1, 0, 0]
    stage(page, "sang các target")
    expect(page.locator("#fen-figure .motion-dot")).to_have_count(2)
    page.wait_for_function("Number(document.querySelectorAll('.bar-row')[1].dataset.weight) > 0.02")
    preview = distribution(page)
    assert 4 / 7 < preview[0] < 1 and 0 < preview[1] < 2 / 7
    for _ in range(5):
        values, shown = page.evaluate("""() => {
          const rows = [...document.querySelectorAll('.bar-row')];
          return [rows.map(row => Number(row.dataset.weight)), rows.map(
            row => Number(row.querySelector('output').value.split(' · ').at(-1).replace('%','').replace(',','.'))
          )];
        }""")
        assert isclose(sum(values), 1) and isclose(sum(shown), 100)
        page.wait_for_timeout(50)
    state(page, "done")
    assert distribution(page) == [4 / 7, 2 / 7, 1 / 7]
    take_final(page, "16")
    gamma = page.locator("#gamma")
    gamma.fill("0.8")
    state(page, "playing")
    page.wait_for_function("Number(document.querySelectorAll('.bar-row')[2].dataset.weight) > .15")
    between = distribution(page)
    assert isclose(sum(between), 1) and between[2] < .64 / 2.44
    gamma.fill("0.65")
    gamma.press("ArrowRight")
    expect(visible(page)).to_have_attribute("data-slide", "16")
    state(page, "done")
    final = distribution(page)
    assert all(isclose(a, b) for a, b in zip(final, (1 / 2.19, .7 / 2.19, .49 / 2.19)))
    page.locator('[data-label-mode="hard"]').click()
    state(page, "done")
    assert distribution(page) == [1, 0, 0]
    expect(gamma).to_be_disabled()
    page.keyboard.press("r")
    expect(gamma).to_be_enabled()
    assert distribution(page) == [4 / 7, 2 / 7, 1 / 7]


def movies(page: Page):
    watched = page.locator("#movies-watched")
    unchanged = watched.inner_html()
    positions = watched.locator("li").evaluate_all("nodes => nodes.map(node => node.getBoundingClientRect().toJSON())")
    page.evaluate("window.posterIdentity = [...document.querySelectorAll('#movies-ranked li')]")
    old = page.locator('#movies-ranked [data-film="roman"]')
    before = old.bounding_box()["x"]
    page.locator('[data-movie-mode="request"]').click()
    stage(page, "Yêu cầu dẫn hướng")
    expect(visible(page).locator(".motion-dot")).to_have_count(1)
    stage(page, "rời khỏi")
    page.wait_for_timeout(235)
    assert old.bounding_box()["x"] > before + 20
    stage(page, "vào vị trí")
    incoming = page.locator('#movies-ranked [data-film="dredd"]')
    y = incoming.bounding_box()["y"]
    page.wait_for_timeout(130)
    assert incoming.bounding_box()["y"] > y + 20
    assert page.evaluate("window.posterIdentity.every(node => node.isConnected)")
    expect(watched).to_be_visible()
    state(page, "done")
    assert watched.inner_html() == unchanged
    assert watched.locator("li").evaluate_all("nodes => nodes.map(node => node.getBoundingClientRect().toJSON())") == positions
    assert keys(page, "#movies-ranked li:not([hidden])", "film") == ["dredd", "bourne", "predator"]
    assert page.locator("#movies-ranked li:not([hidden]) .movie-rank").all_text_contents() == ["1", "2", "3"]
    take_final(page, "19")
    page.locator('[data-movie-mode="history"]').click()
    state(page, "done")
    assert keys(page, "#movies-ranked li:not([hidden])", "film") == ["sunset", "notting", "roman"]


def matrix_values(page: Page, matrix: str):
    return [int(value.replace("−", "-")) for value in page.locator(f"#{matrix} [role=cell]").all_text_contents()]


def cramer(page: Page):
    original = matrix_values(page, "original-weights")
    page.keyboard.press("p")
    assert matrix_values(page, "binary-mask") == [1] * 9
    stage(page, "Che hàng 2")
    expect(page.locator('.motion-mask-sweep[data-axis="row"]')).to_have_count(3)
    page.wait_for_function("""() => {
      const cells = [...document.querySelectorAll('#effective-weights [role=cell]')].slice(3, 6);
      return cells[0].textContent === '0' && cells[2].textContent === '−2';
    }""")
    assert matrix_values(page, "original-weights") == original
    stage(page, "Che cột 2")
    expect(page.locator('.motion-mask-sweep[data-axis="column"]')).to_have_count(3)
    stage(page, "Giữ 4/6")
    expect(page.locator(".motion-kept-cell")).to_have_count(4)
    state(page, "done")
    assert matrix_values(page, "effective-weights") == [2, 0, 3, 0, 0, 0, 1, 0, 5]
    expect(page.locator("#gate-count")).to_have_text("4/6")
    expect(page.locator("#mask-count")).to_have_text("4/9")
    assert matrix_values(page, "original-weights") == original
    take_final(page, "21")
    page.get_by_role("button", name="Gate cột 2").click()
    state(page, "done")
    assert matrix_values(page, "effective-weights") == [2, -1, 3, 0, 0, 0, 1, -3, 5]
    assert matrix_values(page, "original-weights") == original


def take_final(page: Page, number: str):
    page.mouse.move(5, 5)
    page.screenshot(path=OUTPUT / f"{number}-final.png")


def presentation(page: Page):
    open_slide(page, "06")
    page.keyboard.press("p")
    state(page, "playing")
    page.keyboard.press("s")
    expect(page.locator("#overlay")).to_be_visible()
    state(page, "paused")
    assert (PILOT / page.locator("#overlay-body a").first.get_attribute("href").split("#")[0]).is_file()
    page.keyboard.press("Escape")
    page.keyboard.press("p")
    state(page, "playing")
    page.keyboard.press("ArrowRight")
    expect(visible(page)).to_have_attribute("data-slide", "12")
    expect(page.locator('#sas-figure .motion-overlay *')).to_have_count(0)
    page.keyboard.press("ArrowLeft")
    expect(visible(page)).to_have_attribute("data-slide", "06")
    state(page, "ready")
    expect(page.locator('[data-sas-part].is-active')).to_have_count(0)
    page.keyboard.press("n")
    expect(page.locator("#overlay")).to_contain_text("45 giây")
    page.keyboard.press("Escape")
    page.keyboard.press("f")
    page.wait_for_function("Boolean(document.fullscreenElement)")
    page.keyboard.press("f")
    page.wait_for_function("!document.fullscreenElement")
    page.keyboard.press("o")
    expect(page.locator(".overview-grid button")).to_have_count(6)
    page.locator(".overview-grid button").filter(has_text="5.1.").click()
    expect(visible(page)).to_have_attribute("data-slide", "19")
    page.keyboard.press("ArrowRight")
    expect(visible(page)).to_have_attribute("data-slide", "21")
    expect(page.locator(".motion-shared")).to_be_visible()
    expect(page.locator(".motion-shared")).to_have_count(0)
    for width, height in [(1280, 720), (1366, 768), (390, 844)]:
        page.set_viewport_size({"width": width, "height": height})
        page.wait_for_function("""([w,h]) => {
          const rect = document.querySelector('#deck').getBoundingClientRect();
          return Math.abs(rect.width - Math.min(w, h * 16 / 9)) < 1;
        }""", arg=[width, height])
        open_slide(page, "02")
        drag_product(page)
        page.keyboard.press("r")
        state(page, "ready")
        assert keys(page, "#products li", "item") == ["camera", "lens", "sd"]
        open_slide(page, "12")
        spot = page.locator('#tiger-figure [data-part="1"]')
        image = page.locator("#tiger-figure img").bounding_box()
        assert isclose((spot.bounding_box()["x"] - image["x"]) / image["width"], (187 - 2) / 884, abs_tol=.003)
        spot.click()
        expect(page.locator('.tiger-flying-token[data-token="7"]')).to_be_visible()
        page.keyboard.press("r")
        expect(page.locator('.tiger-flying-token')).to_have_count(0)


def verify(browser):
    context = browser.new_context(offline=True, viewport=VIEWPORT, device_scale_factor=1, reduced_motion="no-preference")
    page = context.new_page()
    page.set_default_timeout(7500)
    errors, remote = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.on("request", lambda request: remote.append(request.url) if request.url.startswith(("https://", "http://")) else None)
    page.goto(ENTRY.as_uri(), wait_until="networkidle")
    for number, test in zip(NUMBERS, (sequence, sas, tiger, fen, movies, cramer)):
        open_slide(page, number)
        test(page)
        print("PASS slide", number, flush=True)
    presentation(page)
    assert not errors, errors
    assert not remote, remote
    context.close()

    reduced = browser.new_context(offline=True, viewport=VIEWPORT, reduced_motion="reduce")
    page = reduced.new_page()
    page.goto(ENTRY.as_uri(), wait_until="networkidle")
    for number in NUMBERS:
        open_slide(page, number)
        page.keyboard.press("p")
        state(page, "done")
        expect(visible(page).locator(".motion-overlay *")).to_have_count(0)
    reduced.close()
    print(f"PASS Chromium {browser.version} · navigation, offline, responsive, reduced motion", flush=True)


def record(browser, numbers=NUMBERS):
    for number in numbers:
        video_dir = OUTPUT / "video"
        context = browser.new_context(offline=True, viewport={"width": 1280, "height": 720}, device_scale_factor=1,
                                      record_video_dir=video_dir, record_video_size={"width": 1280, "height": 720})
        page = context.new_page()
        page.goto(ENTRY.as_uri() + f"#{number}", wait_until="networkidle")
        open_slide(page, number)
        page.wait_for_timeout(380)
        if number == "02":
            drag_product(page, recording=True)
        else:
            page.keyboard.press("p")
        state(page, "done")
        page.wait_for_timeout(840)
        video = page.video
        context.close()
        original = video.path()
        original.replace(video_dir / f"{number}.webm")
        print(f"REC {number}.webm", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--previews", action="store_true", help="Also record six local WebM clips.")
    args = parser.parse_args()
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=str(EDGE) if EDGE.exists() else None, headless=True)
        verify(browser)
        if args.previews:
            record(browser)
        browser.close()
