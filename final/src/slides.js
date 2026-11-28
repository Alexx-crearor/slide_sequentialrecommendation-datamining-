"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const deck = $("#deck");
const panels = $$(".slide", deck);
const overlay = $("#overlay");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const docRoot = "https://docs.google.com/document/d/1toAbA-w22cNLk0FYo-sz8KBKMz7Bu5Vegp_NgoDzqjY/edit";

function mediaPath(key) {
  return window.deckAssets?.[key] || "assets/" + key + ".webp";
}

function assetPath(key) {
  return window.deckAssets?.[key] || "assets/" + key + ".png";
}

function typeset(node, tex = node.dataset.tex) {
  katex.render(tex, node, { displayMode: node.classList.contains("equation"), throwOnError: true });
}

function animate(node, frames, duration) {
  if (!reducedMotion.matches) node.animate(frames, { duration, easing: "cubic-bezier(.22,.61,.36,1)" });
}

const figureState = { sas: null, tiger: null, fen: null };
const svgNamespace = "http://www.w3.org/2000/svg";

function svgElement(tag, attributes = {}) {
  const node = document.createElementNS(svgNamespace, tag);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}

function svgRect(rect, attributes = {}) {
  const [x, y, width, height] = rect;
  return svgElement("rect", { x, y, width, height, ...attributes });
}

function drawFigure(key, selection) {
  figureState[key] = selection;
  const figure = $("#" + key + "-figure");
  const spec = figureSpecs[key];
  const svg = $(".figure-overlay", figure);
  svg.replaceChildren();
  $$(".figure-spot", figure).forEach(button => button.setAttribute("aria-pressed", String(button.dataset.part === selection)));
  if (!selection) return;
  const spot = spec.spots[selection];
  const maskId = "shade-" + key;
  const mask = svgElement("mask", { id: maskId, maskUnits: "userSpaceOnUse" });
  mask.append(svgRect(spec.bounds, { fill: "white" }));
  spot.clear.forEach(rect => mask.append(svgRect(rect, { fill: "black", rx: 5 })));
  const opacity = key === "fen" ? 0.42 : 0.60;
  svg.append(mask, svgRect(spec.bounds, { fill: "white", opacity, mask: "url(#" + maskId + ")" }));
  if (key !== "tiger") {
    svg.append(svgRect(spot.focus, { fill: "none", stroke: "#007e89", "stroke-width": 1.7, rx: 7 }));
  }
  (spot.paths || []).forEach(d => svg.append(svgElement("path", {
    d, fill: "none", stroke: "#008997", "stroke-width": 3.2, "stroke-opacity": 0.66, "stroke-linejoin": "round",
  })));
  (spot.marks || []).forEach(rect => svg.append(svgRect(rect, { fill: "none", stroke: "#006e79", "stroke-width": 2.5, rx: 3 })));
}

function selectSas(selection) {
  drawFigure("sas", selection);
  $$("[data-sas-part]").forEach(article => {
    const active = article.dataset.sasPart === selection;
    article.classList.toggle("is-active", active);
    $("button", article).setAttribute("aria-pressed", String(active));
  });
}

function selectTiger(selection) {
  drawFigure("tiger", selection);
  $$("[data-tiger-math]").forEach(article => article.classList.toggle("is-active", Boolean(selection)));
  const code = $("#tiger-code");
  const codes = ["(7,1,4)\\;\\longmapsto\\;(7,1,4,0)", "(7,\\_,\\_)", "(7,1,\\_)", "(7,1,4)\\;\\longmapsto\\;(7,1,4,0)"];
  typeset(code, codes[Number(selection)]);
  code.classList.toggle("code-reveal", Boolean(selection));
  if (selection) animate(code, [{ opacity: .42 }, { opacity: 1 }], 300);
}

Object.entries(figureSpecs).forEach(([key, spec]) => {
  const figure = $("#" + key + "-figure");
  const [x, y, width, height] = spec.bounds;
  const svg = svgElement("svg", { class: "figure-overlay", viewBox: spec.bounds.join(" "), preserveAspectRatio: "none", "aria-hidden": "true" });
  figure.append(svg);
  Object.entries(spec.spots).forEach(([part, spot]) => {
    if (!spot.hit) return;
    const [left, top, w, h] = spot.hit;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "figure-spot";
    button.dataset.part = part;
    button.setAttribute("aria-label", spot.label);
    button.setAttribute("aria-pressed", "false");
    Object.assign(button.style, {
      left: ((left - x) / width * 100) + "%",
      top: ((top - y) / height * 100) + "%",
      width: (w / width * 100) + "%",
      height: (h / height * 100) + "%",
    });
    button.addEventListener("click", () => {
      if (window.pilotMotion) window.pilotMotion.figure(key, part);
      else (key === "sas" ? selectSas : selectTiger)(part);
    });
    figure.append(button);
  });
});
$$("[data-sas]").forEach(button => button.addEventListener("click", () => {
  if (window.pilotMotion) window.pilotMotion.figure("sas", button.dataset.sas);
  else selectSas(button.dataset.sas);
}));

function setPressed(attribute, value) {
  $$("[data-" + attribute + "]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.getAttribute("data-" + attribute) === value));
  });
}

let labelMode = "soft";
const gammaSlider = $("#gamma");

function renderLabels() {
  const gamma = Number(gammaSlider.value);
  const hard = labelMode === "hard";
  const weights = hard ? [1, 0, 0] : [1, gamma, gamma ** 2];
  const total = weights.reduce((sum, value) => sum + value, 0);
  const exactFractions = ["4/7", "2/7", "1/7"];
  setPressed("label-mode", labelMode);
  gammaSlider.disabled = hard;
  $("#gamma-value").value = gamma.toFixed(2).replace(".", ",");
  $$(".bar-row").forEach((row, i) => {
    const probability = weights[i] / total;
    row.dataset.weight = String(probability);
    row.style.setProperty("--bar", (probability * 100) + "%");
    row.style.setProperty("--bar-color", i === 0 ? "#007e89" : i === 1 ? "#3b969d" : "#62aab1");
    const shown = (probability * 100).toFixed(1).replace(".", ",") + "%";
    $("output", row).value = !hard && gamma === 0.5 ? exactFractions[i] + " · " + shown : shown;
  });
  $("#fen-reading").textContent = hard ? "Hard label dồn toàn bộ trọng số vào target đầu." : "3 phim tiếp theo nhận trọng số giảm dần theo khoảng cách.";
  drawFigure("fen", labelMode);
}

$$("[data-label-mode]").forEach(button => button.addEventListener("click", () => {
  labelMode = button.dataset.labelMode;
  if (window.pilotMotion) window.pilotMotion.labels();
  else renderLabels();
}));
gammaSlider.addEventListener("input", () => {
  if (window.pilotMotion) window.pilotMotion.labels();
  else renderLabels();
});

const watchedFilms = ["inception", "fight", "hollywood"];
const filmSuggestions = { history: rankMovies(watchedFilms, { limit: 3 }), request: rankMovies(watchedFilms, { limit: 3, genre: "batman" }) };

function makePoster(key) {
  const {title, short, year, genres} = moviesById[key];
  const category = year + " · " + genres.slice(0, 2).map(genre => movieGenreNames[genre]).filter(Boolean).join(", ");
  const item = document.createElement("li");
  item.dataset.film = key;
  const image = new Image();
  image.src = mediaPath(key);
  image.alt = "Poster " + title;
  const heading = document.createElement("h3");
  heading.textContent = short;
  const description = document.createElement("p");
  description.textContent = category;
  item.append(image, heading, description);
  return item;
}

$("#movies-watched").append(...watchedFilms.map(makePoster));
const movieNodes = Object.fromEntries([...new Set(Object.values(filmSuggestions).flat())].map(key => [key, makePoster(key)]));

function renderMovies(mode, motion) {
  setPressed("movie-mode", mode);
  const useRequest = mode === "request";
  $(".movies").classList.toggle("is-request", useRequest);
  const newPosters = filmSuggestions[mode].map(key => movieNodes[key]);
  const list = $("#movies-ranked");
  if (list.firstElementChild === newPosters[0]) return;
  list.replaceChildren(...newPosters);
  $("#movie-reading").textContent = "Top-3 minh họa · " + (useRequest
    ? "Yêu cầu hiện tại đưa 3 phim Batman của Nolan lên đầu."
    : "Danh sách dựa trên các phim đã xem.");
  if (motion) animate(list, [{ opacity: .1, transform: "translateY(11px)" }, { opacity: 1, transform: "none" }], 345);
}

$$("[data-movie-mode]").forEach(button => button.addEventListener("click", () => {
  if (window.pilotMotion) window.pilotMotion.movies(button.dataset.movieMode);
  else renderMovies(button.dataset.movieMode, true);
}));

const originalWeights = [[2, -1, 3], [4, 6, -2], [1, -3, 5]];
const defaultGates = [1, 0, 1];
const gateState = { row: [...defaultGates], column: [...defaultGates] };

function matrixCells(matrix) {
  const cells = [];
  for (let row = 0; row < 3; row++) {
    const line = document.createElement("div");
    line.setAttribute("role", "row");
    for (let col = 0; col < 3; col++) {
      const cell = document.createElement("span");
      cell.setAttribute("role", "cell");
      line.append(cell);
      cells.push(cell);
    }
    matrix.append(line);
  }
  return cells;
}

const matrix = {
  original: matrixCells($("#original-weights")),
  binary: matrixCells($("#binary-mask")),
  effective: matrixCells($("#effective-weights")),
};

function updateMatrix() {
  const { row, column } = gateState;
  const gateCount = [...row, ...column].reduce((sum, bit) => sum + bit, 0);
  let maskCount = 0;
  originalWeights.flat().forEach((weight, i) => {
    const mask = row[Math.floor(i / 3)] * column[i % 3];
    maskCount += mask;
    matrix.original[i].textContent = String(weight).replace("-", "−");
    matrix.binary[i].textContent = mask;
    matrix.effective[i].textContent = String(weight * mask).replace("-", "−");
    Object.values(matrix).forEach(cells => cells[i].classList.toggle("is-on", mask === 1));
  });
  $$(".gate-line button").forEach(button => {
    const { axis, index } = button.dataset;
    button.setAttribute("aria-pressed", String(gateState[axis][index] === 1));
    $("b", button).textContent = gateState[axis][index];
  });
  $("#gate-vectors").textContent = "Row vector (" + row.join(", ") + ") × Column vector (" + column.join(", ") + ")ᵀ → Binary mask M";
  $("#gate-count").textContent = gateCount + "/6";
  $("#mask-count").textContent = maskCount + "/9";
  $("#gate-drop").textContent = "· tắt " + (6 - gateCount) + "/6";
  $("#mask-drop").textContent = "· che " + (9 - maskCount) + "/9";
}

["row", "column"].forEach(axis => {
  gateState[axis].forEach((_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.axis = axis;
    button.dataset.index = index;
    const label = document.createElement("span");
    const subscript = document.createElement("sub");
    subscript.textContent = index + 1;
    label.append(axis === "row" ? "r" : "c", subscript);
    const value = document.createElement("b");
    button.append(label, value);
    button.setAttribute("aria-label", "Gate " + (axis === "row" ? "hàng " : "cột ") + (index + 1));
    button.addEventListener("click", () => {
      if (window.pilotMotion) {
        window.pilotMotion.gate(axis, index);
        return;
      }
      gateState[axis][index] = 1 - gateState[axis][index];
      updateMatrix();
    });
    $("#" + axis + "-gates").append(button);
  });
});

const resetSlide = {
  "06": () => selectSas(null),
  "12": () => selectTiger(null),
  "16": () => { labelMode = "soft"; gammaSlider.value = "0.5"; renderLabels(); },
  "19": () => {
    if (!window.pilotMotion) renderMovies("history", false);
  },
  "21": () => { gateState.row = [...defaultGates]; gateState.column = [...defaultGates]; updateMatrix(); },
};

function slideIndex(number) {
  return panels.findIndex(panel => panel.dataset.slide === number);
}

let current = Math.max(0, slideIndex(location.hash.slice(1)));
const config = JSON.parse($("#deck-config")?.textContent || "{}");

function adjacent(direction) {
  for (let i = current + direction; i >= 0 && i < panels.length; i += direction) {
    if (config.includeExperiments || !panels[i].hasAttribute("data-experiment")) return i;
  }
  return -1;
}

function resetCurrentSlide() {
  window.pilotMotion?.reset(currentNumber());
  panels[current].getAnimations({ subtree: true }).forEach(animation => animation.cancel());
  resetSlide[currentNumber()]?.();
  window.fullDeck?.reset(currentNumber());
  window.pilotMotion?.afterReset(currentNumber());
}

function setSlide(index, updateHash = true) {
  if (index < 0 || index >= panels.length) return;
  const departure = window.pilotMotion?.leave(currentNumber());
  if (overlay.open) overlay.close();
  current = index;
  const number = panels[current].dataset.slide;
  resetCurrentSlide();
  panels.forEach((panel, i) => { panel.hidden = i !== current; });
  $("#slide-number").textContent = number;
  $("#prev").disabled = adjacent(-1) === -1;
  $("#next").disabled = adjacent(1) === -1;
  if (updateHash) history.replaceState(null, "", "#" + number);
  window.pilotMotion?.arrive(number, departure);
  window.fullDeck?.arrive(number);
}

function currentNumber() {
  return panels[current].dataset.slide;
}

function openOverlay(title, fill, focusSelector = "#close-overlay") {
  window.pilotMotion?.pause();
  $("#overlay-title").textContent = title;
  const body = $("#overlay-body");
  body.replaceChildren();
  fill(body);
  $$("[data-tex]", body).forEach(node => typeset(node));
  overlay.showModal();
  $(focusSelector, overlay)?.focus({ preventScroll: true });
}

function showOverview() {
  openOverlay("Tổng quan · 30 slide", body => {
    const grid = document.createElement("div");
    grid.className = "overview-grid full-overview";
    panels.forEach((panel, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.overviewSlide = panel.dataset.slide;
      const number = document.createElement("strong");
      number.textContent = panel.dataset.slide;
      const heading = $("h1", panel);
      const title = panel.dataset.slide === "01" ? "Sequential Recommendation" : heading.textContent;
      button.append(number, " ", title);
      if (!config.includeExperiments && panel.hasAttribute("data-experiment")) {
        const note = document.createElement("small");
        note.textContent = "Thực nghiệm · ẩn trong luồng mặc định";
        button.append(note);
      }
      button.setAttribute("aria-current", String(index === current));
      button.addEventListener("click", () => setSlide(index));
      grid.append(button);
    });
    body.append(grid);
  }, '[aria-current="true"]');
}

function showNotes() {
  const meta = slidesMetadata[currentNumber()];
  openOverlay("Ghi chú thuyết trình · Slide " + currentNumber(), body => {
    const time = document.createElement("p");
    time.className = "notes-time";
    time.textContent = "Thời lượng dự kiến · " + meta.time;
    const list = document.createElement("ul");
    list.className = "speaker-list";
    meta.notes.forEach(note => {
      const item = document.createElement("li");
      item.textContent = note;
      list.append(item);
    });
    body.append(time, list);
  });
}

function sourceLink(href, label) {
  const link = document.createElement("a");
  link.href = href;
  link.textContent = label;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

function showSources() {
  const number = currentNumber();
  const meta = slidesMetadata[number];
  openOverlay("Nguồn trích dẫn · Slide " + number, body => {
    const primary = document.createElement("p");
    const locator = document.createElement("p");
    if (meta.paper) {
      const [title, path] = paper[meta.paper];
      primary.append(sourceLink(path + "#page=" + meta.page, title));
    }
    locator.textContent = meta.locator;
    const sources = document.createElement("ul");
    const reference = document.createElement("li");
    const google = document.createElement("li");
    reference.append(sourceLink("../../reference/Sequential_Recommendation_Nhom1_V2_Final_Preview.pdf#page=" + parseInt(meta.old, 10), "V2 Final · Slide " + meta.old));
    google.append(sourceLink(docRoot + "?tab=" + meta.doc, "Google Docs · Nội dung của nhóm"));
    sources.append(reference, google);
    body.append(primary, locator, sources);
    if (meta.assets) {
      const assets = document.createElement("ul");
      assets.className = "source-media";
      meta.assets.forEach(key => {
        const [paperKey, pageNumber, label] = originalAssets[key];
        const item = document.createElement("li");
        item.append(sourceLink(paper[paperKey][1] + "#page=" + pageNumber, label));
        assets.append(item);
      });
      body.append(assets);
    }
    if (meta.external) {
      const links = document.createElement("ul");
      meta.external.forEach(([label, url]) => {
        const line = document.createElement("li");
        line.append(sourceLink(url, label));
        links.append(line);
      });
      body.append(links);
    }
    if (!meta.media) return;
    const media = document.createElement("ul");
    media.className = "source-media";
    meta.media.forEach(key => {
      const credit = movieCredits[key];
      const item = document.createElement("li");
      item.append(sourceLink(credit.url, moviesById[key].title));
      if (credit.credit) item.append(" · " + credit.credit);
      media.append(item);
    });
    body.append(media);
  });
}

function showZoom(key) {
  const spec = figureSpecs[key];
  const selected = figureState[key] && spec.spots[figureState[key]];
  openOverlay(spec.title, body => {
    const image = $("img", $("#" + key + "-figure"));
    const svg = svgElement("svg", { class: "figure-zoom", role: "img", "aria-label": image.alt });
    const [x, y, width, height] = spec.bounds;
    svg.append(svgElement("image", { x, y, width, height, href: image.getAttribute("src") }));
    const controls = document.createElement("div");
    controls.className = "zoom-controls";
    const context = document.createElement("p");
    const toggle = document.createElement("button");
    toggle.className = "quiet";
    toggle.type = "button";
    let focused = Boolean(selected);
    function setView() {
      const bounds = focused ? selected.focus : spec.bounds;
      if (window.pilotMotion) window.pilotMotion.zoom(svg, bounds, spec.bounds);
      else svg.setAttribute("viewBox", bounds.join(" "));
      context.textContent = focused ? selected.label : "Toàn bộ figure của tác giả";
      toggle.textContent = focused ? "Xem toàn hình" : "Phóng vùng đã chọn";
    }
    toggle.hidden = !selected;
    toggle.addEventListener("click", () => { focused = !focused; setView(); });
    setView();
    controls.append(context, toggle);
    body.append(svg, controls);
  });
}

function showCramerDetail() {
  openOverlay("CRAMER · Chọn gate và điều chuẩn", body => {
    body.innerHTML = '<p>Controller tạo logits từ yêu cầu. Trong forward của huấn luyện, thêm nhiễu Gumbel rồi giữ đúng k phần tử lớn nhất. Straight-through estimator dùng phân phối mềm để truyền gradient.</p>' +
      '<div class="equation detail-equation"></div>' +
      '<p>Khi suy luận, Top-k chạy trực tiếp trên logits. Gate hàng và cột áp dụng lên các ma trận được chọn trong backbone đóng băng.</p>' +
      '<div class="equation detail-equation"></div>' +
      '<p>KL dùng posterior Bernoulli mean-field và prior Bernoulli. Các gate cứng vẫn phụ thuộc lẫn nhau qua ràng buộc k-hot, vì vậy hàm mục tiêu là một xấp xỉ lấy cảm hứng từ biến phân.</p>';
    const equations = $$(".equation", body);
    equations[0].dataset.tex = "\\widetilde z_i=z_i+g_i,\\quad g_i\\sim\\mathrm{Gumbel}(0,1),\\qquad m_i=\\mathbb I\\!\\left\\{i\\in\\operatorname{TopK}(\\widetilde z,k)\\right\\}";
    equations[1].dataset.tex = "M_{ij}^{(\\ell)}=r_i^{(\\ell)}c_j^{(\\ell)},\\qquad W_{\\mathrm{eff}}^{(\\ell)}=W^{(\\ell)}\\odot M^{(\\ell)}";
  });
}

async function toggleFullscreen() {
  if (document.fullscreenElement) await document.exitFullscreen();
  else await $("#stage").requestFullscreen();
}

$("#source-button").addEventListener("click", showSources);
$("#close-overlay").addEventListener("click", () => overlay.close());
$("#footer-overview").addEventListener("click", showOverview);
$("#overview").addEventListener("click", showOverview);
$("#notes").addEventListener("click", showNotes);
$("#reset").addEventListener("click", resetCurrentSlide);
$("#fullscreen").addEventListener("click", toggleFullscreen);
$("#prev").addEventListener("click", () => setSlide(adjacent(-1)));
$("#next").addEventListener("click", () => setSlide(adjacent(1)));
$$("[data-zoom]").forEach(button => button.addEventListener("click", () => showZoom(button.dataset.zoom)));
$('[data-detail="cramer"]').addEventListener("click", showCramerDetail);
window.addEventListener("hashchange", () => {
  const index = slideIndex(location.hash.slice(1));
  if (index !== -1) setSlide(index, false);
});

const nav = $("#deck-navigation");
let navigationTimeout;
function revealNavigation(event) {
  const rect = deck.getBoundingClientRect();
  if (event.clientY > rect.bottom - 85 * rect.height / 1080 && event.clientY <= rect.bottom) {
    nav.classList.add("is-visible");
    clearTimeout(navigationTimeout);
    navigationTimeout = setTimeout(() => nav.classList.remove("is-visible"), 2000);
  } else if (!nav.contains(event.target)) {
    nav.classList.remove("is-visible");
  }
}
$("#stage").addEventListener("pointermove", revealNavigation);
$("#stage").addEventListener("pointerdown", event => {
  if (event.pointerType === "touch") revealNavigation(event);
});
nav.addEventListener("pointerenter", () => clearTimeout(navigationTimeout));
nav.addEventListener("pointerleave", () => nav.classList.remove("is-visible"));

document.addEventListener("keydown", event => {
  if (overlay.open || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  const editing = event.target.closest("input, textarea, select, [contenteditable]");
  const control = event.target.closest("button, a");
  if (editing && !event.target.matches('input[type="range"]')) return;
  if (!editing && (["ArrowLeft", "ArrowRight"].includes(key) || (!control && key === " "))) {
    event.preventDefault();
    setSlide(adjacent(key === "ArrowLeft" ? -1 : 1));
    return;
  }
  const actions = { f: toggleFullscreen, n: showNotes, s: showSources, r: resetCurrentSlide, o: showOverview };
  if (actions[key] && !event.repeat) {
    event.preventDefault();
    actions[key]();
  }
});

function scaleCanvas() {
  const stage = $("#stage");
  const scale = Math.min(stage.clientWidth / 1920, stage.clientHeight / 1080);
  deck.style.setProperty("--deck-scale", scale);
}

window.addEventListener("resize", scaleCanvas);
document.addEventListener("fullscreenchange", scaleCanvas);
new ResizeObserver(scaleCanvas).observe($("#stage"));
$$("[data-tex]").forEach(node => typeset(node));
Object.values(resetSlide).forEach(reset => reset());
scaleCanvas();
setSlide(current, false);
