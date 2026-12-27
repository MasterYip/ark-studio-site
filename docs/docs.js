// ARK Studio User Manual — interactive 3-column Sphinx-Book / GitBook app.
import { CONTENT_EN } from "./content-en.js?v=20261227f";
import { CONTENT_ZH } from "./content-zh.js?v=20261227f";

const root = document.documentElement;
const CONTENT = { en: CONTENT_EN, zh: CONTENT_ZH };

const UI = {
  en: {
    pageTitleSuffix: "ARK Studio User Manual",
    badge: "User Manual",
    searchPlaceholder: "Search manual...",
    searchInputPlaceholder: "Search chapters, CLI flags, API endpoints, YAML...",
    onThisPage: "On this page",
    copy: "Copy",
    copied: "Copied!",
    prev: "Previous",
    next: "Next",
    homeLink: "ARK Studio Home",
    releasesLink: "GitHub Releases",
    repoDocsLink: "Full Repo Docs (GitHub)",
    editOnGh: "Source & docs on GitHub",
    licenseNote: "Open source under GNU AGPL-3.0.",
    searchHint: "Type to search all 12 chapters, code recipes, CLI flags, and API endpoints.",
    searchMatches: (n) => `${n} match${n === 1 ? "" : "es"}`,
    searchNoResults: "No matching chapters or recipes found.",
    searchFootLeft: "↑↓ Navigate · Enter Open · Esc Close",
    searchFootRight: "Shortcut: Ctrl K or /",
    admonTitles: { note: "Note", tip: "Tip", important: "Important", warning: "Warning" }
  },
  zh: {
    pageTitleSuffix: "ARK Studio 用户手册",
    badge: "用户手册",
    searchPlaceholder: "搜索用户手册...",
    searchInputPlaceholder: "搜索章节、CLI 参数、API 接口、YAML 配置...",
    onThisPage: "本页目录",
    copy: "复制",
    copied: "已复制",
    prev: "上一章",
    next: "下一章",
    homeLink: "返回 ARK Studio 官网",
    releasesLink: "GitHub 版本下载",
    repoDocsLink: "仓库完整技术文档",
    editOnGh: "在 GitHub 查看源码与文档",
    licenseNote: "基于 GNU AGPL-3.0 协议开源。",
    searchHint: "输入关键词实时检索全部 12 个章节、实例代码、CLI 参数与 API。",
    searchMatches: (n) => `共找到 ${n} 条结果`,
    searchNoResults: "未找到匹配的章节或代码示例。",
    searchFootLeft: "↑↓ 选择 · Enter 跳转 · Esc 关闭",
    searchFootRight: "快捷键：Ctrl K 或 /",
    admonTitles: { note: "说明", tip: "技巧", important: "重要", warning: "注意" }
  }
};

// State
let currentLang = root.lang === "zh-CN" ? "zh" : "en";
let currentChapterId = "getting-started";
let collapsedGroups = new Set();
let tocObserver = null;
let searchIndex = [];
let searchSelectedIdx = 0;
let lastSearchHits = [];

// DOM refs
const sidebarEl = document.getElementById("book-sidebar");
const sidebarNavEl = document.getElementById("sidebar-nav");
const sidebarFootEl = document.getElementById("sidebar-foot");
const drawerBackdropEl = document.getElementById("drawer-backdrop");
const mobileNavBtn = document.getElementById("mobile-nav-btn");
const mobileNavClose = document.getElementById("mobile-nav-close");
const articleEl = document.getElementById("book-article");
const pagerEl = document.getElementById("book-pager");
const footerEl = document.getElementById("book-footer");
const tocListEl = document.getElementById("toc-list");
const tocTitleEl = document.getElementById("toc-title");
const mobileTocEl = document.getElementById("mobile-toc");
const mobileTocToggle = document.getElementById("mobile-toc-toggle");
const mobileTocLabel = document.getElementById("mobile-toc-label");
const mobileTocList = document.getElementById("mobile-toc-list");
const badgeEl = document.getElementById("docs-badge-text");
const sidebarMobileTitleEl = document.getElementById("sidebar-mobile-title");
const searchTriggerEl = document.getElementById("search-trigger");
const searchPlaceholderEl = document.getElementById("search-placeholder");
const searchModalEl = document.getElementById("search-modal");
const searchBackdropEl = document.getElementById("search-backdrop");
const searchInputEl = document.getElementById("search-input");
const searchMetaEl = document.getElementById("search-meta");
const searchResultsEl = document.getElementById("search-results");
const searchFootEl = document.getElementById("search-foot");

// Helpers
function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getBook() {
  return CONTENT[currentLang] || CONTENT.en;
}

function getUI() {
  return UI[currentLang] || UI.en;
}

// Inline markdown-lite formatter for prose (bold, inline code, links)
function fmtInline(text) {
  let out = esc(text);
  // Protect inline code spans first
  const codes = [];
  out = out.replace(/`([^`]+)`/g, (_, c) => {
    const idx = codes.length;
    codes.push(`<code>${c}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });
  // Bold
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // Links [label](href)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const safeHref = href.trim();
    const external = /^https?:\/\//i.test(safeHref);
    return external
      ? `<a href="${safeHref}" target="_blank" rel="noopener">${label}</a>`
      : `<a href="${safeHref}">${label}</a>`;
  });
  // Restore code spans
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codes[Number(i)]);
  return out;
}

// Safe, lightweight regex syntax highlighter for bash, json, yaml, python, nginx, caddy, ini, http
function highlightCode(raw, lang = "bash") {
  const l = (lang || "text").toLowerCase();
  const lines = String(raw || "").split("\n");
  return lines
    .map((line) => highlightLine(line, l))
    .join("\n");
}

function highlightLine(line, lang) {
  if (lang === "text" || lang === "ascii") return esc(line);

  // Full-line comments
  if (
    (lang === "bash" || lang === "sh" || lang === "yaml" || lang === "python" || lang === "nginx" || lang === "caddy" || lang === "ini" || lang === "systemd") &&
    /^\s*#/.test(line)
  ) {
    return `<span class="tok-com">${esc(line)}</span>`;
  }
  if (lang === "json") {
    return esc(line)
      .replace(/(&quot;[^&]*?&quot;)(\s*:)/g, `<span class="tok-key">$1</span>$2`)
      .replace(/(:\s*)(&quot;[^&]*?&quot;)/g, `$1<span class="tok-str">$2</span>`)
      .replace(/(:\s*)(true|false|null)\b/g, `$1<span class="tok-kw">$2</span>`)
      .replace(/(:\s*)(-?\d+(?:\.\d+)?)\b/g, `$1<span class="tok-num">$2</span>`);
  }
  if (lang === "yaml") {
    const m = line.match(/^(\s*(?:-\s+)?)([A-Za-z0-9_.-]+)(:)(\s*)(.*)$/);
    if (m) {
      const [, indent, key, colon, sp, rest] = m;
      return `${esc(indent)}<span class="tok-key">${esc(key)}</span>${colon}${esc(sp)}${highlightYamlVal(rest)}`;
    }
    return highlightYamlVal(line);
  }
  if (lang === "ini" || lang === "systemd") {
    if (/^\s*\[.*\]\s*$/.test(line)) {
      return `<span class="tok-kw">${esc(line)}</span>`;
    }
    const eq = line.indexOf("=");
    if (eq > 0) {
      return `<span class="tok-key">${esc(line.slice(0, eq))}</span>=<span class="tok-str">${esc(line.slice(eq + 1))}</span>`;
    }
    return esc(line);
  }
  if (lang === "python") {
    // Split trailing comment safely outside quotes (simple heuristic)
    let codePart = line;
    let comPart = "";
    const comIdx = findUnquotedHash(line);
    if (comIdx >= 0) {
      codePart = line.slice(0, comIdx);
      comPart = line.slice(comIdx);
    }
    const tokens = [];
    let s = esc(codePart);
    s = s.replace(/(&quot;(?:\\.|[^&])*?&quot;|'(?:\\.|[^'])*?')/g, (m) => {
      const id = tokens.length;
      tokens.push(`<span class="tok-str">${m}</span>`);
      return `__ARKTOK_${id}_END__`;
    });
    s = s.replace(/\b(import|from|as|def|return|if|elif|else|for|in|while|with|try|except|raise|True|False|None|and|or|not|class|pass|break|continue)\b/g, `<span class="tok-kw">$1</span>`);
    s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, `<span class="tok-num">$1</span>`);
    s = s.replace(/__ARKTOK_(\d+)_END__/g, (_, i) => tokens[Number(i)]);
    return s + (comPart ? `<span class="tok-com">${esc(comPart)}</span>` : "");
  }
  if (lang === "nginx" || lang === "caddy") {
    let codePart = line;
    let comPart = "";
    const comIdx = findUnquotedHash(line);
    if (comIdx >= 0) {
      codePart = line.slice(0, comIdx);
      comPart = line.slice(comIdx);
    }
    let s = esc(codePart);
    s = s.replace(/\b(server|location|listen|server_name|proxy_pass|proxy_http_version|proxy_set_header|proxy_buffering|proxy_read_timeout|client_max_body_size|ssl_certificate|ssl_certificate_key|reverse_proxy|handle_path|header_up|encode|tls)\b/g, `<span class="tok-kw">$1</span>`);
    s = s.replace(/(\$[A-Za-z_][A-Za-z0-9_]*)/g, `<span class="tok-var">$1</span>`);
    return s + (comPart ? `<span class="tok-com">${esc(comPart)}</span>` : "");
  }
  // bash / sh / http
  let codePart = line;
  let comPart = "";
  const comIdx = findUnquotedHash(line);
  if (comIdx >= 0) {
    codePart = line.slice(0, comIdx);
    comPart = line.slice(comIdx);
  }
  const tokens = [];
  let s = esc(codePart);
  s = s.replace(/(&quot;(?:\\.|[^&])*?&quot;|'(?:\\.|[^'])*?')/g, (m) => {
    const id = tokens.length;
    tokens.push(`<span class="tok-str">${m}</span>`);
    return `__ARKTOK_${id}_END__`;
  });
  s = s.replace(/(https?:\/\/[^\s\\]+)/g, `<span class="tok-url">$1</span>`);
  s = s.replace(/(^|\s)(--?[A-Za-z0-9][A-Za-z0-9-]*)/g, `$1<span class="tok-flg">$2</span>`);
  s = s.replace(/(\$\{?[A-Za-z_][A-Za-z0-9_]*\}?)/g, `<span class="tok-var">$1</span>`);
  s = s.replace(/^(\s*)(curl|bash|sh|export|sudo|systemctl|journalctl|loginctl|tar|cd|mkdir|cp|chmod|ssh|ssh-keygen|ssh-copy-id|git|go|npm|ark-server|ark-worker|python3?|sha256sum|GET|POST|PATCH|DELETE|HEAD)\b/, `$1<span class="tok-kw">$2</span>`);
  s = s.replace(/__ARKTOK_(\d+)_END__/g, (_, i) => tokens[Number(i)]);
  return s + (comPart ? `<span class="tok-com">${esc(comPart)}</span>` : "");
}

function highlightYamlVal(rest) {
  if (!rest) return "";
  const comIdx = findUnquotedHash(rest);
  let val = rest;
  let com = "";
  if (comIdx >= 0) {
    val = rest.slice(0, comIdx);
    com = rest.slice(comIdx);
  }
  let s = esc(val);
  if (/^\s*(true|false|null)\s*$/.test(val)) {
    s = `<span class="tok-kw">${s}</span>`;
  } else if (/^\s*-?\d+(?:\.\d+)?\s*$/.test(val)) {
    s = `<span class="tok-num">${s}</span>`;
  } else {
    s = s.replace(/(&quot;[^&]*?&quot;|'[^']*?')/g, `<span class="tok-str">$1</span>`);
  }
  return s + (com ? `<span class="tok-com">${esc(com)}</span>` : "");
}

function findUnquotedHash(str) {
  let q = "";
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (q) {
      if (ch === "\\" && q === '"') { i++; continue; }
      if (ch === q) q = "";
    } else {
      if (ch === '"' || ch === "'") q = ch;
      else if (ch === "#" && (i === 0 || /\s/.test(str[i - 1]))) return i;
    }
  }
  return -1;
}

// Render block helpers
function renderBlock(block) {
  switch (block.type) {
    case "p":
      return `<p>${fmtInline(block.text)}</p>`;

    case "list": {
      const tag = block.ordered ? "ol" : "ul";
      const items = block.items.map((it) => `<li>${fmtInline(it)}</li>`).join("");
      return `<${tag}>${items}</${tag}>`;
    }

    case "steps": {
      const items = block.items
        .map(
          (st) =>
            `<li><div class="doc-step-title">${fmtInline(st.title)}</div><div class="doc-step-desc">${fmtInline(st.desc)}</div></li>`
        )
        .join("");
      return `<ol class="doc-steps">${items}</ol>`;
    }

    case "admonition": {
      const kind = block.kind || "note";
      const iconId = `#i-${kind}`;
      const title = block.title || getUI().admonTitles[kind] || kind;
      const bodyHtml = Array.isArray(block.body)
        ? block.body.map((p) => `<p>${fmtInline(p)}</p>`).join("")
        : `<p>${fmtInline(block.body)}</p>`;
      return `<div class="admonition ${esc(kind)}" role="note">
        <div class="admonition-head"><svg><use href="${iconId}"/></svg><span>${esc(title)}</span></div>
        <div class="admonition-body">${bodyHtml}</div>
      </div>`;
    }

    case "code": {
      const lang = block.lang || "bash";
      const ui = getUI();
      return `<div class="code-card">
        <div class="code-bar">
          <div class="code-meta">
            <span class="code-lang">${esc(lang)}</span>
            ${block.title ? `<span class="code-title">${esc(block.title)}</span>` : ""}
          </div>
          <button type="button" class="copy-btn" data-copy-raw="${esc(encodeURIComponent(block.code))}">
            <svg><use href="#i-copy"/></svg><span>${esc(ui.copy)}</span>
          </button>
        </div>
        <pre class="code-pre"><code>${highlightCode(block.code, lang)}</code></pre>
      </div>`;
    }

    case "tabs": {
      const ui = getUI();
      const groupId = block.group || "";
      const tabs = block.tabs || [];
      const first = tabs[0] || { label: "", lang: "bash", code: "" };
      const tabBtns = tabs
        .map(
          (tb, i) =>
            `<button type="button" class="code-tab-btn" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-tab-idx="${i}" data-tab-lang="${esc(tb.lang || "bash")}">${esc(tb.label)}</button>`
        )
        .join("");
      const panels = tabs
        .map(
          (tb, i) =>
            `<div class="code-panel" role="tabpanel" data-tab-idx="${i}" data-copy-src="${esc(encodeURIComponent(tb.code))}"${i === 0 ? "" : " hidden"}>
              <pre class="code-pre"><code>${highlightCode(tb.code, tb.lang || "bash")}</code></pre>
            </div>`
        )
        .join("");
      return `<div class="code-tabs" data-tab-group="${esc(groupId)}">
        <div class="code-tabs-head">
          <div class="code-tab-list" role="tablist">${tabBtns}</div>
          <div class="code-tab-tools">
            <span class="code-lang" data-active-lang>${esc(first.lang || "bash")}</span>
            <button type="button" class="copy-btn" data-copy-tab>
              <svg><use href="#i-copy"/></svg><span>${esc(ui.copy)}</span>
            </button>
          </div>
        </div>
        ${panels}
      </div>`;
    }

    case "table": {
      const head = (block.headers || []).map((h) => `<th>${fmtInline(h)}</th>`).join("");
      const rows = (block.rows || [])
        .map((r) => `<tr>${r.map((c) => `<td>${fmtInline(c)}</td>`).join("")}</tr>`)
        .join("");
      return `<div class="table-wrap"><table class="doc-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }

    case "diagram": {
      return `<div class="diagram-card">
        ${block.title ? `<div class="diagram-head"><span>${esc(block.title)}</span></div>` : ""}
        ${block.svg ? `<div class="diagram-body">${block.svg}</div>` : `<pre class="diagram-ascii">${esc(block.ascii || "")}</pre>`}
      </div>`;
    }

    case "cards": {
      const items = (block.items || [])
        .map((c) => {
          const tag = c.href ? "a" : "div";
          const hrefAttr = c.href ? ` href="${esc(c.href)}"` : "";
          return `<${tag} class="mini-card"${hrefAttr}>
            ${c.kicker ? `<div class="mini-card-kicker">${esc(c.kicker)}</div>` : ""}
            <div class="mini-card-title">${esc(c.title)}</div>
            <div class="mini-card-desc">${fmtInline(c.desc)}</div>
          </${tag}>`;
        })
        .join("");
      return `<div class="cards-grid">${items}</div>`;
    }

    default:
      return "";
  }
}

// Legacy anchor aliases so links from index.html, bookmarks, and older releases never 404.
const HASH_ALIASES = {
  "autonomy-and-plugins": { chapter: "autonomy-security", anchor: "" },
  "tunnel-devices": { chapter: "device-networking", anchor: "tunnel-devices" },
  "remote-worker": { chapter: "device-networking", anchor: "remote-worker" },
  "rsi-and-queue": { chapter: "autonomy-security", anchor: "rsi-loop" },
  "home-widgets-api": { chapter: "home-and-plugins", anchor: "home-widgets-api" },
};

// Hash routing: #chapter or #chapter/anchor
function parseHash() {
  const raw = (location.hash || "").replace(/^#/, "").trim();
  if (!raw) return { chapter: "getting-started", anchor: "" };
  if (HASH_ALIASES[raw]) return { ...HASH_ALIASES[raw] };
  const slash = raw.indexOf("/");
  const book = getBook();
  if (slash >= 0) {
    const chap = raw.slice(0, slash);
    const anc = raw.slice(slash + 1);
    const mappedChap = HASH_ALIASES[chap]?.chapter || chap;
    const mappedAnc = HASH_ALIASES[anc]?.anchor || anc;
    if (book.chapters.some((c) => c.id === mappedChap)) return { chapter: mappedChap, anchor: mappedAnc };
  }
  if (book.chapters.some((c) => c.id === raw)) return { chapter: raw, anchor: "" };
  // Search if raw matches a section anchor in any chapter
  for (const ch of book.chapters) {
    for (const sec of ch.sections) {
      if (sec.id === raw) return { chapter: ch.id, anchor: raw };
    }
  }
  return { chapter: "getting-started", anchor: "" };
}

function setRoute(chapterId, anchor = "") {
  const targetHash = anchor ? `#${chapterId}/${anchor}` : `#${chapterId}`;
  if (location.hash !== targetHash) {
    history.pushState(null, "", targetHash);
  }
  renderRoute(chapterId, anchor, true);
  if (typeof window.gtag === "function") {
    try {
      window.gtag("event", "docs_section_view", {
        section_id: anchor ? `${chapterId}/${anchor}` : chapterId,
        chapter_id: chapterId,
      });
    } catch (_e) { /* ignore analytics errors */ }
  }
}

// Render Sidebar
function renderSidebar() {
  const book = getBook();
  const ui = getUI();
  let chapterNum = 0;

  const html = book.groups
    .map((grp) => {
      const collapsed = collapsedGroups.has(grp.id);
      const chaps = grp.chapters
        .map((cid) => book.chapters.find((c) => c.id === cid))
        .filter(Boolean);

      const itemsHtml = chaps
        .map((ch) => {
          chapterNum += 1;
          const numStr = String(chapterNum).padStart(2, "0");
          const active = ch.id === currentChapterId;
          const subHtml =
            active && ch.sections.length > 1
              ? `<ul class="nav-sublist">${ch.sections
                  .map((s) => `<li><a href="#${ch.id}/${s.id}">${esc(s.title)}</a></li>`)
                  .join("")}</ul>`
              : "";
          return `<li>
            <a class="nav-item-link${active ? " active" : ""}" href="#${ch.id}">
              <span class="nav-num">${numStr}</span>
              <span>${esc(ch.shortTitle || ch.title)}</span>
            </a>
            ${subHtml}
          </li>`;
        })
        .join("");

      return `<div class="nav-group${collapsed ? " collapsed" : ""}" data-group="${esc(grp.id)}">
        <button type="button" class="nav-group-btn" aria-expanded="${!collapsed}">
          <span>${esc(grp.title)}</span>
          <svg><use href="#i-chevron"/></svg>
        </button>
        <ul class="nav-group-list">${itemsHtml}</ul>
      </div>`;
    })
    .join("");

  sidebarNavEl.innerHTML = html;
  sidebarFootEl.innerHTML = `
    <a href="../index.html"><svg><use href="#i-arrow-left"/></svg><span>${esc(ui.homeLink)}</span></a>
    <a href="https://github.com/MasterYip/ARK-Studio/releases/latest" target="_blank" rel="noopener"><svg><use href="#i-external"/></svg><span>${esc(ui.releasesLink)}</span></a>
    <a href="https://github.com/MasterYip/ARK-Studio/blob/main/docs/README.md" target="_blank" rel="noopener"><svg><use href="#i-book"/></svg><span>${esc(ui.repoDocsLink)}</span></a>
  `;

  sidebarNavEl.querySelectorAll(".nav-group-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const grpEl = btn.closest(".nav-group");
      const gid = grpEl.dataset.group;
      if (collapsedGroups.has(gid)) collapsedGroups.delete(gid);
      else collapsedGroups.add(gid);
      const isCol = collapsedGroups.has(gid);
      grpEl.classList.toggle("collapsed", isCol);
      btn.setAttribute("aria-expanded", String(!isCol));
    });
  });

  sidebarNavEl.querySelectorAll("a[href^='#']").forEach((a) => {
    a.addEventListener("click", () => closeDrawer());
  });
}

// Render Article + Right TOC + Pager
function renderRoute(chapterId, anchor = "", scroll = false) {
  const book = getBook();
  const ui = getUI();
  const idx = book.chapters.findIndex((c) => c.id === chapterId);
  const chapter = book.chapters[idx >= 0 ? idx : 0];
  currentChapterId = chapter.id;

  const group = book.groups.find((g) => g.chapters.includes(chapter.id));
  document.title = `${chapter.title} · ${ui.pageTitleSuffix}`;

  renderSidebar();

  const tagsHtml = chapter.tags?.length
    ? `<div class="book-tags">${chapter.tags.map((t) => `<span class="book-tag">${esc(t)}</span>`).join("")}</div>`
    : "";

  const sectionsHtml = chapter.sections
    .map((sec) => {
      const blocksHtml = (sec.blocks || []).map(renderBlock).join("");
      const subHtml = (sec.subsections || [])
        .map(
          (sub) => `
          <h3 id="${esc(sub.id)}">${esc(sub.title)}<a class="heading-anchor" href="#${chapter.id}/${esc(sub.id)}" aria-label="Link to ${esc(sub.title)}">#</a></h3>
          ${(sub.blocks || []).map(renderBlock).join("")}
        `
        )
        .join("");
      return `<section>
        <h2 id="${esc(sec.id)}">${esc(sec.title)}<a class="heading-anchor" href="#${chapter.id}/${esc(sec.id)}" aria-label="Link to ${esc(sec.title)}">#</a></h2>
        ${blocksHtml}
        ${subHtml}
      </section>`;
    })
    .join("");

  articleEl.innerHTML = `
    <div class="book-breadcrumb">
      <a href="#getting-started">${esc(ui.badge)}</a>
      <span class="sep">/</span>
      <span>${esc(group ? group.title : "")}</span>
      <span class="sep">/</span>
      <span>${esc(chapter.shortTitle || chapter.title)}</span>
    </div>
    <header class="book-header">
      <h1>${esc(chapter.title)}</h1>
      <p class="book-lead">${fmtInline(chapter.subtitle)}</p>
      ${tagsHtml}
    </header>
    ${sectionsHtml}
  `;

  // Pager
  const prevCh = idx > 0 ? book.chapters[idx - 1] : null;
  const nextCh = idx >= 0 && idx < book.chapters.length - 1 ? book.chapters[idx + 1] : null;
  pagerEl.innerHTML = `
    ${
      prevCh
        ? `<a class="pager-card prev" href="#${prevCh.id}">
            <span class="pager-dir"><svg><use href="#i-arrow-left"/></svg>${esc(ui.prev)}</span>
            <span class="pager-title">${esc(prevCh.title)}</span>
          </a>`
        : `<div></div>`
    }
    ${
      nextCh
        ? `<a class="pager-card next" href="#${nextCh.id}">
            <span class="pager-dir">${esc(ui.next)}<svg><use href="#i-arrow-right"/></svg></span>
            <span class="pager-title">${esc(nextCh.title)}</span>
          </a>`
        : `<div></div>`
    }
  `;

  footerEl.innerHTML = `
    <span>${esc(ui.licenseNote)}</span>
    <a href="https://github.com/MasterYip/ARK-Studio/tree/main/docs" target="_blank" rel="noopener">${esc(ui.editOnGh)}</a>
  `;

  wireCodeInteractions();
  buildToc(chapter);

  if (anchor) {
    requestAnimationFrame(() => {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: scroll ? "smooth" : "auto", block: "start" });
    });
  } else if (scroll) {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

// Wire Copy buttons and Interactive Code Tabs
function wireCodeInteractions() {
  const ui = getUI();

  // Standalone copy buttons
  articleEl.querySelectorAll("[data-copy-raw]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const raw = decodeURIComponent(btn.dataset.copyRaw || "");
      copyToClipboard(raw, btn, ui);
    });
  });

  // Tabbed code blocks
  articleEl.querySelectorAll(".code-tabs").forEach((box) => {
    const btns = Array.from(box.querySelectorAll(".code-tab-btn"));
    const panels = Array.from(box.querySelectorAll(".code-panel"));
    const langBadge = box.querySelector("[data-active-lang]");
    const copyBtn = box.querySelector("[data-copy-tab]");

    const activate = (idx) => {
      btns.forEach((b, i) => b.setAttribute("aria-selected", String(i === idx)));
      panels.forEach((p, i) => { p.hidden = i !== idx; });
      if (langBadge && btns[idx]) langBadge.textContent = btns[idx].dataset.tabLang || "bash";
    };

    btns.forEach((b, i) => {
      b.addEventListener("click", () => activate(i));
      b.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); const n = (i + 1) % btns.length; activate(n); btns[n].focus(); }
        if (e.key === "ArrowLeft") { e.preventDefault(); const n = (i - 1 + btns.length) % btns.length; activate(n); btns[n].focus(); }
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const activePanel = panels.find((p) => !p.hidden) || panels[0];
        const raw = decodeURIComponent(activePanel?.dataset.copySrc || "");
        copyToClipboard(raw, copyBtn, ui);
      });
    }
  });
}

function copyToClipboard(text, btn, ui) {
  const done = () => {
    btn.classList.add("copied");
    btn.innerHTML = `<svg><use href="#i-check"/></svg><span>${esc(ui.copied)}</span>`;
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove("copied");
      btn.innerHTML = `<svg><use href="#i-copy"/></svg><span>${esc(ui.copy)}</span>`;
    }, 1500);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); cb(); } catch (e) {}
  ta.remove();
}

// Build Right Rail TOC + IntersectionObserver scroll-spy
function buildToc(chapter) {
  if (tocObserver) {
    tocObserver.disconnect();
    tocObserver = null;
  }
  const headings = Array.from(articleEl.querySelectorAll("h2[id], h3[id]"));
  const itemsHtml = headings
    .map((h) => {
      const label = h.childNodes[0]?.textContent?.trim() || h.textContent.replace(/#$/, "").trim();
      const cls = h.tagName === "H3" ? "toc-h3" : "toc-h2";
      return `<li><a class="${cls}" href="#${chapter.id}/${esc(h.id)}" data-toc-id="${esc(h.id)}">${esc(label)}</a></li>`;
    })
    .join("");

  tocListEl.innerHTML = itemsHtml;
  mobileTocList.innerHTML = itemsHtml;
  mobileTocEl.hidden = headings.length === 0;
  mobileTocList.hidden = true;
  mobileTocToggle.setAttribute("aria-expanded", "false");

  mobileTocList.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileTocList.hidden = true;
      mobileTocToggle.setAttribute("aria-expanded", "false");
    });
  });

  if (!headings.length) return;

  const setActive = (id) => {
    tocListEl.querySelectorAll("a").forEach((a) => {
      a.classList.toggle("active", a.dataset.tocId === id);
    });
  };
  setActive(headings[0].id);

  if ("IntersectionObserver" in window) {
    const visible = new Set();
    tocObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) visible.add(en.target.id);
          else visible.delete(en.target.id);
        });
        if (visible.size > 0) {
          const first = headings.find((h) => visible.has(h.id));
          if (first) setActive(first.id);
        }
      },
      { rootMargin: "-76px 0px -68% 0px", threshold: 0 }
    );
    headings.forEach((h) => tocObserver.observe(h));
  }
}

// ----------------------------------------------------------- Full-Text Search
function extractBlockText(block) {
  if (!block) return "";
  switch (block.type) {
    case "p": return block.text || "";
    case "list": return (block.items || []).join(" ");
    case "steps": return (block.items || []).map((i) => `${i.title} ${i.desc}`).join(" ");
    case "admonition": return `${block.title || ""} ${Array.isArray(block.body) ? block.body.join(" ") : block.body || ""}`;
    case "code": return `${block.title || ""} ${block.code || ""}`;
    case "tabs": return (block.tabs || []).map((t) => `${t.label} ${t.code}`).join(" ");
    case "table": return [...(block.headers || []), ...(block.rows || []).flat()].join(" ");
    case "diagram": return `${block.title || ""} ${block.ascii || ""}`;
    case "cards": return (block.items || []).map((c) => `${c.title} ${c.desc}`).join(" ");
    default: return "";
  }
}

function buildSearchIndex() {
  const book = getBook();
  const docs = [];
  for (const ch of book.chapters) {
    docs.push({
      chapterId: ch.id,
      chapterTitle: ch.title,
      anchor: "",
      title: ch.title,
      text: `${ch.subtitle || ""} ${(ch.tags || []).join(" ")}`,
      isChapter: true
    });
    for (const sec of ch.sections) {
      const secText = (sec.blocks || []).map(extractBlockText).join(" ");
      docs.push({
        chapterId: ch.id,
        chapterTitle: ch.title,
        anchor: sec.id,
        title: sec.title,
        text: secText
      });
      for (const sub of sec.subsections || []) {
        const subText = (sub.blocks || []).map(extractBlockText).join(" ");
        docs.push({
          chapterId: ch.id,
          chapterTitle: ch.title,
          anchor: sub.id,
          title: `${sec.title} › ${sub.title}`,
          text: subText
        });
      }
    }
  }
  searchIndex = docs;
}

function runSearch(rawQuery) {
  const ui = getUI();
  const q = rawQuery.trim();
  if (!q) {
    const book = getBook();
    lastSearchHits = book.chapters.map((ch) => ({
      chapterId: ch.id,
      chapterTitle: ui.badge,
      anchor: "",
      title: ch.title,
      snippet: ch.subtitle
    }));
    searchSelectedIdx = 0;
    searchMetaEl.textContent = ui.searchHint;
    renderSearchHits(lastSearchHits, "");
    return;
  }

  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const scored = [];
  for (const doc of searchIndex) {
    const titleLow = doc.title.toLowerCase();
    const chapLow = doc.chapterTitle.toLowerCase();
    const textLow = doc.text.toLowerCase();
    let score = 0;
    let ok = true;
    for (const term of terms) {
      const inTitle = titleLow.includes(term);
      const inChap = chapLow.includes(term);
      const inText = textLow.includes(term);
      if (!inTitle && !inChap && !inText) { ok = false; break; }
      if (inTitle) score += 12;
      if (inChap) score += 4;
      if (inText) score += 3;
    }
    if (ok) {
      scored.push({ doc, score, snippet: makeSnippet(doc.text, terms[0]) });
    }
  }
  scored.sort((a, b) => b.score - a.score);
  lastSearchHits = scored.slice(0, 18).map((s) => ({
    chapterId: s.doc.chapterId,
    chapterTitle: s.doc.chapterTitle,
    anchor: s.doc.anchor,
    title: s.doc.title,
    snippet: s.snippet
  }));
  searchSelectedIdx = 0;
  searchMetaEl.textContent = ui.searchMatches(scored.length);
  renderSearchHits(lastSearchHits, q);
}

function makeSnippet(text, term) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const pos = clean.toLowerCase().indexOf(term.toLowerCase());
  if (pos < 0) return clean.slice(0, 140);
  const start = Math.max(0, pos - 42);
  const end = Math.min(clean.length, pos + 110);
  return (start > 0 ? "…" : "") + clean.slice(start, end) + (end < clean.length ? "…" : "");
}

function highlightMatch(text, query) {
  let out = esc(text);
  const terms = query.trim().split(/\s+/).filter((t) => t.length >= 2);
  for (const t of terms) {
    const re = new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    out = out.replace(re, "<mark>$1</mark>");
  }
  return out;
}

function renderSearchHits(hits, query) {
  const ui = getUI();
  if (!hits.length) {
    searchResultsEl.innerHTML = `<div class="search-empty">${esc(ui.searchNoResults)}</div>`;
    return;
  }
  searchResultsEl.innerHTML = hits
    .map((h, i) => {
      const href = h.anchor ? `#${h.chapterId}/${h.anchor}` : `#${h.chapterId}`;
      return `<a class="search-hit${i === searchSelectedIdx ? " selected" : ""}" role="option" data-hit-idx="${i}" href="${href}">
        <div class="search-hit-top"><span class="search-hit-chap">${esc(h.chapterTitle)}</span></div>
        <div class="search-hit-title">${highlightMatch(h.title, query)}</div>
        ${h.snippet ? `<div class="search-hit-snip">${highlightMatch(h.snippet, query)}</div>` : ""}
      </a>`;
    })
    .join("");

  searchResultsEl.querySelectorAll(".search-hit").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const hit = lastSearchHits[Number(el.dataset.hitIdx)];
      closeSearch();
      if (hit) setRoute(hit.chapterId, hit.anchor);
    });
  });
}

function openSearch() {
  const ui = getUI();
  searchInputEl.placeholder = ui.searchInputPlaceholder;
  searchFootEl.innerHTML = `<span>${esc(ui.searchFootLeft)}</span><span>${esc(ui.searchFootRight)}</span>`;
  searchModalEl.hidden = false;
  runSearch(searchInputEl.value);
  requestAnimationFrame(() => {
    searchInputEl.focus();
    searchInputEl.select();
  });
}

function closeSearch() {
  searchModalEl.hidden = true;
}

// ----------------------------------------------------------- Language & Theme
function applyChromeLabels() {
  const ui = getUI();
  badgeEl.textContent = ui.badge;
  sidebarMobileTitleEl.textContent = ui.badge;
  searchPlaceholderEl.textContent = ui.searchPlaceholder;
  tocTitleEl.textContent = ui.onThisPage;
  mobileTocLabel.textContent = ui.onThisPage;
  document.querySelectorAll("[data-lang]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === currentLang));
  });
}

function setLang(lang) {
  currentLang = lang === "zh" ? "zh" : "en";
  root.lang = currentLang === "zh" ? "zh-CN" : "en";
  try { localStorage.setItem("ark-site.lang", currentLang); } catch (e) {}
  applyChromeLabels();
  buildSearchIndex();
  const { chapter, anchor } = parseHash();
  renderRoute(chapter, anchor, false);
}

// Theme sync with main site
const mediaDark = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  const sys = mediaDark && mediaDark.matches ? "dark" : "light";
  try {
    if (next === sys) localStorage.removeItem("ark-site.theme");
    else localStorage.setItem("ark-site.theme", next);
  } catch (e) {}
});

document.querySelectorAll("[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});

// Mobile Drawer
function openDrawer() {
  sidebarEl.classList.add("open");
  drawerBackdropEl.hidden = false;
  mobileNavBtn.setAttribute("aria-expanded", "true");
}
function closeDrawer() {
  sidebarEl.classList.remove("open");
  drawerBackdropEl.hidden = true;
  mobileNavBtn.setAttribute("aria-expanded", "false");
}
mobileNavBtn.addEventListener("click", openDrawer);
mobileNavClose.addEventListener("click", closeDrawer);
drawerBackdropEl.addEventListener("click", closeDrawer);

mobileTocToggle.addEventListener("click", () => {
  const open = mobileTocList.hidden;
  mobileTocList.hidden = !open;
  mobileTocToggle.setAttribute("aria-expanded", String(open));
});

// Search events & keyboard shortcuts
searchTriggerEl.addEventListener("click", openSearch);
searchBackdropEl.addEventListener("click", closeSearch);
searchInputEl.addEventListener("input", () => runSearch(searchInputEl.value));
searchInputEl.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    if (lastSearchHits.length) {
      searchSelectedIdx = (searchSelectedIdx + 1) % lastSearchHits.length;
      updateSearchSelection();
    }
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (lastSearchHits.length) {
      searchSelectedIdx = (searchSelectedIdx - 1 + lastSearchHits.length) % lastSearchHits.length;
      updateSearchSelection();
    }
  } else if (e.key === "Enter") {
    e.preventDefault();
    const hit = lastSearchHits[searchSelectedIdx];
    if (hit) {
      closeSearch();
      setRoute(hit.chapterId, hit.anchor);
    }
  } else if (e.key === "Escape") {
    closeSearch();
  }
});

function updateSearchSelection() {
  const nodes = searchResultsEl.querySelectorAll(".search-hit");
  nodes.forEach((n, i) => {
    const sel = i === searchSelectedIdx;
    n.classList.toggle("selected", sel);
    if (sel) n.scrollIntoView({ block: "nearest" });
  });
}

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (searchModalEl.hidden) openSearch();
    else closeSearch();
    return;
  }
  if (e.key === "/" && searchModalEl.hidden) {
    const tag = (document.activeElement?.tagName || "").toLowerCase();
    if (tag !== "input" && tag !== "textarea" && !document.activeElement?.isContentEditable) {
      e.preventDefault();
      openSearch();
    }
  } else if (e.key === "Escape") {
    if (!searchModalEl.hidden) closeSearch();
    else closeDrawer();
  }
});

// Hashchange & internal links
window.addEventListener("hashchange", () => {
  const { chapter, anchor } = parseHash();
  renderRoute(chapter, anchor, true);
});

// Boot
applyChromeLabels();
buildSearchIndex();
const initial = parseHash();
renderRoute(initial.chapter, initial.anchor, Boolean(initial.anchor));
