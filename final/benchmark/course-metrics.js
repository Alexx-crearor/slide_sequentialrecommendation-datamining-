"use strict";

(() => {
  const number = "22";
  const board = $("#course-rankings");
  const cutoffInput = $("#course-cutoff");
  const inspector = $("#course-metric-inspector");
  const steps = $("#course-metric-steps");
  const examples = $("#course-metric-examples");
  const graph = $("#course-discount");
  const defaults = [
    ["titanic", ["godfather", "endgame", "titanic", "odyssey", "inception"]],
    ["dark", ["dark", "begins", "rises", "infinity", "fight"]],
    ["hollywood", ["odyssey", "inception", "titanic", "godfather2", "hollywood"]],
  ];
  const frac = (a, b) => "\\frac{" + a + "}{" + b + "}";
  const format = value => Number(value.toFixed(3)).toString();
  const rankOf = user => user.order.indexOf(user.film) + 1;
  let selected = "ndcg", cutoff = Number(cutoffInput.value);
  let grip, suppressUntil = 0;

  const users = defaults.map((_, i) => {
    const label = "ABC"[i];
    const row = course.el("article", "", "course-ranking");
    const controls = course.el("div", "", "course-ranking-controls");
    const heading = course.el("strong", "Người " + label, "course-ranked-user");
    const picker = course.el("label", "", "course-target-picker");
    const thumb = document.createElement("img");
    thumb.alt = "";
    const field = course.el("span", "", "course-target-field");
    const choose = document.createElement("select");
    choose.setAttribute("aria-label", "Phim cần tìm của người " + label);
    movieCatalogue.forEach(movie => choose.add(new Option(movie.title, movie.id)));
    field.append(course.el("span", "Phim cần tìm"), choose);
    picker.append(thumb, field);
    const rr = course.el("output", "", "course-user-rr");
    controls.append(heading, picker, rr);
    const list = course.el("div", "", "demo-items ranked-demo course-ranked-films");
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", "Danh sách gợi ý của người " + label);
    row.append(controls, list);
    board.append(row);
    const user = { label, row, list, thumb, choose, rr, tiles: new Map() };
    choose.addEventListener("change", () => selectFilm(user, choose.value));
    list.addEventListener("click", event => {
      const tile = event.target.closest(".demo-item");
      if (tile && performance.now() >= suppressUntil) move(user, user.order.indexOf(tile.dataset.item) + 1);
    });
    list.addEventListener("pointerdown", event => beginDrag(user, event));
    list.addEventListener("lostpointercapture", event => endDrag(event, true));
    return user;
  });

  function tileFor(user, id) {
    if (!user.tiles.has(id)) {
      const tile = fullDeck.itemTile(id, { select:"metrics" });
      tile.prepend(course.el("span", "", "metric-rank-label"));
      user.tiles.set(id, tile);
    }
    return user.tiles.get(id);
  }
  function renderRow(user) {
    const rank = rankOf(user);
    user.choose.value = user.film;
    if (user.thumb.dataset.film !== user.film) {
      user.thumb.dataset.film = user.film;
      user.thumb.src = mediaPath(user.film);
    }
    user.list.style.gridTemplateColumns = user.order.map(id => id === user.film ? "minmax(0,1.27fr)" : "minmax(0,1fr)").join(" ");
    const cards = user.order.map((id, i) => {
      const tile = tileFor(user, id);
      const target = id === user.film;
      tile.classList.toggle("ground-truth", target);
      tile.classList.toggle("out-of-cutoff", i >= cutoff);
      $(".metric-rank-label", tile).textContent = target ? "Hạng " + rank : String(i + 1);
      tile.setAttribute("aria-label", moviesById[id].title + ", hạng " + (i + 1) +
        (target ? ", phim cần tìm" : ", bấm để đưa phim cần tìm vào vị trí này"));
      return tile;
    });
    if (cards.some((tile, i) => user.list.children[i] !== tile)) user.list.replaceChildren(...cards);
    user.rr.value = "RR@" + cutoff + " = " + (rank > cutoff ? "0" : rank === 1 ? "1" : "1/" + rank);
  }

  const x = rank => 58 + (rank - 1) * 119, y = value => 104 - value * 80;
  [0, 0.5, 1].forEach(value => {
    course.lineSVG(graph, 48, y(value), 550, y(value), { class:"course-gridline" });
    course.textSVG(graph, 38, y(value) + 6, String(value), "course-svg-small", "end");
  });
  const dots = Array.from({ length:5 }, (_, i) => {
    course.textSVG(graph, x(i + 1), 133, String(i + 1), "course-svg-small", "middle");
    return svgElement("circle", { cx:x(i + 1), r:6, class:"course-discount-dot" });
  });
  const curve = svgElement("polyline", { fill:"none", stroke:"#37939a", "stroke-width":3 });
  const pointer = svgElement("circle", { r:11, stroke:"#fff", "stroke-width":3 });
  graph.append(curve, ...dots, pointer);
  course.textSVG(graph, 296, 157, "Hạng", "course-svg-small", "middle");

  function render() {
    const first = users[0], rank = rankOf(first), film = moviesById[first.film].short;
    const hit = Number(rank <= cutoff), value = hit / Math.log2(rank + 1);
    const reciprocal = users.map(user => {
      const r = rankOf(user);
      return { value:r <= cutoff ? 1/r : 0, tex:r > cutoff ? "0" : r === 1 ? "1" : frac(1,r) };
    });
    const mrr = reciprocal.reduce((sum, rr) => sum + rr.value, 0) / users.length;
    const compared = rank + (hit ? "\\le" : ">") + cutoff;
    const approximate = n => Number(format(n)) === n ? "=" : "\\approx";
    const dcg = hit ? frac(1,"\\log_2(" + rank + "+1)") + approximate(value) + format(value) : "0";
    const rrTex = reciprocal.map(rr => rr.tex);
    const definitions = {
      hr: ["Hit Rate · Có tìm thấy phim?", "Mỗi người dùng nhận 1 điểm nếu phim cần tìm nằm trong Top-K. HR là trung bình các điểm này.", [
        ["So hạng của " + film + " với K", "r=" + rank + ",\\quad K=" + cutoff],
        [film + (hit ? " nằm trong Top-K" : " nằm ngoài Top-K"), "\\mathbf{1}[" + compared + "]=" + hit],
        ["Điểm của người dùng này", "\\mathrm{Hit}@" + cutoff + "=" + hit],
      ]],
      recall: ["Recall · Tìm được bao nhiêu?", "Recall đo phần phim đúng được tìm thấy trong Top-K. Phim đúng của lượt này là " + film + ".", [
        ["Tập phim đúng G có 1 phim", "G=\\{i^\\star\\},\\quad |G|=1"],
        [hit ? "Tìm được 1 phim trong G" : "Tìm được 0 phim trong G", "|G\\cap\\mathrm{Top}" + cutoff + "|=" + hit],
        ["Số phim đúng tìm được chia số phim đúng", "\\mathrm{Recall}@" + cutoff + "=" + frac(hit,1) + "=" + hit],
      ]],
      ndcg: ["NDCG · Phim đúng đứng cao đến đâu?", "Phim đúng xếp càng cao thì càng nhiều điểm. Chuẩn hóa theo cách xếp tốt nhất để điểm nằm trong [0, 1].", [
        [hit ? "DCG chiết giảm theo hạng của " + film : film + " ngoài Top-K nên DCG bằng 0", "\\mathrm{DCG}@" + cutoff + "=" + dcg],
        ["Hạng 1 là lý tưởng khi chỉ có 1 phim đúng", "\\mathrm{IDCG}@" + cutoff + "=" + frac(1,"\\log_2(1+1)") + "=1"],
        ["Chuẩn hóa theo mức lý tưởng", "\\mathrm{NDCG}@" + cutoff + "=" + frac(approximate(value) === "=" ? format(value) : "\\mathrm{DCG}@" + cutoff,1) + approximate(value) + format(value)],
      ]],
      rr: ["RR và MRR · Phim đúng đầu tiên ở đâu?", "Mỗi người chọn phim cần tìm riêng. RR lấy nghịch đảo hạng trong Top-K, hoặc bằng 0 khi phim nằm ngoài Top-K.", [
        ["Tính RR của mỗi người từ hạng trong danh sách tương ứng", "\\mathrm{RR}_u@" + cutoff + "=" + frac("\\mathbf{1}[r_u\\le " + cutoff + "]","r_u")],
        ["Thay hạng của cả 3 người", users.map((user,i) => "\\mathrm{RR}_" + user.label + "=" + rrTex[i]).join(",\\quad")],
        ["Lấy trung bình RR, kể cả lượt bằng 0", "\\mathrm{MRR}@" + cutoff + "=" + frac(rrTex.join("+"),users.length) + approximate(mrr) + format(mrr)],
      ]],
    };
    const [title, meaning, rows] = definitions[selected];
    board.dataset.mode = selected === "rr" ? "rr" : "single";
    $("#course-rank-title").textContent = selected === "rr" ? "Gợi ý cho 3 người" : "Danh sách gợi ý";
    users.forEach((user,i) => {
      user.row.hidden = selected !== "rr" && i > 0;
      renderRow(user);
    });
    $("#metric-hr").value = hit;
    $("#metric-recall").value = hit;
    $("#metric-ndcg").value = format(value);
    $("#metric-mrr").value = format(mrr);
    $("#course-metric-title").textContent = title;
    $("#course-metric-meaning").textContent = meaning;
    steps.replaceChildren(...rows.map(([label, tex]) => {
      const row = course.el("li");
      const math = course.el("span", "", "course-metric-math");
      typeset(math, tex);
      row.append(course.el("span", label), math);
      return row;
    }));
    examples.hidden = selected === "ndcg";
    examples.classList.toggle("mrr-contributions", selected === "rr");
    if (selected === "rr") {
      const heading = course.el("h3", "Đóng góp vào MRR");
      const group = course.el("div", "", "mrr-contribution-bars");
      group.append(...reciprocal.map((rr,i) => {
        const entry = course.el("div", "", "mrr-contribution");
        const label = course.el("span", "Người " + users[i].label);
        const total = course.el("b", rr.value ? "1/" + (users.length * rankOf(users[i])) : "0");
        const bar = course.el("span", "", "mrr-contribution-bar");
        bar.style.setProperty("--share", rr.value * 100 + "%");
        bar.setAttribute("aria-hidden", "true");
        entry.append(label, total, bar);
        return entry;
      }));
      examples.replaceChildren(heading,group);
    } else if (!examples.hidden) {
      const entries = selected === "hr" ?
        [["Hạng phim cần tìm", "r=" + rank], ["Ranh giới xét", "K=" + cutoff],
          [hit ? "Trong Top-K" : "Ngoài Top-K", "\\mathrm{Hit}=" + hit]] :
        [["Phim đúng", "|G|=1"], ["Phim đúng trong Top-K", "|G\\cap\\mathrm{Top}" + cutoff + "|=" + hit],
          ["Phần tìm được", hit ? "100\\%" : "0\\%"]];
      examples.replaceChildren(...entries.map(([label, tex]) => {
        const chip = course.el("div", label);
        const math = course.el("b");
        typeset(math, tex);
        chip.append(math);
        return chip;
      }));
    }
    graph.toggleAttribute("hidden", selected !== "ndcg");
    if (selected === "ndcg") {
      const coordinates = dots.map((dot, i) => {
        const r = i + 1, inTop = r <= cutoff;
        const height = y(inTop ? 1 / Math.log2(r + 1) : 0);
        dot.setAttribute("cy", height);
        dot.classList.toggle("outside", !inTop);
        return x(r) + "," + height;
      });
      curve.setAttribute("points", coordinates.slice(0, cutoff).join(" "));
      pointer.setAttribute("cx", x(rank));
      pointer.setAttribute("cy", y(value));
      pointer.setAttribute("fill", hit ? "#065762" : "#a14d23");
    }
  }

  function selectFilm(user, film) {
    motion.stop();
    if (!user.order.includes(film)) user.order[rankOf(user) - 1] = film;
    user.film = film;
    render();
  }
  function selectMetric(metric) {
    motion.stop();
    selected = metric;
    setPressed("course-study-metric", metric);
    render();
    animate(inspector, [{opacity:.65, transform:"translateY(5px)"}, {opacity:1, transform:"none"}], 190);
  }
  function changeCutoff(k) {
    cutoff = k;
    cutoffInput.value = k;
  }
  const cardsOf = user => $$(".demo-item", user.list);
  const clear = () => fullMotion.clearStandard(number, users.flatMap(cardsOf));
  function rankStep(user, rank, k, label, first) {
    let flip;
    return motion.step(440, label, t => flip(motion.glide(t)), () => {
      const from = first || motion.positions(cardsOf(user));
      clear();
      user.order.splice(rankOf(user) - 1, 1);
      user.order.splice(rank - 1, 0, user.film);
      changeCutoff(k);
      render();
      flip = motion.flip(cardsOf(user), from);
    });
  }
  function move(user, rank, first) {
    motion.start(number, [rankStep(user, rank, cutoff, "Phim cần tìm · hạng " + rank, first)], { cancel:clear });
  }

  function beginDrag(user, event) {
    const tile = event.target.closest(".ground-truth");
    if (!tile || event.button !== 0 || !event.isPrimary) return;
    motion.stop();
    clear();
    const nodes = cardsOf(user);
    grip = { user, tile, nodes, id:event.pointerId, x:event.clientX, y:event.clientY, started:false };
  }
  window.addEventListener("pointermove", event => {
    if (!grip || event.pointerId !== grip.id) return;
    const { user, tile, nodes } = grip;
    const dx = (event.clientX - grip.x) / motion.scale(), dy = (event.clientY - grip.y) / motion.scale();
    if (!grip.started) {
      if (Math.hypot(dx, dy) < 10) return;
      grip.started = true;
      grip.centers = nodes.map(node => {
        const bounds = node.getBoundingClientRect();
        return (bounds.left + bounds.right) / 2;
      });
      user.list.setPointerCapture(event.pointerId);
      tile.classList.add("rank-dragged");
    }
    const center = grip.centers[rankOf(user) - 1] + event.clientX - grip.x;
    const i = grip.centers.reduce((best, point, j) => Math.abs(point - center) < Math.abs(grip.centers[best] - center) ? j : best, 0);
    grip.destination = i + 1;
    nodes.forEach((node, j) => node.classList.toggle("course-drop-slot", j === i && node !== tile));
    $(".metric-rank-label", tile).textContent = "Hạng " + grip.destination;
    fullMotion.translate(tile, dx, dy);
    event.preventDefault();
  }, { passive:false });
  function release() {
    if (!grip) return;
    const { user, tile, nodes, id } = grip;
    grip = null;
    tile.classList.remove("rank-dragged");
    nodes.forEach(node => node.classList.remove("course-drop-slot"));
    if (user.list.hasPointerCapture(id)) user.list.releasePointerCapture(id);
  }
  function endDrag(event, cancelled) {
    if (!grip || grip.id !== event.pointerId) return;
    const { user, started, destination } = grip;
    const first = started && motion.positions(cardsOf(user));
    release();
    if (!started) return;
    suppressUntil = performance.now() + 250;
    move(user, cancelled ? rankOf(user) : destination, first);
  }
  window.addEventListener("pointerup", event => endDrag(event, false));
  window.addEventListener("pointercancel", event => endDrag(event, true));
  cutoffInput.addEventListener("change", () => {
    const k = Number(cutoffInput.value);
    motion.stop();
    changeCutoff(k);
    render();
  });
  $$("[data-course-study-metric]").forEach(button => button.addEventListener("click", () => selectMetric(button.dataset.courseStudyMetric)));
  course.story(number, () => [
    rankStep(users[0], 5, 3, "Người A · hạng 5, ngoài Top-K"),
    rankStep(users[0], 3, 3, "Người A · hạng 3, vừa vào Top-K"),
    rankStep(users[0], 1, 3, "Người A · hạng 1, NDCG và RR tăng"),
  ], clear, () => {
    const metric = selected, k = cutoff;
    const ranking = users.map(({film, order}) => ({film, order: [...order]}));
    return () => {
      users.forEach((user, i) => {
        user.film = ranking[i].film;
        user.order = [...ranking[i].order];
      });
      changeCutoff(k);
      selectMetric(metric);
    };
  });
  course.reset(number, () => {
    release();
    clear();
    changeCutoff(Number(cutoffInput.querySelector("[selected]").value));
    users.forEach((user,i) => {
      const [film, order] = defaults[i];
      user.film = film;
      user.order = [...order];
    });
    selectMetric("ndcg");
  });
})();
