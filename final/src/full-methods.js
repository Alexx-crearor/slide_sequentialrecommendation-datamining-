"use strict";

(() => {
  const number = "13";
  const svg = $("#beam-tree");
  const lookup = $("#beam-lookup");
  const history = $$("#beam-history > span").slice(0, 2);
  const beamWidth = 2;
  const conditionals = {
    "": [[12, .65], [9, .35]], "12": [[41, .60], [23, .40]], "9": [[21, .70], [41, .30]],
    "12,41": [[55, .70], [78, .30]], "12,23": [[55, .55], [42, .45]],
  };
  const root = { score: 1, path: [], kept: true, x: 36, y: 85 };
  const levels = [[root]];
  const xs = [36, 155, 345, 553];
  for (let depth = 1; depth <= 3; depth++) {
    const candidates = levels.at(-1).filter(node => node.kept).flatMap(parent =>
      (conditionals[parent.path.join(",")] || []).map(([token, probability]) => ({
        parent, token, probability, score: parent.score * probability, path: [...parent.path, token],
      })));
    const keep = candidates.slice().sort((a, b) => b.score - a.score).slice(0, beamWidth);
    candidates.forEach((node, i) => {
      node.x = xs[depth];
      node.y = candidates.length === 2 ? 48 + i * 73 : 22 + i * 39;
      node.kept = keep.includes(node);
    });
    levels.push(candidates);
  }
  const end = levels.at(-1).find(node => node.kept);
  lookup.dataset.score = end.score.toFixed(3);
  const branch = node => "M" + (node.parent.x + 27) + " " + node.parent.y + " C" + (node.parent.x + 79) + " " +
    node.parent.y + " " + (node.x - 71) + " " + node.y + " " + (node.x - 52) + " " + node.y;
  const wave = levels.map((nodes, depth) => {
    const group = svgElement("g", { class: "beam-level", "data-depth": depth });
    nodes.forEach(node => {
      const discarded = !node.kept;
      if (node.parent) group.append(svgElement("path", { d: branch(node), class: "beam-edge" + (discarded ? " beam-pruned" : "") }));
      const title = svgElement("text", { x: node.x, y: node.y - (depth ? 3 : 0), "text-anchor": "middle", class: discarded ? "beam-pruned" : "" });
      title.textContent = depth ? node.path.join("·") : "BOS";
      node.title = title;
      group.append(title);
      if (depth) {
        const score = svgElement("text", { x: node.x, y: node.y + 14, "text-anchor": "middle", class: "beam-score" + (discarded ? " beam-pruned" : "") });
        score.textContent = node.score.toFixed(3).replace(".", ",");
        const detail = svgElement("title");
        detail.textContent = node.parent.score.toFixed(3) + " × " + node.probability + " = " + node.score.toFixed(3);
        score.append(detail);
        group.append(score);
      }
    });
    svg.append(group);
    return group;
  });
  const zoomAnchor = $("#beam-lookup img");

  function beamStep(depth) {
    let actors;
    const titles = ["", "Decoder sinh token đầu tiên", "Giữ 2 prefix có tích xác suất lớn nhất", "Mở rộng 2 beam và loại nhánh còn lại"];
    return motion.step(860, titles[depth], t => {
      actors.forEach((actor, i) => actor.paint(motion.ease(motion.phase(t, i * .085, .70 + i * .085))));
      wave[depth].style.opacity = String(motion.phase(t, .30, .69));
      $$(".beam-pruned", wave[depth]).forEach(node => { node.style.opacity = String(motion.mix(1, .39, motion.phase(t, .70, 1))); });
    }, () => {
      wave[depth].style.opacity = 0;
      actors = levels[depth].map(node => motion.trace(svg, branch(node), 4.6, node.kept ? "#007e89" : "#78949b"));
    }, () => actors.forEach(actor => actor.drop()));
  }

  function clean() {
    fullMotion.clearStandard(number, [...wave, ...history, lookup, zoomAnchor]);
    $$(".motion-trail, .motion-dot", svg).forEach(node => node.remove());
    $$(".beam-pruned", svg).forEach(node => { node.style.opacity = ""; });
  }

  function run(paused) {
    let lookupToken, from, to;
    motion.start(number, [
      motion.step(730, "Mã hóa 2 phim lịch sử vào encoder", t => {
        history.forEach((node, i) => {
          const p = motion.ease(motion.phase(t, i * .2, .66 + i * .2));
          fullMotion.translate(node, 112 * p, -8 * p);
          node.style.opacity = String(1 - .68 * p);
        });
      }, () => {
        wave.slice(1).forEach(group => { group.style.opacity = ".05"; });
        lookup.style.opacity = ".18";
      }, () => fullMotion.clearStandard(number, history)),
      motion.pathStage(number, "retrieval", 570, "Encoder truyền ngữ cảnh vào decoder",
        ["M755 399H812Q822 399 824 399"]),
      beamStep(1), beamStep(2), beamStep(3),
      motion.step(630, "Mã thắng đi đến item lookup", t => {
        const p = motion.ease(t);
        lookupToken.setAttribute("transform", "translate(" + motion.mix(from[0], to[0], p) + " " +
          (motion.mix(from[1], to[1], p) - 45 * Math.sin(Math.PI * p)) + ")");
      }, () => {
        from = fullMotion.center(end.title);
        to = fullMotion.center($("span", lookup));
        lookupToken = svgElement("text", { "text-anchor": "middle", "dominant-baseline": "central", class: "lookup-token" });
        lookupToken.textContent = "(" + end.path.join(", ") + ")";
        motion.layer(number).append(lookupToken);
      }, () => lookupToken.remove()),
      motion.step(460, "Trả về The Dark Knight Rises theo mã (12, 41, 55)", t => {
        lookup.style.opacity = String(motion.mix(.18, 1, motion.ease(t)));
        fullMotion.translate(zoomAnchor, 38 * (1 - t), 0);
      }),
    ], { paused, complete: clean, cancel: clean, finalLabel: "Beam width 2 · điểm mã thắng 0,273" });
  }
  motion.register(number, { run });
  fullDeck.onReset(number, clean);
})();

(() => {
  const number = "15";
  const items = $$("[data-fen-branch]");
  const paths = {
    prefix: ["M304 304V412", "M346 486H408"],
    rec: ["M714 184H742", "M809 339V392H858V488"],
    cl: ["M481 646H594", "M693 609H744", "M787 740V803H861V790"],
  };
  function focus(mode) {
    items.forEach(node => node.classList.toggle("active-explanation", node.dataset.fenBranch === mode));
  }
  const captions = {
    prefix: "Prefix đi vào encoder",
    rec: "Tương tác kế tiếp tạo nhãn mềm và recommendation loss",
    cl: "Biểu diễn được normalize, mix rồi dùng trong contrastive loss",
  };
  function stage(mode) {
    return motion.pathStage(number, "framework", mode === "prefix" ? 615 : 930, captions[mode], paths[mode], () => focus(mode));
  }
  function run(paused, modes = ["prefix", "rec", "cl"]) {
    motion.start(number, modes.map(stage), {
      paused, cancel: () => { focus(""); motion.clear(number); },
      complete: () => focus(""), finalLabel: "Hai nhánh bổ sung tín hiệu huấn luyện",
    });
  }
  $$("[data-branch]").forEach(button => button.addEventListener("click", () => run(false, [button.dataset.branch])));
  motion.register(number, { run });
  fullDeck.onReset(number, () => focus(""));
})();

(() => {
  const number = "17";
  const slider = $("#mix-slider");
  const svg = $("#negative-plane");
  const anchor = [1.45, .62];
  const positive = [1.08, 1.15];
  const negative = [-.55, 1.05];
  const other = [-1.23, -.42];
  const base = [254, 299], factor = 143;
  const norm = a => Math.hypot(...a);
  const normalize = a => { const length = norm(a); return a.map(value => value / length); };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const point = ([x, y]) => [base[0] + x * factor, base[1] - y * factor];
  const record = (color, label, offset, dash = false) => {
    const edge = svgElement("line", { x1: base[0], y1: base[1], stroke: color, "stroke-width": 4, "stroke-dasharray": dash ? "10 5" : "none" });
    const tip = svgElement("circle", { r: 7, fill: color, stroke: "white", "stroke-width": 2 });
    const text = svgElement("text", { fill: color, class: "vector-label" });
    text.textContent = label;
    svg.append(edge, tip, text);
    return { edge, tip, text, offset };
  };
  svg.append(
    svgElement("path", { d: "M35 299H646M254 52V371", class: "vector-axes" }),
    svgElement("path", { d: "M640 294l6 5-6 5M249 57l5-6 5 6", class: "vector-axes" }),
  );
  const original = record("#617985", "Negative n", [-118, -9]);
  const sample = record("#8da4ac", "Negative khác", [-38, 29], true);
  const view = record("#397b88", "Positive view", [12, -8], true);
  const h = record("#10364a", "Anchor", [13, 20]);
  const synthesis = record("#007e89", "Hard negative", [12, 22]);
  const arc = svgElement("path", { class: "mix-orbit", fill: "none" });
  svg.insertBefore(arc, synthesis.edge);

  function paintNode(actor, vector) {
    const [x, y] = point(vector);
    actor.edge.setAttribute("x2", x);
    actor.edge.setAttribute("y2", y);
    actor.tip.setAttribute("cx", x);
    actor.tip.setAttribute("cy", y);
    actor.text.setAttribute("x", x + actor.offset[0]);
    actor.text.setAttribute("y", y + actor.offset[1]);
  }

  const a = normalize(anchor), n = normalize(negative);
  function mixture(lambda) {
    return normalize(a.map((value, i) => lambda * value + (1 - lambda) * n[i])).map(value => value * norm(negative));
  }
  function render(lambda) {
    const mixed = mixture(lambda);
    slider.value = lambda;
    $("#mix-value").value = lambda.toFixed(2).replace(".", ",");
    paintNode(synthesis, mixed);
    const prefix = Array.from({ length: 25 }, (_, i) => point(mixture(lambda * i / 24)));
    arc.setAttribute("d", prefix.map(([x, y], i) => (i ? "L" : "M") + x + " " + y).join(" "));
    $("#negative-scores").textContent = dot(anchor, negative).toFixed(2).replace(".", ",") + " → " + dot(anchor, mixed).toFixed(2).replace(".", ",");
    svg.dataset.norm = norm(mixed);
    svg.dataset.dot = dot(anchor, mixed);
  }
  [[original, negative], [sample, other], [view, positive], [h, anchor]].forEach(([actor, v]) => paintNode(actor, v));
  render(.45);
  slider.addEventListener("input", () => { motion.stop(); render(Number(slider.value)); });
  function run(paused) {
    motion.start(number, [
      motion.step(480, "Chọn một negative trong batch", null, () => render(0)),
      motion.step(1380, "Trộn vector chuẩn hóa, khôi phục norm", t => render(motion.ease(t) * .78)),
      fullMotion.clip(number, "Đưa negative tổng hợp vào contrastive objective", 760, () => {
        const basis = motion.rect(svg), [x, y] = point(mixture(.78));
        return [fullMotion.connect([basis.x + basis.w * x / 690, basis.y + basis.h * y / 400],
          fullMotion.center($(".negative-layout > div:first-child .equation:last-of-type"), .96, .53), 50)];
      }),
    ], { paused, cancel: () => motion.clear(number), finalLabel: "Hard negative gần anchor hơn trong ví dụ" });
  }
  motion.register(number, { run });
  fullDeck.onReset(number, () => render(.45));
})();

(() => {
  const number = "20";
  const panels = $$("[data-controller-step]");
  function select(part) {
    drawFigure("controller", part);
    panels.forEach(node => {
      const same = node.dataset.controllerStep === part;
      node.classList.toggle("active-explanation", same);
      $("button", node).setAttribute("aria-pressed", String(same));
    });
  }
  function stage(part, label, duration, paths) {
    return motion.pathStage(number, "controller", duration, label, paths, () => select(part));
  }
  function run(paused) {
    motion.start(number, [
      stage("encode", "Mã hóa yêu cầu bằng request encoder", 725, ["M46 650V602", "M81 494H105", "M126 494H150"]),
      stage("mask", "Projection tạo logits và chọn vector gate", 915, ["M237 494H262", "M283 494H374", "M394 494H470V311H496", "M394 494H470V765H496"]),
      stage("edit", "Áp dụng mask lên trọng số hiệu dụng", 880, ["M612 379H679", "M612 770H679", "M864 483V540", "M918 650H937"]),
    ], { paused, cancel: () => motion.clear(number), finalLabel: "Backbone cho điểm theo yêu cầu" });
  }
  $$("[data-controller]").forEach(button => button.addEventListener("click", () => {
    motion.stop();
    select(button.dataset.controller);
  }));
  motion.register(number, { run, select(part) { motion.stop(); select(part); } });
  fullDeck.onReset(number, () => select(null));
})();
