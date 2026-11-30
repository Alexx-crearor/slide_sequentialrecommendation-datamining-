
(() => {
  const number="25";
  const modelKeys=Object.keys(course.names);
  const stats=courseData.metrics;
  const variantKeys=Object.keys(course.variants);
  const panelE1=$("#course-e1"), panelE2=$("#course-e2"), list=$("#course-e1-list");
  const axis=$("#course-e1-axis");
  const {num,pct,signed,el,textSVG,lineSVG}=course;
  let selected=[], metric="ndcg", k=10, finding=-1, e2Step=-1, mode="e1";
  const percent=(value,digits)=>new Intl.NumberFormat("vi-VN",{style:"percent",minimumFractionDigits:digits,maximumFractionDigits:digits}).format(value);
  const chartMean=key=>Number(num(stats.E1[key]["ndcg@10"][0]));
  const findings=[
    ["Tất cả neural models vượt MostPopular", "5/5", "", modelKeys, "mostpopular"],
    ["GRU4Rec-CE vượt SASRec-BCE và BERT4Rec", "", "Kiến trúc mới hơn chưa chắc cho điểm cao hơn.", ["gru4rec_ce","sasrec_bce","bert4rec"], "gru4rec_ce"],
    ["SASRec-CE vượt SASRec-BCE", "+"+percent(chartMean("sasrec_ce")/chartMean("sasrec_bce")-1,2), "Learning objective ảnh hưởng rõ đến kết quả.", ["sasrec_ce","sasrec_bce"], "sasrec_bce"],
    ["SASRec-CE vượt BERT4Rec", "", "Bidirectional attention chưa chắc hiệu quả hơn causal.", ["sasrec_ce","bert4rec"], "bert4rec"],
    ["FENRec đạt điểm cao nhất", "+"+percent(course.ratio("fenrec","sasrec_ce"),1), "Mức tăng so với SASRec-CE", ["fenrec","sasrec_ce"], "sasrec_ce"],
  ];
  const rows=Object.fromEntries(modelKeys.map(key=>{
    const node=el("button","","course-bar-row");
    node.type="button";
    node.dataset.groupModel=key;
    const bar=el("i","","course-bar"), line=el("i","","course-whisker"), track=el("span","","course-track");
    const value=el("span","","course-bar-value");
    track.setAttribute("aria-hidden","true");
    track.append(bar,line);
    node.append(el("strong",course.names[key]),track,value);
    list.append(node);
    node.addEventListener("click",()=>{
      motion.stop();
      showFinding(-1);
      if (selected.includes(key)) selected=selected.filter(current=>current!==key);
      else selected=[...selected.slice(-1),key];
      compare();
    });
    return [key,{node,line,value}];
  }));
  const keyOfMetric=()=>metric+"@"+k;
  const findingTabs=$("#course-e1-findings"), statement=$("#course-e1-insight");
  findings.forEach(([title],i)=>{
    const button=el("button",String(i+1));
    button.type="button"; button.dataset.finding=String(i);
    button.setAttribute("aria-label",title);
    button.addEventListener("click",()=>presentFinding(i));
    findingTabs.append(button);
  });
  function showFinding(index) {
    finding=index;
    const item=findings[index];
    modelKeys.forEach(key=>{
      const row=rows[key].node;
      row.classList.toggle("insight-focus",Boolean(item?.[3].includes(key)));
      row.classList.toggle("insight-dim",Boolean(item && !item[3].includes(key)));
      row.classList.toggle("insight-reference",key===item?.[4]);
    });
    setPressed("finding",String(index));
    if (!item) {
      statement.replaceChildren(el("p","Nhấn P hoặc chọn một phát hiện."));
      return;
    }
    const [title,value,description]=item;
    statement.replaceChildren();
    if (value) statement.append(el("strong",value,"course-finding-value"));
    statement.append(el("h3",title));
    if (description) statement.append(el("p",description));
    animate(statement,[{opacity:.25,transform:"translateY(7px)"},{opacity:1,transform:"none"}],290);
  }
  function presentFinding(index) {
    motion.stop();
    metric="ndcg"; k=10; selected=[];
    renderE1(true);
    showFinding(index);
  }
  function compare() {
    modelKeys.forEach(key=>rows[key].node.setAttribute("aria-pressed",String(selected.includes(key))));
    const output=$("#course-e1-compare");
    output.replaceChildren();
    if (selected.length!==2) {
      output.append(el("p","Chọn 2 mô hình để xem chênh lệch."));
    } else {
      const [base,model]=selected, key=keyOfMetric();
      const delta=stats.E1[model][key][0]-stats.E1[base][key][0];
      output.append(el("strong",course.names[model]+" − "+course.names[base]),
        el("p",signed(delta)+" tuyệt đối · "+signed(100*course.ratio(model,base,key),2)+"% tương đối"));
    }
  }
  function renderE1(animateRows=false) {
    const key=keyOfMetric();
    setPressed("course-metric",metric); setPressed("course-k",String(k));
    $$("[data-course-k]").forEach(button=>{button.disabled=metric==="mrr"&&button.dataset.courseK!=="10";});
    $("#course-e1-heading").textContent=key.toUpperCase();
    const upper=Math.max(...modelKeys.map(id=>stats.E1[id][key][0]+(stats.E1[id][key][1]??0)));
    const unit=10**Math.floor(Math.log10(upper));
    const max=Math.ceil(upper/unit*2)/2*unit;
    axis.replaceChildren(...Array.from({length:5},(_,i)=>el("span",num(i*max/4,3))));
    const elements=Object.values(rows).map(r=>r.node);
    elements.forEach(node=>{node.getAnimations().forEach(a=>a.cancel());});
    const prior=animateRows ? motion.positions(elements) : null;
    [...modelKeys].sort((a,b)=>stats.E1[b][key][0]-stats.E1[a][key][0]).forEach(id=>{
      const [mean,sd,n]=stats.E1[id][key];
      const {node,line,value}=rows[id];
      list.append(node);
      node.style.setProperty("--bar-size",pct(mean/max,4));
      line.hidden=sd==null;
      if (sd!=null) {
        node.style.setProperty("--whisker-left",pct(Math.max(0,(mean-sd)/max),4));
        node.style.setProperty("--whisker-size",pct(2*sd/max,4));
      }
      value.textContent=num(mean);
      const tooltip=course.names[id]+" "+key.toUpperCase()+" "+num(mean)+" · SD "+num(sd)+" · n="+n;
      node.title=tooltip; node.setAttribute("aria-label",tooltip);
    });
    if (prior && !reducedMotion.matches) elements.forEach(node=>{
      const y=prior.get(node).y-motion.rect(node).y;
      if (Math.abs(y)>1) node.animate([{transform:"translateY("+y+"px)"},{transform:"translateY(0px)"}],{duration:540,easing:"cubic-bezier(.2,.75,.25,1)"});
    });
    compare();
  }
  $$("[data-course-metric]").forEach(button=>button.addEventListener("click",()=>{
    motion.stop(); showFinding(-1); metric=button.dataset.courseMetric; if(metric==="mrr") k=10; renderE1(true);
  }));
  $$("[data-course-k]").forEach(button=>button.addEventListener("click",()=>{
    motion.stop(); showFinding(-1); k=Number(button.dataset.courseK); renderE1(true);
  }));

  const buttons={};
  const tiles=$("#course-variant-list");
  variantKeys.forEach(key=>{
    const button=el("button","","course-variant");
    const [attention,objective]=course.variants[key];
    button.type="button"; button.dataset.variant=key;
    button.append(el("b",key),el("span",attention+" · "+objective),el("strong",num(stats.E2[key]["ndcg@10"][0])),
      el("span","NDCG@10 · SD "+num(stats.E2[key]["ndcg@10"][1])));
    tiles.append(button);
    buttons[key]=button;
    button.addEventListener("click",()=>showVariant(key));
  });
  const attentionGrid=$("#course-attention-grid");
  const cells=Array.from({length:25},()=>el("i"));
  attentionGrid.append(...cells);
  const sequence=["cleanser","serum","cream","sunscreen","remover","toner"];
  const input=Array.from({length:5},()=>el("div","","course-product-token"));
  const targets=Array.from({length:5},()=>el("div","","course-product-token"));
  $("#course-objective-input").append(...input);
  $("#course-objective-targets").append(...targets);
  const bullets=[
    [["Chỉ nhìn quá khứ và hiện tại."],["Dự đoán item tiếp theo."],["Phân biệt positive và sampled negative."]],
    [["Giữ causal attention."],["Giữ next-item learning."],["Thay BCE bằng full-softmax CE.",true],["Item đúng cạnh tranh với toàn catalogue.",true]],
    [["Giữ causal attention và CE."],["Che một số item trong chuỗi.",true],["Học khôi phục item bị che.",true]],
    [["Giữ masked-item learning và CE."],["Mở attention sang hai chiều.",true],["Khai thác ngữ cảnh ở cả hai phía.",true]],
  ];
  function token(node,id,kind="") {
    const state=(id ?? "")+kind;
    if (node.dataset.token===state) return;
    node.dataset.token=state;
    node.classList.toggle("masked",kind==="mask");
    node.classList.toggle("target-restored",kind==="restore");
    node.classList.toggle("token-empty",!id);
    node.replaceChildren();
    if (kind==="mask") node.append(el("b","[MASK]"));
    else if (id) node.append(beauty.picture(id));
    animate(node,[{transform:"translateY(-6px)",opacity:.5},{transform:"translateY(0)",opacity:1}],360);
  }
  function showVariant(key) {
    e2Step=variantKeys.indexOf(key);
    const [attention,objective]=course.variants[key];
    const masked=key==="A3"||key==="A4";
    const bidirectional=key==="A4";
    variantKeys.forEach(id=>{
      buttons[id].setAttribute("aria-pressed",String(id===key));
      buttons[id].classList.remove("top-variant");
    });
    $("#course-attention-name").textContent=attention;
    const objectiveName=$("#course-objective-name");
    if (objectiveName.textContent!==objective) {
      objectiveName.textContent=objective;
      animate(objectiveName,[{opacity:.25,transform:"scale(.90)"},{opacity:1,transform:"scale(1)"}],400);
    }
    objectiveName.classList.toggle("factor-changed",key==="A2"||key==="A3");
    $("#course-objective-note").replaceChildren(...bullets[e2Step].map(([line,changed])=>el("li",line,changed ? "factor-changed" : "")));
    attentionGrid.setAttribute("aria-label",attention+" visibility, 5 vị trí");
    cells.forEach((cell,i)=>{
      const forward=i%5>Math.floor(i/5);
      cell.classList.toggle("allowed",bidirectional||!forward);
      cell.classList.toggle("opened",bidirectional&&forward);
    });
    input.forEach((node,i)=>token(node,sequence[i],masked&&i===2 ? "mask" : ""));
    targets.forEach((node,i)=>token(node,masked ? (i===2 ? sequence[i] : null) : sequence[i+1],masked&&i===2 ? "restore" : ""));
    const example=$("#course-objective-example");
    example.replaceChildren();
    example.hidden=key!=="A1";
    if (key==="A1") example.append(beauty.picture("serum"),el("span","Positive"),beauty.picture("shampoo"),el("span","Sampled negative"));
    highlightCI(e2Step-1);
  }
  const ciSvg=$("#course-ci-plot");
  const ciXs=v=>157+(v+.028)/.062*435;
  ciSvg.setAttribute("viewBox","0 0 625 254");
  [-.02,-.01,0,.01,.02,.03].forEach(v=>{
    const x=ciXs(v);
    lineSVG(ciSvg,x,26,x,202,{class:v?"course-gridline":"course-axis","stroke-dasharray":v?"":"6 4"});
    textSVG(ciSvg,x,225,v.toFixed(2),"course-svg-small","middle");
  });
  textSVG(ciSvg,366,249,"Chênh lệch NDCG@10","course-svg-small","middle");
  const ciTexts=[
    "Full-softmax CE hiệu quả hơn sampled BCE trong thiết lập này.",
    "Next-item learning hiệu quả hơn masked-item learning trong thiết lập causal.",
    "Bidirectional attention cải thiện masked-item learning.",
  ];
  const ciTabs=$("#course-ci-tabs");
  const ciRows=courseData.contrasts.map((record,i)=>{
    const group=svgElement("g",{class:"course-ci-row"}), y=51+57*i;
    ciSvg.append(group);
    textSVG(group,4,y+4,record.pair,"course-svg-text");
    const color=record.diff<0?"#a14d23":"#167b85", x0=ciXs(record.low), x1=ciXs(record.high);
    lineSVG(group,x0,y,x1,y,{stroke:color,"stroke-width":5});
    [x0,x1].forEach(x=>lineSVG(group,x,y-8,x,y+8,{stroke:color,"stroke-width":3}));
    group.append(svgElement("circle",{cx:ciXs(record.diff),cy:y,r:7,fill:color,stroke:"white","stroke-width":1.5}));
    const limits=textSVG(group,4,y+21,"["+num(record.low,5)+", "+num(record.high,5)+"]");
    limits.setAttribute("style","font-size:13px");
    const button=el("button",record.pair); button.type="button"; button.dataset.contrast=String(i);
    button.addEventListener("click",()=>showVariant(variantKeys[i+1]));
    ciTabs.append(button);
    return group;
  });
  const conclusionButton=el("button","Kết luận");
  conclusionButton.type="button"; conclusionButton.dataset.contrast="conclusion";
  conclusionButton.addEventListener("click",conclude);
  ciTabs.append(conclusionButton);
  function highlightCI(index) {
    ciRows.forEach((row,i)=>row.classList.toggle("dim",index>=0&&i!==index));
    setPressed("contrast",String(index));
    const box=$("#course-ci-reading");
    if(index<0) {
      box.replaceChildren(el("p","Chọn một cặp để đọc mức thay đổi."));
      return;
    }
    const [from,to]=variantKeys.slice(index,index+2);
    const ratio=stats.E2[to]["ndcg@10"][0]/stats.E2[from]["ndcg@10"][0]-1;
    box.replaceChildren(el("strong",(ratio>0 ? "+" : "−")+percent(Math.abs(ratio),1)),el("p",ciTexts[index]));
    animate(box,[{opacity:.25,transform:"translateY(5px)"},{opacity:1,transform:"none"}],250);
  }
  function conclude() {
    e2Step=variantKeys.length;
    ciRows.forEach(row=>row.classList.remove("dim"));
    setPressed("contrast","conclusion");
    $("#course-ci-reading").replaceChildren(el("strong","A2 đạt kết quả cao nhất."),
      el("p","Chất lượng gợi ý còn phụ thuộc vào mục tiêu huấn luyện."));
    variantKeys.forEach(key=>buttons[key].classList.toggle("top-variant",key==="A2"));
  }
  function switchMode(next) {
    mode=next;
    panelE1.hidden=mode!=="e1"; panelE2.hidden=mode!=="e2";
    setPressed("course-results",mode);
  }
  $$("[data-course-results]").forEach(button=>button.addEventListener("click",()=>{
    motion.stop(); switchMode(button.dataset.courseResults);
  }));
  course.onStep(number,()=>{
    if(mode==="e1") {
      if(finding+1<findings.length) presentFinding(finding+1);
      else { switchMode("e2"); showVariant("A1"); }
    } else if(e2Step===variantKeys.length-1) conclude();
    else showVariant(variantKeys[(e2Step+1)%(variantKeys.length+1)]);
  }, () => {
    const prior = {mode, finding, metric, k, selected: [...selected], e2Step};
    return () => {
      ({metric, k, selected} = prior);
      renderE1();
      showFinding(prior.finding);
      if (prior.e2Step === variantKeys.length) conclude();
      else showVariant(variantKeys[Math.max(0, prior.e2Step)]);
      e2Step = prior.e2Step;
      switchMode(prior.mode);
    };
  });
  course.reset(number,()=>{
    selected=[];metric="ndcg";k=10;showVariant("A1");e2Step=-1;switchMode("e1");renderE1();showFinding(-1);
  });
})();

(() => {
  const number="26";
  const {num,pct,integer,el,textSVG,lineSVG}=course;
  const keys=Object.keys(course.names).filter(key=>key!=="mostpopular");
  const models=courseData.costs;
  const ndcg=key=>courseData.metrics.E1[key]["ndcg@10"][0];
  const modes={time:["Training (phút · log)",[1,3,10,30,100,150]],latency:["Scoring (ms)",[2.5,3,4,5,6]],memory:["Peak allocated GPU memory (MiB)",[0,100,200,300,400,500]]};
  const costName={time:"Training",latency:"Scoring",memory:"Peak allocated GPU memory"};
  const suffix={time:" phút",latency:" ms",memory:" MiB"};
  const plot=$("#course-scatter"), e7=$("#course-e7"), e8=$("#course-e8");
  const comparison=$("#course-e7-insight"), quality=$("#course-e7-quality");
  const costOrder=["time","latency","memory"];
  const relative=course.ratio("fenrec","sasrec_ce");
  quality.append(el("strong","+"+(100*relative).toFixed(1).replace(".",",")+"%"),el("span","NDCG@10 của FENRec so với SASRec-CE"));
  plot.setAttribute("viewBox","0 0 1090 493");
  const cx=(cost,value)=>{
    const ticks=modes[cost][1], lo=ticks[0], hi=ticks.at(-1);
    const xf=cost==="time"?Math.log: x=>x;
    return 92+(xf(value)-xf(lo))/(xf(hi)-xf(lo))*846;
  };
  const cy=value=>405-value/.065*350;
  const back=svgElement("g"), ticks=svgElement("g");
  plot.append(back,ticks);
  [0,.01,.02,.03,.04,.05,.06].forEach(value=>{
    const y=cy(value);
    lineSVG(back,92,y,938,y,{class:"course-gridline"});
    textSVG(back,76,y+5,num(value,2),"course-svg-small","end");
  });
  textSVG(back,92,32,"NDCG@10","course-svg-text");
  const colors={fenrec:"#00777c",sasrec_ce:"#205e82",gru4rec_ce:"#6f8690",sasrec_bce:"#9a6770",bert4rec:"#744d84"};
  let mode="e7",cost="time",chosen="fenrec",costStep=-1;
  const points=Object.fromEntries(keys.map((key,i)=>{
    const group=svgElement("g",{class:"course-scatter-model",tabindex:0,role:"button","data-cost-model":key,
      "aria-label":"Xem chi phí "+course.names[key]});
    const dot=svgElement("circle",{cx:0,cy:0,r:key==="fenrec"||key==="sasrec_ce"?10:7,fill:colors[key]});
    group.append(dot);
    const title=textSVG(group,12,i%2===0?-10:18,course.names[key],"course-svg-small");
    const click=()=>{motion.stop();select(key);};
    group.addEventListener("click",click);
    group.addEventListener("keydown",event=>{if(["Enter"," "].includes(event.key)){event.preventDefault();click();}});
    plot.append(group);
    return [key,{group,title}];
  }));
  function axis(costKey) {
    ticks.replaceChildren();
    const [name,values]=modes[costKey];
    for(const v of values) {
      const x=cx(costKey,v);
      lineSVG(ticks,x,55,x,407,{class:"course-gridline"});
      textSVG(ticks,x,431,String(v),"course-svg-small","middle");
    }
    textSVG(ticks,518,474,name,"course-svg-text","middle");
  }
  const scatterX=key=>cx(cost,models[key][cost][0]);
  const offsets={gru4rec_ce:-10,sasrec_bce:21,sasrec_ce:20,bert4rec:21,fenrec:-11};
  function place(key,x) {
    const p=points[key];
    p.group.dataset.x=x;
    p.group.setAttribute("transform","translate("+x+" "+cy(ndcg(key))+")");
    p.title.setAttribute("text-anchor",x>840?"end":"start");
    p.title.setAttribute("x",x>840?-12:12);
    p.title.setAttribute("y",offsets[key]);
  }
  function select(key) {
    chosen=key;
    $("#course-cost-model").textContent=course.names[key];
    const stats=$("#course-cost-stats");
    const [value,sd]=models[key][cost];
    stats.replaceChildren(el("strong",num(value,2)+(sd==null?"":" ± "+num(sd,2))+suffix[cost]));
    keys.forEach(id=>points[id].group.classList.toggle("active",id===key));
  }
  function setAxis(next) {
    setPressed("course-cost",next);
    cost=next; axis(cost);
    costStep=costOrder.indexOf(next);
    e7.dataset.axis=next;
    const fen=models.fenrec[next][0], sas=models.sasrec_ce[next][0];
    const ratio=fen/sas;
    const [value,label]={
      time:["≈ "+Math.round(ratio)+"×","Thời gian huấn luyện của FENRec"],
      latency:["Gần tương đương","Thời gian scoring của hai mô hình"],
      memory:["≈ "+ratio.toFixed(1).replace(".",",")+"×","Bộ nhớ GPU của FENRec"],
    }[next];
    comparison.replaceChildren(el("strong",value),el("p",label),el("span",
      "FENRec "+num(fen,2)+suffix[next]+" · SASRec-CE "+num(sas,2)+suffix[next]));
    select(chosen);
    animate(comparison,[{opacity:.25,transform:"translateY(6px)"},{opacity:1,transform:"none"}],260);
  }
  function axisStep(next) {
    let start;
    return motion.step(780,"Di chuyển các mô hình theo "+costName[next],t=>{
      keys.forEach(key=>place(key,motion.mix(start[key],scatterX(key),motion.ease(t))));
    },()=>{
      start=Object.fromEntries(keys.map(key=>[key,Number(points[key].group.dataset.x)]));
      setAxis(next);
    });
  }
  $$("[data-course-cost]").forEach(button=>button.addEventListener("click",()=>
    motion.start(number,[axisStep(button.dataset.courseCost)])));

  const dots=$("#course-miss-dots");
  dots.append(...Array.from({length:100},()=>el("i")));
  const missCount=Math.round(100*courseData.miss);
  $("#course-miss").textContent=pct(courseData.miss);
  const cold=courseData.segments.target_training_popularity.cold_0;
  $("#course-cold").textContent=integer(cold.users)+" cold targets · Recall@10 bằng 0 ở SASRec-CE và FENRec.";
  function groupDots(on) {
    dots.classList.toggle("grouped",on);
    Array.from(dots.children).forEach((node,i)=>{
      const misses=(!on ? (i*37)%100 : i) < missCount;
      node.classList.toggle("miss",misses);
      node.classList.toggle("hit",!misses);
    });
  }
  const graph=$("#course-segments");
  graph.setAttribute("viewBox","0 0 1080 460");
  const series=["sasrec_ce","fenrec"];
  const groupsOf={
    history_length:["1-5","6-10","11-20","21-50","51+"],
    target_training_popularity:["cold_0","1-5","6-10","11-20","21+"],
  };
  const rawMax=Math.max(...Object.values(courseData.segments).flatMap(set=>Object.values(set).flatMap(b=>Object.values(b.scores))));
  const yMax=Math.ceil(rawMax/.04)*.04;
  const baseline=348, height=260;
  for(let j=0;j<=4;j++){
    const y=baseline-j*height/4;
    lineSVG(graph,90,y,1020,y,{class:"course-gridline"});
    textSVG(graph,75,y+5,pct(j*yMax/4,0),"course-svg-small","end");
  }
  textSVG(graph,86,40,"Recall@10","course-svg-text");
  [[740,series[0]],[885,series[1]]].forEach(([x,key])=>{
    graph.append(svgElement("rect",{x,y:20,width:15,height:15,fill:colors[key]}));
    textSVG(graph,x+24,33,course.names[key],"course-svg-small");
  });
  const groupBars=Array.from({length:5},(_,i)=>{
    const x=172+i*188;
    const bars=series.map((key,j)=>{
      const left=x+(j===0?-52:10);
      const rect=svgElement("rect",{x:left,width:40,y:baseline,height:0,fill:colors[key]});
      graph.append(rect);
      const value=textSVG(graph,left+20,baseline-7,"","course-svg-small","middle");
      return {rect,value};
    });
    return {bars,name:textSVG(graph,x,378,"","course-svg-text","middle"),
      sample:textSVG(graph,x,404,"","course-svg-small","middle")};
  });
  const xlabel=textSVG(graph,540,444,"","course-svg-text","middle");
  function binName(key) {return key==="cold_0"?"0 · Cold":key;}
  function showBars(next,t=1,initial=null) {
    setPressed("course-segment",next);
    xlabel.textContent=next==="history_length"?"Số tương tác trong lịch sử":"Số tương tác train của target";
    const values=courseData.segments[next];
    groupsOf[next].forEach((key,i)=>{
      const row=groupBars[i], data=values[key];
      row.name.textContent=binName(key);row.sample.textContent="n="+integer(data.users);
      row.bars.forEach(({rect,value},j)=>{
        const exact=data.scores[series[j]];
        const h=motion.mix(initial ? initial[i][j] : 0,exact/yMax*height,t);
        rect.setAttribute("height",h);rect.setAttribute("y",baseline-h);
        value.setAttribute("y",baseline-h-7);
        value.textContent=pct(exact);
      });
    });
    const rare=courseData.segments.target_training_popularity["1-5"];
    $("#course-segment-reading").textContent=next==="target_training_popularity" ?
      "Nhóm 1–5 tương tác · FENRec "+pct(rare.scores.fenrec)+" và SASRec-CE "+pct(rare.scores.sasrec_ce)+". Cả 2 bằng 0 trên nhóm cold." :
      "Số user trong mỗi phân đoạn lấy từ cùng test cohort. Hai mô hình có thể bỏ lỡ target trên những nhóm khác nhau.";
  }
  function segmentStep(next) {
    let initial;
    return motion.step(790,"Đổi phân đoạn Recall@10",t=>showBars(next,motion.ease(t),initial),()=>{
      initial=groupBars.map(row=>row.bars.map(bar=>Number(bar.rect.getAttribute("height"))));
    });
  }
  $$("[data-course-segment]").forEach(button=>button.addEventListener("click",()=>
    motion.start(number,[segmentStep(button.dataset.courseSegment)])));
  function view(next) {
    mode=next;e7.hidden=next!=="e7";e8.hidden=next!=="e8";setPressed("course-analysis",next);
    motion.slide(number).dataset.analysis=next;
  }
  $$("[data-course-analysis]").forEach(button=>button.addEventListener("click",()=>{motion.stop();view(button.dataset.courseAnalysis);}));
  function checkpoint() {
    const prior = {
      mode, cost, costStep, chosen, grouped: dots.classList.contains("grouped"),
      segment: $('[data-course-segment][aria-pressed="true"]').dataset.courseSegment,
    };
    return () => {
      chosen = prior.chosen;
      setAxis(prior.cost);
      costStep = prior.costStep;
      keys.forEach(key => place(key, scatterX(key)));
      groupDots(prior.grouped);
      showBars(prior.segment);
      view(prior.mode);
    };
  }
  course.story(number,()=>[
    motion.step(520,"E8 · Tỷ lệ miss trên cùng các dự đoán E1",null,()=>{view("e8");groupDots(false);showBars("history_length");}),
    motion.step(1050,"Phân nhóm mô phỏng tỷ lệ hit và miss",null,()=>groupDots(true)),
    segmentStep("target_training_popularity"),
  ], undefined, checkpoint);
  course.onStep(number,()=>{
    if (mode==="e8") return false;
    const next=costOrder[(costStep+1)%costOrder.length];
    motion.start(number,[axisStep(next)]);
  }, checkpoint);
  course.reset(number,()=>{
    course.clean(number); chosen="fenrec"; setAxis("time"); costStep=-1;
    keys.forEach(key=>place(key,scatterX(key))); groupDots(true); showBars("history_length"); view("e7");
  });
})();
