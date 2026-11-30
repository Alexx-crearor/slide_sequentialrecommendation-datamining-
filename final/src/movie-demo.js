"use strict";

const movieDemo = (() => {
  const number = "02";
  const limit = 5;
  const historyList = $("#movie-demo-history");
  const resultList = $("#movie-demo-results");
  const pool = $("#movie-demo-pool");
  const nodes = { pool: new Map(), history: new Map(), results: new Map() };
  let history = [...defaultWatchHistory];
  let selected = null;
  let drag = null;
  let suppressClick = 0;

  function card(movie, lane) {
    const node = document.createElement("li");
    node.dataset.film = movie.id;
    const face = document.createElement(lane === "results" ? "div" : "button");
    face.className = "film-face";
    if (face.tagName === "BUTTON") face.type = "button";
    face.title = movie.title;
    const poster = document.createElement("img");
    poster.src = mediaPath(movie.id);
    poster.alt = "";
    poster.draggable = false;
    const label = document.createElement("span");
    label.className = "film-name";
    label.textContent = movie.short;
    const badge = document.createElement("b");
    badge.className = "film-position";
    badge.setAttribute("aria-hidden", "true");
    face.append(poster, badge, label);
    node.append(face);
    if (lane === "pool") {
      face.setAttribute("aria-label", movie.title);
      face.addEventListener("click", () => {
        if (history.includes(movie.id)) transition(history.filter(id => id !== movie.id));
        else if (history.length < limit) transition([...history, movie.id]);
      });
    } else if (lane === "history") {
      face.setAttribute("aria-label", "Đổi vị trí " + movie.title);
      face.addEventListener("click", event => {
        if (event.detail && performance.now() < suppressClick) return;
        if (selected && selected !== movie.id) {
          const next = [...history];
          const a = next.indexOf(selected), b = next.indexOf(movie.id);
          [next[a], next[b]] = [next[b], next[a]];
          transition(next);
        } else {
          selected = selected === movie.id ? null : movie.id;
          mark();
        }
      });
      face.addEventListener("keydown", event => {
        if (!event.altKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        const a = history.indexOf(movie.id);
        const b = a + (event.key === "ArrowLeft" ? -1 : 1);
        if (b < 0 || b >= history.length) return;
        event.preventDefault();
        const next = [...history];
        [next[a], next[b]] = [next[b], next[a]];
        transition(next);
        face.focus();
      });

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "film-remove";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Bỏ " + movie.title);
      remove.addEventListener("click", () => transition(history.filter(id => id !== movie.id)));
      node.append(remove);
    }
    return node;
  }

  movieCatalogue.forEach(movie => {
    for (const [lane, map] of Object.entries(nodes)) map.set(movie.id, card(movie, lane));
    pool.append(nodes.pool.get(movie.id));
  });

  function mark() {
    nodes.pool.forEach((node, id) => {
      const face = $("button", node);
      face.setAttribute("aria-pressed", String(history.includes(id)));
      face.setAttribute("aria-disabled", String(history.length >= limit && !history.includes(id)));
    });
    nodes.history.forEach((node, id) => $("button", node).setAttribute("aria-pressed", String(selected === id)));
  }

  function renderLane(list, map, keys, fill) {
    const focused = document.activeElement;
    [...list.children].filter(node => !keys.includes(node.dataset.film)).forEach(node => node.remove());
    keys.forEach((id, i) => {
      const node = map.get(id);
      node.dataset.slot = i + 1;
      $(".film-position", node).textContent = i + 1;
      if (list.children[i] !== node) list.insertBefore(node, list.children[i] || null);
    });
    if (fill) {
      for (let i = keys.length; i < limit; i++) {
        const blank = document.createElement("li");
        blank.className = "film-empty";
        blank.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.textContent = i + 1;
        blank.append(label);
        list.append(blank);
      }
    }
    if (list.contains(focused)) focused.focus({ preventScroll: true });
  }

  function setHistory(next) {
    history = [...new Set(next)].slice(0, limit);
    selected = null;
    renderLane(historyList, nodes.history, history, true);
    renderLane(resultList, nodes.results, rankMovies(history), false);
    mark();
  }

  function releaseDrag() {
    if (!drag) return;
    const id = drag.id;
    drag = null;
    if (historyList.hasPointerCapture(id)) historyList.releasePointerCapture(id);
  }

  function clear() {
    for (const item of [...historyList.children, ...resultList.children]) {
      item.style.transform = "";
      item.style.opacity = "";
      item.classList.remove("film-lift", "film-shifting");
    }
  }

  function changeStep(next, from = null) {
    let flip, newcomers;
    return motion.step(500, "Cập nhật thứ tự phim và Top-5", t => {
      const p = motion.glide(t);
      flip(p);
      newcomers.forEach(node => {
        node.style.opacity = p === 1 ? "" : p;
        node.style.transform = p === 1 ? "" : "translateY(" + (13 * (1 - p)) + "px)";
      });
    }, () => {
      const prior = [...historyList.querySelectorAll("[data-film]"), ...resultList.children];
      const first = from || motion.positions(prior);
      clear();
      setHistory(typeof next === "function" ? next() : next);
      const after = [...historyList.querySelectorAll("[data-film]"), ...resultList.children];
      newcomers = after.filter(node => !first.has(node));
      flip = motion.flip(after, first);
    });
  }

  function transition(next, from) {
    motion.start(number, [changeStep(next, from)], { complete: clear, cancel: clear });
  }

  historyList.addEventListener("pointerdown", event => {
    const face = event.target.closest("button.film-face");
    if (!face || event.button !== 0 || !event.isPrimary || history.length < 2) return;
    motion.stop();
    clear();
    const items = [...historyList.querySelectorAll("[data-film]")];
    drag = { id: event.pointerId, base: [event.clientX, event.clientY], item: face.closest("li"),
      original: [...history], next: [...history], items, first: motion.positions(items), moved: false };
  });

  window.addEventListener("pointermove", event => {
    if (!drag || drag.id !== event.pointerId) return;
    const scale = motion.scale();
    const x = (event.clientX - drag.base[0]) / scale, y = (event.clientY - drag.base[1]) / scale;
    if (!drag.moved && Math.hypot(x, y) < 10) return;
    if (!drag.moved) {
      historyList.setPointerCapture(event.pointerId);
      drag.item.classList.add("film-lift");
      drag.items.filter(item => item !== drag.item).forEach(item => item.classList.add("film-shifting"));
      drag.moved = true;
    }
    event.preventDefault();
    const slots = drag.items.map(item => drag.first.get(item));
    const initial = drag.first.get(drag.item);
    const xCenter = initial.x + initial.w / 2 + x;
    const index = slots.reduce((best, slot, i) =>
      Math.abs(xCenter - slot.x - slot.w / 2) < Math.abs(xCenter - slots[best].x - slots[best].w / 2) ? i : best, 0);
    const id = drag.item.dataset.film;
    drag.next = drag.original.filter(other => other !== id);
    drag.next.splice(index, 0, id);
    drag.item.style.transform = "translate(" + x + "px," + y + "px)";
    drag.next.forEach((other, i) => {
      if (other === id) return;
      const item = nodes.history.get(other);
      item.style.transform = "translateX(" + (slots[i].x - drag.first.get(item).x) + "px)";
    });
  }, { passive: false });

  function drop(event, cancelled = false) {
    if (!drag || drag.id !== event.pointerId) return;
    const { moved, original, next } = drag;
    const prior = moved && motion.positions([...drag.items, ...resultList.children]);
    releaseDrag();
    if (!moved) return;
    suppressClick = performance.now() + 300;
    transition(cancelled ? original : next, prior);
  }

  window.addEventListener("pointerup", event => drop(event));
  window.addEventListener("pointercancel", event => drop(event, true));
  historyList.addEventListener("lostpointercapture", event => drop(event, true));

  function reset() {
    releaseDrag();
    clear();
    setHistory(defaultWatchHistory);
  }

  motion.register(number, {
    checkpoint() {
      const watched = [...history];
      return () => setHistory(watched);
    },
    run(paused) {
      const rotate = () => history.length > 1 ? [...history.slice(1), history[0]] : [...defaultWatchHistory];
      const add = () => {
        const id = ["infinity", "endgame", "titanic"].find(candidate => !history.includes(candidate))
          || movieCatalogue.find(movie => !history.includes(movie.id)).id;
        return [...history.slice(history.length === limit ? 1 : 0), id];
      };
      motion.start(number, [changeStep(rotate), changeStep(add), changeStep(() => history.slice(1))],
        { paused, complete: clear, cancel: clear });
    },
    reset() { releaseDrag(); clear(); },
  });
  fullDeck.onReset(number, reset);
  reset();
  return { history: () => [...history] };
})();
