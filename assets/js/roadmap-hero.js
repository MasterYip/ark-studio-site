// Interactive animated Roadmap using ARK Studio's real layout engine & visual grammar:
// imports layoutRoadmap / NOW_W (assets/js/ark/graph-roadmap-model.js) and
// traceLineage / diffKind / buildLaneRows / laneLabelEntries / applyLaneLabelScale
// (assets/js/ark/graph-roadmap-lane-labels.js), paired verbatim with assets/css/graph-roadmap.css.
// Pure local demo data (zero private names, zero network calls).
import { layoutRoadmap, NOW_W } from "./ark/graph-roadmap-model.js?v=20261227d";
import {
  applyLaneLabelScale,
  buildLaneRows,
  diffKind,
  laneLabelEntries,
  traceLineage,
} from "./ark/graph-roadmap-lane-labels.js?v=20261227d";

const SVG_NS = "http://www.w3.org/2000/svg";
const KINDS = ["start", "ok", "merge", "turn", "fail"];
const DATES_H = 26;
const LANE_W = 182;

const rootDoc = document.documentElement;
const isZh = () => rootDoc.lang === "zh-CN";
const L = (en, zh) => (isZh() ? zh : en);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const reducedMotion = () =>
  !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

const shortDate = (d) => String(d || "").slice(5);
const bandLabel = (b) => (b.from === b.to ? shortDate(b.from) : `${shortDate(b.from)} – ${shortDate(b.to)}`);

function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "style" && typeof v === "object") {
        for (const [sk, sv] of Object.entries(v)) {
          if (sk.startsWith("--")) el.style.setProperty(sk, String(sv));
          else el.style[sk] = String(sv);
        }
      } else if (k === "class") {
        el.className = v;
      } else if (k.startsWith("on") && typeof v === "function") {
        el.addEventListener(k.slice(2).toLowerCase(), v);
      } else {
        el.setAttribute(k, v === true ? "" : String(v));
      }
    }
  }
  for (const c of children.flat(3)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

function svgEl(tag, attrs, ...children) {
  const el = document.createElementNS(SVG_NS, tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      el.setAttribute(k, String(v));
    }
  }
  for (const c of children.flat(3)) {
    if (c == null || c === false) continue;
    el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

function mark(kind, x, y, color) {
  const at = { class: `rm-mark rm-${kind}`, style: `--rm:${color}` };
  if (kind === "turn") return svgEl("path", { ...at, d: `M${x} ${y - 9}l9 9-9 9-9-9z` });
  if (kind === "merge") {
    return svgEl(
      "g",
      { class: "rm-merge-group", style: `--rm:${color}` },
      svgEl("circle", { class: "rm-mark rm-merge-outer", cx: x, cy: y, r: 8.5 }),
      svgEl("circle", { class: "rm-merge-core", cx: x, cy: y, r: 3.8 })
    );
  }
  const dot = svgEl("circle", { ...at, cx: x, cy: y, r: 7.5 });
  return kind === "fail"
    ? svgEl("g", {}, dot, svgEl("path", { class: "rm-cross", d: `M${x - 3.2} ${y - 3.2}l6.4 6.4m0-6.4l-6.4 6.4` }))
    : dot;
}

const textEl = (attrs, text) => {
  const el = svgEl("text", attrs);
  el.textContent = text;
  return el;
};

const KIND_LABELS = {
  en: { start: "Start", ok: "Valid", merge: "Merge", turn: "Turn", fail: "Stopped" },
  zh: { start: "开始", ok: "有效", merge: "合流", turn: "改变方向", fail: "无效或停止" },
};
const BRANCH_STATES = {
  en: { active: "Active", merged: "Merged", dropped: "Shelved" },
  zh: { active: "推进中", merged: "已合流", dropped: "已搁置" },
};

// Public-safe synthetic bilingual demo modeled on RoadmapBranchMergeDemo (zero private names).
function buildDemoDoc(lang, { includeProposedAdd = false } = {}) {
  const zh = lang === "zh";
  const points = [
    {
      id: "p1", lane: "workbench", date: "2026-11-10", kind: "start", from: [], linked: [],
      label: zh ? "确立工作台架构基线" : "Lock workbench baseline",
      note: zh ? "确定图谱、专题与时间线的统一数据契约，并拆分离线缓存支线。" : "Unified schema across Map, Topics, and Timeline; opened the offline-cache branch.",
      refs: ["T-0001"],
    },
    {
      id: "p2", lane: "workbench", date: "2026-11-14", kind: "ok", from: ["p1"], linked: ["p1"],
      branch_id: "offline",
      label: zh ? "搭建本地缓存读写原型" : "Local cache prototype",
      note: zh ? "完成 IndexedDB 增量快照层原型，弱网可正常浏览图谱与卡片。" : "IndexedDB incremental snapshot prototype keeps boards readable offline.",
      refs: ["T-0004"],
    },
    {
      id: "p4", lane: "workbench", date: "2026-11-17", kind: "fail", from: ["p2"], linked: ["p2"],
      branch_id: "mem-snap",
      label: zh ? "纯内存快照内存暴涨搁置" : "In-memory snap shelved",
      note: zh ? "尝试跳过落盘缓冲以提速，但万级节点下内存飙升至 1.8 GB，果断搁置。" : "Skipping disk buffering spiked RAM to 1.8 GB on large maps; shelved.",
      refs: ["E-0002"],
    },
    {
      id: "p3", lane: "workbench", date: "2026-11-22", kind: "ok", from: ["p2"], linked: ["p2"],
      branch_id: "offline",
      label: zh ? "增量同步与断网恢复通过" : "Delta sync recovery pass",
      note: zh ? "补齐重连冲突合并与幂等校验，离线写队列零丢失通过。" : "Reconnect conflict merge and idempotency checks passed with zero drops.",
      refs: ["E-0005"],
    },
    {
      id: "s1", lane: "storage", date: "2026-11-10", kind: "start", from: [], linked: [],
      label: zh ? "重构本地原子写锁原语" : "Atomic write-lock primitives",
      note: zh ? "用文件锁与原子 rename 重构本地存储事务，消除并发写撕裂。" : "File locks and atomic rename eliminate concurrent write tearing.",
      refs: ["T-0002"],
    },
    {
      id: "s2", lane: "storage", date: "2026-11-26", kind: "ok", from: ["s1"], linked: ["s1"],
      label: zh ? "跨端增量同步协议定稿" : "Cross-device sync spec",
      note: zh ? "统一 Web、桌面与 Android 的游标增量协议，减少 78% 冗余流量。" : "Unified cursor delta protocol trims redundant sync payloads by 78%.",
      refs: ["D-0004"],
    },
    {
      id: "p5", lane: "workbench", date: "2026-11-28", kind: "merge", owner: true,
      from: ["p1", "p3", "s1"], linked: ["p1", "p3", "s1"],
      label: zh ? "离线方案与存储原语合流" : "Merge offline & storage",
      note: zh ? "负责人拍板将离线缓存支线与底层存储原语正式合入工作台主线。" : "Owner approved merging the offline cache branch and storage primitives into main.",
      refs: ["D-0001"],
    },
    {
      id: "p6", lane: "workbench", date: "2026-12-05", kind: "turn", from: ["p5"], linked: ["p5"],
      branch_id: "split",
      label: zh ? "切到容器查询窄屏布局" : "Switch to container queries",
      note: zh ? "复用已合流释放的空闲轨道，从媒体查询切换为容器查询以兼容分栏。" : "Reuses the freed sub-track; switched to container queries for split views.",
      refs: ["D-0007"],
    },
    {
      id: "p7", lane: "workbench", date: "2026-12-12", kind: "ok", from: ["p6"], linked: ["p6"],
      branch_id: "split",
      label: zh ? "平板分屏交互适配推进中" : "Tablet 50/50 split WIP",
      note: zh ? "≥720dp 按需 50/50 分栏可拖拽分隔条已在桌面与 Android 验证。" : "On-demand ≥720dp 50/50 split verified across tablet and desktop.",
      refs: ["T-0011"],
    },
    {
      id: "p8", lane: "workbench", date: "2026-12-16", kind: "merge",
      from: ["p5", "s2"], linked: ["p5", "s2"],
      label: zh ? "主线汇入跨端同步定稿" : "Cross-device sync lands",
      note: zh ? "底层增量协议跨线汇入主线，Web / 桌面 / Android 路线图状态同步。" : "Storage sync spec converges into main across Web, Desktop, and Android.",
      refs: ["F-0006"],
    },
    {
      id: "a1", lane: "voice", date: "2026-11-20", kind: "start", from: [], linked: [],
      label: zh ? "语音速记转录原型" : "Voice memo prototype",
      note: zh ? "探索离线端侧语音输入直接生成待办想法卡片。" : "Prototype offline on-device voice capture into Inbox idea cards.",
      refs: ["T-0009"],
    },
    {
      id: "a2", lane: "voice", date: "2026-12-02", kind: "ok", from: ["a1"], linked: ["a1"],
      label: zh ? "端侧降噪评估完成" : "On-device denoise eval",
      note: zh ? "已完成 14 天前基线评估；后续待决定是否投入移动端模型打包。" : "Baseline completed 14 days ago; stalled pending mobile model packaging call.",
      refs: ["E-0008"],
    },
  ];

  if (includeProposedAdd) {
    points.push({
      id: "p9", lane: "workbench", date: "2026-12-18", kind: "ok",
      from: ["p8"], linked: ["p8"],
      label: zh ? "v2.5.2 路线图审阅定稿" : "v2.5.2 release audit",
      note: zh ? "建议新增 (+1)：在正式发版前补齐路线图与 Diff 采纳全端回归。" : "Proposed addition (+1): final Web & Android Roadmap Diff sign-off.",
      refs: ["T-0018"],
    });
  }

  return {
    goal: zh
      ? "验证研究线路分叉、轨道空间复用、支线目的吸附标签、同色系亲缘配色、停滞标记与跨线合流。"
      : "Research-line branching, track reuse, sticky branch purpose pills, kinship hues, stalled marker & cross-lane merges.",
    updated_at: "2026-12-16",
    lanes: [
      {
        id: "workbench",
        name: zh ? "工作台与交互主线" : "Workbench & UX",
        purpose: zh ? "打通离线可读、窄屏适配与高密度图谱交互" : "Offline read, split layouts & dense graph UX",
        now: zh ? "跨端同步与分屏收尾" : "Sync & split wrap-up",
        next: zh ? "发布 v2.5.2 并开放插件扩展" : "Ship v2.5.2 & widget API",
        branches: [
          {
            id: "offline",
            name: zh ? "离线缓存方案" : "Offline cache",
            purpose: zh ? "验证弱网下本地读写一致性" : "Local read/write consistency",
            status: "merged",
          },
          {
            id: "mem-snap",
            name: zh ? "纯内存快照试探" : "Memory snap",
            purpose: zh ? "尝试跳过落盘缓冲" : "Skip disk buffering",
            parent: "offline",
            status: "dropped",
          },
          {
            id: "split",
            name: zh ? "窄屏与分屏适配" : "Split layout",
            purpose: zh ? "复用空闲轨道推进窄栏与移动分屏" : "Reuses freed track for split view",
            status: "active",
          },
        ],
      },
      {
        id: "storage",
        name: zh ? "底层存储与同步" : "Storage & Sync",
        purpose: zh ? "提供可靠事务原语并向工作台主线汇入" : "Reliable atomic primitives merging into main",
        now: zh ? "增量同步协议已定稿" : "Delta protocol finalized",
        next: zh ? "多设备冲突自愈回归" : "Multi-device conflict soak",
      },
      {
        id: "voice",
        name: zh ? "离线语音草稿" : "Voice memos",
        purpose: zh ? "端侧速记直接转成待处理想法卡片" : "On-device capture to Inbox cards",
        stalled: true,
        stalled_days: 14,
        now: zh ? "停滞 14 天 · 待决策" : "Stalled 14d · awaiting call",
        next: zh ? "确认下季度是否排期" : "Decide Q1 scope",
      },
    ],
    points,
  };
}

function mountRealRoadmap(host, opts = {}) {
  if (!host) return null;

  let t = reducedMotion() ? 1.0 : 0.0;
  let playing = !reducedMotion() && !host.hidden && opts.autoPlay !== false;
  let userInteracted = reducedMotion();
  let showDiff = true;
  let accepted = false;
  let picked = "";
  let inView = true;
  let holdTimer = 0;
  let lastTs = 0;
  let scale = 1;
  let baseWidth = 0;
  let currentSvg = null;
  let currentEdges = [];
  let currentOut = null;
  let currentById = new Map();
  let edgeMeta = [];
  let pointMeta = [];
  let branchMeta = [];
  let tailMeta = [];
  let stopMeta = [];
  let scanLine = null;
  let activeAnchorEl = null;

  const DURATION_MS = 4600;
  const CAROUSEL_HOLD_MS = 1600;
  const STANDALONE_HOLD_MS = 3200;
  let onCycleComplete = typeof opts.onCycleComplete === "function" ? opts.onCycleComplete : null;
  let cycleNotified = false;
  let hovering = false;
  const emitUserInteract = () => {
    host.dispatchEvent(new CustomEvent("ark-roadmap-user-interact", { bubbles: true }));
  };
  const emitUserResume = () => {
    host.dispatchEvent(new CustomEvent("ark-roadmap-user-resume", { bubbles: true }));
  };
  const hasCarousel = () => Boolean(onCycleComplete || host.dataset.carousel === "true");

  host.classList.add("rm-live-root");
  const head = h("div", { class: "graph-roadmap-head" });
  const scroll = h("div", { class: "graph-roadmap-scroll", tabindex: "0", role: "region", "aria-label": "Roadmap" });
  const detail = h("div", { class: "graph-roadmap-detail rm-popover hidden", role: "dialog", "aria-modal": "false", tabindex: "-1" });
  const rmBox = h("div", { class: "graph-roadmap rm-inline-box" }, head, scroll, detail);

  // Sleek minimal bottom controls strip (playback + scrubber + Diff toggle + Accept)
  const playBtn = h("button", { type: "button", class: "rmx-btn", "aria-pressed": String(playing) });
  const replayBtn = h("button", { type: "button", class: "rmx-btn" });
  const diffBtn = h("button", { type: "button", class: "rmx-btn rmx-diff-toggle", "aria-pressed": "true" });
  const acceptBtn = h("button", { type: "button", class: "rmx-btn rmx-accept-btn" });
  const statusPill = h("span", { class: "rmx-status-pill" });
  const pctLbl = h("span", { class: "rmx-week-lbl" }, "0%");
  const rangeInput = h("input", { type: "range", min: "0", max: "1000", value: "0", "aria-label": "Roadmap growth scrubber" });
  const hintSpan = h("span", { class: "rmx-hint" });

  const footBar = h(
    "div",
    { class: "rmx-scrubber-bar rmx-real-foot" },
    h("div", { class: "rmx-controls" }, playBtn, replayBtn, diffBtn, acceptBtn),
    h("div", { class: "rmx-scrub-group" }, pctLbl, rangeInput, statusPill),
    hintSpan
  );

  host.replaceChildren(rmBox, footBar);

  function syncControlText() {
    playBtn.textContent = playing ? L("⏸ Pause", "⏸ 暂停") : L("▶ Play", "▶ 播放");
    playBtn.setAttribute("aria-pressed", String(playing));
    replayBtn.textContent = L("↺ Replay", "↺ 重播");
    diffBtn.textContent = L("Diff (+1 / −1)", "建议 Diff (+1 / −1)");
    diffBtn.setAttribute("aria-pressed", String(showDiff && !accepted));
    diffBtn.disabled = accepted;
    if (accepted) {
      acceptBtn.textContent = L("✓ Committed", "✓ 已采纳");
      acceptBtn.classList.add("is-done");
      acceptBtn.disabled = true;
      statusPill.textContent = L("✓ +1 added, 1 shelved", "✓ 新增 1，保留搁置记录");
      statusPill.className = "rmx-status-pill is-ok";
    } else {
      acceptBtn.textContent = L("Accept diff", "采纳 Diff");
      acceptBtn.classList.remove("is-done");
      acceptBtn.disabled = false;
      if (showDiff && t >= 0.85) {
        statusPill.textContent = L("Review Diff (+1 / −1)", "审阅建议 Diff (+1 / −1)");
        statusPill.className = "rmx-status-pill is-diff";
      } else if (t >= 0.58 && t < 0.85) {
        statusPill.textContent = L("Voice line stalled 14d", "语音支线停滞 14 天");
        statusPill.className = "rmx-status-pill is-warn";
      } else {
        statusPill.textContent = L(`Growing · ${Math.round(t * 100)}%`, `生长中 · ${Math.round(t * 100)}%`);
        statusPill.className = "rmx-status-pill";
      }
    }
    pctLbl.textContent = `${Math.round(t * 100)}%`;
    rangeInput.value = String(Math.round(t * 1000));
    hintSpan.textContent = L("Hover or click any point to trace lineage", "悬停或点击节点追踪上下游血缘");
  }

  function applyTrace(seedIds) {
    if (!currentSvg) return;
    if (!seedIds || !seedIds.length) {
      currentSvg.classList.remove("rm-tracing");
      currentSvg.querySelectorAll(".is-hi").forEach((el) => el.classList.remove("is-hi"));
      return;
    }
    const { pointIds, edgeIds } = traceLineage(seedIds, currentEdges);
    currentSvg.classList.add("rm-tracing");
    currentSvg.querySelectorAll(".rm-point").forEach((el) => el.classList.toggle("is-hi", pointIds.has(el.dataset.id)));
    currentSvg.querySelectorAll(".rm-edge[data-edge-id]").forEach((el) => el.classList.toggle("is-hi", edgeIds.has(el.dataset.edgeId)));
  }

  function closeDetail() {
    picked = "";
    activeAnchorEl = null;
    detail.classList.add("hidden");
    detail.classList.remove("is-sheet");
    scroll.querySelector(".rm-point.on")?.classList.remove("on");
    applyTrace([]);
  }

  function positionPopover(anchorEl) {
    const boxRect = rmBox.getBoundingClientRect();
    const mobile = boxRect.width < 560;
    detail.classList.toggle("is-sheet", mobile);
    if (mobile || !anchorEl) {
      detail.style.left = "";
      detail.style.top = "";
      return;
    }
    const aRect = anchorEl.getBoundingClientRect();
    const headRect = head.getBoundingClientRect();
    const popW = Math.min(390, Math.max(240, boxRect.width - 24));
    detail.style.width = `${popW}px`;
    const popH = Math.min(260, detail.offsetHeight || 190);
    let left = aRect.left - boxRect.left + 12;
    left = clamp(left, 12, Math.max(12, boxRect.width - popW - 12));
    let top = aRect.bottom - boxRect.top + 14;
    if (top + popH > boxRect.height - 10) {
      top = Math.max(headRect.bottom - boxRect.top + 6, aRect.top - boxRect.top - popH - 12);
    }
    detail.style.left = `${left}px`;
    detail.style.top = `${top}px`;
  }

  function showDetail(point, anchorEl = null) {
    picked = point.id;
    playing = false;
    userInteracted = true;
    emitUserInteract();
    scroll.querySelectorAll(".rm-point").forEach((el) => el.classList.toggle("on", el.dataset.id === picked));
    applyTrace([picked]);
    activeAnchorEl = anchorEl || scroll.querySelector(`.rm-point[data-id="${picked}"]`);

    const lang = isZh() ? "zh" : "en";
    const kindKey = point.displayKind || point.kind;
    const isAdded = showDiff && !accepted && point.id === "p9";
    const isRemoved = showDiff && !accepted && point.id === "p4";
    const parents = (point.from || []).map((id) => currentById.get(id)).filter(Boolean);
    const children = (currentOut?.points || []).filter((p) => (p.from || []).includes(point.id));

    const chip = (p) =>
      h(
        "button",
        {
          type: "button",
          class: "btn sm rm-rel-chip",
          style: { "--rm": p.color },
          onclick: (ev) => { ev.stopPropagation(); showDetail(p); },
        },
        h("i", { class: "rm-rel-dot" }),
        h("span", { class: "rm-rel-label" }, p.label)
      );

    detail.replaceChildren(
      h(
        "div",
        { class: "rm-popover-head", style: { "--rm": point.color } },
        h(
          "div",
          { class: "rm-popover-title-wrap" },
          h(
            "div",
            { class: "rm-popover-title-row" },
            h("i", { class: "rm-popover-dot" }),
            h("strong", { class: "rm-popover-title" }, point.label),
            isAdded ? h("span", { class: "rm-diff-badge is-diff-added" }, L("Proposed +", "建议新增")) : null,
            isRemoved ? h("span", { class: "rm-diff-badge is-diff-removed" }, L("Prune −", "建议裁剪")) : null
          ),
          h(
            "span",
            { class: "rm-popover-meta" },
            `${point.date} · ${KIND_LABELS[lang][kindKey]}${point.owner ? (lang === "zh" ? " · 负责人拍板" : " · Owner decision") : ""}`
          )
        ),
        h(
          "button",
          { type: "button", class: "btn sm rm-popover-close", "aria-label": L("Close", "关闭"), onclick: closeDetail },
          "×"
        )
      ),
      h(
        "div",
        { class: "rm-popover-body" },
        point.note ? h("p", { class: "rm-popover-note" }, point.note) : null,
        parents.length
          ? h("div", { class: "graph-roadmap-relations" }, h("span", { class: "rm-rel-kicker" }, L("From:", "合流自：")), h("div", { class: "rm-rel-list" }, parents.map(chip)))
          : null,
        children.length
          ? h("div", { class: "graph-roadmap-relations" }, h("span", { class: "rm-rel-kicker" }, L("Next:", "后续：")), h("div", { class: "rm-rel-list" }, children.map(chip)))
          : null,
        point.refs?.length
          ? h("div", { class: "graph-roadmap-sources" }, point.refs.map((r) => h("span", { class: "rm-ref-pill" }, r)))
          : null
      )
    );
    detail.classList.remove("hidden");
    positionPopover(activeAnchorEl);
    syncControlText();
  }

  function applyProgress() {
    if (!currentOut) return;
    const nowX = currentOut.nowX;
    const curX = t * (nowX + 18);

    // Scanning cursor visible only while actively growing (hidden at t>=0.99 so settled frame matches real ARK 1:1)
    if (scanLine) {
      scanLine.setAttribute("x1", Math.min(nowX, curX).toFixed(1));
      scanLine.setAttribute("x2", Math.min(nowX, curX).toFixed(1));
      scanLine.setAttribute("opacity", t > 0.01 && t < 0.99 ? "0.42" : "0");
    }

    // Progressive rail drawing (left → right); use style.opacity while growing so CSS rules don't override SVG attr
    edgeMeta.forEach((em) => {
      if (t >= 0.99) {
        em.el.style.opacity = "";
        if (!em.isDashed) {
          em.el.removeAttribute("stroke-dasharray");
          em.el.removeAttribute("stroke-dashoffset");
        }
        return;
      }
      if (em.isDashed) {
        const p = clamp((curX - em.x0) / Math.max(40, em.x1 - em.x0), 0, 1);
        em.el.style.opacity = p <= 0.005 ? "0" : String((em.unlinked ? 0.4 : 1) * easeOutCubic(p));
      } else {
        const p = clamp((curX - em.x0) / Math.max(32, em.x1 - em.x0), 0, 1);
        const e = easeOutCubic(p);
        em.el.setAttribute("stroke-dasharray", String(em.len));
        em.el.setAttribute("stroke-dashoffset", String(em.len * (1 - e)));
        em.el.style.opacity = p > 0.005 ? (em.unlinked ? "0.4" : "1") : "0";
      }
    });

    // Active/stalled right tails & pause bars
    tailMeta.forEach((tm) => {
      if (t >= 0.99) { tm.el.style.opacity = ""; return; }
      const p = clamp((curX - tm.fromX) / Math.max(24, tm.toX - tm.fromX), 0, 1);
      tm.el.style.opacity = p <= 0.005 ? "0" : String(easeOutCubic(p));
    });
    stopMeta.forEach((sm) => {
      if (t >= 0.99) { sm.el.style.opacity = ""; return; }
      const p = clamp((curX - sm.x + 18) / 28, 0, 1);
      sm.el.style.opacity = p <= 0.005 ? "0" : String(easeOutCubic(p));
    });

    // Node pop-ins
    pointMeta.forEach((pm) => {
      const p = clamp((curX - pm.x + 28) / 68, 0, 1);
      pm.el.style.opacity = String(p <= 0 ? 0 : easeOutCubic(p));
      pm.el.style.pointerEvents = p > 0.25 ? "auto" : "none";
      const s = 0.72 + 0.28 * easeOutCubic(p);
      if (pm.glyph) {
        pm.glyph.style.transformBox = "fill-box";
        pm.glyph.style.transformOrigin = "center";
        pm.glyph.style.transform = p >= 0.99 ? "" : `scale(${s.toFixed(3)})`;
      }
    });

    // Sub-branch purpose pills
    branchMeta.forEach((bm) => {
      const p = clamp((curX - bm.startX + 18) / 72, 0, 1);
      bm.badge.style.opacity = String(easeOutCubic(p));
      bm.badge.style.pointerEvents = p > 0.3 ? "auto" : "none";
    });

    syncControlText();
  }

  function render() {
    const lang = isZh() ? "zh" : "en";
    const includeAdd = showDiff || accepted;
    const doc = buildDemoDoc(lang, { includeProposedAdd: includeAdd });
    const out = layoutRoadmap(doc, { stalledDays: 14, referenceDate: "2026-12-16" });
    const hl = showDiff && !accepted
      ? {
          addedPointIds: new Set(["p9"]),
          removedPointIds: new Set(["p4"]),
          addedLaneIds: new Set(),
          removedLaneIds: new Set(),
        }
      : null;

    const branches = out.branches || [];
    const tails = out.tails || [];
    const stops = out.stops || [];
    const byId = new Map(out.points.map((p) => [p.id, p]));
    const laneRows = buildLaneRows(out);
    currentOut = out;
    currentById = byId;
    currentEdges = out.edges || [];

    // Real ARK legend strip
    const hasStalled = out.lanes.some((ln) => ln.stalled) || tails.some((tl) => tl.stalled);
    const hasAdded = Boolean(hl?.addedPointIds?.size);
    const hasRemoved = Boolean(hl?.removedPointIds?.size);
    const legendItems = [
      ...KINDS.map((k) =>
        h(
          "span",
          null,
          svgEl("svg", { width: 16, height: 16, viewBox: "0 0 20 20", "aria-hidden": "true" }, mark(k, 10, 10, "currentColor")),
          KIND_LABELS[lang][k]
        )
      ),
      h("span", null, h("i", { class: "rm-owner" }, lang === "zh" ? "负责人" : "Owner"), lang === "zh" ? "拍板" : "Decision"),
      h("span", null, h("i", { class: "rm-legend-dash" }), lang === "zh" ? "推进中" : "Active"),
      hasStalled ? h("span", { class: "rm-legend-stalled-item" }, h("i", { class: "rm-legend-stalled" }), lang === "zh" ? "停滞 ≥14 天" : "Stalled ≥14d") : null,
      h("span", null, h("i", { class: "rm-legend-cross" }), lang === "zh" ? "跨线合流" : "Merge"),
      hasAdded ? h("span", { class: "rm-legend-diff is-diff-added" }, h("i", { class: "rm-legend-swatch is-diff-added" }), lang === "zh" ? "新增" : "Added") : null,
      hasRemoved ? h("span", { class: "rm-legend-diff is-diff-removed" }, h("i", { class: "rm-legend-swatch is-diff-removed" }), lang === "zh" ? "裁剪" : "Pruned") : null,
    ].filter(Boolean);
    head.replaceChildren(h("div", { class: "graph-roadmap-legend" }, legendItems));

    const activeLanes = out.lanes.filter((ln) => ln.last && ln.active !== false);
    edgeMeta = [];
    pointMeta = [];
    tailMeta = [];
    stopMeta = [];

    const edgeEls = [...out.edges].sort((a, b) => a.linked - b.linked).map((edge) => {
      const fromPt = byId.get(edge.fromId);
      const toPt = byId.get(edge.toId);
      const el = svgEl("path", {
        class: `rm-edge${edge.main ? " rm-main" : ""}${edge.cross ? " rm-edge-cross" : ""}${edge.kind ? ` rm-edge-${edge.kind}` : ""}${edge.linked ? "" : " rm-unlinked"}`,
        "data-edge-id": edge.id,
        style: `--rm:${edge.color}`,
        d: edge.d,
      });
      edgeMeta.push({
        el,
        len: 0,
        x0: fromPt ? fromPt.x : 0,
        x1: toPt ? toPt.x : out.nowX,
        isDashed: Boolean(edge.cross),
        unlinked: !edge.linked,
      });
      return el;
    });

    const mainTailEls = activeLanes.flatMap((ln) => {
      const pEl = svgEl("path", {
        class: ln.stalled ? "rm-edge rm-main is-stalled" : "rm-edge rm-main",
        style: `--rm:${ln.color}`,
        d: `M${ln.last.x} ${ln.last.y}H${out.nowX + 6}`,
      });
      const capEl = ln.stalled
        ? svgEl("path", { class: "rm-stalled-bar", d: `M${out.nowX + 7} ${ln.last.y - 6}v12M${out.nowX + 12} ${ln.last.y - 6}v12` })
        : svgEl("path", { class: "rm-arrow", style: `--rm:${ln.color}`, d: `M${out.nowX + 5} ${ln.last.y - 7}l12 7-12 7z` });
      tailMeta.push({ el: pEl, fromX: ln.last.x, toX: out.nowX + 6 });
      tailMeta.push({ el: capEl, fromX: out.nowX - 24, toX: out.nowX + 12 });
      return [pEl, capEl];
    });

    const branchTailEls = tails.flatMap((tl) => {
      const pEl = svgEl("path", {
        class: tl.stalled ? "rm-edge rm-branch-tail is-stalled" : "rm-edge rm-branch-tail",
        style: `--rm:${tl.color}`,
        d: `M${tl.fromX} ${tl.y}H${tl.toX}`,
      });
      const capEl = tl.stalled
        ? svgEl("path", { class: "rm-stalled-bar is-branch", d: `M${out.nowX + 7} ${tl.y - 4.5}v9M${out.nowX + 11} ${tl.y - 4.5}v9` })
        : svgEl("path", { class: "rm-branch-tail-arrow", style: `--rm:${tl.color}`, d: `M${out.nowX + 4} ${tl.y - 4.5}l8 4.5-8 4.5` });
      tailMeta.push({ el: pEl, fromX: tl.fromX, toX: tl.toX });
      tailMeta.push({ el: capEl, fromX: out.nowX - 24, toX: out.nowX + 12 });
      return [pEl, capEl];
    });

    const stopEls = stops.flatMap((st) => {
      const stub = svgEl("path", { class: "rm-edge rm-stop-stub", style: `--rm:${st.color}`, d: `M${st.x - 18} ${st.y}H${st.x}` });
      const bar = svgEl("path", { class: "rm-stop-bar", style: `--rm:${st.color}`, d: `M${st.x} ${st.y - 6}V${st.y + 6}` });
      stopMeta.push({ el: stub, x: st.x });
      stopMeta.push({ el: bar, x: st.x });
      return [stub, bar];
    });

    const ptEls = out.points.map((pt) => {
      const kindKey = pt.displayKind || pt.kind;
      const diff = diffKind(pt.id, hl?.addedPointIds, hl?.removedPointIds);
      const glyph = mark(kindKey, pt.x, pt.y, pt.color);
      const g = svgEl(
        "g",
        {
          class: `rm-point${pt.id === picked ? " on" : ""}${diff ? ` is-diff-${diff}` : ""}`,
          "data-id": pt.id,
          tabindex: 0,
          role: "button",
          "aria-label": `${pt.date} ${KIND_LABELS[lang][kindKey]} ${pt.label}`,
        },
        diff ? svgEl("rect", { class: `rm-diff-bg is-diff-${diff}`, x: pt.x - 14, y: pt.y - 16, width: 124, height: 34 + pt.lines.length * 15, rx: 8 }) : null,
        svgEl("rect", { class: "rm-hit", x: pt.x - 12, y: pt.y - 14, width: 120, height: 30 + pt.lines.length * 15, rx: 5 }),
        glyph,
        pt.lines.map((line, i) => textEl({ class: "rm-label", x: pt.x - 9, y: pt.y + 24 + i * 15 }, line)),
        pt.owner ? textEl({ class: "rm-owner", x: pt.x + 12, y: pt.y - 7 }, lang === "zh" ? "负责人" : "Owner") : null
      );
      g.addEventListener("click", (ev) => { ev.stopPropagation(); showDetail(pt, g); });
      g.addEventListener("mouseenter", () => {
        hovering = true;
        if (!picked) applyTrace([pt.id]);
      });
      g.addEventListener("mouseleave", () => {
        hovering = false;
        if (!picked) applyTrace([]);
      });
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); showDetail(pt, g); }
      });
      pointMeta.push({ el: g, glyph, x: pt.x });
      return g;
    });

    scanLine = svgEl("line", { class: "rm-scan-cursor", x1: 0, x2: 0, y1: 24, y2: out.height, opacity: 0 });

    const svg = svgEl(
      "svg",
      { width: out.width, height: out.height, viewBox: `0 0 ${out.width} ${out.height}` },
      laneRows.map((row) => svgEl("rect", { class: "rm-lane", x: 0, y: row.y, width: out.width, height: row.h })),
      out.bands.map((b) => svgEl("line", { class: "rm-rule", x1: b.x + 0.5, x2: b.x + 0.5, y1: 24, y2: out.height })),
      svgEl("line", { class: "rm-rule rm-now-rule", x1: out.nowX, x2: out.nowX, y1: 24, y2: out.height }),
      scanLine,
      mainTailEls,
      branchTailEls,
      stopEls,
      edgeEls,
      ptEls
    );
    currentSvg = svg;

    // Left sticky lane headers (with stalled badge matching T-0899)
    const box = (ln) => ({ top: `${ln.y}px`, height: `${ln.h}px`, "--rm": ln.color });
    const lanesCap = h("div", { class: "graph-roadmap-lanes-cap", "aria-hidden": "true" });
    const lanesInner = h(
      "div",
      { class: "graph-roadmap-lanes-inner", style: { height: `${out.height}px` } },
      laneRows.filter((r) => !r.shared && r.lanes[0]).map((r) => {
        const ln = r.lanes[0];
        const stalledBadge = ln.stalled
          ? h("em", { class: "rm-stalled-badge" }, lang === "zh" ? `停滞 ${ln.stalledDays} 天` : `Stalled ${ln.stalledDays}d`)
          : null;
        return h(
          "div",
          { class: ln.stalled ? "is-stalled" : undefined, "data-lane-id": ln.id, style: box(ln) },
          h("div", { class: "rm-lane-head" }, h("b", null, ln.name), stalledBadge),
          h("span", null, ln.subtitle || "")
        );
      })
    );
    const lanesEl = h("div", { class: "graph-roadmap-lanes" }, h("div", { class: "graph-roadmap-lanes-clip" }, lanesInner), lanesCap);

    // Branch purpose pills riding above forked tracks
    branchMeta = branches.filter((b) => b.named && (b.name || b.purpose)).map((b) => {
      const stateTxt = b.stalled
        ? (lang === "zh" ? "停滞" : "Stalled")
        : BRANCH_STATES[lang][b.status || "active"];
      const badge = h(
        "button",
        {
          class: `rm-branch-badge is-${b.status || "active"}${b.stalled ? " is-stalled" : ""}`,
          type: "button",
          "data-branch-id": b.id,
          style: { maxWidth: `${b.spanWidth}px` },
          onclick: (ev) => {
            ev.stopPropagation();
            const first = byId.get(b.firstPointId);
            if (first) showDetail(first, badge);
          },
        },
        h("i", { class: "rm-branch-dot" }),
        b.name ? h("b", null, b.name) : null,
        b.purpose ? h("span", { class: "rm-branch-purpose" }, b.purpose) : null,
        stateTxt ? h("em", { class: `rm-branch-state is-${b.stalled ? "stalled" : b.status || "active"}` }, stateTxt) : null
      );
      badge.addEventListener("mouseenter", () => {
        hovering = true;
        if (!picked) applyTrace(b.pointIds || [b.firstPointId]);
      });
      badge.addEventListener("mouseleave", () => {
        hovering = false;
        if (!picked) applyTrace([]);
      });
      const pin = h("div", { class: "rm-branch-pin" }, badge);
      const span = h("div", { class: "rm-branch-span", style: { "--rm": b.color } }, pin);
      return { b, badge, pin, span, startX: b.startX, baseW: 0 };
    });

    const stage = h(
      "div",
      { class: "graph-roadmap-stage", style: { width: `${out.width}px`, height: `${out.height}px` } },
      svg,
      laneRows.filter((r) => r.nowLane).map((r) => {
        const ln = r.nowLane;
        return h(
          "div",
          { class: "graph-roadmap-now", style: { ...box(ln), width: `${NOW_W - 24}px` } },
          ln.now ? h("p", null, lang === "zh" ? `现在：${ln.now}` : `Now: ${ln.now}`) : null,
          ln.next ? h("p", null, h("b", null, lang === "zh" ? `接下来：${ln.next}` : `Next: ${ln.next}`)) : null
        );
      })
    );

    const datesInner = h(
      "div",
      { class: "graph-roadmap-dates-inner", style: { width: `${out.width}px` } },
      out.bands.map((b) => h("span", { class: "rm-date-tick", style: { left: `${b.x}px` } }, bandLabel(b))),
      h("span", { class: "rm-date-tick rm-date-now", style: { left: `${out.nowX}px` } }, lang === "zh" ? "现在 / 接下来" : "Now / Next")
    );
    const datesEl = h("div", { class: "graph-roadmap-dates" }, datesInner);

    const laneLabelItems = laneLabelEntries(out, h, { highlight: hl, stalledLabel: lang === "zh" ? "停滞" : "Stalled" });
    const plotEl = h(
      "div",
      { class: "graph-roadmap-plot" },
      h("div", { class: "graph-roadmap-stage-clip" }, stage),
      branchMeta.map((e) => e.span),
      laneLabelItems.map((e) => e.span),
      datesEl
    );
    const canvas = h("div", { class: "graph-roadmap-canvas" }, lanesEl, plotEl);
    scroll.replaceChildren(canvas);

    // Measure SVG path lengths now that paths are in the DOM
    edgeMeta.forEach((em) => {
      try { em.len = em.el.getTotalLength(); } catch { em.len = 240; }
    });
    branchMeta.forEach((bm) => {
      bm.baseW = Math.min(bm.b.spanWidth, bm.badge.offsetWidth || bm.b.spanWidth);
    });

    // Fit cleanly on desktop; keep crisp readable scale with horizontal pan inside .graph-roadmap-scroll on phone
    const availW = scroll.clientWidth || host.clientWidth || 1080;
    const isMobile = availW < 640;
    const lw = isMobile ? 92 : LANE_W;
    scroll.style.setProperty("--rm-lanes-w", `${lw}px`);
    baseWidth = lw + out.width;
    scale = isMobile ? 0.78 : clamp(availW / baseWidth, 0.62, 1.0);

    const tf = Math.abs(scale - 1) < 0.005 ? "" : `scale(${scale.toFixed(4)})`;
    canvas.style.width = `${baseWidth * scale}px`;
    canvas.style.height = `${out.height * scale}px`;
    lanesEl.style.width = `${lw * scale}px`;
    lanesEl.style.height = `${out.height * scale}px`;
    lanesCap.style.height = `${DATES_H * scale}px`;
    lanesInner.style.width = `${lw}px`;
    lanesInner.style.transform = tf;
    plotEl.style.width = `${out.width * scale}px`;
    plotEl.style.height = `${out.height * scale}px`;
    datesEl.style.height = `${DATES_H * scale}px`;
    datesInner.style.transform = tf;
    stage.style.transform = tf;
    branchMeta.forEach((bm) => {
      const bw = bm.baseW || bm.b.spanWidth;
      bm.span.style.left = `${bm.b.spanLeft * scale}px`;
      bm.span.style.top = `${bm.b.tagY * scale}px`;
      bm.span.style.width = `${bm.b.spanWidth * scale}px`;
      bm.span.style.height = `${22 * scale}px`;
      bm.pin.style.left = `${(lw + 8) * scale}px`;
      bm.pin.style.width = `${bw * scale}px`;
      bm.pin.style.height = `${22 * scale}px`;
      bm.badge.style.transform = tf;
    });
    applyLaneLabelScale(laneLabelItems, { scale, lanesWidth: lw, transform: tf });

    // Preserve height cleanly so switching slices / loading never jumps layout
    scroll.style.height = `${Math.round(out.height * scale + 6)}px`;

    if (picked && byId.has(picked)) {
      applyTrace([picked]);
    }
    applyProgress();
  }

  // Event bindings
  playBtn.addEventListener("click", () => {
    if (t >= 0.999 && !playing) t = 0;
    playing = !playing;
    holdTimer = 0;
    cycleNotified = false;
    lastTs = 0;
    if (playing) {
      userInteracted = false;
      emitUserResume();
    } else {
      userInteracted = true;
      emitUserInteract();
    }
    syncControlText();
  });

  replayBtn.addEventListener("click", () => {
    accepted = false;
    showDiff = true;
    closeDetail();
    t = 0;
    playing = true;
    userInteracted = false;
    cycleNotified = false;
    holdTimer = 0;
    lastTs = 0;
    emitUserResume();
    render();
  });

  diffBtn.addEventListener("click", () => {
    if (accepted) return;
    userInteracted = true;
    emitUserInteract();
    showDiff = !showDiff;
    if (showDiff && t < 0.9) t = 1.0;
    closeDetail();
    render();
  });

  acceptBtn.addEventListener("click", () => {
    userInteracted = true;
    playing = false;
    emitUserInteract();
    accepted = true;
    showDiff = true;
    t = 1.0;
    closeDetail();
    render();
  });

  rangeInput.addEventListener("input", () => {
    userInteracted = true;
    playing = false;
    emitUserInteract();
    t = Number(rangeInput.value) / 1000;
    applyProgress();
  });

  document.addEventListener("click", (ev) => {
    if (!detail.classList.contains("hidden") && !detail.contains(ev.target) && !ev.target.closest?.(".rm-point") && !ev.target.closest?.(".rm-branch-badge")) {
      closeDetail();
    }
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && !detail.classList.contains("hidden")) closeDetail();
  });

  new MutationObserver(() => render()).observe(rootDoc, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  if ("ResizeObserver" in window) {
    let lastW = 0;
    new ResizeObserver((entries) => {
      const w = Math.round(entries[0]?.contentRect?.width || 0);
      if (w > 0 && Math.abs(w - lastW) > 12) {
        lastW = w;
        render();
      }
    }).observe(host);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      inView = entries.some((e) => e.isIntersecting);
      if (inView) lastTs = 0;
    }, { threshold: 0.08 }).observe(host);
  }

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(100, ts - lastTs);
    lastTs = ts;
    if (playing && inView && !host.hidden && !hovering) {
      if (t < 1.0) {
        t = Math.min(1.0, t + dt / DURATION_MS);
        applyProgress();
      } else if (!userInteracted) {
        holdTimer += dt;
        const holdTarget = hasCarousel() ? CAROUSEL_HOLD_MS : STANDALONE_HOLD_MS;
        if (holdTimer >= holdTarget) {
          holdTimer = 0;
          if (hasCarousel()) {
            if (!cycleNotified) {
              cycleNotified = true;
              playing = false;
              syncControlText();
              if (typeof onCycleComplete === "function") onCycleComplete();
              else host.dispatchEvent(new CustomEvent("ark-roadmap-cycle-complete", { bubbles: true }));
            }
          } else {
            t = 0;
            applyProgress();
          }
        }
      } else {
        playing = false;
        syncControlText();
      }
    }
    requestAnimationFrame(tick);
  }

  const api = {
    setT(v) {
      userInteracted = true;
      playing = false;
      t = clamp(v, 0, 1);
      applyProgress();
    },
    selectPoint(id) {
      const pt = currentById.get(id);
      if (pt) showDetail(pt, scroll.querySelector(`.rm-point[data-id="${id}"]`));
    },
    closeDetail,
    setDiff(on) {
      showDiff = !!on;
      accepted = false;
      render();
    },
    accept() { acceptBtn.click(); },
    replay() { replayBtn.click(); },
    rerender() { render(); },
    setOnCycleComplete(fn) {
      onCycleComplete = typeof fn === "function" ? fn : null;
    },
    resetForCarousel() {
      accepted = false;
      showDiff = true;
      closeDetail();
      t = 0;
      playing = !reducedMotion();
      userInteracted = reducedMotion();
      cycleNotified = false;
      holdTimer = 0;
      lastTs = 0;
      render();
    },
    onShow() {
      lastTs = 0;
      render();
      if (!reducedMotion() && !userInteracted) {
        if (t >= 0.999) t = 0;
        cycleNotified = false;
        holdTimer = 0;
        playing = true;
      }
      applyProgress();
    },
    onHide() {
      playing = false;
      closeDetail();
      lastTs = 0;
    },
    getState() { return { t, playing, showDiff, accepted, picked, scale, width: baseWidth, userInteracted, cycleNotified, holdTimer, hovering }; },
  };

  render();
  requestAnimationFrame(tick);
  return api;
}

function boot() {
  const heroHost = document.getElementById("roadmap-hero-widget");
  if (heroHost) {
    const api = mountRealRoadmap(heroHost, { autoPlay: true });
    heroHost._roadmapHero = api;
    window.__arkRoadmapHero = api;
  }
  const prodHost = document.getElementById("product-roadmap-mount");
  if (prodHost) {
    const api = mountRealRoadmap(prodHost, { autoPlay: true });
    prodHost._roadmapHero = api;
    window.__arkProductRoadmap = api;
  }
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
else boot();
