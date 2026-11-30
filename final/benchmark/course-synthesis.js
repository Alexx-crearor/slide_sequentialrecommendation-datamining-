(() => {
  const number = "27";
  const {el} = course;
  const interventions = {
    sas: {attention: "Causal Attention", loss: "Next-item Learning"},
    bert: {attention: "Bidirectional Attention", loss: "Masked-item Learning"},
    tiger: {id: "Semantic ID", retrieve: "Generative Retrieval"},
    fen: {loss: ["Future-enhanced Soft Labels", "Contrastive Learning"]},
    cramer: {retrieve: "Request-aware Recommendation"},
  };
  const nodes = {
    sas: { name: "SASRec", x: 165, y: 112, width: 205 },
    bert: { name: "BERT4Rec", x: 165, y: 348, width: 205 },
    cramer: { name: "CRAMER", x: 474, y: 230, width: 205 },
    tiger: { name: "TIGER", x: 785, y: 230, width: 192 },
    fen: { name: "FENRec", x: 1089, y: 230, width: 205 },
    cl: { name: "CL4SRec / DuoRec", x: 1436, y: 230, width: 275 },
  };
  const edges = [
    { from: "sas", to: "cramer", kind: "tested", port: -16,
      description: "CRAMER đã được thử nghiệm với SASRec làm mô hình nền." },
    { from: "bert", to: "cramer", kind: "tested", port: 16,
      description: "CRAMER cũng được thử nghiệm với BERT4Rec làm mô hình nền." },
    { from: "fen", to: "cl", kind: "tested",
      description: "Bài báo FENRec thử tích hợp tín hiệu huấn luyện của FENRec vào CL4SRec và DuoRec." },
    { from: "tiger", to: "fen", kind: "proposed",
      description: "Đề xuất kết hợp truy hồi sinh của TIGER với tín hiệu học tăng cường từ FENRec." },
    { from: "tiger", to: "cramer", kind: "proposed",
      description: "Đề xuất tích hợp cơ chế điều khiển theo yêu cầu của CRAMER vào TIGER." },
  ];
  const stages = $$("[data-course-stage]");
  const rows = $$("[data-course-row]");
  const keys = Object.keys(interventions);
  let mode, current, edgeIndex;

  const graph = $("#course-compat-graph");
  const reading = $("#course-compat-reading");
  const edgePaths = edges.map(({from, to, kind, port = 0, description}) => {
    const first = nodes[from], second = nodes[to];
    const direction = Math.sign(second.x - first.x);
    const start = first.x + direction * first.width / 2;
    const end = second.x - direction * second.width / 2;
    const mid = (start + end) / 2;
    const targetY = second.y + port;
    const path = svgElement("path", {
      d: `M ${start} ${first.y} C ${mid} ${first.y}, ${mid} ${targetY}, ${end} ${targetY}`,
      class: "course-compat-edge " + kind,
      "data-from": from, "data-to": to,
    });
    const label = svgElement("title");
    label.textContent = description;
    path.append(label);
    graph.append(path);
    return path;
  });
  const vertexGroups = Object.entries(nodes).map(([id, {name, x, y, width}]) => {
    const group = svgElement("g", {class: "course-compat-node", "data-node": id, transform: `translate(${x} ${y})`});
    group.append(svgElement("rect", {x: -width / 2, y: -36, width, height: 72, rx: 13}));
    const label = svgElement("text", {"text-anchor": "middle", "dominant-baseline": "central"});
    label.textContent = name;
    group.append(label);
    graph.append(group);
    return group;
  });

  function view(next) {
    mode = next;
    setPressed("course-framework", mode);
    $("#course-framework-table").hidden = mode !== "compare";
    $("#course-framework-links").hidden = mode !== "combine";
  }

  function focus(key) {
    current = keys.indexOf(key);
    rows.forEach(row => row.classList.toggle("active", row.dataset.courseRow === key));
    setPressed("course-model", key);
    stages.forEach(stage => {
      const words = interventions[key]?.[stage.dataset.courseStage];
      const label = $("span", stage);
      label.replaceChildren(...(words ? [words].flat().map(word => el("small", word)) : []));
      stage.classList.toggle("active", Boolean(words));
      if (words) animate(stage, [{transform: "translateY(7px)", opacity: .63}, {transform: "none", opacity: 1}], 320);
    });
  }

  function showConnection(index) {
    edgeIndex = index;
    const selected = edges[index];
    graph.classList.toggle("has-active-edge", Boolean(selected));
    edgePaths.forEach((path, i) => path.classList.toggle("active", i === index));
    vertexGroups.forEach(node => {
      const id = node.dataset.node;
      const active = selected?.from === id || selected?.to === id;
      node.classList.toggle("active", active);
      node.classList.toggle("proposed", active && selected.kind === "proposed");
    });
    reading.textContent = selected?.description ?? "";
    reading.dataset.kind = selected?.kind ?? "";
    if (selected) animate(edgePaths[index], [{opacity: .35}, {opacity: 1}], 360);
  }

  $$("[data-course-framework]").forEach(button => button.addEventListener("click", () => view(button.dataset.courseFramework)));
  rows.forEach(row => row.addEventListener("click", () => focus(row.dataset.courseRow)));
  course.onStep(number, () => {
    if (mode === "compare") focus(keys[(current + 1) % keys.length]);
    else showConnection((edgeIndex + 1) % edges.length);
  }, () => {
    const tab = mode, model = current, edge = edgeIndex;
    return () => { view(tab); focus(keys[model]); showConnection(edge); };
  });
  course.reset(number, () => { view("compare"); focus(""); showConnection(-1); });
})();

(() => {
  const number = "28";
  const {el} = course;
  const movies = $$("#course-recall-films .demo-item");
  const paths = $(".course-recall-edges");
  const caption = $("#course-recall-caption");
  const takeaway = $("#course-conclusion-line");
  const proposal = $(".course-research-proposal");
  const steps = {
    architecture: {
      tags: ["t₁", "t₂", "t₃", "Phim kế tiếp"],
      lines: ["M125 93 Q500 -60 875 93", "M375 93 Q625 -20 875 93", "M625 93 Q750 22 875 93"],
      text: "Thứ tự xem tạo ngữ cảnh cho phim kế tiếp.",
    },
    objective: {
      tags: ["Đầu vào", "Target ở t₂", "Target ở t₃", "Target ở t₄"],
      lines: ["M125 93 Q250 27 375 93", "M375 93 Q500 27 625 93", "M625 93 Q750 27 875 93"],
      text: "Mỗi đoạn lịch sử tạo một ví dụ dự đoán phim kế tiếp.",
    },
    semantics: {
      tags: ["(7, 1, 4)", "(7, 1, 8)", "(5, 25, 78)", "(7, 1, 9)"],
      lines: ["M125 93 Q250 27 375 93", "M375 93 Q625 -16 875 93"],
      text: "Các mã Semantic ID là ví dụ minh họa. Phim Batman chia sẻ tiền tố (7, 1).",
    },
    intent: {
      tags: ["Batman · Nolan", "Batman · Nolan", "Nolan", "Batman · Nolan"],
      lines: ["M875 16 V93"],
    },
  };
  const order = [...Object.keys(steps), "all"];
  const overlays = movies.map(movie => {
    const tag = el("span", "", "course-recall-overlay");
    movie.append(tag);
    return tag;
  });
  movies.at(-1).classList.add("conclusion-output");

  let index;
  function showRequest() {
    const request = el("strong", "Tôi muốn xem phim Batman do Christopher Nolan đạo diễn.");
    caption.append(request, el("span", "→", "course-request-arrow"), el("span", "The Dark Knight Rises", "course-request-result"));
  }

  function focus(key) {
    index = order.indexOf(key);
    const step = steps[key];
    const last = key === "all";
    setPressed("course-conclusion", key);
    proposal.classList.toggle("is-highlighted", last);
    takeaway.hidden = !last;
    if (last) animate(takeaway, [{opacity: 0, transform: "translateY(8px)"}, {opacity: 1, transform: "none"}], 410);

    overlays.forEach((tag, filmIndex) => {
      tag.textContent = step?.tags[filmIndex] ?? "";
      tag.classList.toggle("related", (key === "semantics" || key === "intent") && filmIndex !== 2);
      if (step) animate(tag, [{opacity: .1, transform: "translateY(8px)"}, {opacity: 1, transform: "none"}], 400);
    });
    paths.replaceChildren(...(step?.lines ?? []).map((d, i) => svgElement("path", {
      d, pathLength: 1, class: "course-recall-" + key, style: "--line-delay:" + i * 100 + "ms",
    })));
    caption.replaceChildren();
    if (key === "intent") showRequest();
    else caption.textContent = step?.text ?? "Lịch sử xem → Phim được gợi ý";
  }

  $$("[data-course-conclusion]").forEach(button => button.addEventListener("click", () => focus(button.dataset.courseConclusion)));
  course.onStep(number, () => focus(order[(index + 1) % order.length]), () => {
    const prior = order[index];
    return () => focus(prior);
  });
  course.reset(number, () => focus(""));
})();
