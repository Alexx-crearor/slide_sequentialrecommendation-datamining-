"use strict";

(() => {
  const number = "22";
  const list = $("#metric-items"), rankInput = $("#rank-slider"), cutoffInput = $("#cut-slider");
  const nodes = $$(".demo-item", list), target = nodes.find(node => node.dataset.item === "titanic");
  const ranks = new Map();
  nodes.forEach(node => {
    const marker = document.createElement("span");
    marker.className = "metric-rank-label";
    node.prepend(marker);
    ranks.set(node, marker);
  });
  target.classList.add("ground-truth");
  target.setAttribute("aria-label", "Thẻ nhớ · ground truth · kéo để đổi hạng");
  let rank = 3, cutoff = 5, grip = null, suppressUntil = 0;

  function order(position) {
    const items = nodes.filter(node => node !== target);
    items.splice(position - 1, 0, target);
    return items;
  }

  function update(position = rank) {
    const active = position <= cutoff ? 1 : 0;
    const ndcg = active / Math.log2(position + 1);
    rankInput.value = position;
    cutoffInput.value = cutoff;
    $("#rank-out").value = position;
    $("#cut-out").value = cutoff;
    $("#metric-hr").value = active;
    $("#metric-recall").value = active;
    $("#metric-ndcg").value = Number(ndcg.toFixed(4)).toString().replace(".", ",");
    $("#metric-rr").value = !active ? "0" : position === 1 ? "1" : "1/" + position;
    $("#metric-rr").dataset.value = active / position;
    $("#metric-ndcg").dataset.value = ndcg;
    $("#metric-cutoff").style.setProperty("--boundary", cutoff * 20 + "%");
    order(position).forEach((node, i) => {
      ranks.get(node).textContent = String(i + 1);
      node.classList.toggle("out-of-cutoff", i >= cutoff);
    });
  }

  function clear() {
    nodes.forEach(node => { node.style.transform = ""; node.classList.remove("rank-dragged", "rank-neighbor"); });
    motion.clear(number);
  }
  function arrange(position, boxes) {
    const previous = boxes || motion.positions(nodes);
    clear();
    rank = position;
    order(position).forEach(node => list.append(node));
    return motion.flip(nodes, previous);
  }
  function step(position, k, label, boxes) {
    let flip, origin;
    return motion.step(625, label, t => {
      const p = motion.glide(t);
      flip(p);
      update(Math.round(motion.mix(origin, position, p)));
    }, () => {
      origin = boxes ? Number(rankInput.value) : rank;
      cutoff = k;
      flip = arrange(position, boxes);
    });
  }
  function move(position, boxes) {
    motion.start(number, [step(position, cutoff, "Tính lại metric tại hạng " + position, boxes)], { cancel: clear });
  }
  rankInput.addEventListener("input", () => move(Number(rankInput.value)));
  cutoffInput.addEventListener("input", () => { motion.stop(); cutoff = Number(cutoffInput.value); update(); });
  nodes.forEach(node => node.addEventListener("click", () => {
    if (performance.now() >= suppressUntil) move(Array.from(list.children).indexOf(node) + 1);
  }));

  function release() {
    if (!grip) return;
    const id = grip.id;
    grip = null;
    if (list.hasPointerCapture(id)) list.releasePointerCapture(id);
  }
  target.addEventListener("pointerdown", event => {
    if (event.button !== 0 || !event.isPrimary) return;
    motion.stop();
    clear();
    const items = Array.from(list.children);
    grip = { id: event.pointerId, origin: [event.clientX, event.clientY], items,
      boxes: motion.positions(items), moved: false, destination: rank };
  });
  window.addEventListener("pointermove", event => {
    if (!grip || event.pointerId !== grip.id) return;
    const ratio = motion.scale();
    const dx = (event.clientX - grip.origin[0]) / ratio;
    const dy = (event.clientY - grip.origin[1]) / ratio;
    if (!grip.moved && Math.hypot(dx, dy) < 10) return;
    if (!grip.moved) {
      list.setPointerCapture(event.pointerId);
      target.classList.add("rank-dragged");
      nodes.filter(node => node !== target).forEach(node => node.classList.add("rank-neighbor"));
      grip.moved = true;
    }
    event.preventDefault();
    const slots = grip.items.map(node => grip.boxes.get(node));
    const targetBox = grip.boxes.get(target);
    const center = targetBox.x + targetBox.w / 2 + dx;
    const closest = slots.reduce((best, slot, i) => Math.abs(slot.x + slot.w / 2 - center) <
      Math.abs(slots[best].x + slots[best].w / 2 - center) ? i : best, 0);
    grip.destination = closest + 1;
    fullMotion.translate(target, dx, dy);
    order(grip.destination).forEach((node, i) => {
      if (node !== target) fullMotion.translate(node, slots[i].x - grip.boxes.get(node).x, 0);
    });
    update(grip.destination);
  }, { passive: false });
  function drop(event, cancelled) {
    if (!grip || event.pointerId !== grip.id) return;
    const { moved, destination } = grip;
    const positions = moved && motion.positions(nodes);
    release();
    if (!moved) return;
    suppressUntil = performance.now() + 300;
    move(cancelled ? rank : destination, positions);
  }
  window.addEventListener("pointerup", event => drop(event, false));
  window.addEventListener("pointercancel", event => drop(event, true));
  list.addEventListener("lostpointercapture", event => drop(event, true));

  function run(paused) {
    motion.start(number, [
      step(5, 5, "Target ở hạng 5 · HR và Recall vẫn bằng 1"),
      motion.step(380, "NDCG và RR đã giảm ở hạng 5"),
      step(1, 5, "Đưa target lên hạng 1 · NDCG và RR tăng"),
      motion.step(450, "Cùng một hit, chất lượng thứ hạng khác nhau"),
      step(3, 2, "Cutoff 2 · target ngoài Top-K"),
    ], { paused, cancel: clear, finalLabel: "Ngoài Top-K, các metric truncated bằng 0" });
  }
  motion.register(number, { run });
  fullDeck.onReset(number, () => {
    release();
    clear();
    rank = 3; cutoff = 5;
    nodes.forEach(node => list.append(node));
    update();
  });
  update();
})();

(() => {
  const number = "23";
  const split = $$("#split-cases > span");
  const pool = $("#protocol-candidates");
  const nodes = $$(".demo-item", pool);
  const retained = new Set(["begins", "dark", "titanic"]);

  function view(mode) {
    setPressed("ranking-mode", mode);
    nodes.forEach(node => { node.hidden = mode === "sample" && !retained.has(node.dataset.item); });
    $("#protocol-reading").textContent = mode === "sample" ? "Mẫu minh họa giữ target thật cùng 2 mẫu âm đã chọn." : "Ví dụ dùng toàn bộ catalogue ứng viên.";
  }
  function sampling(next) {
    let flip, exiting;
    return [
      motion.step(490, "Xác định tập ứng viên trong ví dụ", t => exiting.forEach((node, i) => {
        const p = motion.phase(t, .08 * i, .82 + .08 * i);
        fullMotion.translate(node, (next === "sample" ? 28 : -25) * p, 14 * p);
        node.style.opacity = 1 - p;
      }), () => {
        view("full");
        exiting = next === "sample" ? nodes.filter(node => !retained.has(node.dataset.item)) : [];
      }),
      motion.step(530, next === "sample" ? "Giữ target và tập negative được lấy mẫu" : "Xếp trên toàn bộ tập ứng viên",
        t => flip(motion.glide(t)), () => {
          const before = motion.positions(nodes);
          fullMotion.clearStandard(number, nodes);
          view(next);
          flip = motion.flip(nodes.filter(node => !node.hidden), before);
        }),
    ];
  }
  function splitStep() {
    return motion.step(950, "Chia lịch sử theo thứ tự thời gian", t => split.forEach((node, i) => {
      const p = motion.glide(motion.phase(t, i * .145, .41 + i * .145));
      fullMotion.translate(node, 30 * (1 - p), 14 * (1 - p));
      node.style.opacity = p;
      node.classList.toggle("split-ready", p > .5);
    }));
  }
  const clean = () => fullMotion.clearStandard(number, [...nodes, ...split]);
  $$("[data-ranking-mode]").forEach(button => button.addEventListener("click", () =>
    motion.start(number, sampling(button.dataset.rankingMode), { complete: clean, cancel: clean })));
  motion.register(number, { run: paused => motion.start(number, [splitStep(), ...sampling("sample")], { paused, complete: clean, cancel: clean }) });
  fullDeck.onReset(number, () => { view("full"); split.forEach(node => node.classList.remove("split-ready")); });

  $("[data-beauty]").addEventListener("click", () => openOverlay("Beauty qua các evaluation protocol", body => {
    const list = document.createElement("ul");
    [
      "SASRec và BERT4Rec đánh giá Beauty với 100 negatives mỗi positive, nhưng quy tắc lấy negative khác nhau.",
      "TIGER dùng Amazon Product Reviews 1996–2014, các chuỗi theo timestamp và leave-one-out. Retrieval trả về item từ Semantic ID.",
      "FENRec dùng full ranking, nên tập ứng viên không bị thu hẹp như sampled ranking.",
      "CRAMER dùng nguồn Amazon Reviews khác và request-aware evaluation. Báo cáo preprocess, split, candidate set và request cùng với metric.",
    ].forEach(text => { const li = document.createElement("li"); li.textContent = text; list.append(li); });
    body.append(list);
  }));
})();

(() => {
  const number = "24";
  const descriptions = {
    sas: [["sequence", "learning"], "sas4", "SASRec cải thiện biểu diễn theo thứ tự. Ablation cho thấy shared embeddings có ích ở các cấu hình được báo cáo."],
    bert: [["sequence", "learning"], "bert3", "BERT4Rec học ngữ cảnh 2 phía bằng Cloze và suy luận tại mask cuối."],
    tiger: [["representation", "inference"], "tigT2", "TIGER đổi cả định danh item lẫn cơ chế truy hồi. RQ-VAE ID giúp trong ablation tokenizer."],
    fen: [["learning"], "fenT3", "FENRec bổ sung nhãn mềm và negative khó để cải thiện tín hiệu học trên dữ liệu thưa."],
    cramer: [["inference"], "cram2", "CRAMER điều khiển một backbone cố định. Drop ratio phù hợp phụ thuộc dataset và cấu hình."],
  };
  const reading = $("#model-reading"), evidence = $("#model-evidence");
  function focus(key) {
    const [stages, asset, text] = descriptions[key] ?? [[], "", "Chọn tên mô hình để xác định điểm can thiệp và mở bằng chứng liên quan."];
    $$("[data-model-row]").forEach(node => node.classList.toggle("active-model", node.dataset.modelRow === key));
    $$("#research-pipeline > span").forEach(node => node.classList.toggle("active-stage", stages.includes(node.dataset.stage)));
    reading.textContent = text;
    evidence.hidden = !asset;
    evidence.dataset.openAsset = asset;
    return stages;
  }
  function linkStage(key) {
    let selected;
    return fullMotion.clip(number, key.toUpperCase() + " · Điểm can thiệp", 680, () => selected.map(name =>
      fullMotion.connect(fullMotion.center($('[data-model="' + key + '"]'), .9, .46),
        fullMotion.center($('[data-stage="' + name + '"]'), .5, .95), 52)), () => { selected = focus(key); });
  }
  $$("[data-model]").forEach(button => button.addEventListener("click", () =>
    motion.start(number, [linkStage(button.dataset.model)], { cancel: () => motion.clear(number) })));
  motion.register(number, { run: paused => motion.start(number, Object.keys(descriptions).map(linkStage), { paused, cancel: () => motion.clear(number) }) });
  fullDeck.onReset(number, () => focus(""));
})();

(() => {
  const number = "25";
  const outline = {
    sequence: [0, "Ở chuỗi rất dài, đo tác động của chiều dài cửa sổ lên NDCG, bộ nhớ và latency trên cùng split."],
    semantic: [0, "Ablate text-only so với text và ảnh, rồi đo Recall trên item cold-start và tỷ lệ mã ngoài catalogue."],
    learning: [1, "Thay từng tín hiệu học và phân tầng theo độ dài lịch sử để đo tác động lên nhóm dữ liệu thưa."],
    control: [2, "Thay từng chế độ điều khiển và đo độ bám yêu cầu, NDCG, latency và peak VRAM."],
  };
  const text = $(".gaps-layout .research-copy h2:nth-of-type(2) + p");
  const initial = text.textContent;
  const blocks = $$(".proposal-flow > span");
  function focus(key) {
    const [index, narration] = outline[key] ?? [-1, initial];
    text.textContent = narration;
    $$("[data-gap]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.gap === key)));
    blocks.forEach((node, i) => node.classList.toggle("active-stage", index === i));
    return index;
  }
  function line(key) {
    let index;
    return fullMotion.clip(number, "Nối khoảng trống với thiết kế kiểm chứng", 650, () => [
      fullMotion.connect(fullMotion.center($('[data-gap="' + key + '"]'), .98, .5), fullMotion.center(blocks[index], .09, .45), 30),
    ], () => { index = focus(key); });
  }
  $$("[data-gap]").forEach(button => button.addEventListener("click", () =>
    motion.start(number, [line(button.dataset.gap)], { cancel: () => motion.clear(number) })));
  motion.register(number, { run: paused => motion.start(number, Object.keys(outline).map(line), { paused, cancel: () => motion.clear(number) }) });
  fullDeck.onReset(number, () => focus(""));
})();
