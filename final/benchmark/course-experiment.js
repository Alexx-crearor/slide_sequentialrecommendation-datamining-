"use strict";

const beauty = (() => {
  const names = {
    cleanser:"Sữa rửa mặt", serum:"Serum", cream:"Kem dưỡng ẩm", sunscreen:"Kem chống nắng",
    remover:"Nước tẩy trang", lipstick:"Son môi", shampoo:"Dầu gội", toner:"Toner",
  };
  const ids = Object.keys(names);
  function picture(id) {
    const i = ids.indexOf(id);
    const node = course.el("span", "", "beauty-picture");
    node.dataset.beauty = id;
    node.style.setProperty("--beauty-x", (i % 4) * 100/3 + "%");
    node.style.setProperty("--beauty-y", i < 4 ? "0%" : "100%");
    node.setAttribute("role", "img");
    node.setAttribute("aria-label", names[id]);
    return node;
  }
  function tile(id, caption = names[id]) {
    const node = course.el("div", "", "beauty-tile");
    node.append(picture(id), course.el("span", caption, "beauty-label"));
    return node;
  }
  return { names, picture, tile };
})();

const setup25 = (() => {
  const number = "25";
  const shell = $("#course-setup"), map = $(".setup-map", shell);
  const graph = $("#course-setup-nodes"), wires = $("#course-setup-wires");
  const detail = $("#course-setup-detail"), heading = $("#course-setup-title"), body = $("#course-setup-body");
  const groupsBar = $("#course-setup-groups"), stepsBar = $("#course-setup-steps");
  const {el} = course;
  const stages = {
    dataset: ["Amazon Beauty", "Review sản phẩm làm đẹp", .50, .070],
    preprocess: ["Preprocessing", "Khử trùng · 5-core · ID · chuỗi", .50, .200],
    split: ["Data Split", "Train · Validation · Test", .50, .335],
    architecture: ["Model Architecture", "6 mô hình trên Amazon Beauty", .50, .470],
    tuning: ["Hyperparameter Tuning", "15 trials · Validation NDCG@10", .25, .625],
    training: ["Model Training", "Forward · loss · backprop · update", .75, .625],
    designs: ["Experimental Design", "E1 · 16 runs     E2 · 12 runs", .50, .785],
  };
  const keys = Object.keys(stages);
  const plans = new Map();
  let active;
  const buttons = Object.fromEntries(keys.map(key => {
    const [title, description, x, y] = stages[key];
    const button = el("button", "", "setup-node");
    button.type = "button";
    button.dataset.setupStage = key;
    button.style.setProperty("--x", (x * 100) + "%");
    button.style.setProperty("--y", (y * 100) + "%");
    button.append(el("strong", title), el("span", description));
    button.addEventListener("click", () => choose(key));
    graph.append(button);
    return [key,button];
  }));
  const links = [
    ["dataset","preprocess"], ["preprocess","split"], ["split","architecture"],
    ["architecture","tuning"], ["architecture","training"], ["tuning","training"],
    ["training","designs"], ["designs","protocol"], ["split","protocol","test"],
  ].map(([from,to,kind]) => {
    const path = svgElement("path", {
      class:"setup-wire" + (kind ? " setup-wire-test" : ""),
      "marker-end":"url(#setup-arrow-tip)",
    });
    wires.append(path);
    return {from,to,kind,path};
  });
  function edges() {
    if (!map.clientWidth) return;
    const w = map.clientWidth, h = map.clientHeight;
    wires.setAttribute("viewBox", "0 0 " + w + " " + h);
    const bounds = key => {
      const btn = key === "protocol" ? $("#course-setup-protocol") : buttons[key];
      const x = btn.offsetLeft, y = btn.offsetTop;
      return {x,y, left:x-btn.offsetWidth/2, right:x+btn.offsetWidth/2, top:y-btn.offsetHeight/2, bottom:y+btn.offsetHeight/2};
    };
    links.forEach(({from,to,kind,path}) => {
      const a = bounds(from), b = bounds(to), mid = (a.bottom + b.top) / 2;
      const x = from === "architecture" ? a.x + (b.x < a.x ? -31 : 31) : a.x;
      const d = kind === "test" ? "M"+a.right+","+a.y+"H"+(w-21)+"V"+b.y+"H"+(b.right+5) :
        from === "tuning" ? "M"+a.right+","+a.y+"H"+(b.left-5) :
        "M"+x+","+a.bottom+"V"+mid+"H"+b.x+"V"+(b.top-5);
      path.setAttribute("d",d);
      path.classList.toggle("is-active",to===active?.key);
    });
  }
  new ResizeObserver(edges).observe(map);

  function row(ids, captions = []) {
    const node = el("div", "", "beauty-row");
    node.append(...ids.map((id,i) => id === "…" || id === "PAD" || id === "MASK" ?
      el("div", id === "MASK" ? "[MASK]" : id, "beauty-tile setup-special setup-" + (id === "…" ? "ellipsis" : id.toLowerCase())) :
      beauty.tile(id,captions[i])));
    return node;
  }
  function block(label, ...children) {
    const box = el("section","","setup-block");
    box.append(el("h3",label),...children);
    return box;
  }
  function arrow(character = "→") {
    const node = el("span",character,"setup-direction");
    node.setAttribute("aria-hidden","true");
    return node;
  }
  function flow(...blocks) {
    const node = el("div","","setup-action-flow");
    blocks.forEach((part,i) => {
      if(i) node.append(arrow());
      node.append(part);
    });
    return node;
  }
  function view(...children) {
    const root = el("div","","setup-view");
    root.append(...children);
    return root;
  }
  function tag(value, cls = "") { return el("span",value,"setup-tag "+cls); }
  function kick(nodes, delay = 80) {
    if (reducedMotion.matches) return;
    nodes.forEach((node,i) => node.animate(
      [{opacity:.22,transform:"translateX(-14px)"},{opacity:1,transform:"none"}],
      {duration:320,delay:Math.min(i*delay,520),fill:"backwards",easing:"cubic-bezier(.22,.61,.36,1)"}));
  }
  function travel(sources, destinations, order = []) {
    if(reducedMotion.matches) return;
    destinations.forEach((node,i)=>{
      const a=motion.rect(sources[order[i] ?? i]), b=motion.rect(node);
      node.animate([{transform:"translate("+(a.x-b.x)+"px,"+(a.y-b.y)+"px)",opacity:.55},
        {transform:"none",opacity:1}],{duration:560,delay:100+i*75,fill:"backwards",easing:"cubic-bezier(.22,.61,.36,1)"});
    });
  }

  function tabs(bar, items, index, handler, attr) {
    bar.hidden = items.length < 2;
    bar.replaceChildren(...items.map((label,i)=>{
      const button=el("button",label);
      button.type="button"; button.dataset[attr]=i;
      button.setAttribute("aria-pressed",String(i===index));
      button.addEventListener("click",()=>handler(i));
      return button;
    }));
  }
  const expand = $("#course-setup-expand");
  function choose(key, group = null, step = 0) {
    if (key===active?.key && group===active?.group && step===active?.step) return;
    const prior = body.querySelector(".setup-view:not(.setup-leaving)");
    const focus = document.activeElement;
    const focusGroup=groupsBar.contains(focus), focusStep=stepsBar.contains(focus);
    active = key ? {key,group,step} : null;
    shell.classList.toggle("is-focused",Boolean(key));
    detail.parentElement.inert = !key;
    keys.forEach(id => buttons[id].setAttribute("aria-pressed",String(id===key)));
    if (!key) {
      groupsBar.hidden=stepsBar.hidden=true;
      body.replaceChildren();
      heading.textContent="";
      edges();
      return;
    }
    const {groups,summary} = plans.get(key);
    const detailed = group !== null;
    heading.textContent = stages[key][0];
    expand.textContent = detailed ? "Tóm tắt" : "Xem chi tiết";
    expand.setAttribute("aria-expanded",String(detailed));
    const current = detailed ? groups[group] : null;
    tabs(groupsBar,detailed ? groups.map(def=>def.name) : [],group,index=>choose(key,index),"setupGroup");
    tabs(stepsBar,detailed ? current.steps.map(def=>def[0]) : [],step,index=>choose(key,group,index),"setupSubstep");
    if (focusGroup) $("[aria-pressed=true]",groupsBar)?.focus({preventScroll:true});
    if (focusStep) $("[aria-pressed=true]",stepsBar)?.focus({preventScroll:true});
    const [label, render] = detailed ? current.steps[step] : [stages[key][0],summary];
    const content = render(index=>choose(key,index ?? 0));
    content.dataset.setupScene=key;
    content.dataset.setupView=detailed ? "detail" : "summary";
    if (detailed) {
      content.dataset.setupGroup=group;
      content.dataset.setupStep=step;
    }
    content.setAttribute("aria-label",label);
    body.replaceChildren(content);
    if (prior && !reducedMotion.matches) {
      prior.classList.add("setup-leaving");
      prior.inert=true;
      body.append(prior);
      prior.animate([{opacity:1,transform:"none"},{opacity:0,transform:"scale(.96) translateX(-16px)"}],
        {duration:140,easing:"ease-out"}).finished.then(()=>prior.remove(),()=>prior.remove());
    }
    animate(content,[{opacity:.35,transform:"translateX(16px) scale(.99)"},{opacity:1,transform:"none"}],270);
    content.play?.();
    edges();
  }
  function advance() {
    const next=keys[keys.indexOf(active?.key)+1];
    choose(next ?? null);
  }
  expand.addEventListener("click",()=>{
    if (active) choose(active.key,active.group===null ? 0 : null);
  });
  $("#course-setup-overview").addEventListener("click", () => {
    const key=active?.key;
    choose(null);
    buttons[key]?.focus();
  });
  course.onStep(number, advance, () => {
    const prior = active;
    return () => choose(prior?.key ?? null, prior?.group, prior?.step);
  });
  course.reset(number,()=>choose(null));
  return { el, row, block, arrow, flow, view, tag, kick, travel, register:(key,groups,summary)=>plans.set(key,{groups,summary}) };
})();
