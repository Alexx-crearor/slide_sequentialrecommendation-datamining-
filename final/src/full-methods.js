"use strict";

(() => {
  const number = "12";
  const svg = $("#beam-tree");
  const lookup = $("#beam-lookup");
  const history = $("#beam-encoder");
  const decoder = $("#beam-decoder");
  const beamWidth = 2;
  const conditionals = {
    "": [[5, .65], [9, .35]], "5": [[25, .60], [23, .40]], "9": [[21, .70], [41, .30]],
    "5,25": [[55, .70], [78, .30]], "5,23": [[42, .72], [55, .28]],
  };
  const root = { score: 1, path: [], kept: true, x: 40, y: 165 };
  const levels = [[root]];
  const xs = [40, 207, 415, 646];
  for (let depth = 1; depth <= 3; depth++) {
    const candidates = levels.at(-1).filter(node => node.kept).flatMap(parent =>
      (conditionals[parent.path.join(",")] || []).map(([token, probability]) => ({
        parent, token, probability, score: parent.score * probability, path: [...parent.path, token],
      })));
    const keep = candidates.slice().sort((a, b) => b.score - a.score).slice(0, beamWidth);
    candidates.forEach((node, i) => {
      node.x = xs[depth];
      node.y = candidates.length === 2 ? 92 + i * 146 : 43 + i * 80;
      node.kept = keep.includes(node);
    });
    levels.push(candidates);
  }
  const winners = levels.at(-1).filter(node => node.kept).sort((a, b) => b.score - a.score);
  const [end] = winners;
  lookup.dataset.score = end.score.toFixed(3);
  const branch = node => {
    const x = node.parent.x + (node.parent.path.length > 1 ? 49 : 29);
    const to = node.x - (node.path.length > 1 ? 58 : 21);
    const mid = (x + to) / 2;
    return "M" + x + " " + node.parent.y + " C" + mid + " " + node.parent.y + " " + mid + " " + node.y + " " + to + " " + node.y;
  };
  const wave = levels.map((nodes, depth) => {
    const group = svgElement("g", { class: "beam-level", "data-depth": depth });
    nodes.forEach(node => {
      const discarded = !node.kept;
      const rank = winners.indexOf(node) + 1;
      if (node.parent) group.append(svgElement("path", { d: branch(node), class: "beam-edge" + (discarded ? " beam-pruned" : "") }));
      const title = svgElement("text", { x: node.x, y: node.y - (depth ? 3 : 0), "text-anchor": "middle", class: discarded ? "beam-pruned" : rank ? "beam-winner" : "" });
      title.textContent = depth ? node.path.join("-") : "BOS";
      if (rank) title.setAttribute("data-beam-rank", rank);
      node.title = title;
      group.append(title);
      if (depth) {
        const score = svgElement("text", { x: node.x, y: node.y + 22, "text-anchor": "middle", class: "beam-score" + (discarded ? " beam-pruned" : "") });
        score.textContent = node.score.toFixed(3);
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
      $$(".beam-pruned", wave[depth]).forEach(node => { node.style.opacity = String(motion.mix(1, .84, motion.phase(t, .70, 1))); });
    }, () => {
      wave[depth].style.opacity = 0;
      actors = levels[depth].map(node => motion.trace(svg, branch(node), 4.6, node.kept ? "#007e89" : "#78949b"));
    }, () => actors.forEach(actor => actor.drop()));
  }

  function clean() {
    fullMotion.clearStandard(number, [...wave, history, decoder, lookup, zoomAnchor]);
    $$(".motion-trail, .motion-dot", svg).forEach(node => node.remove());
    $$(".beam-pruned", svg).forEach(node => { node.style.opacity = ""; });
  }

  function run(paused) {
    let lookupToken, from, to;
    motion.start(number, [
      motion.step(520, "Mã hóa User_5 cùng Semantic ID của 2 phim đã xem", null, () => {
        wave.slice(1).forEach(group => { group.style.opacity = ".05"; });
        decoder.style.opacity = ".25";
        lookup.style.opacity = ".18";
      }),
      fullMotion.clip(number, "Encoder truyền ngữ cảnh vào Transformer decoder", 570, () => [
        fullMotion.connect(fullMotion.center(history, .98, .5), fullMotion.center(decoder, .03, .24)),
      ], () => { decoder.style.opacity = "1"; }),
      beamStep(1), beamStep(2), beamStep(3),
      motion.step(630, "Mã thắng đi đến item lookup", t => {
        const p = motion.ease(t);
        lookupToken.setAttribute("transform", "translate(" + motion.mix(from[0], to[0], p) + " " +
          (motion.mix(from[1], to[1], p) - 45 * Math.sin(Math.PI * p)) + ")");
      }, () => {
        from = fullMotion.center(end.title);
        to = fullMotion.center($("span[data-tex]", lookup));
        lookupToken = svgElement("text", { "text-anchor": "middle", "dominant-baseline": "central", class: "lookup-token" });
        lookupToken.textContent = "(" + end.path.join(", ") + ")";
        motion.layer(number).append(lookupToken);
      }, () => lookupToken.remove()),
      motion.step(460, "Tra mã (5, 25, 55) ra Interstellar", t => {
        lookup.style.opacity = String(motion.mix(.18, 1, motion.ease(t)));
        fullMotion.translate(zoomAnchor, 38 * (1 - t), 0);
      }),
    ], { paused, complete: clean, cancel: clean, finalLabel: "Beam width 2 · điểm mã thắng 0.273" });
  }
  motion.register(number, { run });
  fullDeck.onReset(number, clean);
})();

(() => {
  const number = "14";
  const items = $$("[data-fen-branch]");
  const paths = {
    prefix: ["M320 99V138", "M363 164H430"],
    rec: ["M744 67H771", "M842 109V131H895V166"],
    cl: ["M503 217H614", "M697 165H714V208H770", "M801 254V301H895V264"],
  };
  function focus(mode) {
    items.forEach(node => {
      const active = node.dataset.fenBranch === mode;
      node.classList.toggle("active-explanation", active);
      $("button", node).setAttribute("aria-pressed", String(active));
    });
  }
  const captions = {
    prefix: "Prefix đi vào encoder",
    rec: "Tương tác kế tiếp tạo nhãn mềm và recommendation loss",
    cl: "Biểu diễn được normalize, mix rồi dùng trong contrastive loss",
  };
  function stage(mode) {
    return motion.pathStage(number, "framework", mode === "prefix" ? 615 : 930, captions[mode], paths[mode], () => focus(mode));
  }
  function run(paused) {
    motion.start(number, ["prefix", "rec", "cl"].map(stage), {
      paused, cancel: () => { focus(""); motion.clear(number); },
      complete: () => focus(""), finalLabel: "Hai nhánh bổ sung tín hiệu huấn luyện",
    });
  }
  $$("[data-branch]").forEach(button => button.addEventListener("click", () => {
    motion.stop();
    focus(button.dataset.branch);
  }));
  motion.register(number, {
    run,
    checkpoint() {
      const mode = items.find(node => node.classList.contains("active-explanation"))?.dataset.fenBranch;
      return () => focus(mode);
    },
  });
  fullDeck.onReset(number, () => focus(""));
})();

(() => {
  const number = "16";
  const panel = motion.slide(number);
  const views = $$("[data-fen-stage]", panel);
  let stage;

  function render(next, play = true) {
    stage = next;
    setPressed("fen-step", String(Math.max(stage, 0)));
    const selected = views[Math.max(stage, 0)];
    views.forEach(view => { view.hidden = view !== selected; });
    if (!play || reducedMotion.matches) return;
    selected.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
    animate(selected, [{ opacity: .45, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], 300);

    if (stage === 0) {
      $$(".fen-encode-flow .fen-role", selected).forEach((node, i) =>
        node.animate([{ opacity: 0, transform: "translateX(-18px)" }, { opacity: 1, transform: "none" }],
          { duration: 420, delay: i * 120 + 140, fill: "backwards", easing: "ease-out" }));
    } else if (stage === 1) {
      $(".fen-mix-flow .fen-hard", selected).animate([
        { opacity: 0, transform: "translateX(-28px)" }, { opacity: 1, transform: "none" },
      ], { duration: 450, delay: 120, fill: "backwards", easing: "ease-out" });
      $(".fen-sim-track .fen-hard", selected).animate([
        { left: "12%", opacity: 0 }, { left: "12%", opacity: 1, offset: .2 }, { left: "58%", opacity: 1 },
      ], { duration: 760, delay: 330, fill: "backwards", easing: "ease-out" });
    } else if (stage === 2) {
      [[".fen-positive", 58], [".fen-hard", -58]].forEach(([selector, x]) =>
        $(selector, selected).animate([{ transform: "translateX(" + x + "px)", opacity: .5 }, { transform: "none", opacity: 1 }],
          { duration: 520, delay: 160, fill: "backwards", easing: "ease-out" }));
    }
  }

  $$("[data-fen-step]", panel).forEach(button => button.addEventListener("click", () => render(Number(button.dataset.fenStep))));
  motion.setStepper(number, () => {
    if (stage < views.length - 1) render(stage + 1);
  }, () => {
    const previous = stage;
    return stage === views.length - 1 ? null : () => render(previous, false);
  });
  fullDeck.onReset(number, () => render(-1, false));
  render(-1, false);
})();

(() => {
  const number = "17";
  const panel = motion.slide(number);
  const datasets = ["Sports", "Beauty", "Toys", "Yelp"];
  const views = $$("[data-fen-result-view]", panel);
  const make = (tag, content, className) => {
    const node = document.createElement(tag);
    node.textContent = content;
    if (className) node.className = className;
    return node;
  };
  const findMetric = rows => rows.find(row => row[0] === "NDCG@10");

  function showTable(key, headers, rows) {
    const table = make("table", "", "academic fen-results-table");
    const highlighted = key === "benchmark" ? 2 : 1;
    table.createCaption().textContent = "NDCG@10";
    const head = table.createTHead().insertRow();
    headers.forEach((label, i) => {
      const cell = make("th", label, i === highlighted ? "fen-result-highlight" : "");
      cell.scope = "col";
      head.append(cell);
    });
    const body = table.createTBody();
    rows.forEach(row => {
      const tr = body.insertRow();
      row.forEach((value, i) => {
        const cell = make(i === 0 ? "th" : "td", "", i === highlighted ? "fen-result-highlight" : "");
        if (i === 0) cell.scope = "row";
        if (Array.isArray(value)) cell.append(make("b", value[0]), " ", make("span", value[1], "fen-baseline-score"));
        else cell.textContent = value;
        if (key === "benchmark" && i === 3) cell.classList.add("fen-result-gain");
        tr.append(cell);
      });
    });
    $('[data-fen-table="' + key + '"]', panel).append(table);
  }

  const benchmark = evidenceTables.fenT1;
  showTable("benchmark", ["Dataset", "Baseline tốt nhất", "FENRec", "Mức cải thiện"], datasets.map(dataset => {
    const [, ...scores] = findMetric(benchmark.datasets[dataset]);
    const baseline = scores.slice(0, -2).map(Number);
    const best = baseline.indexOf(Math.max(...baseline));
    const [fen, gain] = scores.slice(-2);
    return [dataset, [benchmark.columns[best + 1], scores[best]], fen, "+" + gain];
  }));

  const ablation = evidenceTables.fenT3;
  const ndcgColumn = ablation.columns.indexOf("NDCG@10");
  showTable("ablation", ["Dataset", "FENRec đầy đủ", "FENRec-S", "FENRec-N"],
    datasets.map(dataset => {
      const [full, noSoft, noHard] = ablation.datasets[dataset].map(row => row[ndcgColumn]);
      return [dataset, full, noSoft, noHard];
    }));

  const [, cl, clFen, clGain, duo, duoFen, duoGain] = findMetric(evidenceTables.fenT2.datasets.Toys);
  [["CL4SRec", cl, clFen, clGain], ["DuoRec", duo, duoFen, duoGain]].forEach(([method, before, after, gain]) => {
    const card = make("article", "", "fen-compatibility-card");
    const values = make("div", "", "fen-compatibility-values");
    [["Mô hình gốc", before], ["Tích hợp FENRec", after]].forEach(([name, score], index) => {
      if (index) values.append(make("span", "→", "fen-compatibility-arrow"));
      const cell = make("div", "", index ? "fen-result-highlight" : "");
      cell.append(make("span", name), make("strong", score));
      values.append(cell);
    });
    card.append(make("h3", method), values, make("strong", "+" + gain, "fen-compatibility-gain"));
    $("[data-fen-compatibility]", panel).append(card);
  });

  let view;
  function show(index, play = true) {
    view = index;
    setPressed("fen-result", String(view));
    views.forEach((node, i) => { node.hidden = i !== view; });
    if (play) animate(views[view], [{ opacity: .6 }, { opacity: 1 }], 220);
  }

  $$("[data-fen-result]", panel).forEach(button => button.addEventListener("click", () => show(Number(button.dataset.fenResult))));
  motion.setStepper(number, () => show((view + 1) % views.length), () => {
    const previous = view;
    return () => show(previous, false);
  });
  fullDeck.onReset(number, () => show(0, false));
  show(0, false);
})();

(() => {
  const number = "19";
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
  motion.register(number, {
    run,
    select(part) { motion.stop(); select(part); },
    checkpoint() {
      const part = figureState.controller;
      return () => select(part);
    },
  });
  fullDeck.onReset(number, () => select(null));
})();
