"use strict";

(() => {
  const number = "02";
  const list = $("#products");
  const ranked = $("#products-ranked");
  const buttons = defaultProducts.map(key => productNodes[key].firstElementChild);
  const rankItems = Object.values(rankedNodes).map(node => node.firstElementChild);
  let grip = null;
  let suppressClickUntil = 0;

  buttons.forEach(button => { button.draggable = false; });

  function pressed() {
    defaultProducts.forEach(key => productNodes[key].firstElementChild.setAttribute("aria-pressed", String(key === productSelected)));
  }

  function clearPosition() {
    buttons.forEach(button => {
      button.classList.remove("motion-dragged", "motion-drag-neighbor", "motion-snapping");
      button.style.transform = "";
    });
    rankItems.forEach(node => { node.style.transform = ""; });
  }

  function commit(paused = false, firstDrag = null) {
    motion.stop();
    const ranking = rankingByLastItem[productOrder.at(-1)];
    let travel;
    let score;
    let finishRank;
    let synced = false;
    const order = [...productOrder];

    function syncRank() {
      if (synced) return;
      synced = true;
      ranking.order.forEach((key, i) => { $(".product-rank", rankedNodes[key]).textContent = String(i + 1); });
      $("#sequence-reading").textContent = ranking.reason;
    }

    motion.start(number, [
      motion.step(520, "Đặt sản phẩm vào thứ tự mới", t => travel(motion.glide(t)), () => {
        const first = firstDrag?.positions || motion.positions(buttons);
        clearPosition();
        pressed();
        reorderNodes(list, order, productNodes, false);
        firstDrag?.button.classList.add("motion-snapping");
        travel = motion.flip(buttons, first);
      }, () => firstDrag?.button.classList.remove("motion-snapping")),
      motion.step(440, "Lịch sử mới đi qua scoring", t => score.paint(motion.ease(t)), () => {
        const arrow = motion.rect($(".scoring-arrow svg"));
        const y = arrow.y + arrow.h / 2;
        score = motion.trace(motion.layer(number), "M" + arrow.x + " " + y + "H" + (arrow.x + arrow.w - 7), 7);
      }, () => score.drop()),
      motion.step(560, "Sắp lại thứ hạng Top-3", t => {
        finishRank(motion.ease(t));
        if (t > .82) syncRank();
      }, () => {
        const first = motion.positions(rankItems);
        reorderNodes(ranked, ranking.order, rankedNodes, false);
        finishRank = motion.flip(rankItems, first);
      }),
    ], {
      paused,
      complete: syncRank,
      finalLabel: "Top-3 đã cập nhật",
      cancel: reason => {
        clearPosition();
        motion.clear(number);
        if (reason === "interrupt") {
          reorderNodes(ranked, ranking.order, rankedNodes, false);
          syncRank();
        }
      },
    });
  }

  function clearGrip() {
    if (!grip) return;
    const id = grip.id;
    grip = null;
    if (list.hasPointerCapture(id)) list.releasePointerCapture(id);
  }

  function pointerDown(event) {
    const button = event.target.closest("button.product");
    if (!button || event.button !== 0 || !event.isPrimary || grip) return;
    motion.stop();
    clearPosition();
    const initialOrder = [...productOrder];
    grip = { id: event.pointerId, button, key: button.parentElement.dataset.item,
      x: event.clientX, y: event.clientY, original: initialOrder, draft: initialOrder,
      slots: initialOrder.map(key => motion.rect(productNodes[key])), dragging: false };
  }

  function pointerMove(event) {
    if (!grip || grip.id !== event.pointerId) return;
    const deltaX = (event.clientX - grip.x) / motion.scale();
    const deltaY = (event.clientY - grip.y) / motion.scale();
    if (!grip.dragging && Math.hypot(deltaX, deltaY) < 12) return;
    if (!grip.dragging) {
      grip.dragging = true;
      list.setPointerCapture(event.pointerId);
      grip.button.classList.add("motion-dragged");
      buttons.filter(button => button !== grip.button).forEach(button => button.classList.add("motion-drag-neighbor"));
    }
    event.preventDefault();
    const originalIndex = grip.original.indexOf(grip.key);
    const draggedCenter = grip.slots[originalIndex].x + grip.slots[originalIndex].w / 2 + deltaX;
    const destination = grip.slots.reduce((closest, slot, i, slots) =>
      Math.abs(slot.x + slot.w / 2 - draggedCenter) < Math.abs(slots[closest].x + slots[closest].w / 2 - draggedCenter) ? i : closest, 0);
    const draft = grip.original.filter(key => key !== grip.key);
    draft.splice(destination, 0, grip.key);
    grip.draft = draft;
    grip.button.style.transform = "translate(" + deltaX + "px," + deltaY + "px)";
    draft.forEach((key, i) => {
      if (key === grip.key) return;
      const shift = grip.slots[i].x - grip.slots[grip.original.indexOf(key)].x;
      productNodes[key].firstElementChild.style.transform = "translateX(" + shift + "px)";
    });
  }

  function drop(event, cancelled = false) {
    if (!grip || grip.id !== event.pointerId) return;
    const dragged = grip.dragging;
    const button = grip.button;
    const next = cancelled ? grip.original : grip.draft;
    const positions = dragged && motion.positions(buttons);
    clearGrip();
    if (!dragged) return;
    suppressClickUntil = performance.now() + 500;
    productOrder = next;
    productSelected = null;
    commit(false, { positions, button });
  }

  list.addEventListener("pointerdown", pointerDown);
  window.addEventListener("pointermove", pointerMove, { passive: false });
  window.addEventListener("pointerup", event => drop(event));
  window.addEventListener("pointercancel", event => drop(event, true));
  list.addEventListener("lostpointercapture", event => drop(event, true));
  list.addEventListener("click", event => {
    if (event.detail && performance.now() < suppressClickUntil) {
      suppressClickUntil = 0;
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  motion.register(number, {
    run(paused) {
      motion.stop();
      clearGrip();
      productSelected = null;
      [productOrder[1], productOrder[2]] = [productOrder[2], productOrder[1]];
      commit(paused);
    },
    change: () => commit(),
    press: pressed,
    reset() { clearGrip(); clearPosition(); suppressClickUntil = 0; },
  });
})();

(() => {
  const number = "19";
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
      ? "Khi tính cả yêu cầu hiện tại, ba phim hành động được đưa lên đầu."
      : "Khi chỉ xét lịch sử, ba phim tình cảm được đưa lên đầu.");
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
