// Interactive animated Roadmap showcase for ARK Studio homepage (RG-376 / T-1075).
// Pure vanilla SVG + JS, zero external dependencies, theme-aware (light/dark) and bilingual (EN/ZH).
(function () {
  "use strict";

  const root = document.getElementById("roadmap-hero-widget");
  if (!root) return;

  const NS = "http://www.w3.org/2000/svg";
  const isZh = () => document.documentElement.lang === "zh-CN";
  const L = (en, zh) => (isZh() ? zh : en);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
  const easeOutBack = (x) => {
    const c = clamp(x, 0, 1);
    const k = 1.45;
    return 1 + (k + 1) * Math.pow(c - 1, 3) + k * Math.pow(c - 1, 2);
  };
  const reducedMotion = () =>
    window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== null && v !== undefined) node.setAttribute(k, String(v));
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  // Timeline geometry (W1..W10)
  const VW = 1120;
  const VH = 392;
  const RAIL_X = 162;
  const wx = (w) => 200 + (w - 1) * 96; // W1=200, W10=1064

  const LANES = [
    { id: "main", y: 92, color: "var(--accent)", en: "main", zh: "核心主干", subEn: "Primary trunk", subZh: "项目主线" },
    { id: "rendering", y: 178, color: "var(--violet)", en: "rendering", zh: "渲染分支", subEn: "Active branch", subZh: "并行推进" },
    { id: "physics", y: 262, color: "var(--green)", en: "physics", zh: "物理分支", subEn: "Active branch", subZh: "并行推进" },
    { id: "audio", y: 342, color: "var(--red)", en: "audio", zh: "音频分支", subEn: "Stalled ≥14d", subZh: "停滞 ≥14 天" },
  ];
  const LANE_MAP = Object.fromEntries(LANES.map((l) => [l.id, l]));

  // Neutral synthetic demo project ("Project Horizon" / "地平线计划")
  const NODES = [
    {
      id: "M-001", lane: "main", w: 1.4, t: 0.05, status: "done",
      en: "Spec & Map", zh: "规格与研究图",
      noteEn: "Root scope locked; branching tags assigned for rendering, physics, and audio lines.",
      noteZh: "锁定主干范围，并为渲染、物理与音频三条研究线打上分支标签。",
    },
    {
      id: "M-002", lane: "main", w: 3.3, t: 0.25, status: "done",
      en: "Core Runtime", zh: "核心运行时",
      noteEn: "Baseline runtime merged; unlocks parallel physics and audio branches.",
      noteZh: "完成基础运行时并验收，解封物理与音频两条并行子线。",
    },
    {
      id: "M-003", lane: "main", w: 7.1, t: 0.68, status: "active", pulse: true,
      en: "Merge Gate", zh: "主干合入验收",
      noteEn: "Convergence milestone combining Rendering & Physics deliverables with G0–G4 checks.",
      noteZh: "收敛渲染与物理两条分支成果，并执行 G0–G4 质量门禁验收。",
    },
    {
      id: "M-004", lane: "main", w: 9.4, t: 0.82, status: "active",
      en: "Release v2.5", zh: "正式发布 v2.5",
      noteEn: "Final packaged release across Desktop, Web, and Android with synced Roadmap state.",
      noteZh: "面向桌面、Web 与 Android 的最终发布，路线图状态全端同步。",
    },
    // Rendering branch
    {
      id: "R-010", lane: "rendering", w: 2.6, t: 0.19, status: "done",
      en: "HDR Pipeline", zh: "HDR 渲染管线",
      noteEn: "Linear ACES tonemapping verified across light and dark scene probes.",
      noteZh: "完成线性 ACES 色调映射，通过明暗双场景基准核验。",
    },
    {
      id: "R-011", lane: "rendering", w: 4.6, t: 0.41, status: "done",
      en: "Volumetric Fog", zh: "体积雾与阴影",
      noteEn: "Half-res temporal fog trims GPU frame time by 28% on gpu-01.",
      noteZh: "半分辨率时域体积雾使 gpu-01 单帧耗时降低 28%。",
    },
    {
      id: "R-012", lane: "rendering", w: 6.3, t: 0.59, status: "review",
      en: "60fps Lock", zh: "60fps 帧率达标",
      noteEn: "Benchmarks ready for human review before merging into M-003.",
      noteZh: "性能基准已提交待人工验收，通过后合入 M-003。",
    },
    // Physics branch
    {
      id: "P-020", lane: "physics", w: 4.3, t: 0.37, status: "done",
      en: "Rig Solver", zh: "刚体解算器",
      noteEn: "Deterministic fixed-timestep solver verified with zero drift over 10k steps.",
      noteZh: "确定性定步长解算器连续 10,000 步零漂移。",
    },
    {
      id: "P-021", lane: "physics", w: 6.0, t: 0.55, status: "done",
      en: "Collision Pass", zh: "碰撞检测优化",
      noteEn: "BVH broad-phase cut worst-case tick time by 41% before convergence.",
      noteZh: "BVH 宽相裁剪将最坏帧耗时降低 41%，准备合入主干。",
    },
    {
      id: "P-022", lane: "physics", w: 8.3, t: 0.80, status: "done", diff: "add",
      en: "Cloth SIMD", zh: "布料 SIMD 加速",
      noteEn: "Proposed roadmap addition (+): fold SIMD cloth pass directly into v2.5 milestone.",
      noteZh: "建议新增里程碑（+）：将 SIMD 布料加速直接纳入 v2.5 目标。",
    },
    // Audio branch (stalled >= 14d)
    {
      id: "A-030", lane: "audio", w: 4.2, t: 0.36, status: "done",
      en: "Spatial Bed", zh: "空间声场原型",
      noteEn: "Initial binaural prototype completed on dev-laptop; awaiting mixer decision.",
      noteZh: "已在 dev-laptop 完成双耳声场原型，等待混音方案决策。",
    },
    {
      id: "A-031", lane: "audio", w: 7.75, t: 0.74, status: "blocked", diff: "rem",
      en: "Legacy Mixer", zh: "旧混音器草案",
      noteEn: "Proposed prune (−): superseded by adaptive mixer after 14-day stall.",
      noteZh: "建议裁剪（−）：停滞 14 天后由自适应混音方案替代。",
    },
    {
      id: "A-032", lane: "audio", w: 9.25, t: 0.86, status: "review", diff: "add",
      en: "Adaptive Mix", zh: "自适应混音",
      noteEn: "Proposed roadmap addition (+): replaces legacy mixer and lands cleanly at v2.5.",
      noteZh: "建议新增里程碑（+）：替代旧混音器草案并平滑收敛至 v2.5。",
    },
  ];
  const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

  const STATUS_META = {
    done: { color: "#14b8a6", en: "Done", zh: "已完成" },
    active: { color: "var(--accent)", en: "Active", zh: "进行中" },
    review: { color: "var(--amber)", en: "Review", zh: "待验收" },
    blocked: { color: "var(--red)", en: "Prune", zh: "待裁剪" },
  };

  function curvePath(x1, y1, x2, y2) {
    const mx = (x1 + x2) / 2;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${mx.toFixed(1)} ${y1.toFixed(1)}, ${mx.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  // Edges with exact growth windows [t0, t1]
  const EDGES = [
    // Main trunk
    { from: "M-001", to: "M-002", lane: "main", t0: 0.05, t1: 0.25 },
    { from: "M-002", to: "M-003", lane: "main", t0: 0.25, t1: 0.68 },
    { from: "M-003", to: "M-004", lane: "main", t0: 0.68, t1: 0.82 },
    // Rendering branch out & merge back
    { from: "M-001", to: "R-010", lane: "rendering", t0: 0.08, t1: 0.20 },
    { from: "R-010", to: "R-011", lane: "rendering", t0: 0.20, t1: 0.41 },
    { from: "R-011", to: "R-012", lane: "rendering", t0: 0.41, t1: 0.59 },
    { from: "R-012", to: "M-003", lane: "rendering", t0: 0.59, t1: 0.69, merge: true },
    // Physics branch out & merge back
    { from: "M-002", to: "P-020", lane: "physics", t0: 0.26, t1: 0.37 },
    { from: "P-020", to: "P-021", lane: "physics", t0: 0.37, t1: 0.55 },
    { from: "P-021", to: "M-003", lane: "physics", t0: 0.55, t1: 0.69, merge: true },
    { from: "P-021", to: "P-022", lane: "physics", t0: 0.72, t1: 0.84, diff: "add" },
    { from: "P-022", to: "M-004", lane: "physics", t0: 0.78, t1: 0.90, diff: "add", merge: true },
    // Audio branch (stalled gap between A-030 and A-031/A-032)
    { from: "M-002", to: "A-030", lane: "audio", t0: 0.26, t1: 0.36 },
    { from: "A-030", to: "A-031", lane: "audio", t0: 0.40, t1: 0.74, diff: "rem", stall: true },
    { from: "A-030", to: "A-032", lane: "audio", t0: 0.74, t1: 0.88, diff: "add", dashedArc: true },
    { from: "A-032", to: "M-004", lane: "audio", t0: 0.84, t1: 0.93, diff: "add", merge: true },
  ];

  const embedded = root.dataset.embedded === "true";

  // State
  let t = reducedMotion() ? 1.0 : 0.0;
  let playing = !reducedMotion() && !root.hidden;
  let userInteracted = reducedMotion();
  let showDiff = true;
  let accepted = false;
  let hoverLane = null;
  let selectedNodeId = null;
  let inView = true;
  let holdTimer = 0;
  let lastTs = 0;
  const DURATION_MS = 9200;
  const HOLD_MS = 2800;

  // Build chrome DOM (omits duplicate window dots/crumb when embedded inside Pillar 02)
  root.innerHTML = `
    <div class="rmx-bar${embedded ? " rmx-bar-embedded" : ""}">
      <div class="rmx-title-group">
        ${embedded ? "" : '<span class="rmx-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="rmx-crumb" data-rmx="crumb"></span>'}
        <span class="rmx-status-pill" id="rmx-status-pill"></span>
      </div>
      <div class="rmx-controls">
        <button type="button" class="rmx-btn" id="rmx-play-btn" aria-pressed="true"></button>
        <button type="button" class="rmx-btn" id="rmx-replay-btn"></button>
        <button type="button" class="rmx-btn rmx-diff-toggle" id="rmx-diff-btn" aria-pressed="true"></button>
        <button type="button" class="rmx-btn rmx-accept-btn" id="rmx-accept-btn"></button>
      </div>
    </div>
    <div class="rmx-stage-wrap" id="rmx-stage-wrap">
      <div class="rmx-stage" id="rmx-stage">
        <svg class="rmx-svg" id="rmx-svg" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Interactive animated ARK Studio Roadmap"></svg>
      </div>
      <div class="rmx-popover" id="rmx-popover" hidden role="dialog" aria-modal="false">
        <div class="rmx-pop-h">
          <code id="rmx-pop-id"></code>
          <span class="rmx-pop-st" id="rmx-pop-st"></span>
          <button type="button" class="rmx-pop-close" id="rmx-pop-close" aria-label="Close">×</button>
        </div>
        <strong class="rmx-pop-title" id="rmx-pop-title"></strong>
        <div class="rmx-pop-meta" id="rmx-pop-meta"></div>
        <p class="rmx-pop-note" id="rmx-pop-note"></p>
      </div>
    </div>
    <div class="rmx-scrubber-bar">
      <span class="rmx-week-lbl" id="rmx-week-lbl">W1</span>
      <input type="range" id="rmx-range" min="0" max="1000" value="0" aria-label="Roadmap timeline scrubber">
      <span class="rmx-hint" id="rmx-hint"></span>
    </div>
  `;

  const svg = document.getElementById("rmx-svg");
  const playBtn = document.getElementById("rmx-play-btn");
  const replayBtn = document.getElementById("rmx-replay-btn");
  const diffBtn = document.getElementById("rmx-diff-btn");
  const acceptBtn = document.getElementById("rmx-accept-btn");
  const statusPill = document.getElementById("rmx-status-pill");
  const rangeInput = document.getElementById("rmx-range");
  const weekLbl = document.getElementById("rmx-week-lbl");
  const hintLbl = document.getElementById("rmx-hint");
  const crumbEl = root.querySelector('[data-rmx="crumb"]');
  const stageWrap = document.getElementById("rmx-stage-wrap");
  const popover = document.getElementById("rmx-popover");
  const popId = document.getElementById("rmx-pop-id");
  const popSt = document.getElementById("rmx-pop-st");
  const popTitle = document.getElementById("rmx-pop-title");
  const popMeta = document.getElementById("rmx-pop-meta");
  const popNote = document.getElementById("rmx-pop-note");
  const popClose = document.getElementById("rmx-pop-close");

  // Defs
  const defs = el("defs", {}, svg);
  const pulseGrad = el("radialGradient", { id: "rmx-glow" }, defs);
  el("stop", { offset: "0%", "stop-color": "var(--accent)", "stop-opacity": "0.35" }, pulseGrad);
  el("stop", { offset: "100%", "stop-color": "var(--accent)", "stop-opacity": "0" }, pulseGrad);

  // Background grid + lane bands
  const gBg = el("g", { class: "rmx-g-bg" }, svg);
  const laneBandEls = new Map();
  const laneTextEls = new Map();
  const laneSubEls = new Map();

  LANES.forEach((ln, idx) => {
    const bandY = ln.y - 38;
    const band = el("rect", {
      x: 0, y: bandY, width: VW, height: 76,
      fill: idx % 2 === 1 ? "var(--card2)" : "transparent",
      opacity: idx % 2 === 1 ? "0.55" : "0",
      class: "rmx-lane-band",
      "data-lane": ln.id,
    }, gBg);
    laneBandEls.set(ln.id, band);

    // Subtle horizontal track guide
    el("line", {
      x1: RAIL_X, y1: ln.y, x2: VW - 16, y2: ln.y,
      stroke: "var(--line-soft)", "stroke-width": 1.2,
    }, gBg);

    // Interactive left rail group
    const railHit = el("g", {
      class: "rmx-rail-item", "data-lane": ln.id, style: "cursor:pointer",
    }, gBg);
    el("rect", { x: 4, y: bandY + 4, width: RAIL_X - 10, height: 68, rx: 8, fill: "transparent" }, railHit);
    el("circle", { cx: 22, cy: ln.y - 7, r: 4.5, fill: ln.color }, railHit);
    const lt = el("text", {
      x: 34, y: ln.y - 3, class: "rmx-lane-title", "font-size": 12.5, "font-weight": 700,
    }, railHit);
    lt.textContent = L(ln.en, ln.zh);
    laneTextEls.set(ln.id, lt);
    const ls = el("text", {
      x: 34, y: ln.y + 14, class: "rmx-lane-sub", "font-size": 10.5,
    }, railHit);
    ls.textContent = L(ln.subEn, ln.subZh);
    laneSubEls.set(ln.id, ls);

    railHit.addEventListener("mouseenter", () => { hoverLane = ln.id; render(); });
    railHit.addEventListener("mouseleave", () => { hoverLane = null; render(); });
  });

  // Rail vertical divider
  el("line", { x1: RAIL_X, y1: 12, x2: RAIL_X, y2: VH - 8, stroke: "var(--line)", "stroke-width": 1 }, gBg);

  // Date header axis (W1..W10)
  const weekTickEls = [];
  for (let w = 1; w <= 10; w++) {
    const x = wx(w);
    el("line", {
      x1: x, y1: 42, x2: x, y2: VH - 8,
      stroke: "var(--line-soft)", "stroke-width": 1, "stroke-dasharray": "3 4",
    }, gBg);
    const lbl = el("text", {
      x, y: 28, "text-anchor": "middle", class: "rmx-week-txt", "font-size": 11, "font-weight": 650,
    }, gBg);
    lbl.textContent = `W${w}`;
    weekTickEls.push({ x, lbl });
  }
  el("line", { x1: 0, y1: 44, x2: VW, y2: 44, stroke: "var(--line)", "stroke-width": 1 }, gBg);

  // Playhead line (slides from W1 to W10)
  const playheadLine = el("line", {
    x1: wx(1), y1: 44, x2: wx(1), y2: VH - 10,
    stroke: "var(--accent)", "stroke-width": 1.6, "stroke-dasharray": "4 4", opacity: 0.48,
  }, svg);
  const playheadPill = el("rect", {
    x: wx(1) - 21, y: 12, width: 42, height: 21, rx: 6, fill: "var(--accent)",
  }, svg);
  const playheadTxt = el("text", {
    x: wx(1), y: 26, "text-anchor": "middle", fill: "#fff",
    "font-size": 10.5, "font-weight": 700, "font-family": "var(--mono)",
  }, svg);

  // Edges layer
  const gEdges = el("g", { class: "rmx-g-edges" }, svg);
  const edgeObjs = EDGES.map((ed) => {
    const a = NODE_MAP[ed.from];
    const b = NODE_MAP[ed.to];
    const x1 = wx(a.w);
    const y1 = LANE_MAP[a.lane].y;
    const x2 = wx(b.w);
    const y2 = LANE_MAP[b.lane].y;
    const d = curvePath(x1, y1, x2, y2);
    const p = el("path", {
      d, fill: "none",
      stroke: ed.diff === "add" ? "var(--green)" : ed.diff === "rem" ? "var(--red)" : LANE_MAP[ed.lane].color,
      "stroke-width": ed.lane === "main" ? 3 : 2.3,
      "stroke-linecap": "round",
      class: "rmx-edge",
      "data-lane": ed.lane,
    }, gEdges);
    const len = p.getTotalLength();
    return { ...ed, path: p, len };
  });

  // 14-day Stalled red-dashed pause marker on audio lane (T-0899 style)
  const gStall = el("g", { class: "rmx-stall-grp", opacity: 0 }, svg);
  el("rect", {
    x: 602, y: 325, width: 156, height: 34, rx: 8,
    fill: "color-mix(in srgb, var(--red) 10%, var(--card))",
    stroke: "var(--red)", "stroke-width": 1.6, "stroke-dasharray": "5 4",
  }, gStall);
  const stallTxt = el("text", {
    x: 680, y: 346, "text-anchor": "middle", fill: "var(--red)",
    "font-size": 11, "font-weight": 700, "font-family": "var(--mono)",
  }, gStall);

  // Merge convergence pulse halo on M-003
  const mergeHalo = el("circle", {
    cx: wx(NODE_MAP["M-003"].w), cy: LANE_MAP["main"].y, r: 22,
    fill: "url(#rmx-glow)", opacity: 0, "pointer-events": "none",
  }, svg);

  // Nodes layer
  const gNodes = el("g", { class: "rmx-g-nodes" }, svg);
  const NW = 112;
  const NH = 36;
  const nodeObjs = NODES.map((n) => {
    const cx = wx(n.w);
    const cy = LANE_MAP[n.lane].y;
    const g = el("g", {
      class: "rmx-node-g", "data-id": n.id, "data-lane": n.lane,
      style: "cursor:pointer", tabindex: "0", role: "button",
    }, gNodes);
    const rect = el("rect", {
      x: -NW / 2, y: -NH / 2, width: NW, height: NH, rx: 9,
      class: "rmx-node-box", "stroke-width": 1.6,
    }, g);
    const dot = el("circle", {
      cx: -NW / 2 + 12, cy: -5, r: 3.6,
      fill: STATUS_META[n.status].color,
    }, g);
    const uidTxt = el("text", {
      x: -NW / 2 + 20, y: -1.5, class: "rmx-node-uid", "font-size": 9.2, "font-weight": 700,
    }, g);
    uidTxt.textContent = n.id;
    const badgeTxt = el("text", {
      x: NW / 2 - 8, y: -1.5, "text-anchor": "end",
      "font-size": 9.5, "font-weight": 750, "font-family": "var(--mono)",
      fill: n.diff === "add" ? "var(--green)" : "var(--red)",
    }, g);
    const titleTxt = el("text", {
      x: -NW / 2 + 10, y: 11.5, class: "rmx-node-title", "font-size": 10.6, "font-weight": 650,
    }, g);
    titleTxt.textContent = L(n.en, n.zh);

    g.addEventListener("mouseenter", () => { hoverLane = n.lane; render(); });
    g.addEventListener("mouseleave", () => { hoverLane = null; render(); });
    g.addEventListener("click", (e) => {
      e.stopPropagation();
      selectNode(n.id);
    });
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectNode(n.id);
      }
    });

    return { ...n, cx, cy, g, rect, dot, uidTxt, badgeTxt, titleTxt };
  });

  function updateLabels() {
    if (crumbEl) {
      crumbEl.textContent = L(
        "Project Horizon · Map › Roadmap (Interactive)",
        "地平线计划 · 地图 › 路线图（可交互演示）"
      );
    }
    playBtn.textContent = playing ? L("⏸ Pause", "⏸ 暂停") : L("▶ Play", "▶ 播放");
    playBtn.setAttribute("aria-pressed", String(playing));
    replayBtn.textContent = L("↺ Replay", "↺ 重播");
    diffBtn.textContent = L("Diff (+2 / −1)", "建议 Diff (+2 / −1)");
    diffBtn.setAttribute("aria-pressed", String(showDiff && !accepted));
    diffBtn.disabled = accepted;
    if (accepted) {
      acceptBtn.textContent = L("✓ Diff accepted", "✓ 已采纳 Diff");
      acceptBtn.classList.add("is-done");
      acceptBtn.disabled = true;
    } else {
      acceptBtn.textContent = L("Accept diff", "采纳建议 Diff");
      acceptBtn.classList.remove("is-done");
      acceptBtn.disabled = false;
    }
    hintLbl.textContent = L(
      "Hover branch · click any node · drag scrubber",
      "悬停分支高亮 · 点击节点看详情 · 拖动时间轴"
    );
    stallTxt.textContent = L("|| Stalled 14d", "|| 停滞 14 天");
    LANES.forEach((ln) => {
      laneTextEls.get(ln.id).textContent = L(ln.en, ln.zh);
      laneSubEls.get(ln.id).textContent = L(ln.subEn, ln.subZh);
    });
    nodeObjs.forEach((n) => {
      n.titleTxt.textContent = L(n.en, n.zh);
      n.g.setAttribute("aria-label", `${n.id} ${L(n.en, n.zh)}`);
    });
    if (selectedNodeId) renderPopover();
  }

  function renderPopover() {
    if (!selectedNodeId) {
      popover.hidden = true;
      return;
    }
    const n = nodeObjs.find((x) => x.id === selectedNodeId);
    if (!n) return;
    const lane = LANE_MAP[n.lane];
    const st = STATUS_META[n.status];
    popId.textContent = n.id;
    popSt.textContent = accepted && n.diff === "add"
      ? L("Committed", "已落盘")
      : L(st.en, st.zh);
    popSt.style.color = accepted && n.diff === "add" ? "var(--green)" : st.color;
    popSt.style.background = `color-mix(in srgb, ${accepted && n.diff === "add" ? "var(--green)" : st.color} 15%, transparent)`;
    popTitle.textContent = L(n.en, n.zh);
    popMeta.textContent = `${L(lane.en, lane.zh)} · W${Math.round(n.w)}`;
    popNote.textContent = L(n.noteEn, n.noteZh);
    popover.hidden = false;

    // Position anchored near node inside stageWrap without overflowing
    const wrapRect = stageWrap.getBoundingClientRect();
    const nRect = n.rect.getBoundingClientRect();
    const popW = Math.min(268, wrapRect.width - 16);
    popover.style.width = `${popW}px`;
    let left = nRect.left - wrapRect.left + nRect.width / 2 - popW / 2;
    left = clamp(left, 8, Math.max(8, wrapRect.width - popW - 8));
    let top = nRect.top - wrapRect.top - 128;
    if (top < 8) top = nRect.bottom - wrapRect.top + 8;
    top = clamp(top, 8, Math.max(8, wrapRect.height - 132));
    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
  }

  function selectNode(id) {
    selectedNodeId = selectedNodeId === id ? null : id;
    if (selectedNodeId) {
      playing = false;
      userInteracted = true;
      updateLabels();
    }
    render();
    renderPopover();
  }

  function render() {
    const curWeek = 1 + t * 9;
    const phX = wx(curWeek);
    playheadLine.setAttribute("x1", phX.toFixed(1));
    playheadLine.setAttribute("x2", phX.toFixed(1));
    playheadPill.setAttribute("x", (phX - 21).toFixed(1));
    playheadTxt.setAttribute("x", phX.toFixed(1));
    playheadTxt.textContent = `W${Math.min(10, Math.max(1, Math.round(curWeek)))}`;
    weekTickEls.forEach(({ x, lbl }) => {
      lbl.setAttribute("opacity", Math.abs(x - phX) < 56 ? "0" : "1");
    });
    weekLbl.textContent = `W${Math.min(10, Math.max(1, Math.round(curWeek)))}`;
    rangeInput.value = String(Math.round(t * 1000));

    // Status pill
    if (accepted) {
      statusPill.textContent = L("✓ Diff committed · 2 added, 1 pruned", "✓ 已原子采纳 · 新增 2，裁剪 1");
      statusPill.className = "rmx-status-pill is-ok";
    } else if (showDiff && t >= 0.72) {
      statusPill.textContent = L("Reviewing proposed diff (+2 / −1)", "审阅建议 Diff（+2 / −1）");
      statusPill.className = "rmx-status-pill is-diff";
    } else if (t >= 0.50 && t < 0.72) {
      statusPill.textContent = L("Audio branch stalled ≥14d", "音频分支停滞 ≥14 天");
      statusPill.className = "rmx-status-pill is-warn";
    } else {
      statusPill.textContent = L(`Growing · ${Math.round(t * 100)}%`, `演进中 · ${Math.round(t * 100)}%`);
      statusPill.className = "rmx-status-pill";
    }

    // Highlight hovered lane
    laneBandEls.forEach((band, id) => {
      const idx = LANES.findIndex((l) => l.id === id);
      if (hoverLane && hoverLane === id) {
        band.setAttribute("opacity", "1");
        band.setAttribute("fill", `color-mix(in srgb, ${LANE_MAP[id].color} 9%, var(--card))`);
      } else {
        band.setAttribute("fill", idx % 2 === 1 ? "var(--card2)" : "transparent");
        band.setAttribute("opacity", idx % 2 === 1 ? "0.55" : "0");
      }
    });

    // Edges
    edgeObjs.forEach((e) => {
      const isDim = hoverLane && e.lane !== hoverLane && !(e.merge && hoverLane === "main");
      const diffVisible = !e.diff || (e.diff === "add" && (showDiff || accepted)) || (e.diff === "rem" && showDiff && !accepted);
      if (!diffVisible) {
        e.path.setAttribute("opacity", "0");
        return;
      }
      const p = clamp((t - e.t0) / (e.t1 - e.t0), 0, 1);
      if (e.diff === "add" && !accepted) {
        e.path.setAttribute("stroke-dasharray", "6 5");
        e.path.setAttribute("stroke-dashoffset", "0");
        e.path.setAttribute("opacity", String((isDim ? 0.16 : 0.88) * easeOutCubic(p)));
        e.path.setAttribute("stroke", "var(--green)");
      } else if (e.diff === "rem" || e.stall) {
        e.path.setAttribute("stroke-dasharray", "5 5");
        e.path.setAttribute("stroke-dashoffset", "0");
        e.path.setAttribute("opacity", String((isDim ? 0.15 : 0.72) * easeOutCubic(p)));
        e.path.setAttribute("stroke", "var(--red)");
      } else {
        e.path.setAttribute("stroke-dasharray", String(e.len));
        e.path.setAttribute("stroke-dashoffset", String(e.len * (1 - easeOutCubic(p))));
        e.path.setAttribute("opacity", String(isDim ? 0.18 : 0.9));
        e.path.setAttribute("stroke", accepted && e.diff === "add" ? "var(--green)" : LANE_MAP[e.lane].color);
      }
    });

    // Stalled marker on audio lane
    const stallAlpha = easeOutCubic((t - 0.45) / 0.14);
    const stallDim = hoverLane && hoverLane !== "audio" ? 0.2 : 1;
    gStall.setAttribute("opacity", String(stallAlpha * stallDim));

    // Merge convergence pulse around M-003 when t is near 0.68..0.82
    const mp = clamp((t - 0.66) / 0.16, 0, 1);
    const haloOp = mp > 0 && mp < 1 ? Math.sin(mp * Math.PI) * 0.95 : 0;
    const haloR = 26 + mp * 44;
    mergeHalo.setAttribute("r", haloR.toFixed(1));
    mergeHalo.setAttribute("opacity", haloOp.toFixed(2));

    // Nodes
    nodeObjs.forEach((n) => {
      const diffHidden =
        (n.diff === "add" && !showDiff && !accepted) ||
        (n.diff === "rem" && (!showDiff || accepted));
      const p = clamp((t - n.t) / 0.08, 0, 1);
      const isDim = hoverLane && n.lane !== hoverLane && !(hoverLane === "main" && n.id === "M-003");
      const isSelected = selectedNodeId === n.id;

      if (diffHidden || p <= 0) {
        n.g.setAttribute("opacity", "0");
        n.g.style.pointerEvents = "none";
        return;
      }
      n.g.style.pointerEvents = "auto";
      const s = 0.72 + 0.28 * easeOutBack(p);
      n.g.setAttribute("transform", `translate(${n.cx.toFixed(1)}, ${n.cy.toFixed(1)}) scale(${s.toFixed(3)})`);
      n.g.setAttribute("opacity", String((isDim ? 0.22 : 1) * clamp(p * 1.6, 0, 1)));

      // Style by diff state / selection
      if (n.diff === "add" && !accepted) {
        n.rect.setAttribute("fill", "color-mix(in srgb, var(--green) 11%, var(--card))");
        n.rect.setAttribute("stroke", "var(--green)");
        n.rect.setAttribute("stroke-dasharray", "5 3");
        n.badgeTxt.textContent = "+";
        n.badgeTxt.setAttribute("fill", "var(--green)");
        n.titleTxt.style.textDecoration = "none";
      } else if (n.diff === "rem" && !accepted) {
        n.rect.setAttribute("fill", "color-mix(in srgb, var(--red) 9%, var(--card))");
        n.rect.setAttribute("stroke", "var(--red)");
        n.rect.setAttribute("stroke-dasharray", "5 3");
        n.badgeTxt.textContent = "−";
        n.badgeTxt.setAttribute("fill", "var(--red)");
        n.titleTxt.style.textDecoration = "line-through";
      } else {
        n.rect.setAttribute("fill", accepted && n.diff === "add" ? "color-mix(in srgb, var(--green) 12%, var(--card))" : "var(--card)");
        n.rect.setAttribute("stroke", isSelected ? "var(--accent)" : accepted && n.diff === "add" ? "var(--green)" : "var(--line)");
        n.rect.setAttribute("stroke-width", isSelected ? "2.4" : "1.6");
        n.rect.removeAttribute("stroke-dasharray");
        n.badgeTxt.textContent = accepted && n.diff === "add" ? "✓" : "";
        n.badgeTxt.setAttribute("fill", "var(--green)");
        n.titleTxt.style.textDecoration = "none";
      }
    });
  }

  // Controls
  playBtn.addEventListener("click", () => {
    userInteracted = true;
    if (t >= 0.999 && !playing) t = 0;
    playing = !playing;
    holdTimer = 0;
    lastTs = 0;
    updateLabels();
  });

  replayBtn.addEventListener("click", () => {
    accepted = false;
    showDiff = true;
    selectedNodeId = null;
    popover.hidden = true;
    t = 0;
    playing = true;
    userInteracted = false;
    holdTimer = 0;
    lastTs = 0;
    updateLabels();
    render();
  });

  diffBtn.addEventListener("click", () => {
    if (accepted) return;
    userInteracted = true;
    showDiff = !showDiff;
    if (showDiff && t < 0.86) t = 0.95;
    updateLabels();
    render();
  });

  acceptBtn.addEventListener("click", () => {
    userInteracted = true;
    playing = false;
    accepted = true;
    showDiff = true;
    if (t < 0.95) t = 1.0;
    if (selectedNodeId === "A-031") {
      selectedNodeId = null;
      popover.hidden = true;
    }
    updateLabels();
    render();
  });

  rangeInput.addEventListener("input", () => {
    userInteracted = true;
    playing = false;
    t = Number(rangeInput.value) / 1000;
    updateLabels();
    render();
  });

  popClose.addEventListener("click", () => {
    selectedNodeId = null;
    popover.hidden = true;
    render();
  });

  document.addEventListener("click", (e) => {
    if (!popover.hidden && !popover.contains(e.target) && !e.target.closest(".rmx-node-g")) {
      selectedNodeId = null;
      popover.hidden = true;
      render();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !popover.hidden) {
      selectedNodeId = null;
      popover.hidden = true;
      render();
    }
  });

  // React to language/theme switch seamlessly
  const mo = new MutationObserver(() => {
    updateLabels();
    render();
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-theme"] });

  // Pause animation when scrolled off-screen
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((en) => en.isIntersecting);
        if (inView) lastTs = 0;
      },
      { threshold: 0.1 }
    );
    io.observe(root);
  }

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(80, ts - lastTs);
    lastTs = ts;

    if (playing && inView && !root.hidden) {
      if (t < 1.0) {
        t = Math.min(1.0, t + dt / DURATION_MS);
        render();
      } else if (!userInteracted) {
        holdTimer += dt;
        if (holdTimer >= HOLD_MS) {
          holdTimer = 0;
          t = 0;
          render();
        }
      } else {
        playing = false;
        updateLabels();
      }
    }
    requestAnimationFrame(tick);
  }

  // Expose tiny deterministic hook for Pillar 02 slice switcher & QA
  const api = {
    setT(v) { userInteracted = true; playing = false; t = clamp(v, 0, 1); updateLabels(); render(); },
    selectNode(id) { selectedNodeId = null; selectNode(id); },
    setDiff(on) { showDiff = !!on; updateLabels(); render(); },
    accept() { acceptBtn.click(); },
    replay() { replayBtn.click(); },
    onShow() {
      lastTs = 0;
      if (!reducedMotion() && !userInteracted) {
        if (t >= 0.999) t = 0;
        playing = true;
      }
      updateLabels();
      render();
    },
    onHide() {
      playing = false;
      selectedNodeId = null;
      popover.hidden = true;
      lastTs = 0;
    },
    getState() { return { t, playing, showDiff, accepted, selectedNodeId }; },
  };
  root._roadmapHero = api;
  window.__arkRoadmapHero = api;

  updateLabels();
  render();
  requestAnimationFrame(tick);
})();
