"use strict";

(() => {
  const number = "06";
  const input = $$("#sas-input .demo-item");
  const positive = $$("#sas-targets .demo-item");
  const negative = $$("#sas-negatives .demo-item");
  const ranking = $("#sas-rank");
  const candidates = $$(".demo-item", ranking);
  const stages = $$(".sas-flow span");
  const targets = $("#sas-target-lane");
  const negatives = $("#sas-negative-lane");
  const results = $("#sas-candidates-wrap");
  const samplePool = $("#sas-sample-pool");
  const trainEquation = $("#sas-train-equation");
  const inferEquation = $("#sas-infer-equation");
  const flow = $(".sas-flow");
  const reading = $(".sas-stage-reading");
  const architecture = $("#sas-architecture");
  const next = $("#sas-next-step");
  const advanceLabel = next.innerHTML;
  const attentionEquation = $("#sas-attention-equation");
  const figureParts = ["embedding", "attention", "attention", "prediction", "prediction"];
  next.addEventListener("click", () => {
    if (motion.slide(number).dataset.motionState === "done") resetCurrentSlide();
    else motion.nextStep();
  });
  input.forEach((node, i) => {
    const position = document.createElement("b");
    position.className = "sas-position";
    position.textContent = String(i + 1);
    node.append(position);
  });
  const seen = new Set([...input, ...positive].map(node => node.dataset.item));
  const poolTile = Object.fromEntries(movieCatalogue.filter(movie => !seen.has(movie.id)).map(movie => [movie.id, fullDeck.itemTile(movie.id)]));
  $(".demo-items", samplePool).append(...Object.values(poolTile));
  const titles = ["Mỗi phim có một vị trí", "Dịch chuỗi để lấy nhãn", "Học từ hai loại mẫu", "Chấm điểm từ phim cuối", "Xếp hạng theo điểm"];
  const descriptions = [
    "Đọc bốn phim từ trái sang phải, theo thứ tự đã xem.",
    "Ở mỗi cột, phim được xem ngay sau phim đầu vào là mẫu dương.",
    "Ghép mỗi mẫu dương với một phim lấy ngoài lịch sử làm mẫu âm.",
    "Khi suy luận, trạng thái ở vị trí cuối đã tổng hợp lịch sử xem.",
    "Gợi ý K phim có điểm cao nhất. Ví dụ này dùng K = 5.",
  ];
  const embeddings = { titanic: [.10, .30], rises: [.90, .70], infinity: [.65, .55], hollywood: [.35, .35], endgame: [.39, .51] };
  const scores = Object.fromEntries(Object.entries(embeddings).map(([id, e]) => [id, .8 * e[0] + .6 * e[1]]));
  const labels = candidates.map(node => {
    const label = document.createElement("span");
    label.className = "sas-score";
    node.append(label);
    return label;
  });
  const score = node => scores[node.dataset.item];

  let currentStage;
  function show(stage, animateChange = true) {
    stages.forEach((node, i) => {
      node.classList.toggle("active", i === stage);
      if (i === stage) node.setAttribute("aria-current", "step");
      else node.removeAttribute("aria-current");
    });
    $("#sas-stage-title").textContent = titles[stage];
    $("#sas-stage-text").textContent = descriptions[stage];
    targets.hidden = stage < 1 || stage > 2;
    negatives.hidden = stage !== 2;
    results.hidden = stage < 3;
    architecture.hidden = stage === 2;
    samplePool.hidden = stage !== 2;
    attentionEquation.hidden = stage !== 1;
    selectSas(figureParts[stage]);
    trainEquation.hidden = stage !== 2;
    inferEquation.hidden = stage < 3;
    flow.dataset.phase = stage < 3 ? "train" : "infer";
    $("#sas-input-state").hidden = stage > 0;
    Object.values(poolTile).forEach(node => node.classList.remove("is-selected"));
    input.at(-1).classList.toggle("is-selected", stage >= 3);
    $("#sas-rank-heading").textContent = stage < 4 ? "Điểm của 5 phim ứng viên" : "Top‑5 phim gợi ý";
    typeset($("#sas-score-hint"), stage >= 3 ? "F_t^{(b)}=[0{,}8;\\ 0{,}6]" : "");
    candidates.forEach((node, i) => {
      if (stage < 3) {
        delete node.dataset.score;
        labels[i].textContent = "";
        return;
      }
      node.dataset.score = score(node).toFixed(2);
      labels[i].textContent = (stage === 4 ? "#" + ([...ranking.children].indexOf(node) + 1) + "  ·  " : "") + node.dataset.score.replace(".", ",");
    });
    if (animateChange && currentStage !== stage) animate(reading, [{ opacity: .5 }, { opacity: 1 }], 250);
    currentStage = stage;
  }

  function reset() {
    candidates.forEach(node => ranking.append(node));
    next.innerHTML = advanceLabel;
    show(0, false);
  }

  motion.register(number, {
    select: selectSas,
    run(paused) {
      let copies = [], start = [], end = [], flip, traces;
      motion.start(number, [
        fullMotion.clip(number, "Đọc chuỗi phim theo thứ tự", 650, () => input.slice(0, -1).map((node, i) =>
          fullMotion.connect(fullMotion.center(node, .9, .45), fullMotion.center(input[i + 1], .1, .45), 25)), () => show(0)),
        motion.step(650, "Dịch phim kế tiếp sang hàng positive", t => {
          copies.forEach((copy, i) => {
            const p = motion.glide(motion.phase(t, i * .085, .69 + i * .085));
            copy.setAttribute("transform", "translate(" + motion.mix(start[i][0], end[i][0], p) + " " + motion.mix(start[i][1], end[i][1], p) + ")");
            copy.style.opacity = String(1 - motion.phase(p, .73, 1));
            positive[i].style.opacity = String(p);
          });
        }, () => {
          show(1);
          end = positive.map(node => fullMotion.center($(".demo-photo", node)));
          start = end.map(([x, y], i) => input[i + 1] ? fullMotion.center($(".demo-photo", input[i + 1])) : [x + 70, y - 30]);
          copies = positive.map(node => fullMotion.picture(number, node.dataset.item, [72, 108]));
        }, () => { copies.forEach(node => node.remove()); positive.forEach(node => { node.style.opacity = ""; }); }),
        motion.step(810, "Mỗi vị trí lấy mẫu một phim negative", t => negative.forEach((node, i) => {
          const p = motion.glide(motion.phase(t, .095 * i, .71 + .095 * i));
          copies[i].setAttribute("transform", "translate(" + motion.mix(start[i][0], end[i][0], p) + " " + motion.mix(start[i][1], end[i][1], p) + ")");
          copies[i].style.opacity = String(1 - motion.phase(p, .7, 1));
          node.style.opacity = String(p);
        }), () => {
          show(2);
          const picks = negative.map(node => poolTile[node.dataset.item]);
          start = picks.map(node => fullMotion.center($(".demo-photo", node)));
          end = negative.map(node => fullMotion.center($(".demo-photo", node)));
          copies = negative.map(node => fullMotion.picture(number, node.dataset.item, [64, 96]));
          picks.forEach(node => node.classList.add("is-selected"));
        }, () => fullMotion.clearStandard(number, negative)),
        motion.step(900, "Tích vô hướng giữa state cuối và từng ứng viên", t => {
          if (t < .24) {
            targets.style.opacity = negatives.style.opacity = String(1 - motion.ease(t / .24));
            return;
          }
          if (!traces.length) {
            show(3);
            targets.style.opacity = negatives.style.opacity = "";
            const origin = fullMotion.center(input.at(-1), .5, .92);
            traces = candidates.map(node => motion.trace(motion.layer(number),
              fullMotion.connect(origin, fullMotion.center(node, .5, .05))));
          }
          results.style.opacity = String(motion.ease(motion.phase(t, .24, .53)));
          traces.forEach(trace => trace.paint(motion.ease(motion.phase(t, .38, 1))));
        }, () => { traces = []; }, () => {
          results.style.opacity = "";
          traces.forEach(trace => trace.drop());
        }),
        motion.step(580, "Sắp xếp 5 ứng viên theo điểm", t => flip(motion.glide(t)), () => {
          const positions = motion.positions(candidates);
          [...candidates].sort((a, b) => score(b) - score(a)).forEach(node => ranking.append(node));
          show(4);
          flip = motion.flip(candidates, positions);
        }, () => fullMotion.clearStandard(number, candidates)),
      ], { paused, complete: () => { next.textContent = "Chạy lại"; },
        cancel: () => fullMotion.clearStandard(number, [targets, negatives, results, ...positive, ...negative, ...candidates]) });
    },
  });
  fullDeck.onReset(number, reset);
  reset();
})();

(() => {
  const number = "07";
  const items = $("#cloze-items");
  const tiles = $$(".demo-item", items);
  const truth = $("#cloze-truth");
  const figure = $("#bert-figure");
  const diagramOverlay = $(".figure-overlay", figure);
  const diagramFocus = {
    train: [[374, 169, 474, 228]],
    infer: [[755, 583, 87, 32], [751, 445, 96, 118], [751, 87, 96, 55]],
  };
  const end = document.createElement("span");
  end.className = "end-mask";
  end.textContent = "[MASK]";
  items.append(end);
  tiles.forEach(tile => {
    const label = document.createElement("span");
    label.className = "cloze-token";
    label.textContent = "[MASK]";
    tile.append(label);
  });

  let hasMask = 1;
  const output = $("#cloze-probs");
  function probabilities(mode, index) {
    const ids = mode === "train" ? [tiles[index].dataset.item, "titanic", "rises"] : ["rises", "titanic", "fight"];
    const labels = ids.map(id => moviesById[id].short);
    const amounts = mode === "train" ? [.58, .26, .16] : [.55, .27, .18];
    output.replaceChildren(...labels.map((label, i) => {
      const span = document.createElement("span");
      span.style.setProperty("--probability", (amounts[i] * 100) + "%");
      span.textContent = label + " " + (amounts[i] * 100).toFixed(0) + "%";
      return span;
    }));
    $("#cloze-loss-demo").textContent = mode === "train" ? "−log(0,58) ≈ " + (-Math.log(amounts[0])).toFixed(3).replace(".", ",") + " tại vị trí mask." : "Ở inference, lấy điểm tại mask cuối để xếp hạng.";
  }
  function view(mode, index, substitute = true) {
    setPressed("cloze-mode", mode);
    hasMask = index;
    const inferred = mode === "infer";
    figure.dataset.focus = mode;
    diagramOverlay.replaceChildren(...diagramFocus[mode].map(rect => svgRect(rect, { class: "cloze-focus", rx: 5 })));
    items.classList.toggle("infer-state", inferred);
    end.hidden = !inferred;
    tiles.forEach((tile, i) => {
      tile.classList.toggle("masked", !inferred && substitute && i === index);
      tile.setAttribute("aria-pressed", String(!inferred && substitute && i === index));
    });
    truth.textContent = inferred ? "Item kế tiếp nằm ngoài observed history." : substitute ? moviesById[tiles[index].dataset.item].short : " ";
    probabilities(mode, index);
  }
  view("train", 1);

  function mask(index) {
    let copy, start, dest, tile;
    return motion.step(875, "Chuyển item được chọn sang ground truth", t => {
      const p = motion.ease(t);
      copy.setAttribute("transform", "translate(" + motion.mix(start[0], dest[0], p) + " " + motion.mix(start[1], dest[1], p) + ") scale(" + motion.mix(1, .45, p) + ")");
      copy.style.opacity = String(1 - motion.phase(p, .72, 1));
      tile.style.setProperty("--mask-morph", motion.phase(t, .25, .77));
      if (t > .45) tile.classList.add("masked");
    }, () => {
      view("train", index, false);
      tile = tiles[index];
      start = fullMotion.center($(".demo-photo", tile));
      dest = fullMotion.center($(".cloze-ground"), .26, .46);
      copy = fullMotion.picture(number, tile.dataset.item, [90, 81]);
    }, () => { copy.remove(); tile.style.removeProperty("--mask-morph"); view("train", index); });
  }
  function contextualize(index, inference) {
    const focus = () => inference ? end : tiles[index];
    return fullMotion.clip(number, inference ? "Lịch sử dự đoán tại [MASK] cuối" : "Ngữ cảnh 2 phía đi vào vị trí bị che", 970,
      () => tiles.flatMap((node, i) => !inference && i === index ? [] : [
        fullMotion.connect(fullMotion.center(node, .5, .03), fullMotion.center(focus(), .5, .03), 52 + i * 7),
      ]));
  }
  function appendMask(index) {
    return motion.step(610, "Nối một [MASK] mới sau observed history", t => {
      const p = motion.glide(t);
      fullMotion.translate(end, 107 * (1 - p), 9 * (1 - p));
      end.style.opacity = p;
    }, () => view("infer", index));
  }
  function distribution(index) {
    let pulse;
    return motion.step(740, "Softmax trên catalogue và loss tại vị trí mask", t => {
      pulse.paint(motion.ease(t));
      $$("span", output).forEach((node, i) => {
        const p = motion.glide(motion.phase(t, .32 + .1 * i, .73 + .1 * i));
        fullMotion.translate(node, 24 * (1 - p), 0);
        node.style.opacity = p;
      });
    }, () => {
      pulse = motion.trace(motion.layer(number), fullMotion.connect(fullMotion.center(tiles[index], .5, .78),
        fullMotion.center($("#cloze-distribution h3"), .36, .04), 24), 6);
    }, () => { pulse.drop(); fullMotion.clearStandard(number, $$("span", output)); });
  }
  function cleanup() {
    fullMotion.clearStandard(number, [end, ...$$("span", output)]);
    tiles.forEach(tile => tile.style.removeProperty("--mask-morph"));
  }
  function play(steps, paused) {
    motion.start(number, steps, { paused, complete: cleanup, cancel: cleanup });
  }
  tiles.forEach((node, i) => node.addEventListener("click", () => play([mask(i), contextualize(i, false), distribution(i)])));
  $$("[data-cloze-mode]").forEach(button => button.addEventListener("click", () => {
    const index = hasMask;
    play(button.dataset.clozeMode === "train" ? [mask(index), contextualize(index, false), distribution(index)]
      : [appendMask(index), contextualize(index, true)]);
  }));
  motion.register(number, { run: paused => play([mask(1), contextualize(1, false), distribution(1), appendMask(1), contextualize(1, true)], paused) });
  fullDeck.onReset(number, () => view("train", 1));
})();

(() => {
  const number = "08";
  const rows = $$(".attention-comparison tbody tr");
  const focus = row => rows.forEach(item => item.classList.toggle("is-current", item === row));
  motion.register(number, {
    run: paused => motion.start(number, rows.map(row =>
      motion.step(320, row.cells[0].textContent, null, () => focus(row))), { paused }),
  });
  fullDeck.onReset(number, () => focus(null));
})();

(() => {
  const number = "10";
  const codes = $("#semantic-codes");
  const pieces = $$(".semantic-code > *", codes);
  function view(mode) {
    codes.dataset.mode = mode;
    $("#semantic-note").hidden = mode !== "semantic";
    setPressed("id-mode", mode);
  }
  function run(paused) {
    const clean = () => fullMotion.clearStandard(number, pieces);
    motion.start(number, [
      motion.step(600, "Semantic ID của hai phim", null, () => view("semantic")),
      fullMotion.clip(number, "Hai mã chia sẻ prefix 5", 680, () => [
        fullMotion.connect(...$$(".semantic-code b", codes).map(node => fullMotion.center(node)), -65),
      ]),
    ], { paused, complete: clean, cancel: clean, finalLabel: "Prefix chung · 5" });
  }
  $$("[data-id-mode]").forEach(button => button.addEventListener("click", () => {
    motion.stop();
    view(button.dataset.idMode);
  }));
  motion.register(number, {
    run,
    checkpoint() {
      const mode = codes.dataset.mode;
      return () => view(mode);
    },
  });
  fullDeck.onReset(number, () => view("atomic"));
  view("atomic");
})();
