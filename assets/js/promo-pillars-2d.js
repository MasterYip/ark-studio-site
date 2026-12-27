// ARK Studio site · Pillars 02 & 03: crisp 2D Canvas implementations reusing the exact
// layouts, visual language and motion choreography of the promo film's Mind Graph
// (promo/src/scenes/mind.js) and Resources Topology (promo/src/scenes/resources-graph.js)
// shots — zero extra WebGL contexts, razor-sharp HiDPI typography, responsive mobile flow,
// interactive inspection, off-screen pausing and prefers-reduced-motion support.

const root = document.documentElement;
const DPR_CAP = 2;
const FONT = 'system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", "Segoe UI", "Noto Sans CJK SC", sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace';

const isLightTheme = () => root.getAttribute("data-theme") !== "dark";

const DARK_PAL = {
  light: false,
  bg: "#0f141c",
  bgTop: "#0f131b",
  bgMid: "#0d1118",
  bgBot: "#0a0d13",
  glow0: "rgba(38, 76, 168, 0.065)",
  glow1: "rgba(22, 42, 92, 0.025)",
  vig1: "rgba(4, 6, 10, 0.44)",
  dot: "rgba(148, 173, 210, {a})",
  card: "#1d2532",
  cardRework: "#192334",
  cardMobileRework: "rgba(25, 35, 52, 0.92)",
  lane: "#141b26",
  line: "#2a3548",
  lineRework: "#2d3d54",
  thumbStroke: "#3a4a60",
  thumbBg: "#0b0f15",
  ink: "#e8eef6",
  inkStrong: "#f1f5f9",
  sub: "#93a2b6",
  desc: "#a8bad2",
  descDec: "#a9bbd2",
  mute: "#6f7d90",
  thumbLbl: "#8d9bb0",
  accent: "#3b82f6",
  accent2: "#60a5fa",
  green: "#34d399",
  amber: "#f59e0b",
  violet: "#a78bfa",
  headBlue: "#93c5fd",
  headAmber: "#fcd34d",
  headGreen: "#6ee7b7",
  headRework: "#a9b8cc",
  edgeRework: "#526b8f",
  shadow: "rgba(0, 0, 0, 0.40)",
  shadowHover: "rgba(59, 130, 246, 0.28)",
  heroTrigA: "#162540", heroTrigB: "#162032",
  heroOutA: "#132927", heroOutB: "#142030",
  heroTrigBadge: "#bfdbfe", heroOutBadge: "#a7f3d0",
  heroChipBg: "rgba(148, 173, 210, 0.10)", heroChipStroke: "rgba(148, 173, 210, 0.24)", heroChipInk: "#d5e2f2",
  decBgA: "#23211a", decBgB: "#1b2333", decBgC: "#171f2e",
  decUid: "#fbbf24", decTagInk: "#fde68a",
  pulseBlueDot: "#e0f2fe", pulseGreenDot: "#d1fae5",
  mobileFixInk: "#c8d6ea", mobileResInk: "#a7f3d0",
  avatarInk: "#0b1017",
  resPulseDot: "#e8f3ff",
};

const LIGHT_PAL = {
  light: true,
  bg: "#f6f8fc",
  bgTop: "#f8fafd",
  bgMid: "#f3f6fb",
  bgBot: "#edf2f8",
  glow0: "rgba(37, 99, 235, 0.055)",
  glow1: "rgba(37, 99, 235, 0.015)",
  vig1: "rgba(24, 39, 75, 0.04)",
  dot: "rgba(71, 85, 105, {a})",
  card: "#ffffff",
  cardRework: "#ffffff",
  cardMobileRework: "#ffffff",
  lane: "#e9eff7",
  line: "#d7e0ec",
  lineRework: "#d4dde9",
  thumbStroke: "#cbd5e1",
  thumbBg: "#e2e8f0",
  ink: "#182230",
  inkStrong: "#111827",
  sub: "#526073",
  desc: "#475569",
  descDec: "#475569",
  mute: "#64748b",
  thumbLbl: "#64748b",
  accent: "#2563eb",
  accent2: "#1d4ed8",
  green: "#059669",
  amber: "#d97706",
  violet: "#7c3aed",
  headBlue: "#1d4ed8",
  headAmber: "#b45309",
  headGreen: "#047857",
  headRework: "#334155",
  edgeRework: "#64748b",
  shadow: "rgba(24, 39, 75, 0.10)",
  shadowHover: "rgba(37, 99, 235, 0.22)",
  heroTrigA: "#eff6ff", heroTrigB: "#ffffff",
  heroOutA: "#ecfdf5", heroOutB: "#ffffff",
  heroTrigBadge: "#1d4ed8", heroOutBadge: "#047857",
  heroChipBg: "#f1f5f9", heroChipStroke: "#cbd5e1", heroChipInk: "#334155",
  decBgA: "#fffbeb", decBgB: "#ffffff", decBgC: "#ffffff",
  decUid: "#b45309", decTagInk: "#92400e",
  pulseBlueDot: "#2563eb", pulseGreenDot: "#059669",
  mobileFixInk: "#334155", mobileResInk: "#047857",
  avatarInk: "#0f172a",
  resPulseDot: "#ffffff",
};

const getPal = () => (isLightTheme() ? LIGHT_PAL : DARK_PAL);
let C = DARK_PAL;
const TYPE = {
  question: "#2563eb",
  task: "#3b82f6",
  experiment: "#7c3aed",
  evidence: "#059669",
};
const MEMBER = ["#f472b6", "#2dd4bf", "#facc15"];
const CAT = { repo: "#7c3aed", data: "#16a34a", gpu: "#d97706", devices: "#0284c7" };

const pageLang = () => (root.lang === "zh-CN" ? "zh" : "en");
const reduceMotion = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const range = (t, a, b) => clamp((t - a) / (b - a));
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const easeOutQuint = (x) => 1 - Math.pow(1 - clamp(x), 5);
const easeInOut = (x) => {
  const u = clamp(x);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
};
const easeOutBack = (x) => {
  const u = clamp(x) - 1;
  const s = 1.70158;
  return 1 + (s + 1) * u * u * u + s * u * u;
};

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mixHex(a, b, k) {
  const t = clamp(k);
  const ca = hexToRgb(a), cb = hexToRgb(b);
  const r = Math.round(ca[0] + (cb[0] - ca[0]) * t);
  const g = Math.round(ca[1] + (cb[1] - ca[1]) * t);
  const bl = Math.round(ca[2] + (cb[2] - ca[2]) * t);
  return `rgb(${r},${g},${bl})`;
}

function roundRect(g, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rad, y);
  g.arcTo(x + w, y, x + w, y + h, rad);
  g.arcTo(x + w, y + h, x, y + h, rad);
  g.arcTo(x, y + h, x, y, rad);
  g.arcTo(x, y, x + w, y, rad);
  g.closePath();
}

const NO_LINE_START = /^[，。、；：！？）》】」』.,;:!?\)\]]$/;

function truncateLine(g, text, maxW) {
  if (g.measureText(text).width <= maxW) return text;
  let out = text;
  while (out.length > 1 && g.measureText(out + "…").width > maxW) out = out.slice(0, -1);
  return out.replace(/[，。、；：.,;:\s]+$/, "") + "…";
}

function wrapText(g, text, maxW, maxLines = 3) {
  const cjk = /[㐀-鿿]/.test(text);
  const tokens = cjk ? [...text] : text.split(" ");
  const sep = cjk ? "" : " ";
  const lines = [];
  let line = "";
  for (const tok of tokens) {
    const next = line ? line + sep + tok : tok;
    if (g.measureText(next).width > maxW && line) {
      if (cjk && NO_LINE_START.test(tok) && line.length > 1) {
        // Kinsoku: pull last char with punctuation onto next line instead of orphan leading punctuation
        const carry = line.slice(-1);
        lines.push(line.slice(0, -1));
        line = carry + tok;
      } else {
        lines.push(line);
        line = tok;
      }
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = truncateLine(g, lines[maxLines - 1] + "…", maxW);
  }
  return lines.map((l) => truncateLine(g, l, maxW));
}

function cubicPt(x0, y0, x1, y1, x2, y2, x3, y3, f) {
  const u = 1 - f;
  return [
    u * u * u * x0 + 3 * u * u * f * x1 + 3 * u * f * f * x2 + f * f * f * x3,
    u * u * u * y0 + 3 * u * u * f * y1 + 3 * u * f * f * y2 + f * f * f * y3,
  ];
}

function drawPartialCubic(g, x0, y0, x1, y1, x2, y2, x3, y3, f0, f1, steps = 40) {
  g.beginPath();
  for (let i = 0; i <= steps; i++) {
    const f = f0 + ((f1 - f0) * i) / steps;
    const [x, y] = cubicPt(x0, y0, x1, y1, x2, y2, x3, y3, f);
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.stroke();
}

function drawPulseBead(g, x, y, r, colorHex, glowRgba, alpha) {
  if (alpha <= 0.01) return;
  g.save();
  g.globalAlpha = alpha;
  const gr = g.createRadialGradient(x, y, 0, x, y, r * 3.1);
  gr.addColorStop(0, glowRgba);
  gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr;
  g.beginPath();
  g.arc(x, y, r * 3.1, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = colorHex;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function drawDotGrid(g, w, h, step = 22, alpha = 0.06) {
  const P = getPal();
  g.fillStyle = P.dot.replace("{a}", String(P.light ? alpha * 2.1 : alpha));
  for (let y = 18; y < h - 10; y += step) {
    for (let x = 18; x < w - 10; x += step) {
      g.beginPath();
      g.arc(x, y, 1.0, 0, Math.PI * 2);
      g.fill();
    }
  }
}

// Theme-aware stage backdrop: deep obsidian in dark mode, crisp ARK light canvas in light mode.
function drawPromoStageBg(g, W, H, { dotStep = 24, dotAlpha = 0.055 } = {}) {
  const P = getPal();
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, P.bgTop);
  bg.addColorStop(0.55, P.bgMid);
  bg.addColorStop(1, P.bgBot);
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  const glow = g.createRadialGradient(W * 0.5, H * 0.54, 0, W * 0.5, H * 0.54, Math.max(W, H) * 0.52);
  glow.addColorStop(0, P.glow0);
  glow.addColorStop(0.55, P.glow1);
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  g.fillStyle = glow;
  g.fillRect(0, 0, W, H);

  const vig = g.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.28, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
  vig.addColorStop(0, "rgba(4, 6, 10, 0)");
  vig.addColorStop(1, P.vig1);
  g.fillStyle = vig;
  g.fillRect(0, 0, W, H);

  drawDotGrid(g, W, H, dotStep, dotAlpha);
}

function drawImageCover(g, img, x, y, w, h, radius = 5) {
  const P = getPal();
  g.save();
  roundRect(g, x, y, w, h, radius);
  g.clip();
  g.fillStyle = P.thumbBg;
  g.fillRect(x, y, w, h);
  if (img && img.complete && img.naturalWidth > 0) {
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    g.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }
  g.restore();
  roundRect(g, x, y, w, h, radius);
  g.strokeStyle = P.thumbStroke;
  g.lineWidth = 1;
  g.stroke();
}

// ============================================================================
// PILLAR 02 · MIND GRAPH & REWORK TRACE (reuses promo/src/scenes/mind.js)
// ============================================================================
const MIND_CHROME = {
  zh: {
    crumb: "ARK Studio · 专题思维导图  /  M3 美术返工与决策因果链",
    crumbShort: "专题思维导图",
    crumbRoadmap: "ARK Studio · 路线图  /  工作台与同步演进（真实引擎）",
    crumbRoadmapShort: "路线图",
    tabCausal: "因果图谱",
    tabRework: "返工追踪",
    tabRoadmap: "路线图",
  },
  en: {
    crumb: "ARK Studio · Topic Mind Graph  /  M3 Rework & Decision Trace",
    crumbShort: "Mind Graph",
    crumbRoadmap: "ARK Studio · Roadmap  /  Workbench & Sync (Live Engine)",
    crumbRoadmapShort: "Roadmap",
    tabCausal: "Causal",
    tabRework: "Rework",
    tabRoadmap: "Roadmap",
  },
};

const CAUSAL_HEAD = {
  zh: ["① 触发任务", "② 核心决策与约束", "③ 验收产物"],
  en: ["1 · Trigger Task", "2 · Key Decisions", "3 · Verified Artifact"],
};

const CAUSAL_DATA = {
  zh: {
    trigger: {
      uid: "T-0004 · 任务",
      status: "已闭环",
      accent: "#4f8cff",
      title: "M3：美术、音效与特效",
      desc: "统筹三轮返工，所有关键审美与工程约束直连最终产物",
      chips: ["3 条核心决策归档", "同机位复检通过"],
    },
    decisions: [
      {
        uid: "D-0008 · 决策",
        tag: "风格基调",
        accent: "#f59e0b",
        title: "干净高科技 PBR 与黄昏天空",
        desc: "UEG 科技感面板、层积云与轻雾，拒绝破损生锈",
      },
      {
        uid: "D-0010 · 决策",
        tag: "地标规范",
        accent: "#f59e0b",
        title: "转向发动机与太空电梯返工",
        desc: "25 km 扁平环形发动机；电梯八轿厢、侧拉锚座缆绳",
      },
      {
        uid: "D-0006 · 决策",
        tag: "画质优先",
        accent: "#f59e0b",
        title: "合规开源资产 · 先保电影画质",
        desc: "允许 CC0 / CC-BY 模型接入，优先保证电影级写实质感",
      },
    ],
    outcome: {
      uid: "F-0003 · 产物",
      status: "✓ 已验收",
      accent: "#10b981",
      title: "M3 最终交付 · 全项达标",
      desc: "转向发动机、太空电梯、黄昏 PBR 材质与四种天气系统全部通过同机位验收",
      chips: ["尺度形状 100% 复刻", "晴 / 昏 / 雨 / 雪通过"],
    },
  },
  en: {
    trigger: {
      uid: "T-0004 · Task",
      status: "Closed Loop",
      accent: "#4f8cff",
      title: "M3: Art, Audio & VFX",
      desc: "Drives 3 rework rounds — every visual and engineering constraint linked to delivery",
      chips: ["3 decisions locked", "Same-camera verified"],
    },
    decisions: [
      {
        uid: "D-0008 · Decision",
        tag: "Art Direction",
        accent: "#f59e0b",
        title: "Clean High-Tech PBR & Dusk Sky",
        desc: "UEG high-tech panels, dusk stratocumulus & light haze — no rust",
      },
      {
        uid: "D-0010 · Decision",
        tag: "Landmark Spec",
        accent: "#f59e0b",
        title: "Engine & Space Elevator Rework",
        desc: "25 km flat-ring engine; 8 elevator cabins with side anchor cables",
      },
      {
        uid: "D-0006 · Decision",
        tag: "Quality First",
        accent: "#f59e0b",
        title: "CC0/CC-BY Assets · Film Fidelity",
        desc: "Allow compliant CC0/CC-BY models; prioritize film-grade visual quality",
      },
    ],
    outcome: {
      uid: "F-0003 · Artifact",
      status: "✓ Accepted",
      accent: "#10b981",
      title: "M3 Final Delivery · Verified",
      desc: "Engines, space elevator, dusk PBR materials & 4 climates passed same-camera review",
      chips: ["Concept scale matched", "4 climates verified"],
    },
  },
};

const REWORK_HEAD = {
  zh: ["退回意见", "修改", "同机位对比", "结果"],
  en: ["Sent back", "Fix", "Check", "Result"],
};
const REWORK_TYPES = ["question", "task", "experiment", "evidence"];
const REWORK_TYPE_LABEL = {
  zh: { question: "退回意见", task: "任务", experiment: "对比", evidence: "结果" },
  en: { question: "Send back", task: "Task", experiment: "Check", evidence: "Result" },
};
const REWORK_ROWS = {
  zh: [
    ["F-0003 #1", "发动机按概念图的规模和形状复刻", "T-0004", "转向发动机重做：环形加斜撑腿", "F-0003 #rework", "发动机改前改后，同一机位", "F-0003", "扁平环形，高约 25 km"],
    ["F-0003 #1", "电梯八个轿厢，缆绳从侧面锚座拉出", "T-0004", "电梯按设计稿重做：三座主塔", "F-0003 #rework", "电梯改前改后，同一机位", "F-0003", "八个轿厢，缆绳拉到平台边缘锚座"],
    ["D-0008", "高科技质感，黄昏天空，少雾", "T-0004", "材质与天空重做", "F-0003 #rework", "黄昏、晴、雨、雪，同一机位", "F-0003", "干净面板、层积云、轻雾"],
  ],
  en: [
    ["F-0003 #1", "Engines: the concept art's scale and shape", "T-0004", "Rebuild the engines as a ring on legs", "F-0003 #rework", "Engine before and after, same camera", "F-0003", "A flat ring about 25 km tall"],
    ["F-0003 #1", "Elevator: eight cabins, side anchor cables", "T-0004", "Rebuild the elevator from the design sheet", "F-0003 #rework", "Elevator before and after, same camera", "F-0003", "Eight cabins, cables to anchors at the edge"],
    ["D-0008", "Clean high-tech, dusk sky, less fog", "T-0004", "Rework materials and sky", "F-0003 #rework", "Dusk, clear, rain, snow, same camera", "F-0003", "Clean panels, stratocumulus, light haze"],
  ],
};
const REWORK_THUMBS = [
  { src: "assets/media/wefps-ref-engine.jpg", zh: "参考 · 发动机", en: "Ref · Engine" },
  { src: "assets/media/wefps-approach.jpg", zh: "实景 · 电梯基地", en: "View · Elevator" },
  { src: "assets/media/wefps-wipe-final.jpg", zh: "实景 · 黄昏材质", en: "View · Dusk PBR" },
];

function drawCausalHeroCard(g, x, y, w, h, data, { isOutcome = false, compact = false } = {}) {
  const P = getPal();
  g.save();
  g.translate(x, y);

  // Subtle ambient drop shadow
  g.save();
  g.shadowColor = P.shadow;
  g.shadowBlur = P.light ? 16 : 22;
  g.shadowOffsetY = P.light ? 6 : 8;
  roundRect(g, 0, 0, w, h, 13);
  const bg = g.createLinearGradient(0, 0, w, h);
  if (isOutcome) {
    bg.addColorStop(0, P.heroOutA);
    bg.addColorStop(1, P.heroOutB);
  } else {
    bg.addColorStop(0, P.heroTrigA);
    bg.addColorStop(1, P.heroTrigB);
  }
  g.fillStyle = bg;
  g.fill();
  g.restore();

  roundRect(g, 0.75, 0.75, w - 1.5, h - 1.5, 13);
  g.strokeStyle = isOutcome
    ? (P.light ? "rgba(5, 150, 105, 0.45)" : "rgba(16, 185, 129, 0.62)")
    : (P.light ? "rgba(37, 99, 235, 0.42)" : "rgba(79, 140, 255, 0.58)");
  g.lineWidth = 1.6;
  g.stroke();

  // Left accent bar
  g.save();
  roundRect(g, 0.75, 0.75, w - 1.5, h - 1.5, 13);
  g.clip();
  g.fillStyle = data.accent;
  g.fillRect(0, 0, 5, h);
  g.restore();

  const pad = compact ? 14 : 18;
  // Top UID + Status badge
  g.font = `600 ${compact ? 10.5 : 11.5}px ${MONO}`;
  g.fillStyle = isOutcome ? P.headGreen : P.headBlue;
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.fillText(data.uid, pad, compact ? 20 : 25);

  g.font = `600 ${compact ? 10 : 10.5}px ${FONT}`;
  const sw = g.measureText(data.status).width + 16;
  const sx = w - sw - 14;
  const sy = compact ? 10 : 14;
  roundRect(g, sx, sy, sw, 20, 10);
  g.fillStyle = isOutcome ? "rgba(16, 185, 129, 0.16)" : "rgba(37, 99, 235, 0.12)";
  g.fill();
  g.strokeStyle = isOutcome ? "rgba(5, 150, 105, 0.42)" : "rgba(37, 99, 235, 0.35)";
  g.lineWidth = 1;
  g.stroke();
  g.fillStyle = isOutcome ? P.heroOutBadge : P.heroTrigBadge;
  g.textAlign = "center";
  g.fillText(data.status, sx + sw / 2, sy + 10.5);

  // Main title
  g.textAlign = "left";
  g.textBaseline = "top";
  g.font = `700 ${compact ? 14.5 : 18}px ${FONT}`;
  g.fillStyle = P.inkStrong;
  const tLines = wrapText(g, data.title, w - pad * 2, compact ? 1 : 2);
  let ty = compact ? 35 : 50;
  tLines.forEach((line) => {
    g.fillText(line, pad, ty);
    ty += compact ? 20 : 24;
  });

  // Description
  g.font = `400 ${compact ? 11.2 : 12.5}px ${FONT}`;
  g.fillStyle = P.desc;
  const dLines = wrapText(g, data.desc, w - pad * 2, compact ? 2 : 3);
  ty += compact ? 3 : 6;
  dLines.forEach((line) => {
    g.fillText(line, pad, ty);
    ty += compact ? 15 : 19;
  });

  // Bottom chips
  let cx = pad;
  const cy = h - (compact ? 29 : 36);
  g.font = `600 ${compact ? 10 : 10.5}px ${FONT}`;
  g.textBaseline = "middle";
  for (const chip of data.chips || []) {
    const cw = g.measureText(chip).width + 16;
    if (cx + cw > w - 10) break;
    roundRect(g, cx, cy, cw, compact ? 20 : 22, 6);
    g.fillStyle = P.heroChipBg;
    g.fill();
    g.strokeStyle = P.heroChipStroke;
    g.lineWidth = 1;
    g.stroke();
    g.fillStyle = P.heroChipInk;
    g.fillText(chip, cx + 8, cy + (compact ? 10.5 : 11.5));
    cx += cw + 8;
  }

  // Aligned connection ports
  if (!compact) {
    g.fillStyle = data.accent;
    for (const dy of [-28, 0, 28]) {
      g.beginPath();
      g.arc(isOutcome ? 4.5 : w - 4.5, h / 2 + dy, 3.6, 0, Math.PI * 2);
      g.fill();
    }
  } else {
    g.fillStyle = data.accent;
    g.beginPath();
    g.arc(w - 28, isOutcome ? 4 : h - 4, 3.6, 0, Math.PI * 2);
    g.fill();
  }

  g.restore();
}

function drawCausalDecisionCard(g, x, y, w, h, data, { compact = false } = {}) {
  const P = getPal();
  g.save();
  g.translate(x, y);

  g.save();
  g.shadowColor = P.shadow;
  g.shadowBlur = P.light ? 12 : 16;
  g.shadowOffsetY = P.light ? 4 : 6;
  roundRect(g, 0, 0, w, h, 11);
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, P.decBgA);
  bg.addColorStop(0.28, P.decBgB);
  bg.addColorStop(1, P.decBgC);
  g.fillStyle = bg;
  g.fill();
  g.restore();

  roundRect(g, 0.75, 0.75, w - 1.5, h - 1.5, 11);
  g.strokeStyle = P.light ? "rgba(217, 119, 6, 0.42)" : "rgba(245, 158, 11, 0.48)";
  g.lineWidth = 1.4;
  g.stroke();

  g.save();
  roundRect(g, 0.75, 0.75, w - 1.5, h - 1.5, 11);
  g.clip();
  g.fillStyle = data.accent;
  g.fillRect(0, 0, 4.5, h);
  g.restore();

  const pad = compact ? 13 : 16;
  g.font = `600 ${compact ? 10 : 11}px ${MONO}`;
  g.fillStyle = P.decUid;
  g.textAlign = "left";
  g.textBaseline = "middle";
  g.fillText(data.uid, pad, compact ? 17 : 21);

  if (data.tag) {
    g.font = `600 ${compact ? 9.5 : 10}px ${FONT}`;
    const tw = g.measureText(data.tag).width + 14;
    const tx = w - tw - 12;
    const ty = compact ? 8 : 11;
    roundRect(g, tx, ty, tw, 18, 9);
    g.fillStyle = "rgba(245, 158, 11, 0.14)";
    g.fill();
    g.strokeStyle = "rgba(217, 119, 6, 0.36)";
    g.lineWidth = 1;
    g.stroke();
    g.fillStyle = P.decTagInk;
    g.textAlign = "center";
    g.fillText(data.tag, tx + tw / 2, ty + 9.5);
  }

  g.textAlign = "left";
  g.textBaseline = "top";
  g.font = `700 ${compact ? 13 : 15}px ${FONT}`;
  g.fillStyle = P.inkStrong;
  g.fillText(wrapText(g, data.title, w - pad * 2, 1)[0], pad, compact ? 29 : 37);

  g.font = `400 ${compact ? 10.4 : 12}px ${FONT}`;
  g.fillStyle = P.descDec;
  const dLines = wrapText(g, data.desc, w - pad * 2, 2);
  dLines.forEach((line, i) => {
    g.fillText(line, pad, (compact ? 48 : 61) + i * (compact ? 14 : 17));
  });

  if (!compact) {
    g.fillStyle = "#60a5fa";
    g.beginPath();
    g.arc(4.5, h / 2, 3.6, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#34d399";
    g.beginPath();
    g.arc(w - 4.5, h / 2, 3.6, 0, Math.PI * 2);
    g.fill();
  }

  g.restore();
}

function drawReworkNodeCard(g, x, y, w, h, item, thumb, lang) {
  const P = getPal();
  g.save();
  g.translate(x, y);

  g.save();
  g.shadowColor = P.shadow;
  g.shadowBlur = P.light ? 12 : 14;
  g.shadowOffsetY = P.light ? 4 : 5;
  roundRect(g, 0, 0, w, h, 9);
  g.fillStyle = P.cardRework;
  g.fill();
  g.restore();

  roundRect(g, 0.6, 0.6, w - 1.2, h - 1.2, 9);
  g.strokeStyle = P.lineRework;
  g.lineWidth = 1.2;
  g.stroke();

  g.save();
  roundRect(g, 0.6, 0.6, w - 1.2, h - 1.2, 9);
  g.clip();
  g.fillStyle = TYPE[item.type] || P.accent;
  g.fillRect(0, 0, 4.5, h);
  g.restore();

  const textW = thumb ? w - 106 : w - 28;
  g.font = `600 ${thumb ? 12.5 : 13}px ${FONT}`;
  g.fillStyle = P.ink;
  g.textAlign = "left";
  g.textBaseline = "top";
  const lines = wrapText(g, item.title, textW, 3);
  const lineH = thumb ? 16.5 : 18;
  const startY = lines.length >= 3 ? 12 : 15;
  lines.forEach((l, i) => g.fillText(l, 14, startY + i * lineH));

  if (thumb) {
    drawImageCover(g, thumb.img, w - 88, 10, 76, 48, 5);
    g.font = `500 9px ${FONT}`;
    g.fillStyle = P.thumbLbl;
    g.textAlign = "right";
    g.textBaseline = "bottom";
    g.fillText(thumb[lang], w - 12, h - 10);
    g.textAlign = "left";
  }

  g.font = `400 10.5px ${MONO}`;
  g.fillStyle = P.mute;
  g.textBaseline = "bottom";
  const meta = thumb ? item.id : `${item.id} · ${REWORK_TYPE_LABEL[lang][item.type]}`;
  g.fillText(meta, 14, h - 11);

  // Port dot
  g.fillStyle = TYPE[item.type] || P.accent;
  g.beginPath();
  g.arc(w - 4.5, h / 2, 3.2, 0, Math.PI * 2);
  g.fill();

  g.restore();
}

function initMindStage(el) {
  const thumbs = REWORK_THUMBS.map((r) => {
    const img = new Image();
    img.decoding = "async";
    img.src = r.src;
    return { ...r, img };
  });

  // Top chrome bar with 3 slices: Roadmap (default 1st slice!) | Causal Graph | Rework Loop
  const bar = document.createElement("div");
  bar.className = "promo-board-bar";
  bar.innerHTML =
    '<span class="pbb-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
    '<span class="pbb-crumb"></span>' +
    '<div class="pbb-tabs" role="group">' +
      '<button type="button" class="pbb-tab" data-mind-mode="roadmap" aria-pressed="true"></button>' +
      '<button type="button" class="pbb-tab" data-mind-mode="causal" aria-pressed="false"></button>' +
      '<button type="button" class="pbb-tab" data-mind-mode="rework" aria-pressed="false"></button>' +
    '</div>';
  const crumbEl = bar.querySelector(".pbb-crumb");
  const btnRoadmap = bar.querySelector('[data-mind-mode="roadmap"]');
  const btnCausal = bar.querySelector('[data-mind-mode="causal"]');
  const btnRework = bar.querySelector('[data-mind-mode="rework"]');

  const wrap = document.createElement("div");
  wrap.className = "promo-2d-canvas-wrap";
  const cvs = document.createElement("canvas");
  cvs.className = "promo-2d-canvas";
  cvs.setAttribute("aria-hidden", "true");
  wrap.appendChild(cvs);

  const roadmapHost = el.querySelector("#roadmap-hero-widget");

  const g = cvs.getContext("2d");
  if (!g) return null;

  const PERIOD = 12.0;
  const SLICE_DURATION = 5.0;
  const SLICE_FADE = 0.38;
  const RM_WATCHDOG_MS = 8500;
  let t = 0.9;
  let pinnedMode = roadmapHost ? "roadmap" : null; // default 1st slice = Roadmap!
  let autoCarousel = !!roadmapHost && !reduceMotion();
  let hovering = false;
  let rmWatchMs = 0;
  if (roadmapHost) roadmapHost.dataset.carousel = "true";
  let cssW = 0, cssH = 0, dpr = 1;
  let visible = false, raf = 0, last = performance.now();
  const isOnScreenNow = () => {
    if (visible) return true;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.top < (window.innerHeight || 900);
  };

  function syncChromeText() {
    const lang = pageLang();
    const copy = MIND_CHROME[lang] || MIND_CHROME.en;
    const isRm = pinnedMode === "roadmap";
    crumbEl.textContent = cssW > 0 && cssW < 540
      ? (isRm ? copy.crumbRoadmapShort : copy.crumbShort)
      : (isRm ? copy.crumbRoadmap : copy.crumb);
    btnCausal.textContent = copy.tabCausal;
    btnRework.textContent = copy.tabRework;
    btnRoadmap.textContent = copy.tabRoadmap;
  }

  function activeModeAt(sec) {
    if (pinnedMode) return pinnedMode;
    const u = ((sec % PERIOD) + PERIOD) % PERIOD;
    return u >= 6.45 && u < 11.65 ? "rework" : "causal";
  }

  let lastUiMode = "";
  function syncButtons(mode) {
    if (mode === lastUiMode) return;
    lastUiMode = mode;
    btnCausal.setAttribute("aria-pressed", String(mode === "causal"));
    btnRework.setAttribute("aria-pressed", String(mode === "rework"));
    btnRoadmap.setAttribute("aria-pressed", String(mode === "roadmap"));
  }

  function applySliceVisibility() {
    const isRm = pinnedMode === "roadmap";
    wrap.hidden = isRm;
    if (roadmapHost) roadmapHost.hidden = !isRm;
    syncChromeText();
    syncButtons(pinnedMode || activeModeAt(t));
  }

  function applySize() {
    const r = wrap.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width));
    const mobile = w < 640;
    const targetH = mobile ? 650 : Math.round(w / 2.22);
    if (wrap.style.height !== targetH + "px") wrap.style.height = targetH + "px";
    const h = targetH;
    const nextDpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    if (w === cssW && h === cssH && nextDpr === dpr) return;
    cssW = w; cssH = h; dpr = nextDpr;
    cvs.width = Math.round(w * dpr);
    cvs.height = Math.round(h * dpr);
    syncChromeText();
  }

  function drawBoardBg(W, H) {
    drawPromoStageBg(g, W, H, { dotStep: 24, dotAlpha: 0.06 });
  }

  function drawCausalDesktop(lang, localT, alpha, staticMode) {
    if (alpha <= 0.005) return;
    const cd = CAUSAL_DATA[lang] || CAUSAL_DATA.en;
    const heads = CAUSAL_HEAD[lang] || CAUSAL_HEAD.en;

    const LW = 1120, LH = 504;
    const sc = Math.min(cssW / LW, cssH / LH);
    const ox = (cssW - LW * sc) / 2;
    const oy = (cssH - LH * sc) / 2;

    g.save();
    g.translate(ox, oy);
    g.scale(sc, sc);
    g.globalAlpha = alpha;

    const kHead = (i) => (staticMode ? 1 : easeOutQuint(range(localT, i * 0.12, 0.45 + i * 0.12)));
    const kTrig = staticMode ? 1 : easeOutQuint(range(localT, 0.0, 0.55));
    const kDec = (i) => (staticMode ? 1 : easeOutQuint(range(localT, 0.18 + i * 0.1, 0.72 + i * 0.1)));
    const kOut = staticMode ? 1 : easeOutQuint(range(localT, 0.52, 1.05));

    // Column headers
    const P = getPal();
    const headXs = [176, 560, 944];
    const headColors = [P.headBlue, P.headAmber, P.headGreen];
    g.font = `600 16px ${FONT}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    heads.forEach((txt, i) => {
      const k = kHead(i);
      g.save();
      g.globalAlpha = alpha * k;
      g.fillStyle = headColors[i];
      g.fillText(txt, headXs[i], 42 + (1 - k) * 8);
      g.restore();
    });

    const trigRect = { x: 24, y: 156, w: 304, h: 224 };
    const decRects = [0, 1, 2].map((i) => ({ x: 396, y: 84 + i * 130, w: 328, h: 112 }));
    const outRect = { x: 792, y: 156, w: 304, h: 224 };

    // Edges behind pulses
    const portOffsets = [-28, 0, 28];
    decRects.forEach((dr, idx) => {
      // Incoming blue curve: Trigger -> Decision
      const ki = staticMode ? 1 : easeInOut(range(localT, 0.25 + idx * 0.08, 0.75 + idx * 0.08));
      const x0 = trigRect.x + trigRect.w - 2;
      const y0 = trigRect.y + trigRect.h / 2 + portOffsets[idx];
      const x3 = dr.x + 2;
      const y3 = dr.y + dr.h / 2;
      const dx = (x3 - x0) * 0.48;
      if (ki > 0.01) {
        g.save();
        g.globalAlpha = alpha * 0.88 * ki;
        g.strokeStyle = "#60a5fa";
        g.lineWidth = 2;
        drawPartialCubic(g, x0, y0, x0 + dx, y0, x3 - dx, y3, x3 - 8, y3, 0, ki);
        if (ki > 0.85) {
          const ka = staticMode ? 1 : range(ki, 0.85, 1);
          g.globalAlpha = alpha * 0.95 * ka;
          g.fillStyle = "#60a5fa";
          g.beginPath();
          g.moveTo(x3 - 1, y3);
          g.lineTo(x3 - 10, y3 - 5);
          g.lineTo(x3 - 10, y3 + 5);
          g.closePath();
          g.fill();
        }
        g.restore();
      }
      if (!staticMode && localT > 0.72) {
        const u = ((localT - 0.72) * 0.55 + idx * 0.27) % 1;
        const [px, py] = cubicPt(x0, y0, x0 + dx, y0, x3 - dx, y3, x3 - 8, y3, u);
        drawPulseBead(g, px, py, 3.4, P.pulseBlueDot, "rgba(59, 130, 246, 0.72)", alpha * Math.sin(u * Math.PI));
      }

      // Outgoing emerald curve: Decision -> Outcome
      const ko = staticMode ? 1 : easeInOut(range(localT, 0.58 + idx * 0.08, 1.08 + idx * 0.08));
      const ox0 = dr.x + dr.w - 2;
      const oy0 = dr.y + dr.h / 2;
      const ox3 = outRect.x + 2;
      const oy3 = outRect.y + outRect.h / 2 + portOffsets[idx];
      const odx = (ox3 - ox0) * 0.48;
      if (ko > 0.01) {
        g.save();
        g.globalAlpha = alpha * 0.9 * ko;
        g.strokeStyle = P.green;
        g.lineWidth = 2;
        drawPartialCubic(g, ox0, oy0, ox0 + odx, oy0, ox3 - odx, oy3, ox3 - 8, oy3, 0, ko);
        if (ko > 0.85) {
          const ka = staticMode ? 1 : range(ko, 0.85, 1);
          g.globalAlpha = alpha * 0.95 * ka;
          g.fillStyle = P.green;
          g.beginPath();
          g.moveTo(ox3 - 1, oy3);
          g.lineTo(ox3 - 10, oy3 - 5);
          g.lineTo(ox3 - 10, oy3 + 5);
          g.closePath();
          g.fill();
        }
        g.restore();
      }
      if (!staticMode && localT > 1.05) {
        const u = ((localT - 1.05) * 0.55 + idx * 0.27) % 1;
        const [px, py] = cubicPt(ox0, oy0, ox0 + odx, oy0, ox3 - odx, oy3, ox3 - 8, oy3, u);
        drawPulseBead(g, px, py, 3.4, P.pulseGreenDot, "rgba(16, 185, 129, 0.72)", alpha * Math.sin(u * Math.PI));
      }
    });

    // Cards
    g.save();
    g.globalAlpha = alpha * kTrig;
    drawCausalHeroCard(g, trigRect.x - (1 - kTrig) * 18, trigRect.y, trigRect.w, trigRect.h, cd.trigger, { isOutcome: false });
    g.restore();

    decRects.forEach((dr, idx) => {
      const k = kDec(idx);
      g.save();
      g.globalAlpha = alpha * k;
      drawCausalDecisionCard(g, dr.x, dr.y + (1 - k) * 12, dr.w, dr.h, cd.decisions[idx]);
      g.restore();
    });

    g.save();
    g.globalAlpha = alpha * kOut;
    drawCausalHeroCard(g, outRect.x + (1 - kOut) * 18, outRect.y, outRect.w, outRect.h, cd.outcome, { isOutcome: true });
    g.restore();

    g.restore();
  }

  function drawReworkDesktop(lang, localT, alpha, staticMode) {
    if (alpha <= 0.005) return;
    const rows = REWORK_ROWS[lang] || REWORK_ROWS.en;
    const heads = REWORK_HEAD[lang] || REWORK_HEAD.en;

    const LW = 1120, LH = 504;
    const sc = Math.min(cssW / LW, cssH / LH);
    const ox = (cssW - LW * sc) / 2;
    const oy = (cssH - LH * sc) / 2;

    g.save();
    g.translate(ox, oy);
    g.scale(sc, sc);

    const colW = 240, gapX = 34, startX = 30;
    const colXs = [0, 1, 2, 3].map((i) => startX + i * (colW + gapX));
    const rowH = 104, gapY = 26, startY = 92;
    const rowYs = [0, 1, 2].map((i) => startY + i * (rowH + gapY));

    // Headers
    const P = getPal();
    g.font = `600 15.5px ${FONT}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    heads.forEach((txt, col) => {
      const k = staticMode ? 1 : easeOutQuint(range(localT, col * 0.18, 0.55 + col * 0.18));
      g.save();
      g.globalAlpha = alpha * k;
      g.fillStyle = P.headRework;
      g.fillText(txt, colXs[col] + colW / 2, 42);
      g.restore();
    });

    // Horizontal connectors between columns
    for (let r = 0; r < 3; r++) {
      const cy = rowYs[r] + rowH / 2;
      for (let col = 0; col < 3; col++) {
        const start = col * 0.22 + r * 0.05 + 0.18;
        const k = staticMode ? 1 : easeInOut(range(localT, start, start + 0.45));
        if (k <= 0.01) continue;
        const x0 = colXs[col] + colW - 2;
        const x3 = colXs[col + 1] + 2;
        g.save();
        g.globalAlpha = alpha * 0.85 * k;
        g.strokeStyle = P.edgeRework;
        g.lineWidth = 1.8;
        drawPartialCubic(g, x0, cy, (x0 + x3) / 2, cy, (x0 + x3) / 2, cy, x3, cy, 0, k, 16);
        g.restore();

        if (!staticMode && localT > start + 0.45) {
          const u = ((localT - start) * 0.65 + r * 0.31 + col * 0.17) % 1;
          const px = x0 + (x3 - x0) * u;
          drawPulseBead(g, px, cy, 2.6, P.pulseBlueDot, "rgba(59, 130, 246, 0.65)", alpha * Math.sin(u * Math.PI));
        }
      }
    }

    // 3x4 Cards
    for (let r = 0; r < 3; r++) {
      for (let col = 0; col < 4; col++) {
        const delay = col * 0.18 + r * 0.06;
        const k = staticMode ? 1 : easeOutQuint(range(localT, delay, delay + 0.5));
        if (k <= 0.01) continue;
        const item = {
          id: rows[r][col * 2],
          title: rows[r][col * 2 + 1],
          type: REWORK_TYPES[col],
        };
        g.save();
        g.globalAlpha = alpha * k;
        drawReworkNodeCard(
          g,
          colXs[col],
          rowYs[r] + (1 - k) * 10,
          colW,
          rowH,
          item,
          col === 0 ? thumbs[r] : null,
          lang,
        );
        g.restore();
      }
    }

    g.restore();
  }

  function drawMobile(lang, mode, localT, staticMode) {
    const cd = CAUSAL_DATA[lang] || CAUSAL_DATA.en;
    const heads = CAUSAL_HEAD[lang] || CAUSAL_HEAD.en;
    const W = cssW, H = cssH;
    const pad = 12, cw = W - pad * 2;

    const P = getPal();
    if (mode === "causal") {
      // Generously spaced vertical causal chain (zero clipping at 306px+ width)
      const hHero = 132;
      const hDec = 82;
      const decGap = 10;
      const yTrig = 28;
      const yDec0 = yTrig + hHero + 38;
      const decBot = yDec0 + hDec * 3 + decGap * 2;
      const yOut = decBot + 38;

      g.font = `600 11.5px ${FONT}`;
      g.textAlign = "left";
      g.textBaseline = "middle";
      g.fillStyle = P.headBlue;
      g.fillText(heads[0], pad, 14);
      g.fillStyle = P.headAmber;
      g.fillText(heads[1], pad, yDec0 - 13);
      g.fillStyle = P.headGreen;
      g.fillText(heads[2], pad, yOut - 13);

      // Vertical arrows positioned right of section labels so text and arrows never touch
      const ax = W - pad - 28;
      const drawArrow = (y0, y1, col, glow, dotCol) => {
        g.strokeStyle = col;
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(ax, y0);
        g.lineTo(ax, y1 - 4);
        g.stroke();
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(ax, y1);
        g.lineTo(ax - 5, y1 - 8);
        g.lineTo(ax + 5, y1 - 8);
        g.closePath();
        g.fill();
        if (!staticMode) {
          const u = (localT * 0.65) % 1;
          drawPulseBead(g, ax, y0 + (y1 - y0 - 4) * u, 3, dotCol, glow, Math.sin(u * Math.PI));
        }
      };
      drawArrow(yTrig + hHero, yDec0, "#60a5fa", "rgba(96,165,250,.85)", "#e0f2fe");
      drawArrow(decBot, yOut, "#34d399", "rgba(52,211,153,.85)", "#d1fae5");

      drawCausalHeroCard(g, pad, yTrig, cw, hHero, cd.trigger, { isOutcome: false, compact: true });
      cd.decisions.forEach((d, i) => {
        drawCausalDecisionCard(g, pad, yDec0 + i * (hDec + decGap), cw, hDec, d, { compact: true });
      });
      drawCausalHeroCard(g, pad, yOut, cw, Math.min(hHero, H - yOut - 12), cd.outcome, { isOutcome: true, compact: true });
    } else {
      // Mobile rework loop: 3 generous paired rows (Sent back -> Fix -> Result)
      const rows = REWORK_ROWS[lang] || REWORK_ROWS.en;
      const rHeads = REWORK_HEAD[lang] || REWORK_HEAD.en;
      const rh = 192, gap = 14;
      for (let r = 0; r < 3; r++) {
        const ry = 18 + r * (rh + gap);
        roundRect(g, pad, ry, cw, rh, 10);
        g.fillStyle = P.cardMobileRework;
        g.fill();
        g.strokeStyle = P.lineRework;
        g.lineWidth = 1.2;
        g.stroke();

        // Thumbnail on top-left
        drawImageCover(g, thumbs[r].img, pad + 10, ry + 14, 86, 56, 6);
        g.font = `500 9.5px ${FONT}`;
        g.fillStyle = P.thumbLbl;
        g.textAlign = "left";
        g.textBaseline = "top";
        g.fillText(thumbs[r][lang], pad + 10, ry + 75);

        const tx = pad + 108, tw = cw - 120;
        g.font = `600 10px ${MONO}`;
        g.fillStyle = TYPE.question;
        g.fillText(`${rHeads[0]} · ${rows[r][0]}`, tx, ry + 14);
        g.font = `600 12px ${FONT}`;
        g.fillStyle = P.ink;
        wrapText(g, rows[r][1], tw, 2).forEach((l, i) => g.fillText(l, tx, ry + 29 + i * 16));

        const bx = pad + 12, bw = cw - 24;
        g.font = `600 10px ${MONO}`;
        g.fillStyle = TYPE.task;
        g.fillText(`→ ${rHeads[1]}`, bx, ry + 98);
        g.font = `500 12px ${FONT}`;
        g.fillStyle = P.mobileFixInk;
        g.fillText(wrapText(g, rows[r][3], bw, 1)[0], bx, ry + 114);

        g.font = `600 10px ${MONO}`;
        g.fillStyle = TYPE.evidence;
        g.fillText(`✓ ${rHeads[3]}`, bx, ry + 142);
        g.font = `600 12px ${FONT}`;
        g.fillStyle = P.mobileResInk;
        g.fillText(wrapText(g, rows[r][7], bw, 1)[0], bx, ry + 158);
      }
    }
  }

  function draw() {
    C = getPal();
    if (pinnedMode === "roadmap") return;
    applySize();
    const lang = pageLang();
    const staticMode = reduceMotion();
    const u = ((t % PERIOD) + PERIOD) % PERIOD;
    const mode = pinnedMode || (staticMode ? "causal" : activeModeAt(u));
    syncButtons(mode);

    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cssW, cssH);
    drawBoardBg(cssW, cssH);

    if (cssW < 640) {
      drawMobile(lang, mode, pinnedMode ? t : u, staticMode);
      return;
    }

    if (staticMode || pinnedMode) {
      let sliceAlpha = 1;
      if (!staticMode && autoCarousel && (pinnedMode === "causal" || pinnedMode === "rework")) {
        const fadeIn = easeInOut(range(t, 0, SLICE_FADE));
        const fadeOut = 1 - easeInOut(range(t, SLICE_DURATION - SLICE_FADE, SLICE_DURATION));
        sliceAlpha = Math.max(0.18, Math.min(fadeIn, fadeOut));
      }
      if (mode === "causal") drawCausalDesktop(lang, pinnedMode ? t : 2.0, sliceAlpha, staticMode);
      else drawReworkDesktop(lang, pinnedMode ? t : 2.0, sliceAlpha, staticMode);
      return;
    }

    // Smooth cross-dissolve between Causal (0..6.6s) and Rework (6.3..11.8s)
    const causalAlpha = Math.min(
      u < 0.5 ? range(u, 0, 0.35) + (1 - range(u, 0, 0.35)) * 0.95 : 1,
      1 - easeInOut(range(u, 6.2, 6.75)),
    );
    const reworkAlpha = Math.min(
      easeInOut(range(u, 6.35, 6.9)),
      1 - easeInOut(range(u, 11.35, 11.9)),
    );
    const causalReenter = easeInOut(range(u, 11.5, 12.0));

    if (causalAlpha > 0.01) drawCausalDesktop(lang, u, causalAlpha, false);
    if (reworkAlpha > 0.01) drawReworkDesktop(lang, Math.max(0, u - 6.35), reworkAlpha, false);
    if (causalReenter > 0.01) drawCausalDesktop(lang, (u - 11.5) * 2.0, causalReenter, false);
  }

  const running = () => visible && !document.hidden && !reduceMotion() && pinnedMode !== "roadmap";
  function tick(now) {
    raf = 0;
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    if (!hovering) {
      t += dt;
      if (autoCarousel && !reduceMotion() && (pinnedMode === "causal" || pinnedMode === "rework") && t >= SLICE_DURATION) {
        const next = pinnedMode === "causal" ? "rework" : "roadmap";
        setSlice(next, { fromCarousel: true });
        return;
      }
    }
    draw();
    if (running()) raf = requestAnimationFrame(tick);
  }
  function kick() {
    if (raf || !running()) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function setSlice(mode, { fromUser = false, fromCarousel = false } = {}) {
    if (fromUser) autoCarousel = false;
    rmWatchMs = 0;
    const prev = pinnedMode;
    pinnedMode = mode || null;
    if (pinnedMode === "roadmap") {
      applySliceVisibility();
      if (roadmapHost) {
        roadmapHost.classList.remove("is-slice-enter");
        void roadmapHost.offsetWidth;
        roadmapHost.classList.add("is-slice-enter");
      }
      const rmApi = roadmapHost?._roadmapHero || window.__arkRoadmapHero;
      if (rmApi) {
        if (fromCarousel && typeof rmApi.resetForCarousel === "function") rmApi.resetForCarousel();
        else rmApi.onShow();
      }
    } else {
      const rmApi = roadmapHost?._roadmapHero || window.__arkRoadmapHero;
      if (prev === "roadmap" && rmApi) rmApi.onHide();
      t = mode ? 0.0 : 0.9;
      applySliceVisibility();
      draw();
      kick();
    }
  }

  btnCausal.addEventListener("click", () => setSlice("causal", { fromUser: true }));
  btnRework.addEventListener("click", () => setSlice("rework", { fromUser: true }));
  btnRoadmap.addEventListener("click", () => setSlice("roadmap", { fromUser: true }));

  el.addEventListener("mouseenter", () => { hovering = true; });
  el.addEventListener("mouseleave", () => { hovering = false; last = performance.now(); });

  if (roadmapHost) {
    roadmapHost.addEventListener("ark-roadmap-cycle-complete", () => {
      if (!autoCarousel || pinnedMode !== "roadmap" || document.hidden || reduceMotion() || !isOnScreenNow()) return;
      setSlice("causal", { fromCarousel: true });
    });
    roadmapHost.addEventListener("ark-roadmap-user-interact", () => {
      autoCarousel = false;
      rmWatchMs = 0;
    });
    roadmapHost.addEventListener("ark-roadmap-user-resume", () => {
      hovering = false;
      rmWatchMs = 0;
      if (!reduceMotion()) autoCarousel = true;
    });
    // Deterministic fallback watchdog in case Roadmap rAF/event lags on a background/throttled frame.
    setInterval(() => {
      if (!autoCarousel || pinnedMode !== "roadmap" || document.hidden || reduceMotion() || hovering || !isOnScreenNow()) {
        rmWatchMs = 0;
        return;
      }
      const rmApi = roadmapHost._roadmapHero || window.__arkRoadmapHero;
      const st = rmApi?.getState?.();
      if (st && (st.userInteracted || st.picked || !st.playing)) {
        rmWatchMs = 0;
        return;
      }
      rmWatchMs += 250;
      if (rmWatchMs >= RM_WATCHDOG_MS) {
        rmWatchMs = 0;
        setSlice("causal", { fromCarousel: true });
      }
    }, 250);
  }

  // Mount DOM (keep embedded roadmapHost right after wrap inside el)
  if (roadmapHost) {
    el.insertBefore(bar, roadmapHost);
    el.insertBefore(wrap, roadmapHost);
  } else {
    el.appendChild(bar);
    el.appendChild(wrap);
  }
  el.classList.add("is-live");
  applySliceVisibility();
  draw();

  thumbs.forEach((th) => { th.img.addEventListener("load", () => draw(), { once: true }); });
  if ("ResizeObserver" in window) new ResizeObserver(() => draw()).observe(el);
  else window.addEventListener("resize", draw);
  new MutationObserver(() => { C = getPal(); syncChromeText(); draw(); })
    .observe(root, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
  if (window.matchMedia) {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => { if (reduceMotion()) autoCarousel = false; draw(); kick(); };
    mq.addEventListener ? mq.addEventListener("change", onMq) : mq.addListener(onMq);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) { draw(); kick(); }
    }, { threshold: 0.02 }).observe(el);
  } else {
    visible = true;
    kick();
  }

  return {
    setMode(m) {
      if (m === "roadmap") {
        setSlice("roadmap", { fromUser: true });
      } else {
        autoCarousel = false;
        const wasRm = pinnedMode === "roadmap";
        pinnedMode = m || null;
        if (wasRm && window.__arkRoadmapHero) window.__arkRoadmapHero.onHide();
        t = m ? 1.5 : 0.9;
        applySliceVisibility();
        draw();
      }
    },
    setTime(sec) {
      if (pinnedMode === "roadmap" && window.__arkRoadmapHero) window.__arkRoadmapHero.onHide();
      pinnedMode = null;
      t = ((sec % PERIOD) + PERIOD) % PERIOD;
      applySliceVisibility();
      draw();
    },
    state() { return { t, mode: pinnedMode || activeModeAt(t), autoCarousel, lang: pageLang(), theme: root.getAttribute("data-theme"), size: [cvs.width, cvs.height], css: [cssW, cssH], visible }; },
  };
}

// ============================================================================
// PILLAR 03 · RESOURCES TOPOLOGY (reuses promo/src/scenes/resources-graph.js)
// ============================================================================
const RES_WORDS = {
  zh: {
    project: "项目", repo: "代码", data: "素材", gpu: "GPU 服务器", devices: "设备", member: "成员",
    ark: "ARK 服务器", git: "Git 托管", storage: "存储", gpuServer: "GPU 服务器", host: "机器", phone: "手机",
    shared: "共享", of: (n) => `${n} 的`, online: "在线", waiting: "未连接",
    worktree: "工作树", session: "会话", env: "环境", repoTag: "代码仓库", dataTag: "素材", gpuTag: "GPU",
    unit: (i) => `GPU ${i}`,
    items: ["WanderingEarthFPS", "WanderingEarthFPS-tasks", "CC0 模型", "合成音效", "gpu-a", "gpu-b", "工作站", "笔记本", "手机"],
    members: ["林", "杰", "陈"],
    link: { client: "ARK 客户端", paired: "已配对手机", git: "git 远程", ssh: "SSH", sshfs: "sshfs" },
    gpuSum: (o, b, f) => `我们 ${o} · 他人占用 ${b} · 空闲 ${f}`,
    disk: (p) => `磁盘已用 ${p}%`,
    running: (n) => `运行中 ${n}`,
  },
  en: {
    project: "Project", repo: "Code", data: "Assets", gpu: "GPU servers", devices: "Devices", member: "Members",
    ark: "ARK server", git: "Git host", storage: "Storage", gpuServer: "GPU server", host: "Machine", phone: "Phone",
    shared: "Shared", of: (n) => `${n}'s`, online: "Online", waiting: "Not linked",
    worktree: "WORKTREE", session: "SESSIONS", env: "ENV", repoTag: "REPO", dataTag: "ASSETS", gpuTag: "GPU",
    unit: (i) => `GPU ${i}`,
    items: ["WanderingEarthFPS", "WanderingEarthFPS-tasks", "CC0 models", "Synth audio", "gpu-a", "gpu-b", "Workstation", "Laptop", "Phone"],
    members: ["AL", "BK", "CM"],
    link: { client: "ARK client", paired: "Paired phone", git: "git remote", ssh: "SSH", sshfs: "sshfs" },
    gpuSum: (o, b, f) => `ours ${o} · others ${b} · free ${f}`,
    disk: (p) => `Disk ${p}% used`,
    running: (n) => `${n} running`,
  },
};

const RES_HEAD = 48, RES_SUM = 24, RES_ROW = 27;
const RES_CW = 296;
const resCardH = (c) => RES_HEAD + (c.summary ? RES_SUM : 0) + c.rows.length * RES_ROW + (c.rows.length ? 8 : 4);

function buildResCards(lang) {
  const W = RES_WORDS[lang] || RES_WORDS.en;
  const it = W.items;
  const count = (n) => (st) => (st.cnt > 0.5 ? String(n) : "—");
  const jobs = ["T-0004", "T-0005", "T-0006"];
  return [
    {
      id: "proj", col: 0, hub: true, title: W.project, kind: W.ark, ports: [0, 1],
      rows: [
        { dot: CAT.repo, label: W.repo, right: count(2) },
        { dot: CAT.data, label: W.data, right: count(2) },
        { dot: CAT.gpu, label: W.gpu, right: count(2) },
        { dot: CAT.devices, label: W.devices, right: count(3) },
        { dot: C.sub, label: W.member, avatars: (st) => st.m },
      ],
    },
    {
      id: "ws", col: -1, title: it[6], kind: W.host, owner: 1, personal: true, ports: [1], shareBy: 1,
      rows: [
        { tag: W.worktree, label: it[0] },
        { tag: W.session, label: "Claude", right: (st) => W.running(st.share > 0.5 ? 2 : 1) },
      ],
    },
    {
      id: "lap", col: -1, title: it[7], kind: W.host, owner: 2, personal: true, ports: [1],
      rows: [{ tag: W.env, label: it[1] }],
    },
    {
      id: "ph", col: -1, title: it[8], kind: W.phone, owner: 2, personal: true, ports: [1],
      rows: [],
    },
    {
      id: "code", col: 1, title: W.repo, kind: W.git, owner: 0, ports: [0],
      rows: [
        { tag: W.repoTag, tagColor: CAT.repo, label: it[0] },
        { tag: W.repoTag, tagColor: CAT.repo, label: it[1] },
      ],
    },
    {
      id: "data", col: 1, title: W.data, kind: W.storage, owner: 1, ports: [0], shareBy: 1,
      summary: (s) => [[0.38 + 0.24 * s, C.accent]],
      summaryText: (s) => W.disk(Math.round(38 + 24 * s)),
      rows: [
        { tag: W.dataTag, tagColor: CAT.data, label: it[2] },
        { tag: W.dataTag, tagColor: CAT.data, label: it[3] },
      ],
    },
    {
      id: "gpua", col: 1, title: it[4], kind: W.gpuServer, owner: 0, ports: [0], shareBy: 0,
      summary: (s) => [[0.5 * s, C.accent], [0.25 * s, C.amber]],
      summaryText: (s) => {
        const ours = Math.round(2 * s), others = Math.round(1 * s);
        return W.gpuSum(ours, others, Math.max(0, 4 - ours - others));
      },
      rows: [
        { tag: W.gpuTag, tagColor: CAT.gpu, label: W.unit(0), meter: (st) => [0.86 * st.share, C.accent], right: () => jobs[0], rightAlpha: (st) => range(st.share, 0.25, 0.65), hot: (st) => st.share },
        { tag: W.gpuTag, tagColor: CAT.gpu, label: W.unit(1), meter: (st) => [0.64 * st.share, C.accent], right: () => jobs[1], rightAlpha: (st) => range(st.share, 0.25, 0.65), hot: (st) => st.share },
      ],
    },
    {
      id: "gpub", col: 1, title: it[5], kind: W.gpuServer, owner: 2, ports: [0], shareBy: 2,
      summary: (s) => [[0.25 * s, C.accent], [0.5 * s, C.amber]],
      summaryText: (s) => {
        const ours = Math.round(1 * s), others = Math.round(2 * s);
        return W.gpuSum(ours, others, Math.max(0, 4 - ours - others));
      },
      rows: [
        { tag: W.gpuTag, tagColor: CAT.gpu, label: W.unit(0), meter: (st) => [0.72 * st.share, C.accent], right: () => jobs[2], rightAlpha: (st) => range(st.share, 0.25, 0.65), hot: (st) => st.share },
        { tag: W.gpuTag, tagColor: CAT.gpu, label: W.unit(1), meter: (st) => [0.9 * st.share, C.amber], right: () => "" },
      ],
    },
  ].map((c) => ({ ...c, W, mem: W.members, h: resCardH(c) }));
}

function drawResCard(g, c, x, y, w, h, st, { hovered = false, dimmed = false, showPorts = true, compact = false } = {}) {
  g.save();
  g.translate(x, y);
  if (dimmed) g.globalAlpha *= 0.45;

  // Soft shadow
  g.save();
  g.shadowColor = hovered ? C.shadowHover : C.shadow;
  g.shadowBlur = hovered ? 22 : (C.light ? 14 : 16);
  g.shadowOffsetY = C.light ? 4 : 6;
  roundRect(g, 0, 0, w, h, 11);
  g.fillStyle = C.card;
  g.fill();
  g.restore();

  roundRect(g, 0.6, 0.6, w - 1.2, h - 1.2, 11);
  const personal = st.own > 0 && c.personal;
  if (personal) g.setLineDash([6, 5]);
  g.strokeStyle = hovered
    ? C.accent2
    : personal
      ? mixHex(C.line, C.accent, st.own)
      : c.hub
        ? mixHex(C.line, C.accent, 0.62)
        : C.line;
  g.lineWidth = hovered ? 2 : c.hub ? 1.9 : personal ? 1.5 : 1.2;
  g.stroke();
  g.setLineDash([]);

  // Side ports
  if (showPorts) {
    for (const px of c.ports) {
      g.beginPath();
      g.arc(px ? w : 0, h / 2, 4.5, 0, Math.PI * 2);
      g.fillStyle = C.bg;
      g.fill();
      g.strokeStyle = st.on > 0 ? mixHex(C.sub, C.accent2, st.on) : C.sub;
      g.lineWidth = 1.4;
      g.stroke();
    }
  }

  // Header: online dot, title, owner avatar, kind/scope/state
  g.beginPath();
  g.arc(16, 18, 5, 0, Math.PI * 2);
  g.fillStyle = mixHex(C.mute, C.green, st.on);
  g.fill();

  g.textBaseline = "middle";
  g.textAlign = "left";
  g.font = `600 ${compact ? 14 : 16}px ${FONT}`;
  g.fillStyle = C.ink;
  g.fillText(c.title, 29, 18.5);

  if (st.av > 0 && c.owner != null) {
    const r = (compact ? 9.5 : 10.5) * st.av;
    g.beginPath();
    g.arc(w - 20, 18, r, 0, Math.PI * 2);
    g.fillStyle = MEMBER[c.owner];
    g.fill();
    if (st.av > 0.6) {
      g.font = `700 ${compact ? 9.5 : 10.5}px ${FONT}`;
      g.fillStyle = C.avatarInk;
      g.textAlign = "center";
      g.fillText(c.mem[c.owner], w - 20, 18.5);
      g.textAlign = "left";
    }
  }

  g.font = `500 ${compact ? 11 : 12.2}px ${FONT}`;
  g.fillStyle = C.sub;
  const scope = personal ? c.W.of(c.mem[c.owner]) : c.W.shared;
  const subTxt = `${c.kind} · ${scope} · ${st.on > 0.5 ? c.W.online : c.W.waiting}`;
  g.fillText(wrapText(g, subTxt, w - 24, 1)[0], 13, 36.5);

  let ry = RES_HEAD;
  if (c.summary) {
    const bw = w - 26;
    roundRect(g, 13, ry, bw, 7.5, 3.75);
    g.fillStyle = C.lane;
    g.fill();
    g.save();
    roundRect(g, 13, ry, bw, 7.5, 3.75);
    g.clip();
    let bx = 13;
    for (const [part, col] of c.summary(st.share)) {
      g.fillStyle = col;
      g.fillRect(bx, ry, bw * part, 7.5);
      bx += bw * part;
    }
    g.restore();
    g.font = `500 ${compact ? 10 : 11}px ${FONT}`;
    g.fillStyle = C.sub;
    g.fillText(wrapText(g, c.summaryText(st.share), bw, 1)[0], 13, ry + 16);
    ry += RES_SUM;
  }

  const rowH = compact ? 24 : RES_ROW;
  c.rows.forEach((r, i) => {
    const y0 = ry + i * rowH + 1.5;
    const rw = w - 20;
    const rh = rowH - 4.5;
    roundRect(g, 10, y0, rw, rh, 6);
    const hot = r.hot ? r.hot(st) : 0;
    g.strokeStyle = hot > 0 ? mixHex(C.line, C.accent, hot) : C.line;
    g.lineWidth = hot > 0 ? 1.35 : 0.9;
    g.stroke();

    if (r.dot) {
      g.beginPath();
      g.arc(21, y0 + rh / 2, 4.2, 0, Math.PI * 2);
      g.fillStyle = r.dot;
      g.fill();
    }
    if (r.tag) {
      g.font = `600 ${compact ? 9.5 : 10.5}px ${FONT}`;
      g.fillStyle = r.tagColor || C.sub;
      g.fillText(r.tag, 17, y0 + rh / 2 + 0.5);
    }

    const labelX = r.dot ? 32 : compact ? 74 : 80;
    let rx = w - 16;

    if (r.meter) {
      const [val, col] = r.meter(st);
      const mw = compact ? 48 : 54;
      const mx = rx - mw;
      roundRect(g, mx, y0 + 6, mw, rh - 12, 3);
      g.fillStyle = C.lane;
      g.fill();
      if (val > 0) {
        g.save();
        roundRect(g, mx, y0 + 6, mw, rh - 12, 3);
        g.clip();
        g.fillStyle = col;
        g.fillRect(mx, y0 + 6, mw * val, rh - 12);
        g.restore();
      }
      rx = mx - 7;
    }

    if (r.avatars) {
      r.avatars(st).forEach((a, j) => {
        if (a <= 0) return;
        g.beginPath();
        g.arc(w - 24 - (2 - j) * 20, y0 + rh / 2, 7.8 * a, 0, Math.PI * 2);
        g.fillStyle = MEMBER[j];
        g.fill();
      });
    }

    const right = r.right ? r.right(st) : "";
    if (right) {
      const ra = r.rightAlpha ? r.rightAlpha(st) : 1;
      if (ra > 0.01) {
        g.save();
        g.globalAlpha *= ra;
        g.font = `500 ${compact ? 10 : 11.5}px ${MONO}`;
        g.fillStyle = C.sub;
        g.textAlign = "right";
        g.fillText(right, rx, y0 + rh / 2 + 0.5);
        g.restore();
        rx -= g.measureText(right).width + 8;
      }
    }

    g.font = `500 ${compact ? 11.5 : 13}px ${FONT}`;
    g.fillStyle = C.ink;
    g.textAlign = "left";
    const maxLblW = Math.max(40, rx - labelX - 4);
    g.fillText(wrapText(g, r.label, maxLblW, 1)[0], labelX, y0 + rh / 2 + 0.5);
  });

  g.restore();
}

function initResourcesStage(el) {
  const cvs = document.createElement("canvas");
  cvs.className = "promo-2d-canvas";
  cvs.setAttribute("aria-hidden", "true");
  const g = cvs.getContext("2d");
  if (!g) return null;

  // Alive, never-blank loop (10.5s period, matching resources-graph.js):
  // Start at t = 6.2s (full online connected topology with GPU bars & pulses!)
  // At t = 0..1.3s: gentle one-step connect wave (cards stay visible, links sweep out, hub flashes)
  // At t = 1.3..3.4s: member chips, ownership borders & GPU utilization surge up
  // At t = 3.4..10.5s: steady active state with continuous pulses along all 7 S-curves
  const PERIOD = 10.5;
  let t = 6.2;
  let cssW = 0, cssH = 0, dpr = 1;
  let visible = false, raf = 0, last = performance.now();
  let hoverId = null;
  let hitRects = [];

  function applySize() {
    const r = el.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width));
    const mobile = w < 640;
    const targetH = mobile ? 1044 : Math.round(w / 1.91);
    if (el.style.height !== targetH + "px") el.style.height = targetH + "px";
    const h = targetH;
    const nextDpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    if (w === cssW && h === cssH && nextDpr === dpr) return;
    cssW = w; cssH = h; dpr = nextDpr;
    cvs.width = Math.round(w * dpr);
    cvs.height = Math.round(h * dpr);
  }

  function timelineState(sec, staticMode) {
    if (staticMode) {
      return {
        p: 1, la: 1, on: 1, cnt: 1,
        m: [1, 1, 1], own: [1, 1, 1], sh: [1, 1, 1],
        pulseA: 0, pulseB: [0.65, 0.65, 0.65], flashHub: 0,
      };
    }
    const u = ((sec % PERIOD) + PERIOD) % PERIOD;
    // Brisk link-sweep re-sync in [0..0.95], member/GPU ramp in [0.95..2.3], rich full active state in [2.3..10.5]
    const p = u < 0.95 ? 0.18 + 0.82 * easeOut(range(u, 0.05, 0.82)) : 1;
    const la = u < 0.95 ? 0.35 + 0.65 * range(u, 0.38, 0.88) : 1;
    const on = u < 0.95 ? 0.45 + 0.55 * range(u, 0.52, 0.92) : 1;
    const cnt = on;
    const mk = (i) => (u < 1.65 ? 0.55 + 0.45 * easeOutBack(range(u, 0.85 + i * 0.12, 1.35 + i * 0.12)) : 1);
    const own = (i) => (u < 2.0 ? 0.45 + 0.55 * easeInOut(range(u, 1.15 + i * 0.12, 1.75 + i * 0.12)) : 1);
    const sh = (i) => {
      const base = u < 2.35 ? 0.40 + 0.60 * easeInOut(range(u, 1.35 + i * 0.15, 2.15 + i * 0.15)) : 1;
      const breath = u >= 2.35 ? 0.025 * Math.sin((u - 2.35) * 1.4 + i * 2.1) : 0;
      return clamp(base + breath, 0, 1);
    };
    const pulseA = range(u, 0.72, 1.05) * (1 - range(u, 1.25, 1.65));
    const pulseB = [0, 1, 2].map((i) => 0.55 + 0.4 * Math.sin(u * 1.1 + i * 2.09) * 0.5);
    const flashHub = Math.max(0, 1 - Math.abs(u - 0.78) / 0.25);
    return { p, la, on, cnt, m: [mk(0), mk(1), mk(2)], own: [own(0), own(1), own(2)], sh: [sh(0), sh(1), sh(2)], pulseA, pulseB, flashHub };
  }

  function drawDesktop(lang, ts, staticMode) {
    const cards = buildResCards(lang);
    const byId = Object.fromEntries(cards.map((c) => [c.id, c]));
    const W = cards[0].W;

    const LW = 1160, LH = 608;
    const sc = Math.min(cssW / LW, cssH / LH);
    const ox = (cssW - LW * sc) / 2;
    const oy = (cssH - LH * sc) / 2;

    // Position 3 columns centered vertically (exact resources-graph.js layered layout)
    const colX = { "-1": 24, "0": 432, "1": 840 };
    for (const col of [-1, 0, 1]) {
      const cs = cards.filter((c) => c.col === col);
      const gap = col === 1 ? 20 : 24;
      const total = cs.reduce((s, c) => s + c.h, 0) + gap * (cs.length - 1);
      let y = (LH - total) / 2;
      for (const c of cs) {
        c.x = colX[String(col)];
        c.y = y;
        y += c.h + gap;
      }
    }

    const EDGES = [
      { from: "ws", to: "proj", label: W.link.client, color: C.sub, member: 1 },
      { from: "lap", to: "proj", label: W.link.client, color: C.sub, member: 2 },
      { from: "ph", to: "proj", label: W.link.paired, color: C.green, member: 2 },
      { from: "proj", to: "code", label: W.link.git, color: C.violet, member: 0 },
      { from: "proj", to: "data", label: W.link.sshfs, color: C.sub, member: 1 },
      { from: "proj", to: "gpua", label: W.link.ssh, color: C.accent, member: 0 },
      { from: "proj", to: "gpub", label: W.link.ssh, color: C.accent, member: 2 },
    ];
    const inEdges = EDGES.filter((e) => e.to === "proj");
    const outEdges = EDGES.filter((e) => e.from === "proj");
    for (const e of EDGES) {
      const a = byId[e.from], b = byId[e.to];
      const sa = e.from === "proj" ? (outEdges.indexOf(e) - (outEdges.length - 1) / 2) * 20 : 0;
      const sb = e.to === "proj" ? (inEdges.indexOf(e) - (inEdges.length - 1) / 2) * 20 : 0;
      e.x0 = a.x + RES_CW;
      e.y0 = a.y + a.h / 2 + sa;
      e.x3 = b.x;
      e.y3 = b.y + b.h / 2 + sb;
      e.inbound = e.to === "proj";
    }

    const connected = hoverId
      ? new Set([hoverId, ...EDGES.filter((e) => e.from === hoverId || e.to === hoverId).flatMap((e) => [e.from, e.to])])
      : null;

    g.save();
    g.translate(ox, oy);
    g.scale(sc, sc);

    // Store hit boxes in CSS coordinates for hover highlight
    hitRects = cards.map((c) => ({
      id: c.id,
      x: ox + c.x * sc,
      y: oy + c.y * sc,
      w: RES_CW * sc,
      h: c.h * sc,
    }));

    // Draw edges + arrowheads + label pills
    EDGES.forEach((e, idx) => {
      const activeHover = hoverId && (e.from === hoverId || e.to === hoverId);
      const dimHover = hoverId && !activeHover;
      const dx = (e.x3 - e.x0) * 0.5;
      const [f0, f1] = e.inbound ? [1 - ts.p, 1] : [0, ts.p];

      g.save();
      g.globalAlpha = dimHover ? 0.25 : 0.92;
      g.strokeStyle = activeHover && e.color === C.sub ? C.accent2 : e.color;
      g.lineWidth = activeHover ? 3.2 : 2.1 + 0.6 * ts.pulseB[e.member];
      drawPartialCubic(g, e.x0, e.y0, e.x0 + dx, e.y0, e.x3 - dx, e.y3, e.x3, e.y3, f0, f1, 40);

      if (ts.p > 0.94) {
        g.fillStyle = g.strokeStyle;
        g.beginPath();
        g.moveTo(e.x3 - 1, e.y3);
        g.lineTo(e.x3 - 11, e.y3 - 5.5);
        g.lineTo(e.x3 - 11, e.y3 + 5.5);
        g.closePath();
        g.fill();
      }

      // Travelling flow pulses
      if (!staticMode && !dimHover) {
        for (let j = 0; j < 2; j++) {
          const flow = (t * 0.48 + j * 0.5 + idx * 0.17) % 1;
          const f = ts.pulseA > 0.4 ? (e.inbound ? flow : 1 - flow) : flow;
          const [px, py] = cubicPt(e.x0, e.y0, e.x0 + dx, e.y0, e.x3 - dx, e.y3, e.x3, e.y3, f);
          const col = e.color === C.sub ? C.accent2 : e.color;
          drawPulseBead(g, px, py, 3.0, C.resPulseDot, col, Math.sin(Math.PI * f) * (activeHover ? 1 : 0.8));
        }
      }

      // Label pill at curve midpoint
      if (ts.la > 0.02) {
        const [mx, my] = cubicPt(e.x0, e.y0, e.x0 + dx, e.y0, e.x3 - dx, e.y3, e.x3, e.y3, 0.5);
        g.globalAlpha = (dimHover ? 0.35 : 1) * ts.la;
        g.font = `500 11.5px ${FONT}`;
        const tw = g.measureText(e.label).width + 14;
        roundRect(g, mx - tw / 2, my - 10, tw, 20, 10);
        g.fillStyle = C.bg;
        g.fill();
        g.strokeStyle = activeHover && e.color === C.sub ? C.accent2 : e.color;
        g.lineWidth = activeHover ? 1.5 : 1.1;
        g.stroke();
        g.fillStyle = C.ink;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(e.label, mx, my + 0.5);
      }
      g.restore();
    });

    // Draw cards
    for (const c of cards) {
      const st = {
        on: c.hub ? 1 : ts.on,
        cnt: ts.cnt,
        m: ts.m,
        av: c.owner != null ? ts.m[c.owner] : 0,
        own: c.owner != null ? ts.own[c.owner] : 0,
        share: c.shareBy != null ? ts.sh[c.shareBy] : 0,
      };
      const bump = c.hub ? 1 + 0.018 * ts.flashHub : 1;
      g.save();
      if (bump !== 1) {
        g.translate(c.x + RES_CW / 2, c.y + c.h / 2);
        g.scale(bump, bump);
        g.translate(-(c.x + RES_CW / 2), -(c.y + c.h / 2));
      }
      drawResCard(g, c, c.x, c.y, RES_CW, c.h, st, {
        hovered: hoverId === c.id,
        dimmed: connected && !connected.has(c.id),
      });
      g.restore();
    }

    g.restore();
  }

  function drawMobile(lang, ts, staticMode) {
    hitRects = [];
    const cards = buildResCards(lang);
    const byId = Object.fromEntries(cards.map((c) => [c.id, c]));
    const W = cards[0].W;
    const pad = 12, fullW = cssW - pad * 2, gap = 8;
    const compactH = (c) => RES_HEAD + (c.summary ? RES_SUM : 0) + c.rows.length * 24 + (c.rows.length ? 8 : 2);

    // Tier 1: Personal devices stacked at full readable width (~284px)
    const yWs = 14, hWs = compactH(byId.ws);
    const yLap = yWs + hWs + gap, hLap = compactH(byId.lap);
    const yPh = yLap + hLap + gap, hPh = compactH(byId.ph);

    // Tier 2: Center Project Hub
    const yHub = yPh + hPh + 38, hHub = compactH(byId.proj);

    // Tier 3: Shared project resources stacked at full readable width
    const yCode = yHub + hHub + 38, hCode = compactH(byId.code);
    const yData = yCode + hCode + gap, hData = compactH(byId.data);
    const yGpua = yData + hData + gap, hGpua = compactH(byId.gpua);
    const yGpub = yGpua + hGpua + gap, hGpub = compactH(byId.gpub);

    const cx = cssW / 2;
    const drawVLink = (x0, y0, x1, y1, col, label, idx) => {
      const ym = (y0 + y1) / 2;
      g.save();
      g.strokeStyle = col;
      g.lineWidth = 1.8;
      drawPartialCubic(g, x0, y0, x0, ym, x1, ym, x1, y1 - 4, 0, 1, 20);
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x1 - 4.5, y1 - 7);
      g.lineTo(x1 + 4.5, y1 - 7);
      g.closePath();
      g.fill();
      if (!staticMode) {
        const f = (t * 0.55 + idx * 0.25) % 1;
        const [px, py] = cubicPt(x0, y0, x0, ym, x1, ym, x1, y1 - 4, f);
        drawPulseBead(g, px, py, 2.6, C.resPulseDot, col === C.sub ? C.accent2 : col, Math.sin(Math.PI * f) * 0.9);
      }
      if (label) {
        const [mx, my] = cubicPt(x0, y0, x0, ym, x1, ym, x1, y1 - 4, 0.5);
        g.font = `500 10px ${FONT}`;
        const tw = g.measureText(label).width + 12;
        roundRect(g, mx - tw / 2, my - 9, tw, 18, 9);
        g.fillStyle = C.bg;
        g.fill();
        g.strokeStyle = col;
        g.lineWidth = 1;
        g.stroke();
        g.fillStyle = C.ink;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(label, mx, my + 0.5);
      }
      g.restore();
    };

    drawVLink(cx - 56, yPh + hPh, cx - 42, yHub, C.sub, W.link.client, 0);
    drawVLink(cx + 56, yPh + hPh, cx + 42, yHub, C.green, W.link.paired, 1);
    drawVLink(cx - 86, yHub + hHub, cx - 78, yCode, C.violet, W.link.git, 2);
    drawVLink(cx, yHub + hHub, cx, yCode, C.sub, W.link.sshfs, 3);
    drawVLink(cx + 82, yHub + hHub, cx + 74, yCode, C.accent, W.link.ssh, 4);

    const stOf = (c) => ({
      on: c.hub ? 1 : ts.on,
      cnt: ts.cnt,
      m: ts.m,
      av: c.owner != null ? ts.m[c.owner] : 0,
      own: c.owner != null ? ts.own[c.owner] : 0,
      share: c.shareBy != null ? ts.sh[c.shareBy] : 0,
    });

    drawResCard(g, byId.ws, pad, yWs, fullW, hWs, stOf(byId.ws), { showPorts: false, compact: true });
    drawResCard(g, byId.lap, pad, yLap, fullW, hLap, stOf(byId.lap), { showPorts: false, compact: true });
    drawResCard(g, byId.ph, pad, yPh, fullW, hPh, stOf(byId.ph), { showPorts: false, compact: true });
    drawResCard(g, byId.proj, pad, yHub, fullW, hHub, stOf(byId.proj), { showPorts: false, compact: true });
    drawResCard(g, byId.code, pad, yCode, fullW, hCode, stOf(byId.code), { showPorts: false, compact: true });
    drawResCard(g, byId.data, pad, yData, fullW, hData, stOf(byId.data), { showPorts: false, compact: true });
    drawResCard(g, byId.gpua, pad, yGpua, fullW, hGpua, stOf(byId.gpua), { showPorts: false, compact: true });
    drawResCard(g, byId.gpub, pad, yGpub, fullW, hGpub, stOf(byId.gpub), { showPorts: false, compact: true });
  }

  function draw() {
    C = getPal();
    applySize();
    const lang = pageLang();
    const staticMode = reduceMotion();
    const ts = timelineState(t, staticMode);

    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cssW, cssH);

    // Theme-aware backdrop (crisp light in Light theme, deep obsidian in Dark theme)
    drawPromoStageBg(g, cssW, cssH, { dotStep: 26, dotAlpha: 0.045 });

    if (cssW < 640) drawMobile(lang, ts, staticMode);
    else drawDesktop(lang, ts, staticMode);
  }

  const running = () => visible && !document.hidden && !reduceMotion();
  function tick(now) {
    raf = 0;
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    t = (t + dt) % PERIOD;
    draw();
    if (running()) raf = requestAnimationFrame(tick);
  }
  function kick() {
    if (raf || !running()) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  // Hover highlight on desktop cards
  cvs.addEventListener("pointermove", (ev) => {
    const r = cvs.getBoundingClientRect();
    const mx = ev.clientX - r.left, my = ev.clientY - r.top;
    const hit = hitRects.find((b) => mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h);
    const next = hit ? hit.id : null;
    if (next !== hoverId) {
      hoverId = next;
      cvs.style.cursor = next ? "pointer" : "";
      draw();
    }
  });
  cvs.addEventListener("pointerleave", () => {
    if (hoverId) {
      hoverId = null;
      cvs.style.cursor = "";
      draw();
    }
  });

  el.appendChild(cvs);
  el.classList.add("is-live");
  draw();

  if ("ResizeObserver" in window) new ResizeObserver(() => draw()).observe(el);
  else window.addEventListener("resize", draw);
  new MutationObserver(() => { C = getPal(); draw(); }).observe(root, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
  if (window.matchMedia) {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => { draw(); kick(); };
    mq.addEventListener ? mq.addEventListener("change", onMq) : mq.addListener(onMq);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) { draw(); kick(); }
    }, { threshold: 0.02 }).observe(el);
  } else {
    visible = true;
    kick();
  }

  return {
    setTime(sec) { t = ((sec % PERIOD) + PERIOD) % PERIOD; draw(); },
    setHover(id) { hoverId = id || null; draw(); },
    state() { return { t, lang: pageLang(), hoverId, size: [cvs.width, cvs.height], css: [cssW, cssH], visible }; },
  };
}

function boot() {
  const api = {};
  const mindEl = document.getElementById("mind-2d-stage");
  if (mindEl) api.mind = initMindStage(mindEl);
  const resEl = document.getElementById("resources-2d-stage");
  if (resEl) api.resources = initResourcesStage(resEl);
  window.__arkPromoPillars = api;
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
else boot();
