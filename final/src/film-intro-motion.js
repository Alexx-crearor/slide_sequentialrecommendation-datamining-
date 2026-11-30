(() => {
  const number = "01";
  const posters = $$(".cover-sequence .demo-item");
  motion.register(number, {
    run(paused) {
      motion.start(number, [motion.step(980, "Một chuỗi phim dẫn đến phim tiếp theo", t => {
        posters.forEach((tile, i) => {
          const p = motion.glide(motion.phase(t, i * .14, .43 + i * .14));
          fullMotion.translate(tile, 26 * (1 - p), 0);
          tile.style.opacity = p;
        });
      })], { paused, cancel: () => fullMotion.clearStandard(number, posters), complete: () => fullMotion.clearStandard(number, posters) });
    },
  });
})();

(() => {
  const number = "03";
  const sections = ["history", "candidates", "next"].map(name => $("#film-problem-" + name));

  function render() {
    const history = movieDemo.history();
    const ranked = rankMovies(history);
    const groups = [history, movieCatalogue.map(movie => movie.id), ranked];
    sections.forEach((section, i) => {
      const list = $(".problem-posters", section);
      list.replaceChildren(...groups[i].map((id, j) => {
        const tile = fullDeck.itemTile(id);
        if (i === 1) tile.setAttribute("aria-label", moviesById[id].title);
        if (i === 2) {
          const rank = document.createElement("b");
          rank.className = "problem-rank";
          rank.textContent = String(j + 1);
          tile.append(rank);
        }
        if (i === 0) {
          const subscript = j === history.length - 1 && j > 0 ? "t" : String(j + 1);
          const label = document.createElement("span");
          label.className = "film-variable";
          typeset(label, "i_{" + subscript + "}");
          tile.append(label);
        }
        return tile;
      }));
      section.classList.remove("active-variable");
    });
    if (!history.length) {
      const empty = document.createElement("span");
      empty.className = "empty-history-math";
      typeset(empty, "S_u=()");
      $(".problem-posters", sections[0]).append(empty);
    }
  }

  fullDeck.onArrive(number, render);
  fullDeck.onReset(number, render);
  motion.register(number, {
    run(paused) {
      motion.start(number, [
        motion.step(380, "Lịch sử giữ thứ tự các phim đã xem", null, () => focus(0)),
        fullMotion.clip(number, "Chấm trên tập ứng viên", 570, () => [
          fullMotion.connect(fullMotion.center(sections[0], .98, .36), fullMotion.center(sections[1], .04, .36), 24),
        ], () => focus(1)),
        fullMotion.clip(number, "Lấy Top-K, phim đầu tiên là dự đoán next-item", 570, () => [
          fullMotion.connect(fullMotion.center(sections[1], .98, .36), fullMotion.center(sections[2], .04, .36), 24),
        ], () => focus(2)),
      ], { paused, cancel: () => motion.clear(number) });
    },
  });
  function focus(index) {
    sections.forEach((section, i) => section.classList.toggle("active-variable", i === index));
  }
  render();
})();

(() => {
  const number = "04";
  const rows = $$("[data-rq-row]");
  function focus(index) {
    rows.forEach((row, i) => row.classList.toggle("active-rq", i === index));
  }
  motion.register(number, {
    run(paused) {
      const stages = rows.map((row, i) => motion.step(420, row.cells[0].firstChild.textContent, null, () => focus(i)));
      motion.start(number, stages, { paused });
    },
  });
  fullDeck.onReset(number, () => focus(-1));
})();

(() => {
  const number = "05";
  const tiles = $$("#attention-items button");
  const subscripts = "₁₂₃₄";
  tiles.forEach((tile, index) => {
    const refs = document.createElement("span");
    refs.className = "attention-ids";
    refs.textContent = ["Q", "K", "V"].map(letter => letter + subscripts[index]).join(" · ");
    tile.append(refs);
  });
  const Q = [[1.40, -.20], [-.60, 1.50], [.25, 1.40], [1.60, -.34]];
  const K = [[1.50, -1.10], [-.35, 1.65], [.10, 1.10], [1.70, -.58]];
  const V = [[1.35, .20], [.20, 1.20], [.38, 1.42], [1.25, .38]];
  const inner = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
  const raw = Q.map(query => K.map(key => inner(query, key)));
  const scaled = raw.map(row => row.map(value => value / Math.sqrt(2)));
  const matrix = document.createElement("table");
  matrix.className = "attention-dot-table";
  const header = matrix.createTHead().insertRow();
  ["Q / K", "K₁", "K₂", "K₃", "K₄"].forEach(text => {
    const th = document.createElement("th");
    th.textContent = text;
    header.append(th);
  });
  const body = matrix.createTBody();
  const cells = Q.map((_, i) => {
    const row = body.insertRow();
    const label = document.createElement("th");
    label.textContent = "Q" + subscripts[i];
    row.append(label);
    return K.map((_, j) => {
      const cell = row.insertCell();
      cell.dataset.row = i;
      cell.dataset.column = j;
      const bubble = document.createElement("span");
      bubble.className = "attention-bubble";
      bubble.setAttribute("aria-hidden", "true");
      const value = document.createElement("span");
      value.className = "attention-number";
      cell.append(bubble, value);
      return { cell, bubble, value };
    });
  });
  $("#attention-grid").append(matrix);
  let query = 2, mode = "causal", shown = 0;
  const names = ["Q, K và V", "Tích vô hướng", "Chia tỉ lệ", "Áp dụng mask", "Softmax theo hàng", "Nhân trọng số với V", "Cộng thành vector đầu ra"];
  const matrixTitles = ["Query × Key", "Điểm liên quan", "Điểm đã chia tỉ lệ", "Điểm sau mask", "Trọng số attention", "Trọng số attention", "Trọng số attention"];
  const activeRoles = ["qkv", "qk", "qk", "qk", "qk", "v", "v"];
  const display = value => Number.isFinite(value) ? value.toFixed(2).replace(".", ",").replace("-", "−") : "−∞";

  function weights() {
    const masked = scaled.map((row, i) => row.map((value, j) => mode === "causal" && j > i ? -Infinity : value));
    const softmax = masked.map(row => {
      const max = Math.max(...row);
      const exponentials = row.map(value => Math.exp(value - max));
      const sum = exponentials.reduce((a, b) => a + b, 0);
      return exponentials.map(value => value / sum);
    });
    return { masked, softmax };
  }

  function bubbleSize(value, step) {
    if (!Number.isFinite(value) || (step >= 4 && value === 0)) return 0;
    if (step >= 4) return 66 * Math.sqrt(value);
    const range = Math.max(0, Math.min(1, (value + 2.4) / 5.25));
    return 6 + 62 * range;
  }

  const valueTiles = V.map((_, j) => {
    const value = document.createElement("div");
    value.className = "attention-value";
    const name = document.createElement("b");
    name.textContent = "V" + subscripts[j] + " · " + moviesById[tiles[j].dataset.item].short;
    const contribution = document.createElement("span");
    contribution.className = "attention-contribution";
    contribution.setAttribute("aria-hidden", "true");
    contribution.append(document.createElement("i"));
    value.append(name, contribution);
    $("#attention-values").append(value);
    return value;
  });

  function draw(stage, animate = false) {
    shown = stage;
    const { masked, softmax } = weights();
    setPressed("attention-mode", mode);
    tiles.forEach((tile, i) => tile.setAttribute("aria-pressed", String(i === query)));
    $("#attention-stage").textContent = stage ? stage + ". " + names[stage] : names[stage];
    $("#attention-matrix-title").textContent = matrixTitles[stage];
    $$("[data-attention-role]").forEach(node => node.classList.toggle("active", activeRoles[stage].includes(node.dataset.attentionRole)));
    const picked = moviesById[tiles[query].dataset.item].short;
    const explanations = [
      "Chọn 1 phim để xem cách Query của phim đó đọc các Key và Value.",
      "So Query của " + picked + " với các Key để tìm phim liên quan.",
      "Ổn định độ lớn của điểm trước khi đưa vào softmax.",
      mode === "causal" ? "Các phim đứng sau Query bị chặn." : "Các phim ở cả 2 phía đều được dùng.",
      "Đổi điểm thành trọng số. Mỗi hàng có tổng bằng 1.",
      "Trọng số càng cao, Value của phim đó đóng góp càng nhiều.",
      "Cộng các phần đóng góp để tạo biểu diễn mới cho " + picked + ".",
    ];
    $("#attention-reading").textContent = explanations[stage];
    const values = stage < 2 ? raw : stage === 2 ? scaled : stage === 3 ? masked : softmax;
    cells.forEach((row, i) => row.forEach((actor, j) => {
      const value = values[i][j];
      actor.cell.dataset.value = stage === 0 ? "" : value;
      actor.cell.classList.toggle("attention-query-row", i === query);
      actor.cell.classList.toggle("attention-blocked", value === -Infinity);
      actor.cell.classList.toggle("attention-negative", value < 0 && Number.isFinite(value));
      actor.value.textContent = stage === 0 ? "·" : display(value);
      const before = parseFloat(actor.bubble.style.width) || 0;
      const size = stage === 0 ? 8 : bubbleSize(value, stage);
      actor.bubble.style.width = size + "px";
      actor.bubble.style.height = size + "px";
      actor.bubble.getAnimations().forEach(anim => anim.cancel());
      if (animate && !reducedMotion.matches && before !== size && size > 0) {
        actor.bubble.animate([{ transform: "scale(" + (before / size) + ")" }, { transform: "scale(1)" }],
          { duration: 330, easing: "ease-out" });
      }
    }));

    const weightsOfQuery = softmax[query];
    const notation = [
      "Q_i\\quad K_j\\quad V_j",
      "D=QK^{\\mathsf T}",
      "L=\\frac{D}{\\sqrt{d_k}}",
      mode === "causal" ? "L'=L+M,\\qquad M_{ij}=\\begin{cases}0 & j\\le i\\\\ -\\infty & j>i\\end{cases}" : "L'=L+M,\\qquad M=0",
      "A=\\operatorname{softmax}_{\\text{hàng}}(L')",
      "C_{ij}=A_{ij}\\,V_j",
      "Z_i=\\sum_j C_{ij}=\\sum_j A_{ij}V_j",
    ];
    typeset($("#attention-work"), notation[stage]);
    const contributions = $("#attention-values");
    contributions.hidden = stage < 5;
    contributions.dataset.sum = String(weightsOfQuery.reduce((a, b) => a + b, 0));
    contributions.dataset.output = JSON.stringify(V[0].map((_, dim) => V.reduce((sum, value, j) => sum + weightsOfQuery[j] * value[dim], 0)));
    valueTiles.forEach((tile, j) => {
      tile.style.setProperty("--contribution", weightsOfQuery[j] * 100 + "%");
      tile.classList.toggle("blocked-value", weightsOfQuery[j] === 0);
    });

  }

  function run(paused) {
    const stages = [1, 2, 3, 4, 5, 6].map(stage =>
      motion.step(425, names[stage], null, () => draw(stage, true)));
    motion.start(number, stages, { paused });
  }

  tiles.forEach((tile, i) => tile.addEventListener("click", () => {
    query = i;
    draw(shown, true);
  }));
  $$("[data-attention-mode]").forEach(button => button.addEventListener("click", () => {
    mode = button.dataset.attentionMode;
    draw(shown, true);
  }));
  motion.register(number, {
    run,
    checkpoint() {
      const film = query, attention = mode, stage = shown;
      return () => { query = film; mode = attention; draw(stage); };
    },
  });
  fullDeck.onReset(number, () => { query = 2; mode = "causal"; draw(0); });
  draw(0);
})();
