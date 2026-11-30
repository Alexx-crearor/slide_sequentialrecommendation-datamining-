"use strict";

const motion = (() => {
  const demos = new Map();
  const controls = new Map();
  const layers = new Map();
  const steppers = new Map();
  const clamp = value => Math.min(1, Math.max(0, value));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);
  const glide = t => 1 - (1 - t) ** 3;
  const phase = (t, start, end) => clamp((t - start) / (end - start));
  const step = (duration, label, paint, enter, exit) => ({ duration, label, paint, enter, exit });
  const slide = number => panels[slideIndex(number)];
  const belongs = number => currentNumber() === number;
  let run = null;
  let sequence = null;
  let undoSteps = [];

  function reflect(number, mode, label = "") {
    controls.get(number).textContent = label;
    slide(number).dataset.motionState = mode;
  }

  function stop(reason = "interrupt") {
    sequence = null;
    if (!run) return;
    const previous = run;
    run = null;
    cancelAnimationFrame(previous.frame);
    previous.cancel?.(reason);
    reflect(previous.number, "ready");
  }

  function enter(active) {
    const clip = active.steps[active.index];
    active.elapsed = 0;
    active.entered = true;
    clip.enter?.();
    clip.paint?.(0);
    reflect(active.number, active.paused ? "paused" : "playing", clip.label);
  }

  function advance(active) {
    const clip = active.steps[active.index];
    clip.paint?.(1);
    clip.exit?.();
    active.index++;
    if (active.index < active.steps.length) {
      active.entered = false;
      if (active.gated) {
        active.paused = true;
        reflect(active.number, "paused", clip.label);
      } else enter(active);
      return;
    }
    run = null;
    active.complete?.();
    reflect(active.number, "done", active.finalLabel);
  }

  function frame(now) {
    const active = run;
    if (!active || active.paused) return;
    const dt = active.last === null ? 0 : now - active.last;
    active.last = now;
    active.elapsed += dt;
    const clip = active.steps[active.index];
    if (active.elapsed >= clip.duration) advance(active);
    else clip.paint?.(active.elapsed / clip.duration);
    if (run === active && !active.paused) active.frame = requestAnimationFrame(frame);
  }

  function start(number, steps, options = {}) {
    if (!belongs(number) || !steps.length) return;
    stop();
    const gated = Boolean(options.paused);
    const active = { number, steps, index: 0, elapsed: 0, last: null, frame: 0, paused: gated, gated, entered: false,
      complete: options.complete, cancel: options.cancel, finalLabel: options.finalLabel || "" };
    run = active;
    if (gated) return;
    enter(active);
    if (reducedMotion.matches && !active.paused) {
      while (run === active) advance(active);
    } else if (!active.paused) {
      active.frame = requestAnimationFrame(frame);
    }
  }

  function pause() {
    if (!run || run.paused) return;
    run.paused = true;
    cancelAnimationFrame(run.frame);
    reflect(run.number, "paused", run.steps[run.index].label);
  }

  function nextStep() {
    const number = currentNumber();
    const stepper = steppers.get(number);
    if (stepper) {
      const undo = stepper.checkpoint();
      if (stepper.next() !== false) {
        if (undo) undoSteps.push(undo);
        return;
      }
    }
    if (!run && !sequence) {
      const demo = demos.get(number);
      if (!demo) return;
      const restore = demo.checkpoint?.();
      demo.run(true);
      if (!run?.gated) return;
      sequence = { count: 0, restore };
    }
    const active = run;
    if (!active?.gated) return;
    if (!active.paused) {
      cancelAnimationFrame(active.frame);
      advance(active);
      if (run !== active) return;
    }
    active.paused = false;
    active.last = null;
    if (!active.entered) {
      if (sequence) sequence.count++;
      enter(active);
    } else reflect(active.number, "playing", active.steps[active.index].label);
    if (reducedMotion.matches) advance(active);
    else active.frame = requestAnimationFrame(frame);
  }

  function previousStep() {
    if (!sequence?.count) {
      const undo = undoSteps.pop();
      if (undo) {
        stop("rewind");
        undo();
        const number = currentNumber();
        if (controls.has(number)) reflect(number, "ready");
      }
      return;
    }
    const { count, restore } = sequence;
    const earlier = undoSteps;
    resetCurrentSlide();
    undoSteps = earlier;
    restore?.();
    if (count === 1) return;

    // Rebuild the interrupted sequence and replay only the effects that preceded the undone one.
    const number = currentNumber();
    demos.get(number).run(true);
    const active = run;
    sequence = { count: count - 1, restore };
    for (let i = 0; i < sequence.count && run === active; i++) {
      enter(active);
      advance(active);
    }
    slide(number).getAnimations({ subtree: true }).forEach(animation => {
      if (animation.playState === "running" && Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish();
    });
  }

  function setStepper(number, next, checkpoint) {
    steppers.set(number, { next, checkpoint });
  }

  function register(number, demo) {
    demos.set(number, demo);
    const panel = slide(number);
    const status = document.createElement("span");
    status.className = "motion-status";
    status.setAttribute("aria-live", "polite");
    panel.append(status);
    controls.set(number, status);
    reflect(number, "ready");
  }

  function scale() {
    return deck.getBoundingClientRect().width / deck.offsetWidth;
  }

  function rect(node) {
    const bounds = node.getBoundingClientRect();
    const canvas = deck.getBoundingClientRect();
    const ratio = canvas.width / deck.offsetWidth;
    return { x: (bounds.left - canvas.left) / ratio, y: (bounds.top - canvas.top) / ratio,
      w: bounds.width / ratio, h: bounds.height / ratio };
  }

  function positions(nodes) {
    return new Map(nodes.map(node => [node, rect(node)]));
  }

  function flip(nodes, first) {
    const last = positions(nodes);
    const offsets = nodes.map(node => [node, first.get(node), last.get(node)])
      .filter(([, a, b]) => a && (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) > 0.5));
    function paint(progress) {
      offsets.forEach(([node, a, b]) => {
        node.style.transform = progress === 1 ? "" : "translate(" + mix(a.x - b.x, 0, progress) + "px," + mix(a.y - b.y, 0, progress) + "px)";
      });
    }
    paint(0);
    return paint;
  }

  function layer(number, key) {
    const id = number + "-" + (key || "deck");
    if (!layers.has(id)) {
      const figure = key && $("#" + key + "-figure");
      const svg = svgElement("svg", {
        class: "motion-overlay" + (figure ? " motion-figure" : ""),
        viewBox: figure ? figureSpecs[key].bounds.join(" ") : "0 0 1920 1080",
        preserveAspectRatio: "none", "aria-hidden": "true",
      });
      (figure || slide(number)).append(svg);
      layers.set(id, svg);
    }
    return layers.get(id);
  }

  function clear(number) {
    for (const [id, svg] of layers) {
      if (id.startsWith(number + "-")) svg.replaceChildren();
    }
  }

  function pointOnFigure(key, x, y) {
    const [bx, by, width, height] = figureSpecs[key].bounds;
    const box = rect($("#" + key + "-figure"));
    return [box.x + (x - bx) / width * box.w, box.y + (y - by) / height * box.h];
  }

  function trace(svg, d, radius = 5, color = "#008997") {
    const path = svgElement("path", { class: "motion-trail", d, pathLength: 1, stroke: color });
    const dot = svgElement("circle", { class: "motion-dot", r: radius, fill: color });
    svg.append(path, dot);
    const length = path.getTotalLength();
    function paint(t) {
      path.style.strokeDasharray = t + " 2";
      const point = path.getPointAtLength(length * t);
      dot.setAttribute("cx", point.x);
      dot.setAttribute("cy", point.y);
      dot.style.opacity = t >= 1 ? "0" : "1";
    }
    paint(0);
    return { paint, drop: () => { path.remove(); dot.remove(); } };
  }

  function pathStage(number, key, duration, label, paths, change, color) {
    let traces;
    return step(duration, label, t => traces.forEach(pulse => pulse.paint(ease(t))), () => {
      change?.();
      traces = paths.map(d => trace(layer(number, key), d, 5, color));
    }, () => traces.forEach(pulse => pulse.drop()));
  }

  function reset(number) {
    stop("reset");
    undoSteps = [];
    clear(number);
    demos.get(number)?.reset?.();
    if (controls.has(number)) reflect(number, "ready");
  }

  function afterReset(number) {
    demos.get(number)?.afterReset?.();
  }

  const shared = new Map();
  const requestInline = $$("[data-tex]", $(".request-formula > p")).find(node => node.dataset.tex === "q_u");
  shared.set("18", requestInline);
  shared.set("19", $(".controller-request [data-tex]"));
  shared.set("20", $("[data-request-flight]"));
  let sharedFlight = null;

  function clearShared() {
    if (!sharedFlight) return;
    const flight = sharedFlight;
    sharedFlight = null;
    flight.node.remove();
    flight.target.style.visibility = "";
    flight.animation.cancel();
  }

  function leave(number) {
    clearShared();
    const element = shared.get(number);
    const departure = element && !reducedMotion.matches ? { number, box: rect(element), node: element.cloneNode(true) } : null;
    reset(number);
    return departure;
  }

  function arrive(number, departure) {
    if (reducedMotion.matches) return;
    const section = $("h1", slide(number));
    const distance = ["06", "11"].includes(number) ? -9 : 7;
    section.animate([{ opacity: .65, transform: "translateY(" + distance + "px)" }, { opacity: 1, transform: "none" }],
      { duration: 240, easing: "ease-out" });
    const target = shared.get(number);
    if (!departure || !target || departure.number === number) return;
    const to = rect(target);
    const from = departure.box;
    const node = departure.node;
    node.classList.add("motion-shared");
    node.setAttribute("aria-hidden", "true");
    Object.assign(node.style, { left: from.x + "px", top: from.y + "px", fontSize: getComputedStyle(target).fontSize });
    target.style.visibility = "hidden";
    deck.append(node);
    const animation = node.animate([
      { transform: "translate(0,0)" },
      { transform: "translate(" + (to.x - from.x) + "px," + (to.y - from.y) + "px)" },
    ], { duration: 340, easing: "cubic-bezier(.2,.72,.23,1)", fill: "forwards" });
    sharedFlight = { node, target, animation };
    animation.addEventListener("finish", clearShared, { once: true });
  }

  const zoomFrames = new WeakMap();
  function zoom(svg, bounds, whole) {
    cancelAnimationFrame(zoomFrames.get(svg));
    const from = svg.getAttribute("viewBox")?.split(" ").map(Number) || whole;
    if (reducedMotion.matches) {
      svg.setAttribute("viewBox", bounds.join(" "));
      return;
    }
    svg.setAttribute("viewBox", from.join(" "));
    let first;
    function frame(now) {
      if (!svg.isConnected || !overlay.open) return;
      first ??= now;
      const progress = clamp((now - first) / 300);
      svg.setAttribute("viewBox", bounds.map((value, i) => mix(from[i], value, ease(progress))).join(" "));
      if (progress < 1) zoomFrames.set(svg, requestAnimationFrame(frame));
    }
    zoomFrames.set(svg, requestAnimationFrame(frame));
  }

  document.addEventListener("keydown", event => {
    if (overlay.open || event.repeat || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
    if (event.target.closest("textarea, input:not([type=range]), select, [contenteditable]")) return;
    const key = event.key.toLowerCase();
    if (key !== "p") return;
    event.preventDefault();
    nextStep();
  });

  function sideButton(event) {
    return event.button === 3 || event.button === 4;
  }
  // Cancel browser Back/Forward for both parts of the click, and dispatch once on release.
  document.addEventListener("mousedown", event => {
    if (sideButton(event)) event.preventDefault();
  }, true);
  document.addEventListener("mouseup", event => {
    if (!sideButton(event)) return;
    event.preventDefault();
    if (overlay.open) return;
    if (event.button === 3) nextStep();
    else previousStep();
  }, true);
  document.addEventListener("auxclick", event => {
    if (sideButton(event)) event.preventDefault();
  }, true);

  window.pilotMotion = {
    figure: (key, part) => demos.get({ sas: "06", tiger: "11", controller: "19" }[key])?.select(part),
    labels: () => demos.get("15").change(),
    movies: mode => demos.get("18").change(mode),
    gate: (axis, index) => demos.get("20").change(axis, index),
    reset, afterReset, leave, arrive, zoom, pause,
  };
  return { register, setStepper, start, stop, nextStep, step, layer, clear, rect, positions, flip, trace, pathStage, pointOnFigure,
    slide, scale, clamp, mix, phase, ease, glide, belongs, state: () => run };
})();
