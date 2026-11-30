"use strict";

(() => {
  const number = "06";
  const xs = [237, 339, 440];
  const vertical = (from, to) => xs.map(x => "M" + x + " " + from + "V" + to);
  const attention = xs.flatMap((input, position) => xs.slice(position).map(output =>
    "M" + input + " 293L" + output + " 231"));
  const scoring = $("[data-sas-part=prediction] .equation");

  function run(paused) {
    let underline;
    motion.start(number, [
      motion.pathStage(number, "sas", 660, "Lịch sử quan sát đi vào embedding", vertical(371, 293), () => selectSas("embedding")),
      motion.pathStage(number, "sas", 830, "Attention chỉ nhận thông tin từ vị trí hợp lệ", attention, () => selectSas("attention")),
      motion.pathStage(number, "sas", 600, "FFN xử lý riêng từng vị trí", vertical(231, 150), () => selectSas("attention")),
      motion.pathStage(number, "sas", 600, "Prediction layer dự đoán item tiếp theo", vertical(149, 101), () => selectSas("prediction")),
      motion.step(570, "Trạng thái cuối hợp lệ chấm điểm ứng viên", t => underline.paint(motion.ease(t)), () => {
        const eq = motion.rect(scoring);
        const x = eq.x + eq.w * .34;
        const y = eq.y + eq.h - 3;
        underline = motion.trace(motion.layer(number), "M" + x + " " + y + "H" + (x + eq.w * .32), 5);
      }, () => underline.drop()),
    ], { paused, cancel: () => motion.clear(number), finalLabel: "Đọc điểm dự đoán ở tầng C" });
  }

  motion.register(number, {
    run,
    select(part) { motion.stop(); motion.clear(number); selectSas(part); },
    checkpoint() {
      const part = figureState.sas;
      return () => selectSas(part);
    },
  });
})();

(() => {
  const number = "12";
  const equation = $("#tiger-code");
  const dock = document.createElement("span");
  dock.className = "tiger-dock";
  dock.hidden = true;
  dock.setAttribute("aria-live", "polite");
  const tokenData = [
    { value: 7, x: 318, y: 104, color: "#f5c3c1", line: "#a24142", path: "M147 178V55H318V77" },
    { value: 1, x: 407, y: 104, color: "#d9ecd0", line: "#4b763b", path: "M198 182V149H407V128" },
    { value: 4, x: 642, y: 104, color: "#e5dbf1", line: "#665198", path: "M386 182V164H642V128" },
    { value: 0, color: "#e0f0f0", line: "#006874" },
  ];
  const slots = tokenData.map(({ value, line, color }) => {
    const slot = document.createElement("span");
    slot.className = "tiger-token";
    slot.style.setProperty("--token-fill", color);
    slot.style.setProperty("--token-stroke", line);
    slot.textContent = value;
    return slot;
  });
  const explain = $$(".tiger-explanations article", motion.slide(number));
  const reconstruction = "M521 284V309H742V221";

  slots.forEach((slot, index) => {
    if (index) dock.append(document.createTextNode(","));
    dock.append(slot);
  });
  equation.after(dock);

  function setDock(count) {
    equation.hidden = true;
    dock.hidden = false;
    dock.dataset.count = count;
    slots.forEach((slot, i) => slot.classList.toggle("landed", i < count));
    dock.setAttribute("aria-label", count === 0 ? "Chưa chọn mã" :
      "Semantic ID hiện tại " + tokenData.slice(0, count).map(token => token.value).join(", "));
  }

  function highlight(...indices) {
    explain.forEach((node, i) => node.classList.toggle("is-active", indices.includes(i)));
  }

  function tokenStage(index, duration) {
    const data = tokenData[index];
    let flight;
    let from;
    let to;
    let arc;
    return motion.step(duration, index === 3 ? "Gắn token 0 để phân giải trùng mã" : "Đưa mã " + data.value + " vào Semantic ID", t => {
      const p = motion.ease(t);
      const x = motion.mix(from[0], to[0], p);
      const y = motion.mix(from[1], to[1], p) - arc * Math.sin(Math.PI * p);
      const scale = motion.mix(index === 3 ? .8 : .66, 1, p);
      flight.setAttribute("transform", "translate(" + x + " " + y + ") scale(" + scale + ")");
    }, () => {
      if (index < 3) {
        drawFigure("tiger", String(index + 1));
        highlight(0, 1);
      } else {
        highlight(3);
      }
      setDock(index);
      const target = motion.rect(slots[index]);
      to = [target.x + target.w / 2, target.y + target.h / 2];
      from = index === 3 ? [to[0] + 100, to[1] + 31] : motion.pointOnFigure("tiger", data.x, data.y);
      arc = index === 3 ? 32 : index === 0 ? 78 : 48;
      flight = svgElement("g", { class: "tiger-flying-token", "data-token": data.value });
      const body = svgRect([-target.w / 2, -target.h / 2, target.w, target.h], {
        rx: 4, fill: data.color, stroke: data.line, "stroke-width": 2,
      });
      const label = svgElement("text", { x: 0, y: 1, "text-anchor": "middle", "dominant-baseline": "central" });
      label.textContent = data.value;
      flight.append(body, label);
      motion.layer(number).append(flight);
    }, () => {
      setDock(index + 1);
      flight.remove();
    });
  }

  function quantize(index) {
    return [
      motion.pathStage(number, "tiger", 465, index === 0 ? "Latent r₀ đi vào Codebook 1" : "Residual đi vào Codebook " + (index + 1),
        [tokenData[index].path], () => { drawFigure("tiger", null); highlight(index === 0 ? 0 : 1); }),
      tokenStage(index, 550),
    ];
  }

  function sumStage() {
    return motion.pathStage(number, "tiger", 520, "Cộng 3 vector codeword", [
      "M347 240Q346 226 372 228H490Q520 228 520 242",
      "M397 240Q400 231 427 231H490Q520 231 520 242",
      "M459 240Q472 234 490 234Q520 234 520 242",
    ], () => { drawFigure("tiger", null); highlight(2); });
  }

  function decodeStage() {
    return motion.pathStage(number, "tiger", 550, "Vector lượng tử đi vào decoder",
      [reconstruction], () => {
        highlight(2);
        const outline = svgRect([733, 145, 143, 102], { rx: 5, class: "motion-module-outline" });
        motion.layer(number, "tiger").append(outline);
      });
  }

  function play(steps, already, paused = false) {
    motion.stop();
    motion.clear(number);
    setDock(already);
    motion.start(number, steps, {
      paused,
      complete: () => {
        motion.clear(number);
        if (steps.length > 2) { dock.hidden = true; equation.hidden = false; }
      },
      cancel: () => motion.clear(number),
      finalLabel: steps.length > 2 ? "Semantic ID đã tạo" : "Codeword đã được lưu",
    });
  }

  motion.register(number, {
    run: paused => play([...quantize(0), ...quantize(1), ...quantize(2), sumStage(), decodeStage(), tokenStage(3, 530)], 0, paused),
    checkpoint() {
      const part = figureState.tiger;
      const count = dock.hidden ? null : Number(dock.dataset.count);
      const active = explain.flatMap((node, i) => node.classList.contains("is-active") ? [i] : []);
      return () => {
        drawFigure("tiger", part);
        highlight(...active);
        if (count !== null) setDock(count);
      };
    },
    select(part) {
      const index = Number(part) - 1;
      play(index === 2 ? [...quantize(index), sumStage(), decodeStage(), tokenStage(3, 530)] : quantize(index), index);
    },
    reset() {
      dock.hidden = true;
      equation.hidden = false;
      highlight();
    },
  });
})();

(() => {
  const number = "16";
  const panel = motion.slide(number);
  const bars = $$(".bar-row", panel);
  const targets = bars.map(row => $(".bar-track", row));
  const hard = [1, 0, 0];
  let displayed = bars.map(row => Number(row.dataset.weight));
  bars.forEach(row => $("output", row).setAttribute("aria-live", "off"));

  function target() {
    if (labelMode === "hard") return hard;
    const gamma = Number(gammaSlider.value);
    const total = 1 + gamma + gamma * gamma;
    return [1 / total, gamma / total, gamma * gamma / total];
  }

  function show(distribution) {
    displayed = distribution;
    const scaled = distribution.map(p => p * 1000);
    const tenths = scaled.map(Math.floor);
    const byRest = [0, 1, 2].sort((i, j) => (scaled[j] - tenths[j]) - (scaled[i] - tenths[i]));
    const remaining = 1000 - tenths.reduce((a, b) => a + b, 0);
    byRest.slice(0, remaining).forEach(i => { tenths[i]++; });
    bars.forEach((row, i) => {
      const probability = distribution[i];
      row.dataset.weight = String(probability);
      row.style.setProperty("--motion-mass", probability);
      $("output", row).value = (tenths[i] / 10).toFixed(1).replace(".", ",") + "%";
    });
  }

  function prepare(mode) {
    panel.classList.add("is-distributing");
    setPressed("label-mode", mode);
    gammaSlider.disabled = mode === "hard";
    $("#gamma-value").value = Number(gammaSlider.value).toFixed(1);
    if (figureState.fen !== mode) drawFigure("fen", mode);
  }

  function finish() {
    panel.classList.remove("is-distributing");
    motion.clear(number);
    renderLabels();
    showResting();
  }

  function showResting() {
    show(bars.map(row => Number(row.dataset.weight)));
    if (labelMode === "soft" && Number(gammaSlider.value) === .5) {
      ["4/7", "2/7", "1/7"].forEach((fraction, i) => {
        const output = $("output", bars[i]);
        output.value = fraction + " · " + output.value;
      });
    }
  }

  function flows(from, to) {
    const surplus = from.map((p, i) => Math.max(0, p - to[i]));
    const deficit = to.map((p, i) => Math.max(0, p - from[i]));
    const result = [];
    surplus.forEach((_, i) => deficit.forEach((needed, j) => {
      const mass = Math.min(surplus[i], needed);
      if (mass < 1e-8) return;
      surplus[i] -= mass;
      deficit[j] -= mass;
      result.push({ i, j, mass });
    }));
    return result;
  }

  function distribute(duration, mode, values) {
    let from;
    let links;
    return motion.step(duration, mode === "hard" ? "Thu toàn bộ xác suất về target đầu" : "Phân phối xác suất sang các target train", t => {
      const p = motion.ease(t);
      show(from.map((value, i) => motion.mix(value, values[i], p)));
      links.forEach((link, i) => link.paint(motion.phase(t, i * .14, .84 + i * .14)));
    }, () => {
      from = displayed.slice();
      labelMode = mode;
      prepare(mode);
      const svg = motion.layer(number);
      links = flows(from, values).map(({ i, j, mass }) => {
        const a = fullMotion.center(targets[i], .14, .5);
        const b = fullMotion.center(targets[j], .14, .5);
        return motion.trace(svg, fullMotion.connect(a, b, Math.abs(i - j) > 1 ? 40 : 27),
          3.6 + Math.min(3, mass * 12), "#007e89");
      });
    }, () => links.forEach(link => link.drop()));
  }

  function cancel() {
    motion.clear(number);
  }

  motion.register(number, {
    checkpoint() {
      const gamma = gammaSlider.value, mode = labelMode;
      return () => {
        gammaSlider.value = gamma;
        labelMode = mode;
        renderLabels();
        showResting();
      };
    },
    run(paused) {
      motion.stop();
      const gamma = Number(gammaSlider.value);
      const total = 1 + gamma + gamma * gamma;
      const soft = [1 / total, gamma / total, gamma * gamma / total];
      motion.start(number, [
        motion.step(610, "Hard label dồn toàn bộ xác suất vào target đầu", null, () => {
          labelMode = "hard";
          prepare("hard");
          show(hard);
        }),
        distribute(1220, "soft", soft),
      ], {
        paused, cancel, finalLabel: "Tổng xác suất bằng 1",
        complete: () => { labelMode = "soft"; finish(); },
      });
    },
    change() {
      motion.stop();
      motion.start(number, [distribute(labelMode === figureState.fen ? 310 : 980, labelMode, target())],
        { complete: finish, cancel, finalLabel: "Tổng xác suất bằng 1" });
    },
    reset() { panel.classList.remove("is-distributing"); },
    afterReset: showResting,
  });
})();

(() => {
  const number = "21";
  const matrices = [matrix.original, matrix.binary, matrix.effective];
  const weights = originalWeights.flat();
  let lastGate = null;

  function gateButton(axis, position) {
    return $('.gate-line button[data-axis="' + axis + '"][data-index="' + position + '"]');
  }

  function fillBand(cells, indices, axis, active) {
    const boxes = indices.map(i => motion.rect(cells[i]));
    const first = boxes[0];
    const last = boxes.at(-1);
    const width = last.x + last.w - first.x;
    const height = last.y + last.h - first.y;
    const row = axis === "row";
    const group = svgElement("g", { class: "motion-mask-sweep", "data-axis": axis, "data-active": active });
    const fill = svgRect([first.x, first.y, width, height], { class: "motion-mask-fill" });
    const front = svgElement("line", { class: "motion-mask-front" });
    group.append(fill, front);
    motion.layer(number).append(group);
    return function paint(p) {
      group.style.opacity = p === 0 ? "0" : String(motion.mix(1, .36, motion.phase(p, .82, 1)));
      fill.setAttribute(row ? "width" : "height", (row ? width : height) * p);
      const x = first.x + (row ? width * p : 0);
      const y = first.y + (row ? 0 : height * p);
      front.setAttribute("x1", x);
      front.setAttribute("y1", y);
      front.setAttribute("x2", x + (row ? 0 : width));
      front.setAttribute("y2", y + (row ? height : 0));
    };
  }

  function sweep(axis, index, newValue) {
    const other = axis === "row" ? "column" : "row";
    const indices = [0, 1, 2].map(i => axis === "row" ? index * 3 + i : i * 3 + index);
    let bands;
    let values;
    let gateSignal;
    let tokens;
    const direction = axis === "row" ? "hàng " : "cột ";
    return motion.step(1030, (newValue ? "Giữ " : "Che ") + direction + (index + 1) + " qua tích ngoài", t => {
      gateSignal.paint(motion.phase(t, 0, .16));
      bands.forEach((band, m) => {
        const p = motion.ease(motion.phase(t, .12 + m * .23, .48 + m * .25));
        band(p);
        if (m === 0) return;
        indices.forEach((cellIndex, i) => {
          const passed = motion.phase(p, (i + .4) / 3, (i + 1) / 3);
          if (passed <= 0) return;
          const cell = matrices[m][cellIndex];
          const value = values[i];
          if (m === 1) {
            cell.textContent = value;
          } else {
            const text = String(weights[cellIndex] * value).replace("-", "−");
            if (!tokens[i]) {
              const token = document.createElement("span");
              token.textContent = text;
              cell.replaceChildren(token);
              tokens[i] = token;
              matrix.original[cellIndex].classList.toggle("is-on", value === 1);
            }
            tokens[i].style.transform = "translateY(" + motion.mix(10, 0, passed) + "px)";
            tokens[i].style.opacity = String(motion.mix(.25, 1, passed));
          }
          cell.classList.toggle("is-on", value === 1);
        });
      });
    }, () => {
      gateState[axis][index] = newValue;
      const button = gateButton(axis, index);
      button.setAttribute("aria-pressed", String(Boolean(newValue)));
      $("b", button).textContent = newValue;
      values = gateState[other].map(bit => newValue * bit);
      bands = matrices.map(cells => fillBand(cells, indices, axis, newValue));
      tokens = [];
      const gate = motion.rect(button);
      const cell = motion.rect(matrix.original[indices[0]]);
      const path = axis === "row"
        ? "M" + (gate.x + gate.w) + " " + (gate.y + gate.h / 2) + "H" + cell.x
        : "M" + (gate.x + gate.w / 2) + " " + (gate.y + gate.h) + "V" + cell.y;
      gateSignal = motion.trace(motion.layer(number), path, 5);
    }, () => { updateMatrix(); motion.clear(number); });
  }

  function intersections() {
    let marks;
    return motion.step(690, "Giữ 4/6 gate và 4/9 phần tử", t => marks.forEach((mark, i) => {
      mark.style.opacity = String(.95 * Math.sin(Math.PI * motion.phase(t, i * .06, .8 + i * .06)));
    }), () => {
      marks = matrix.binary.map((cell, i) => {
        if (!gateState.row[Math.floor(i / 3)] || !gateState.column[i % 3]) return null;
        const { x, y, w, h } = motion.rect(cell);
        const mark = svgRect([x + 3, y + 3, w - 6, h - 6], { class: "motion-kept-cell" });
        motion.layer(number).append(mark);
        return mark;
      }).filter(Boolean);
    }, () => motion.clear(number));
  }

  const cancel = () => { motion.clear(number); updateMatrix(); };
  motion.register(number, {
    checkpoint() {
      const { row, column } = gateState;
      return () => {
        gateState.row = [...row];
        gateState.column = [...column];
        updateMatrix();
      };
    },
    run(paused) {
      motion.start(number, [
        motion.step(520, "Tất cả gate bật · M toàn 1", null, () => {
          gateState.row = [1, 1, 1];
          gateState.column = [1, 1, 1];
          updateMatrix();
        }),
        sweep("row", 1, 0), sweep("column", 1, 0), intersections(),
      ], { paused, cancel, finalLabel: "4/6 gate · 4/9 phần tử" });
    },
    change(axis, index) {
      motion.stop();
      motion.start(number, [sweep(axis, index, 1 - gateState[axis][index])], { cancel, finalLabel: "Mask và trọng số đã cập nhật" });
    },
  });
})();
