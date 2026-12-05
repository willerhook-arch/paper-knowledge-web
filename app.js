// 知识网主逻辑：加载数据、绘图、点击弹出详情、搜索、图例筛选
(function () {
  const { renderMD, esc } = window.KG_RENDER;
  const PAPERS = window.KG_PAPERS || {};
  const VAULT = window.KG_VAULT || "个人研究库";
  const TYPES = window.KG_EDGE_TYPES;
  const LIST = window.KG_GRAPH_LIST;
  const $ = (id) => document.getElementById(id);

  let cy = null;
  let current = null;            // 当前图 id
  const hiddenTypes = new Set();

  // ---------- 数据加载（file:// 下用动态 script 标签） ----------
  function loadScript(src) {
    return new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = () => fail(new Error("加载失败 " + src));
      document.body.appendChild(s);
    });
  }
  async function loadGraphs() {
    window.KG_GRAPHS = window.KG_GRAPHS || {};
    for (const g of LIST.filter((g) => g.built)) {
      try { await loadScript(`data/graph-${g.id}.js`); } catch (e) { console.error(e); }
    }
  }

  // ---------- 工具 ----------
  const graphTitle = (id) => (LIST.find((g) => g.id === id) || {}).title || id;
  const obsidianURL = (path) =>
    `obsidian://open?vault=${encodeURIComponent(VAULT)}&file=${encodeURIComponent(path.replace(/\.md$/, ""))}`;
  function paperHTML(stem) {
    const p = PAPERS[stem];
    if (!p) return `<div class="paper"><span class="t">${esc(stem)}</span> <span class="y">（未找到笔记）</span></div>`;
    const links = [`<a href="${obsidianURL(p.path)}">笔记</a>`];
    if (p.pdf) links.push(`<a href="${obsidianURL(p.pdf)}">PDF</a>`);
    return `<div class="paper"><span class="t">${esc(stem.split(" - ")[0])}</span>
      <span>${esc(p.title)}</span><span class="y">${esc(String(p.year || ""))}</span>${links.join("")}
      <div class="one">${renderMD(p.oneLine, true)}</div></div>`;
  }

  // ---------- 学科下拉选择 ----------
  function buildSelector() {
    const sel = $("graph-select");
    sel.innerHTML = LIST.map((g) =>
      `<option value="${g.id}">${esc(g.title)}${g.built && window.KG_GRAPHS[g.id] ? "" : "（待建）"}</option>`).join("");
    sel.value = current;
    sel.onchange = () => showGraph(sel.value);
  }

  // ---------- 中心知识点分组染色 ----------
  // 度数明显高于平均的节点是中心知识点；与它直接相连的节点归入它的组（相邻多个中心时归度数最高的）。
  const PALETTE = [
    { hub: "#b45309", light: "#fef3c7", mid: "#d97706" },   // 琥珀
    { hub: "#1d4ed8", light: "#dbeafe", mid: "#3b82f6" },   // 蓝
    { hub: "#047857", light: "#d1fae5", mid: "#10b981" },   // 绿
    { hub: "#6d28d9", light: "#ede9fe", mid: "#8b5cf6" },   // 紫
    { hub: "#be123c", light: "#ffe4e6", mid: "#f43f5e" },   // 玫红
    { hub: "#0f766e", light: "#ccfbf1", mid: "#14b8a6" },   // 青
  ];
  const NEUTRAL = { fill: "#ffffff", border: "#a3a9b3", text: "#1f2328", edge: "#c3c8d0" };
  function computeClusters(data) {
    const deg = {}, adj = {};
    data.nodes.forEach((n) => { deg[n.id] = 0; adj[n.id] = new Set(); });
    data.edges.forEach((e) => {
      if (!(e.source in deg) || !(e.target in deg)) return;
      deg[e.source]++; deg[e.target]++; adj[e.source].add(e.target); adj[e.target].add(e.source);
    });
    const avg = data.edges.length * 2 / Math.max(1, data.nodes.length);
    const hubs = data.hubs || Object.keys(deg)
      .filter((id) => deg[id] >= Math.max(6, 1.5 * avg))
      .sort((a, b) => deg[b] - deg[a])
      .slice(0, PALETTE.length);
    const group = {};
    hubs.forEach((h, i) => (group[h] = i));
    Object.keys(deg).forEach((id) => {
      if (id in group) return;
      const near = hubs.filter((h) => adj[id].has(h)).sort((a, b) => deg[b] - deg[a]);
      if (near.length) group[id] = hubs.indexOf(near[0]);
    });
    return { hubs, group, deg };
  }

  // ---------- 图例 ----------
  function buildLegend(clusters) {
    const el = $("legend");
    const data = window.KG_GRAPHS[current];
    let html = `<button class="legend-close" title="收起图例">‹</button>`;
    if (clusters && clusters.hubs.length) {
      html += `<div class="title">中心知识点（点击定位）</div>`;
      clusters.hubs.forEach((h, i) => {
        const n = data.nodes.find((x) => x.id === h);
        html += `<div class="hub-item" data-hub="${h}"><span class="dot" style="background:${PALETTE[i].hub}"></span>${esc(n.label)}</div>`;
      });
      html += `<div class="sep"></div>`;
    }
    html += `<div class="title">联系类型（点击筛选）</div>`;
    el.innerHTML = html;
    el.querySelectorAll(".hub-item").forEach((d) => (d.onclick = () => selectNode(d.dataset.hub, true)));
    el.querySelector(".legend-close").onclick = () => setLegendCollapsed(true);
    for (const [k, t] of Object.entries(TYPES)) {
      const lab = document.createElement("label");
      lab.innerHTML = `<input type="checkbox" ${hiddenTypes.has(k) ? "" : "checked"}>
        <span class="ls ${k === "counter" ? "dashed" : ""}"></span>${t.name}`;
      lab.querySelector("input").onchange = (e) => {
        e.target.checked ? hiddenTypes.delete(k) : hiddenTypes.add(k);
        applyFilter();
      };
      el.appendChild(lab);
    }
  }
  function applyFilter() {
    if (!cy) return;
    cy.edges().forEach((e) => e.style("display", hiddenTypes.has(e.data("type")) ? "none" : "element"));
  }

  // ---------- 绘图 ----------
  // 按标签文字计算节点尺寸（论文越多，节点越大）
  const measureCtx = document.createElement("canvas").getContext("2d");
  // 预先把标签断好行（显式 \n），之后缩放时只按比例放大，不再重新断行——避免转动时换行位置来回跳、文字闪烁
  function wrapLabel(label, maxW) {
    const tokens = label.match(/[A-Za-z0-9α-ωΑ-Ω'’()\[\]\/.,:;+\-–—²³_^{}]+\s*|\s+|./gu) || [label];
    const lines = []; let cur = "";
    for (const t of tokens) {
      const cand = cur + t;
      if (cur && measureCtx.measureText(cand.trimEnd()).width > maxW) { lines.push(cur.trimEnd()); cur = t.trimStart(); }
      else cur = cand;
    }
    if (cur.trim()) lines.push(cur.trimEnd());
    return lines;
  }
  function nodeSize(label, weight, hub) {
    const big = hub || weight >= 6;
    const fs = hub ? 15 : big ? 14 : 13, maxW = 120;
    measureCtx.font = `${big ? "bold" : "500"} ${fs}px -apple-system, "PingFang SC", sans-serif`;
    let lines = wrapLabel(label, maxW);
    if (lines.length > 1) {   // 均衡各行长度，避免最后一行只剩一两个字
      const n = lines.length, total = measureCtx.measureText(label).width;
      for (let w = total / n; w <= maxW; w += 4) { const L = wrapLabel(label, w); if (L.length <= n) { lines = L; break; } }
    }
    const tw = Math.max(...lines.map((l) => measureCtx.measureText(l).width));
    const pad = (hub ? 12 : 8) + Math.min(weight, 10) * 0.8;
    return { w: tw + 2 * pad, h: lines.length * fs * 1.3 + 2 * pad, fs, text: lines.join("\n") };
  }

  // ---------- 3D 布局：节点排在一个球面上（球面上的力导向），相关的节点靠在一起 ----------
  function seededRandom(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return () => { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  }
  function layout3D(data, seed) {
    const rnd = seededRandom(seed);
    const ids = data.nodes.map((n) => n.id), idx = {};
    ids.forEach((id, i) => (idx[id] = i));
    const N = ids.length;
    const R = 62 * Math.sqrt(N);
    const norm = (p) => { const l = Math.hypot(...p) || 1; return p.map((v) => (v / l) * R); };
    let P = ids.map(() => norm([rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1]));
    const E = data.edges.filter((e) => e.source in idx && e.target in idx).map((e) => [idx[e.source], idx[e.target]]);
    const k = R * Math.sqrt((4 * Math.PI) / N);   // 球面上每个节点平均占的“边长”
    let temp = R * 0.3;
    for (let it = 0; it < 600; it++) {
      const D = P.map(() => [0, 0, 0]);
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const d = [P[i][0] - P[j][0], P[i][1] - P[j][1], P[i][2] - P[j][2]];
        const dist = Math.hypot(...d) || 0.01, f = (k * k) / dist;
        for (let c = 0; c < 3; c++) { D[i][c] += (d[c] / dist) * f; D[j][c] -= (d[c] / dist) * f; }
      }
      for (const [a, b] of E) {
        const d = [P[a][0] - P[b][0], P[a][1] - P[b][1], P[a][2] - P[b][2]];
        const dist = Math.hypot(...d) || 0.01, f = (dist * dist) / k;
        for (let c = 0; c < 3; c++) { D[a][c] -= (d[c] / dist) * f; D[b][c] += (d[c] / dist) * f; }
      }
      P = P.map((p, i) => {
        const len = Math.hypot(...D[i]) || 1, m = Math.min(len, temp);
        return norm([0, 1, 2].map((c) => p[c] + (D[i][c] / len) * m));   // 每步投影回球面
      });
      temp = Math.max(R * 0.005, temp * 0.993);
    }
    const out = {};
    ids.forEach((id, i) => (out[id] = P[i]));
    return { pos: out, R };
  }

  // ---------- 旋转的球形网络：转到正面的节点字变大，背面变小变淡；鼠标停在节点或连线上时暂停 ----------
  const globe = { pos: {}, R: 400, angle: 0, tiltX: -0.3, last: 0, hover: false, stopped: false, drag: null, raf: 0, size: {} };
  const AXIS_SPEED = (2 * Math.PI) / 70000;   // 约 70 秒转一圈
  function project(p) {
    const ca = Math.cos(globe.angle), sa = Math.sin(globe.angle);
    const x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1];
    const ct = Math.cos(globe.tiltX), st = Math.sin(globe.tiltX);
    const y2 = y * ct - z * st, z2 = y * st + z * ct;
    const cam = globe.R * 3.2, s = cam / (cam - z2);   // 透视：越近越大
    return { x: x * s, y: y2 * s, z: z2, s };
  }
  function renderGlobe() {
    if (!cy) return;
    const R = globe.R, depth = {};
    cy.batch(() => {
      cy.nodes().forEach((n) => {
        const p = globe.pos[n.id()]; if (!p) return;
        const q = project(p);
        const t = (q.z + R) / (2 * R);            // 0 = 背面最远，1 = 正面最近
        depth[n.id()] = t;
        const sz = globe.size[n.id()];
        const f = q.s * (0.6 + 0.5 * t);           // 正面放大、背面缩小
        const faded = n.hasClass("faded"), focused = n.hasClass("hl") || n.selected();
        n.position({ x: q.x, y: q.y });
        n.style({
          width: sz.w * f, height: sz.h * f, "font-size": sz.fs * f,
          opacity: faded ? 0.08 : focused ? 1 : 0.15 + 0.85 * Math.pow(t, 1.4),
          "z-index": Math.round(t * 1000) + (n.selected() ? 2000 : focused ? 1000 : 0),
        });
      });
      cy.edges().forEach((e) => {
        const t = ((depth[e.source().id()] || 0) + (depth[e.target().id()] || 0)) / 2;
        const hl = e.hasClass("hl") || e.selected();
        const base = e.selected() ? 4.5 : e.hasClass("hl") ? 3 : e.hasClass("hover") ? 4 : e.data("inGroup") ? 2.2 : 1.5;
        e.style({
          width: base * (0.6 + 0.8 * t),
          opacity: e.hasClass("faded") ? 0.04 : hl ? 1 : 0.08 + 0.82 * Math.pow(t, 1.6),
          "z-index": Math.round(t * 1000) - 1 + (hl ? 1000 : 0),
        });
      });
    });
  }
  function startGlobe() {
    stopGlobe();
    globe.last = performance.now();
    const step = (now) => {
      const dt = Math.min(now - globe.last, 100); globe.last = now;
      if (!globe.hover && !globe.stopped && !globe.drag && !document.hidden) globe.angle += AXIS_SPEED * dt;
      renderGlobe();
      globe.raf = requestAnimationFrame(step);
    };
    globe.raf = requestAnimationFrame(step);
  }
  function stopGlobe() { if (globe.raf) cancelAnimationFrame(globe.raf); globe.raf = 0; }

  // 视角操作：空白处左键拖动 = 转球；右键或 Shift+拖动 = 平移；滚轮 = 以鼠标位置为中心缩放
  let viewBound = false;
  // 图例可向左收起，状态记在 localStorage
  function setLegendCollapsed(c) {
    $("graph-wrap").classList.toggle("legend-collapsed", c);
    localStorage.setItem("kg.legendCollapsed", c ? "1" : "0");
  }
  $("legend-tab").onclick = () => setLegendCollapsed(false);
  setLegendCollapsed(localStorage.getItem("kg.legendCollapsed") === "1");

  function setupView() {
    if (viewBound) return;
    viewBound = true;
    const el = $("cy");
    el.style.cursor = "grab";
    el.addEventListener("contextmenu", (e) => e.preventDefault());
    el.addEventListener("mousedown", (e) => {
      if (!cy || globe.hover) return;          // 按在节点/连线上时交给点击
      const mode = e.button === 2 || e.shiftKey ? "pan" : e.button === 0 ? "rotate" : null;
      if (!mode) return;
      globe.drag = { mode, x: e.clientX, y: e.clientY, a: globe.angle, t: globe.tiltX, pan: { ...cy.pan() }, moved: false };
      el.style.cursor = mode === "pan" ? "move" : "grabbing";
    }, true);
    window.addEventListener("mousemove", (e) => {
      const d = globe.drag; if (!d || !cy) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true;
      if (d.mode === "rotate") {
        globe.angle = d.a + dx * 0.006;
        globe.tiltX = Math.max(-1.4, Math.min(1.4, d.t - dy * 0.006));
      } else cy.pan({ x: d.pan.x + dx, y: d.pan.y + dy });
    });
    window.addEventListener("mouseup", () => {
      if (globe.drag) { globe.lastDragMoved = globe.drag.moved; globe.drag = null; el.style.cursor = "grab"; }
    });
    el.addEventListener("wheel", (e) => {
      if (!cy) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const level = Math.max(0.15, Math.min(4, cy.zoom() * Math.pow(1.0018, -e.deltaY)));
      cy.zoom({ level, renderedPosition: { x: e.clientX - r.left, y: e.clientY - r.top } });
    }, { passive: false });
    $("vc-in").onclick = () => zoomBy(1.25);
    $("vc-out").onclick = () => zoomBy(0.8);
    $("vc-reset").onclick = resetView;
    $("vc-pause").onclick = () => {
      globe.stopped = !globe.stopped;
      $("vc-pause").textContent = globe.stopped ? "▶" : "❚❚";
      $("vc-pause").title = globe.stopped ? "继续转动" : "暂停转动";
    };
  }
  function zoomBy(k) {
    if (!cy) return;
    cy.zoom({ level: Math.max(0.15, Math.min(4, cy.zoom() * k)), renderedPosition: { x: cy.width() / 2, y: cy.height() / 2 } });
  }
  function resetView() {
    if (!cy) return;
    cy.zoom(Math.min(cy.width(), cy.height()) / (globe.R * 2 * 1.45));
    cy.pan({ x: cy.width() / 2, y: cy.height() / 2 });
    globe.tiltX = -0.3;
  }
  // 把某个节点平滑转到正前方
  function rotateTo(id) {
    const p = globe.pos[id]; if (!p) return;
    let target = Math.atan2(-p[0], p[2]);
    const from = globe.angle;
    target += Math.round((from - target) / (2 * Math.PI)) * 2 * Math.PI;   // 走最近的方向
    const fromTilt = globe.tiltX, start = performance.now(), dur = 800;
    const toTilt = Math.max(-1.2, Math.min(1.2, Math.atan2(p[1], Math.hypot(p[0], p[2]))));
    const tick = (now) => {
      const k = Math.min(1, (now - start) / dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      globe.angle = from + (target - from) * e;
      globe.tiltX = fromTilt + (toTilt - fromTilt) * e;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function showGraph(id) {
    current = id;
    stopGlobe();
    const data = window.KG_GRAPHS[id];
    buildSelector();
    const empty = $("graph-empty");
    if (!data) {
      if (cy) { cy.destroy(); cy = null; }
      $("legend").classList.add("hidden");
      $("view-controls").classList.add("hidden");
      empty.classList.remove("hidden");
      empty.innerHTML = `「${esc(graphTitle(id))}」这张知识网还没有建立。<br>在 data/graphs.js 中把它设为 built: true 并添加 data/graph-${esc(id)}.js 即可。`;
      return;
    }
    $("legend").classList.remove("hidden");
    $("view-controls").classList.remove("hidden");
    empty.classList.add("hidden");
    const clusters = computeClusters(data);
    const nodeIds = new Set(data.nodes.map((n) => n.id));
    const g3 = layout3D(data, id + ":" + (localStorage.getItem("kg.seed." + id) || "0"));
    globe.pos = g3.pos; globe.R = g3.R; globe.size = {};
    const elements = [
      ...data.nodes.map((n) => {
        const weight = (n.papers || []).length;
        const g = clusters.group[n.id], hub = clusters.hubs.includes(n.id);
        const pal = g === undefined ? null : PALETTE[g];
        const colors = !pal ? { bg: NEUTRAL.fill, bd: NEUTRAL.border, fg: NEUTRAL.text }
          : hub ? { bg: pal.hub, bd: pal.hub, fg: "#ffffff" }
          : { bg: pal.light, bd: pal.mid, fg: "#1f2328" };
        const sz = nodeSize(n.label, weight, hub);
        globe.size[n.id] = sz;
        const q = project(g3.pos[n.id]);
        return { data: { id: n.id, label: sz.text, name: n.label, weight, hub, cross: (n.alsoIn || []).length > 0, ...colors, ...sz },
          position: { x: q.x, y: q.y } };
      }),
      ...data.edges
        .filter((e) => nodeIds.has(e.source) && nodeIds.has(e.target))
        .map((e, i) => {
          const gs = clusters.group[e.source], gt = clusters.group[e.target];
          const lc = gs !== undefined && gs === gt ? PALETTE[gs].mid : NEUTRAL.edge;
          return { data: { id: `e${i}`, source: e.source, target: e.target, type: e.type, idx: i, lc, inGroup: lc !== NEUTRAL.edge } };
        }),
    ];
    if (cy) cy.destroy();
    cy = cytoscape({
      container: $("cy"),
      elements,
      minZoom: 0.15, maxZoom: 4,
      autoungrabify: true,          // 节点位置由球的转动决定
      userPanningEnabled: false,    // 平移、缩放由下面 setupView 自己处理
      userZoomingEnabled: false,
      boxSelectionEnabled: false,
      style: [
        { selector: "node", style: {
          "label": "data(label)", "text-valign": "center", "text-halign": "center",
          "font-size": "data(fs)", "color": "data(fg)", "text-wrap": "wrap", "text-max-width": 100000,
          "shape": "round-rectangle", "background-color": "data(bg)",
          "border-width": 1.5, "border-color": "data(bd)",
          "width": "data(w)", "height": "data(h)", "font-weight": 500, "z-index-compare": "manual",
        } },
        { selector: "node[?cross]", style: { "border-style": "double", "border-width": 3.5 } },
        { selector: "node[weight >= 6]", style: { "font-weight": "bold" } },
        { selector: "node[?hub]", style: { "font-weight": "bold", "border-width": 0,
          "underlay-color": "data(bg)", "underlay-padding": 5, "underlay-opacity": 0.2, "underlay-shape": "round-rectangle" } },
        { selector: "edge", style: {
          "width": 1.6, "curve-style": "straight", "line-color": "data(lc)", "opacity": 0.9, "overlay-padding": 6,
          "z-index-compare": "manual",
        } },
        { selector: "edge[type = 'counter']", style: { "line-style": "dashed" } },
        { selector: "node.hl", style: { "border-width": 3 } },
        { selector: "node:selected", style: { "border-color": "#111827", "border-width": 3.5 } },
        { selector: "node.hover", style: { "border-color": "#111827", "border-width": 2.5 } },
      ],
      layout: { name: "preset" },
    });
    buildLegend(clusters);
    cy.on("mouseover", "node, edge", (ev) => { globe.hover = true; ev.target.addClass("hover"); $("cy").style.cursor = "pointer"; });
    cy.on("mouseout", "node, edge", (ev) => { globe.hover = false; ev.target.removeClass("hover"); $("cy").style.cursor = "grab"; });
    $("cy").onmouseleave = () => { globe.hover = false; cy && cy.elements(".hover").removeClass("hover"); };
    cy.on("tap", "node", (ev) => selectNode(ev.target.id(), true));
    cy.on("tap", "edge", (ev) => selectEdge(ev.target.data("idx")));
    cy.on("tap", (ev) => { if (ev.target === cy && !globe.lastDragMoved) clearSelection(); globe.lastDragMoved = false; });
    setupView();
    applyFilter();
    resetView();
    startGlobe();
  }

  function relayout() {
    if (!current || !window.KG_GRAPHS[current]) return;
    const k = "kg.seed." + current;
    localStorage.setItem(k, String((parseInt(localStorage.getItem(k) || "0", 10) || 0) + 1));
    showGraph(current);
  }

  function highlight(eles) {
    cy.elements().removeClass("hl").addClass("faded");
    eles.removeClass("faded").addClass("hl");
  }
  function clearSelection() {
    if (!cy) return;
    cy.elements().removeClass("faded hl");
    window.KG_CHAT.setFocus(null);
  }

  // ---------- 详情：节点 ----------
  function selectNode(id, center) {
    const data = window.KG_GRAPHS[current];
    const n = data.nodes.find((x) => x.id === id);
    if (!n) return;
    const ele = cy.getElementById(id);
    cy.elements().unselect(); ele.select();
    highlight(ele.closedNeighborhood());
    if (center) rotateTo(id);

    const nbrs = data.edges
      .filter((e) => e.source === id || e.target === id)
      .map((e) => ({ edge: e, other: data.nodes.find((x) => x.id === (e.source === id ? e.target : e.source)) }))
      .filter((x) => x.other);
    const el = $("detail");
    el.innerHTML = `
      <h2>${esc(n.label)}</h2>
      <div class="md">${renderMD(n.intro)}</div>
      <h3>相邻知识（${nbrs.length}）</h3>
      <div class="chips">${nbrs.map((x, i) =>
        `<span class="chip" data-edge="${data.edges.indexOf(x.edge)}" title="${esc(TYPES[x.edge.type]?.name || "")}">
          <span class="sw" style="display:inline-block;width:8px;height:8px;border-radius:4px;background:${TYPES[x.edge.type]?.color}"></span>
          ${esc(x.other.label)}</span>`).join("")}</div>
      <h3>相关论文（${(n.papers || []).length}）</h3>
      ${(n.papers || []).map(paperHTML).join("")}
      ${(n.alsoIn || []).length ? `<div class="also">也出现在：${n.alsoIn.map((a) => {
        const [g, tid = n.id] = a.split(":");
        return window.KG_GRAPHS[g]
          ? `<a href="#" class="also-link" data-g="${esc(g)}" data-id="${esc(tid)}">${esc(graphTitle(g))}</a>`
          : esc(graphTitle(g)) + "（待建）";
      }).join("、")}</div>` : ""}
    `;
    el.querySelectorAll(".chip[data-edge]").forEach((c) => (c.onclick = () => selectEdge(+c.dataset.edge)));
    el.querySelectorAll(".also-link").forEach((a) => (a.onclick = (ev) => {
      ev.preventDefault();
      const g = a.dataset.g, tid = a.dataset.id;
      const sel = document.getElementById("graph-select");
      if (sel) sel.value = g;
      showGraph(g);
      setTimeout(() => { if (window.KG_GRAPHS[g].nodes.some((x) => x.id === tid)) selectNode(tid, true); }, 60);
    }));
    el.scrollTop = 0;
    window.KG_CHAT.setFocus({ kind: "node", graph: current, id, label: n.label, context: () => nodeContext(n, nbrs) });
  }

  // ---------- 详情：连线 ----------
  function selectEdge(idx) {
    const data = window.KG_GRAPHS[current];
    const e = data.edges[idx];
    if (!e) return;
    const a = data.nodes.find((x) => x.id === e.source), b = data.nodes.find((x) => x.id === e.target);
    const ele = cy.edges(`[idx = ${idx}]`);
    cy.elements().unselect(); ele.select();
    highlight(ele.union(ele.connectedNodes()));
    const t = TYPES[e.type] || { name: e.type, color: "#999" };
    const el = $("detail");
    el.innerHTML = `
      <div class="edge-ends"><span class="chip" data-node="${a.id}">${esc(a.label)}</span>
        <span class="badge" style="background:${t.color}">${t.name}</span>
        <span class="chip" data-node="${b.id}">${esc(b.label)}</span></div>
      <div class="md">${renderMD(e.explanation)}</div>
      <h3>出处论文（${(e.papers || []).length}）</h3>
      ${(e.papers || []).map(paperHTML).join("")}
    `;
    el.querySelectorAll(".chip[data-node]").forEach((c) => (c.onclick = () => selectNode(c.dataset.node, true)));
    el.scrollTop = 0;
    window.KG_CHAT.setFocus({ kind: "edge", graph: current, id: `${e.source}~${e.target}`,
      label: `${a.label} ⟷ ${b.label}`, context: () => edgeContext(e, a, b) });
  }

  // ---------- 给 AI 的上下文 ----------
  function paperContext(stems) {
    return (stems || []).map((s) => {
      const p = PAPERS[s];
      if (!p) return `- ${s}`;
      return `- ${s} (${p.year})：${p.oneLine}` + (p.results ? `\n  主要结果：${p.results.replace(/\n/g, " ")}` : "");
    }).join("\n");
  }
  function nodeContext(n, nbrs) {
    return [
      `【当前知识网】${graphTitle(current)}`,
      `【当前节点】${n.label}`,
      `【节点介绍】\n${n.intro}`,
      `【相邻节点与联系】\n` + nbrs.map((x) => `- ${x.other.label}（${TYPES[x.edge.type]?.name}）：${x.edge.explanation}`).join("\n"),
      `【相关论文笔记摘要】\n${paperContext(n.papers)}`,
    ].join("\n\n");
  }
  function edgeContext(e, a, b) {
    return [
      `【当前知识网】${graphTitle(current)}`,
      `【当前联系】${a.label} ⟷ ${b.label}（类型：${TYPES[e.type]?.name}）`,
      `【联系说明】\n${e.explanation}`,
      `【节点「${a.label}」介绍】\n${a.intro}`,
      `【节点「${b.label}」介绍】\n${b.intro}`,
      `【出处论文笔记摘要】\n${paperContext(e.papers)}`,
    ].join("\n\n");
  }

  // ---------- 搜索 ----------
  function setupSearch() {
    const box = $("search"), res = $("search-results");
    box.addEventListener("input", () => {
      const q = box.value.trim().toLowerCase();
      if (!q) { res.classList.add("hidden"); return; }
      const hits = [];
      for (const [gid, g] of Object.entries(window.KG_GRAPHS)) {
        for (const n of g.nodes) {
          if (n.label.toLowerCase().includes(q) || n.intro.toLowerCase().includes(q))
            hits.push({ kind: "节点", text: n.label, sub: graphTitle(gid), go: () => { showGraph(gid); selectNode(n.id, true); } });
        }
        for (const n of g.nodes) {
          for (const s of n.papers || []) {
            if (s.toLowerCase().includes(q) || (PAPERS[s]?.title || "").toLowerCase().includes(q))
              hits.push({ kind: "论文", text: s, sub: "→ " + n.label, go: () => { showGraph(gid); selectNode(n.id, true); } });
          }
        }
      }
      res.innerHTML = "";
      hits.slice(0, 30).forEach((h) => {
        const d = document.createElement("div");
        d.innerHTML = `<span class="kind">${h.kind}</span>${esc(h.text)} <span class="kind">${esc(h.sub)}</span>`;
        d.onclick = () => { res.classList.add("hidden"); box.value = ""; h.go(); };
        res.appendChild(d);
      });
      if (!hits.length) res.innerHTML = `<div class="kind">没有匹配</div>`;
      res.classList.remove("hidden");
    });
    document.addEventListener("click", (e) => { if (!res.contains(e.target) && e.target !== box) res.classList.add("hidden"); });
  }

  // ---------- 侧栏宽度 ----------
  function setupSplitter() {
    const sp = $("splitter");
    const w = localStorage.getItem("kg.sideW");
    if (w) document.documentElement.style.setProperty("--side-w", w + "px");
    sp.addEventListener("mousedown", (e) => {
      e.preventDefault();
      const move = (ev) => {
        const nw = Math.min(Math.max(window.innerWidth - ev.clientX, 320), window.innerWidth - 320);
        document.documentElement.style.setProperty("--side-w", nw + "px");
        localStorage.setItem("kg.sideW", nw);
        cy && cy.resize();
      };
      const up = () => { document.removeEventListener("mousemove", move); document.removeEventListener("mouseup", up); };
      document.addEventListener("mousemove", move);
      document.addEventListener("mouseup", up);
    });
  }

  // ---------- 启动 ----------
  async function init() {
    if (window.cytoscapeFcose) cytoscape.use(window.cytoscapeFcose);
    await loadGraphs();
    setupSearch();
    setupSplitter();
    $("btn-relayout").onclick = relayout;
    const first = LIST.find((g) => g.built && window.KG_GRAPHS[g.id]) || LIST[0];
    showGraph(first.id);
  }
  window.addEventListener("resize", () => cy && cy.resize());
  window.KG_APP = { get cy() { return cy; }, selectNode, selectEdge, showGraph };
  init();
})();
