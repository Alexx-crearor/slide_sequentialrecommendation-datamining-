"use strict";

(() => {
  const number = "18";
  const panel = motion.slide(number);
  const list = $("#movies-ranked");
  const nodes = Object.values(movieNodes);
  const ranks = new Map();
  let currentMode = "history";
  let targetMode = null;

  nodes.forEach(node => {
    const rank = document.createElement("span");
    rank.className = "movie-rank";
    node.prepend(rank);
    ranks.set(node, rank);
  });

  function setRank(node, rank) {
    const label = ranks.get(node);
    const text = String(rank + 1);
    label.textContent = text;
    label.setAttribute("aria-label", "Hạng " + text);
  }

  function settle(mode) {
    const keys = filmSuggestions[mode];
    currentMode = mode;
    targetMode = null;
    setPressed("movie-mode", mode);
    panel.classList.remove("motion-request");
    panel.classList.toggle("is-request", mode === "request");
    list.classList.remove("motion-swapping");
    nodes.forEach(node => {
      node.hidden = !keys.includes(node.dataset.film);
      node.removeAttribute("style");
      if (node.parentElement !== list) list.append(node);
    });
    keys.forEach((key, i) => { list.append(movieNodes[key]); setRank(movieNodes[key], i); });
    $("#movie-reading").textContent = "Top-3 minh họa · " + (mode === "request"
      ? "Khi tính cả yêu cầu hiện tại, hệ thống gợi ý 3 phim Batman của Nolan."
      : "Danh sách dựa trên các phim đã xem.");
  }

  function transition(mode, paused = false) {
    if (targetMode === mode) return;
    motion.stop();
    if (currentMode === mode) return;
    targetMode = mode;
    const old = filmSuggestions[currentMode].map(key => movieNodes[key]);
    const next = filmSuggestions[mode].map(key => movieNodes[key]);
    const exiting = old.filter(node => !next.includes(node));
    const entering = next.filter(node => !old.includes(node));
    const shared = next.filter(node => old.includes(node));
    let signal;
    let slots;
    let w;
    let height;

    function pose(node, x, y) {
      node.style.transform = "translate(" + x + "px," + y + "px)";
    }

    function setUp() {
      const viewport = motion.rect(list);
      slots = old.map(node => {
        const at = motion.rect(node);
        return { x: at.x - viewport.x, y: at.y - viewport.y, w: at.w };
      });
      w = viewport.w;
      height = viewport.h;
      list.classList.add("motion-swapping");
      [...new Set([...old, ...next])].forEach(node => {
        const index = old.includes(node) ? old.indexOf(node) : next.indexOf(node);
        const slot = slots[index];
        Object.assign(node.style, { position: "absolute", left: "0px", top: "0px", width: slot.w + "px", margin: "0px" });
        node.hidden = false;
        if (entering.includes(node)) ranks.get(node).textContent = "";
        pose(node, slot.x, entering.includes(node) ? -height - 22 : slot.y);
      });
    }

    motion.start(number, [
      motion.step(650, mode === "request" ? "Yêu cầu dẫn hướng lần xếp hạng mới" : "Xếp lại từ lịch sử đã xem",
        t => signal.paint(motion.ease(t)), () => {
          targetMode = mode;
          setPressed("movie-mode", mode);
          panel.classList.toggle("motion-request", mode === "request");
          const strip = motion.rect($(".request-strip"));
          const quote = motion.rect($(".movie-request"));
          const title = motion.rect($("#suggestions"));
          const y = strip.y + strip.h - 12;
          const end = title.x + title.w * .5;
          const start = mode === "request" ? quote.x + 18 : end + 220;
          signal = motion.trace(motion.layer(number), "M" + start + " " + y + " H" + (end - 15) + " Q" + end + " " + y + " " + end + " " + (y + 15) + " V" + (title.y - 4), 7);
        }, () => signal.drop()),
      motion.step(740, "Poster rời khỏi Top-3", t => {
        exiting.forEach(node => {
          const i = old.indexOf(node);
          const delay = (old.length - 1 - i) * .13;
          pose(node, motion.mix(slots[i].x, w + 18 + i * 36, motion.ease(motion.phase(t, delay, .74 + delay))), slots[i].y);
        });
      }, setUp, () => exiting.forEach(node => { node.hidden = true; })),
      motion.step(990, "Poster vào vị trí theo thứ hạng mới", t => {
        entering.forEach(node => {
          const i = next.indexOf(node);
          const slot = slots[i];
          const p = motion.phase(t, i * .105, .70 + i * .105);
          pose(node, slot.x, motion.mix(-height - 22, slot.y, motion.glide(p)));
          if (p >= .84 && !ranks.get(node).textContent) setRank(node, i);
        });
        shared.forEach(node => {
          const start = slots[old.indexOf(node)];
          const end = slots[next.indexOf(node)];
          pose(node, motion.mix(start.x, end.x, motion.ease(t)), motion.mix(start.y, end.y, motion.ease(t)));
          if (t >= .84) setRank(node, next.indexOf(node));
        });
      }),
    ], { paused, complete: () => settle(mode), cancel: () => { motion.clear(number); settle(currentMode); }, finalLabel: "Top-3 đã cập nhật" });
  }

  motion.register(number, {
    checkpoint() {
      const mode = currentMode;
      return () => settle(mode);
    },
    run(paused) {
      motion.stop();
      if (currentMode === "request") settle("history");
      transition("request", paused);
    },
    change: transition,
    afterReset: () => settle("history"),
  });
  settle("history");
})();
