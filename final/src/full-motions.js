"use strict";

const fullMotion = (() => {
  function clip(number, label, duration, pathFactory, enter, color) {
    let pulses;
    return motion.step(duration, label, t => pulses.forEach(pulse => pulse.paint(motion.ease(t))), () => {
      enter?.();
      pulses = pathFactory().map(d => motion.trace(motion.layer(number), d, 6, color));
    }, () => pulses.forEach(pulse => pulse.drop()));
  }

  function center(node, x = .5, y = .5) {
    const box = motion.rect(node);
    return [box.x + box.w * x, box.y + box.h * y];
  }

  function connect(a, b, lift = 0) {
    const [x, y] = a, [toX, toY] = b;
    if (lift) return "M" + x + " " + y + "Q" + (x + toX) / 2 + " " + (Math.min(y, toY) - lift) + " " + toX + " " + toY;
    return "M" + x + " " + y + "L" + toX + " " + toY;
  }

  function picture(number, key, size) {
    const image = svgElement("image", { href: mediaPath(key), width: size[0], height: size[1], x: -size[0] / 2, y: -size[1] / 2,
      class: "flying-item" });
    motion.layer(number).append(image);
    return image;
  }

  function translate(node, x, y) {
    node.style.transform = x || y ? "translate(" + x + "px," + y + "px)" : "";
  }

  function clearStandard(number, nodes = []) {
    nodes.forEach(node => { node.style.transform = ""; node.style.opacity = ""; });
    motion.clear(number);
  }

  return { clip, center, connect, picture, translate, clearStandard };
})();
