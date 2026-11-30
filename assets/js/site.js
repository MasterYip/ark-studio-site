// ARK Studio product site: language, theme, screenshot tabs and release downloads.
(function () {
  "use strict";
  var REPO = "MasterYip/ARK-Studio";
  var API = "https://api.github.com/repos/" + REPO + "/releases/latest";
  var root = document.documentElement;

  var ZH = {
    "nav.why": "为什么选 ARK",
    "nav.lines": "研究线",
    "lines.eyebrow": "研究线", "lines.title": "按研究线看进展",
    "lines.lead": "一条研究线对应一个研究问题或一条工作主线，下面可以再分子线。从最初的想法到验收的结果，线上的节点都归在一起。",
    "lines.bar": "研究 › 专题 · 时间节点图",
    "lines.aria": "PredActor 示例的时间节点图，可以交互：在左边选一条研究线只看它的节点，左右拖动图沿时间查看。",
    "lines.cap": "时间节点图按日期排列节点，每条研究线占一条泳道。有连接的工作总排在它的来源右边，哪几条线在哪里汇合，图上直接能看到。数据取自 PredActor 示例项目。",
    "lines.p1.t": "打上标签，节点就归到线上", "lines.p1.p": "打上 <code>branch:wbg-guidance</code>，节点就在这条线上；<code>branch:paper/figures</code> 表示 paper 下面的子线。智能体从某个节点派生出新工作时，会把标签一起带上。",
    "lines.p2.t": "专题浏览器里列出所有研究线", "lines.p2.p": "研究线以树的形式列出，显示状态和最近一次活动。单击打开一条，按住 Ctrl 可以多选，合在一起看。",
    "lines.p3.t": "待你处理的事按线分组", "lines.p3.p": "首页、审阅和总看板里，决策、验收和智能体的提问都按研究线分组。筛选一条线，就只看它的事。",
    "lines.f1": "首页把待你处理的事按研究线分组，验收、选决策选项、回复都在列表里完成。",
    "lines.f1.alt": "ARK 首页：按研究线分组的消息看板，能直接验收和做决策。",
    "lines.f2": "专题页：左边是研究线树，右边是两条线合在一起的时间节点图。",
    "lines.f2.alt": "ARK 专题页：左侧研究线树，右侧两条研究线合在一起的时间节点图。",
    "lines.p4.t": "把研究线固定为专题", "lines.p4.p": "固定后会生成一个专题页，有图、文档和时间线三种视图。专题跟着标签走，以后打上这个标签的节点会自动出现。",
    "hero.lead": "问题、证据、实验和任务都在一张图上。智能体在图上干活，每个结果由你验收或退回。",
    "p1.t": "研究过程都在一张图上",
    "p1.p": "一个想法拆成问题和论断，再落到实验和任务，彼此在图上连起来。智能体并行领任务，结果作为节点写回图里。每个结果都要你验收才算数，所以一个人也管得过来好几个智能体。",
    "p1.v.idea": "想法", "p1.v.map": "研究地图", "p1.v.impl": "实现", "p1.v.q": "问题", "p1.v.claim": "论断",
    "p1.v.evidence": "证据", "p1.v.paper": "论文", "p1.v.exp": "实验", "p1.v.task1": "运行消融实验",
    "p1.v.task2": "重跑基线", "p1.v.task3": "绘制论文图表", "p1.v.review": "✓ 已由你验收",
    "p2.t": "代码、机器和 GPU，登记一次就够",
    "p2.p": "代码仓库、运行环境、存储、工作站和 GPU 服务器在项目里登记一次，智能体拿到项目上下文时就一并知道。资源图上能看到哪些机器在线、谁在用。",
    "p3.t": "多人协作同一个项目",
    "p3.p": "几个人带着各自的智能体同时做一个项目：任务有负责人，看板大家共用，进度在首页。总看板列出你在所有项目里待处理的事。谁能做什么，由账户、角色和项目授权决定。",
    "f.runs.t": "多个智能体会话并行",
    "f.runs.p": "Claude Code、Codex、Gemini CLI 等，各自在独立的工作树里跑。任务也可以直接交给已经开着的会话。",
    "f.res.t": "资源图",
    "f.res.p": "看哪些机器在线、谁在用。",
    "f.acc.t": "账户与角色",
    "f.acc.p": "组织角色、项目授权，个人凭据只有自己能用。",
    "tab.resources": "资源",
    "cap.resources": "资源：一台工作站、ARK 服务器和两台 GPU 服务器，标出哪些 GPU 在跑我们的任务、哪些被别人占着。示例数据。",
    "nav.about": "关于",
    "mock.aria": "ARK Studio 动画导览：研究地图生长、从 InfoHub 导入资料、智能体并行工作、审阅结果、GPU 任务运行。",
    "mock.home": "首页",
    "mock.research": "研究",
    "mock.map": "地图",
    "mock.execute": "执行",
    "mock.output": "产出",
    "mock.tasks": "任务",
    "mock.active": "进行中",
    "about.eyebrow": "关于",
    "about.by": "作者",
    "about.p": "ARK Studio 由 MasterYip 设计和开发，以 <span class=\"nowrap\">GNU AGPL-3.0</span> 开源。欢迎在 GitHub 上提 issue 和 PR。",
    "about.affil": "所属机构",
    "about.hit": "哈尔滨工业大学",
    "about.sii": "上海创智学院",
    "lic.commercial": "如需商业授权，请联系 <a href=\"mailto:raymon-yip@qq.com\">raymon-yip@qq.com</a>",
    "af.rp.aria": "RoboParty Lab 官方网站（在新标签页打开）",
    "af.rp.title": "RoboParty Lab",
    "af.hit.aria": "哈尔滨工业大学官方网站（在新标签页打开）",
    "af.hit.title": "哈尔滨工业大学",
    "af.sii.aria": "上海创智学院官方网站（在新标签页打开）",
    "af.sii.title": "上海创智学院",
    "about.rp": "RoboParty Lab",
    "close.title": "下载 ARK Studio，先从示例项目开始。",
    "mock.examples": "场景",
    "f.apps.t": "桌面与移动端",
    "f.apps.p": "Windows、macOS、Linux 和 Android，可以在本机用，也可以连服务器。",
    "mock.project": "PredActor",
    "mock.live": "4 个智能体运行中",
    "mock.t.q": "问题",
    "mock.t.c": "论断",
    "mock.t.e": "证据",
    "mock.t.p": "相关工作",
    "mock.t.x": "实验",
    "mock.t.k": "任务",
    "mock.st.queued": "排队",
    "mock.st.active": "进行中",
    "mock.st.review": "待审阅",
    "mock.st.done": "已完成",
    "mock.task1": "Run the 390 Q1 terminal cells",
    "mock.task2": "Run the Q4 WBG ablation",
    "mock.task3": "Build the paper figure suite v3",
    "nav.how": "工作方式", "nav.features": "功能", "nav.shots": "预览", "nav.download": "下载",
    "nav.selfhost": "自托管", "nav.docs": "文档", "theme.toggle": "切换浅色和深色主题",
    "hero.eyebrow": "Auto-Research Kit · 开源",
    "hero.title": "一人执舵，<br><span class=\"accent\">众智同行。</span>",
        "hero.download": "下载", "hero.github": "在 GitHub 上查看",
    "hero.note": "支持 Windows、macOS、Linux 和 Android，免费开源（<span class=\"nowrap\">GNU AGPL-3.0</span>）。", "hero.all": "所有安装包",
    "hero.works": "支持的智能体", "hero.http": "或任何 HTTP 客户端",
    "how.eyebrow": "工作方式", "how.title": "从提出问题到验收结果",
    "how.lead": "费时的活交给智能体，它们会把做过的事记下来；下一步做什么由你决定。",
    "how.s1.t": "记录", "how.s1.p": "问题、想法和论文记成节点，附上出处。",
    "how.s2.t": "计划", "how.s2.p": "动手之前，智能体先把计划写进任务节点。",
    "how.s3.t": "证据", "how.s3.p": "资料连到论断上，哪条论断还缺证据，图上能直接看到。",
    "how.s4.t": "执行", "how.s4.p": "智能体在会话里运行，每个会话有自己的权限、工作树和 GPU。",
    "how.s5.t": "审阅与验收", "how.s5.p": "结果、决策和智能体的提问都在首页等你，直接在那里处理。",
    "who.you": "你", "who.agent": "智能体",
    "how.note": "<strong>适合长时间运行的智能体。</strong>首页有两段现成的提示词，一段用来配置环境，一段用来组建研究团队。",
    "feat.eyebrow": "功能", "feat.title": "主要功能",
    "feat.lead": "图、看板和时间线用的是同一份数据。",
    "f.map.t": "研究地图", "f.map.p": "同一张图可以用力导向、Mind、节点图和时间节点图四种布局查看。",
    "f.topic.t": "专题", "f.topic.p": "给一条故事线或一个实验单独挑出一张子图。",
    "f.home.t": "消息看板", "f.home.p": "在首页直接做决策、验收、回复和回答智能体，按研究线分组。总看板把所有项目的放在一起。",
    "f.lines.t": "研究线", "f.lines.p": "把一个研究问题或一条工作主线的节点归在一起，还可以分子线。",
    "f.time.t": "时间节点图", "f.time.p": "节点按日期排开，每条研究线一条泳道。",
    "f.inbox.t": "Inbox", "f.inbox.p": "脚本和其他工具可以把条目推到 Inbox，助手会建议放进哪个项目、哪条研究线、交给哪个智能体。",
    "f.agent.t": "智能体 API", "f.agent.p": "智能体用限定权限的令牌读项目上下文、写回结果。",
    "f.setup.t": "项目配置", "f.setup.p": "代码仓库、运行环境和存储，每个项目登记一次。",
    "f.gpu.t": "GPU 队列", "f.gpu.p": "通过 SSH 找到可用的 GPU，按你设的上限分配。",
    "f.plug.t": "插件", "f.plug.p": "可以自己加视图，插件在沙箱里运行。",
    "f.srv.t": "自托管服务器", "f.srv.p": "一个 Go 程序，自带 SQLite，放在你自己的 HTTPS 后面。",
    "shots.eyebrow": "实时预览", "shots.title": "下面就是 ARK 的界面，直接在网页里运行",
    "shots.lead": "这些视图直接用 ARK 的地图渲染、布局代码和样式，数据是一个小示例项目，不连任何服务器。",
    "tab.home": "首页", "tab.map": "地图", "tab.mind": "Mind 布局", "tab.board": "任务",
    "cap.home": "ARK 里 PredActor 示例项目的首页：关键数字、给智能体的启动提示词，以及按研究线分组的消息看板，验收、决策、回复都在这里做。",
    "cap.map": "地图：用 ARK 的力导向布局画出整个论证。颜色代表节点类型，图标代表状态。",
    "cap.mind": "Mind 布局：同样的节点排成大纲，从故事线依次到问题、论断、实验和任务。",
    "cap.board": "执行 › 任务：PredActor 的任务按状态分列，负责人可以是人，也可以是智能体。",
    "dl.eyebrow": "下载", "dl.title": "获取 ARK Studio",
    "dl.lead": "桌面应用在你自己的电脑上运行 ARK，也能连接你的服务器。不用装 Python，不用注册账户，也不用先准备模型密钥。",
    "dl.detecting": "选择适合你系统的版本。", "dl.rec": "适合你的系统",
    "dl.win.req": "Windows 10 或 11，x64", "dl.win.setup": "安装程序", "dl.win.msi": "MSI（适合批量部署）", "dl.win.zip": "便携版",
    "dl.mac.req": "macOS 10.15 或更高版本", "dl.mac.arm": "Apple 芯片", "dl.mac.intel": "Intel 芯片",
    "dl.linux.req": "Ubuntu 22.04+、Debian 12+，x64", "dl.linux.deb": "Ubuntu / Debian", "dl.linux.appimage": "其他发行版",
    "dl.and.req": "Android 8 及以上，需要连接 ARK 服务器", "dl.and.app": "ARK Studio 应用",
    "dl.srv.t": "ark-server 服务端",
    "dl.notes": "发布说明", "dl.sums": "SHA256 校验和", "dl.all": "全部版本",
    "dl.unsigned": "安装包还没有代码签名，首次运行看这里",
    "sh.eyebrow": "自托管服务器", "sh.title": "一个程序，整个团队都能连",
    "sh.lead": "在工作站或 GPU 服务器上运行 <code>ark-server</code>，浏览器、桌面应用和 Android 应用都连它。",
    "sh.l1": "一个 Go 程序，不用装运行时", "sh.l2": "默认只监听本机；对外开放时必须登录",
    "sh.l3": "账户、组织角色和按项目授权", "sh.l4": "每个安装包都带示例配置和 systemd 用户服务",
    "sh.ops": "服务器运维指南", "sh.c1": "Linux，使用发布包", "sh.c2": "从源码构建（Go 1.27+）", "copy": "复制",
    "docs.eyebrow": "文档", "docs.title": "指南",
    "d.install.t": "安装", "d.install.p": "各系统的下载、首次运行和数据目录",
    "d.mode.t": "智能体工作方式", "d.mode.p": "计划、进展、审阅和决策节点",
    "d.ext.t": "外部智能体", "d.ext.p": "令牌、项目上下文和媒体",
    "d.prov.t": "智能体提供方", "d.prov.p": "Claude Code、Codex、Gemini CLI、DSH、OpenCode 与工作树",
    "d.desk.t": "桌面应用", "d.desk.p": "本机和服务器在同一个窗口里",
    "d.mob.t": "移动端与远程访问", "d.mob.p": "Android 应用、配对、HTTPS 和隧道",
    "d.gpu.t": "GPU 服务器", "d.gpu.p": "SSH 探测、队列和资源策略",
    "d.all.t": "全部文档", "d.all.p": "使用指南、运维和开发",
    "ft.releases": "版本发布", "ft.issues": "问题反馈", "ft.changelog": "更新日志", "ft.license": "GNU AGPL-3.0 许可证",
    "ft.note": "ARK Studio 以 <span class=\"nowrap\">GNU AGPL-3.0</span> 许可证开源。",
    // Download status lines (JS only).
    "os.windows": "检测到 Windows，已为你标出推荐的安装包。",
    "os.mac": "检测到 macOS，已为你标出推荐的安装包。",
    "os.linux": "检测到 Linux，已为你标出推荐的安装包。",
    "os.android": "检测到 Android，已为你标出推荐的安装包。",
    "os.ios": "暂无 iOS 应用。可在手机浏览器中打开你的 ARK 服务器，或选择下面的版本。",
    "btn.windows": "下载 Windows 版", "btn.mac": "下载 macOS 版", "btn.linux": "下载 Linux 版", "btn.android": "下载 Android 版",
    "copied": "已复制"
  };
  var EN_JS = {
    "os.windows": "Windows detected. The recommended build is highlighted.",
    "os.mac": "macOS detected. The recommended build is highlighted.",
    "os.linux": "Linux detected. The recommended build is highlighted.",
    "os.android": "Android detected. The recommended build is highlighted.",
    "os.ios": "There is no iOS app yet. Open your ARK server in the phone's browser, or pick a build below.",
    "btn.windows": "Download for Windows", "btn.mac": "Download for macOS", "btn.linux": "Download for Linux", "btn.android": "Download for Android",
    "copied": "Copied"
  };

  function lang() { return root.lang === "zh-CN" ? "zh" : "en"; }
  function t(key) { return lang() === "zh" ? (ZH[key] || EN_JS[key] || "") : (EN_JS[key] || ""); }

  // ---------------------------------------------------------------- language
  var english = new Map();
  var shown = "en";
  function applyLang(l) {
    root.lang = l === "zh" ? "zh-CN" : "en";
    // The page ships in English: only touch the text when the language changes.
    if (l !== shown) {
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        if (!english.has(el)) english.set(el, el.innerHTML);
        var html = l === "zh" && ZH[key] ? ZH[key] : english.get(el);
        if (el.innerHTML !== html) el.innerHTML = html;
      });
      shown = l;
    }
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split("|").forEach(function (pair) {
        var parts = pair.split(":");
        var store = "i18nEn" + parts[0].replace(/[^a-z]/gi, "");
        if (!el.dataset[store]) el.dataset[store] = el.getAttribute(parts[0]) || "";
        el.setAttribute(parts[0], l === "zh" && ZH[parts[1]] ? ZH[parts[1]] : el.dataset[store]);
      });
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l));
    });
    document.title = l === "zh" ? "ARK Studio · 和智能体一起做研究的工作台" : "ARK Studio · Research workbench for people and agents";
    renderOs();
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      try { localStorage.setItem("ark-site.lang", l); } catch (e) { /* storage unavailable */ }
      applyLang(l);
    });
  });

  // ------------------------------------------------------------------ theme
  var media = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function storedTheme() { try { return localStorage.getItem("ark-site.theme"); } catch (e) { return null; } }
  document.getElementById("theme-toggle").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    // Choosing the system's own theme returns to following the system.
    var system = media && media.matches ? "dark" : "light";
    try {
      if (next === system) localStorage.removeItem("ark-site.theme");
      else localStorage.setItem("ark-site.theme", next);
    } catch (e) { /* storage unavailable */ }
  });
  if (media && media.addEventListener) {
    media.addEventListener("change", function (e) {
      if (!storedTheme()) root.setAttribute("data-theme", e.matches ? "dark" : "light");
    });
  }

  // ------------------------------------------------------- screenshot tabs
  var tabs = document.querySelectorAll("[role=tab][data-shot]");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var id = tab.getAttribute("data-shot");
      tabs.forEach(function (b) { b.setAttribute("aria-selected", String(b === tab)); });
      document.querySelectorAll(".shot[data-shot]").forEach(function (p) {
        var on = p.getAttribute("data-shot") === id;
        p.classList.toggle("on", on);
        p.hidden = !on;
        if (on) document.dispatchEvent(new CustomEvent("ark-live-shown", { detail: p }));
      });
    });
  });

  // ------------------------------------------------------------------ copy
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var pre = document.getElementById(b.getAttribute("data-copy"));
      var text = Array.prototype.filter.call(pre.textContent.split("\n"), function (line) { return line.trim().charAt(0) !== "#"; })
        .map(function (line) { return line.replace(/\s+#.*$/, ""); }).join("\n");
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () {
        var old = b.textContent; b.textContent = t("copied");
        setTimeout(function () { b.textContent = old; }, 1400);
      });
    });
  });

  // ------------------------------------------------------- OS detection
  function detectOs() {
    var ua = navigator.userAgent || "";
    var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    if (/android/i.test(ua)) return "android";
    if (/iphone|ipad|ipod/i.test(ua) || (/mac/i.test(platform) && navigator.maxTouchPoints > 1)) return "ios";
    if (/win/i.test(platform) || /windows/i.test(ua)) return "windows";
    if (/mac/i.test(platform) || /mac os x/i.test(ua)) return "mac";
    if (/linux|x11|cros/i.test(platform + " " + ua)) return "linux";
    return "";
  }
  var os = detectOs();
  var macArch = "arm";
  var MAIN = { windows: "win-setup", mac: "mac-arm", linux: "linux-deb", android: "android" };

  function renderOs() {
    var line = document.getElementById("os-line");
    if (os && line) line.textContent = t("os." + os);
    var label = document.getElementById("hero-download-label");
    var hero = document.getElementById("hero-download");
    if (MAIN[os] && label && hero) {
      label.textContent = t("btn." + os);
      var key = os === "mac" && macArch === "intel" ? "mac-intel" : MAIN[os];
      var link = document.querySelector('a[data-asset="' + key + '"]');
      hero.href = link && link.dataset.resolved ? link.href : "#download";
    }
  }
  if (os) {
    var card = document.querySelector('.dl[data-os="' + os + '"]');
    if (card) card.classList.add("recommended");
  }
  // Chromium on macOS can report the CPU architecture.
  if (os === "mac" && navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(["architecture"]).then(function (v) {
      if (v.architecture === "x86") {
        macArch = "intel";
        var arm = document.querySelector('a[data-asset="mac-arm"]'), intel = document.querySelector('a[data-asset="mac-intel"]');
        if (arm && intel) { arm.classList.remove("main"); intel.classList.add("main"); intel.parentNode.parentNode.prepend(intel.parentNode); }
        renderOs();
      }
    }).catch(function () { /* keep the default */ });
  }

  // ------------------------------------------------- release asset links
  // Asset names carry the version, so the links are resolved from the latest
  // release. Without the API (offline, rate limit) they stay on the release page.
  var PATTERNS = {
    "win-setup": /_x64-setup\.exe$/i,
    "win-msi": /_x64_[a-z-]+\.msi$/i,
    "win-portable": /_x64-portable\.zip$/i,
    "mac-arm": /^ARK[ .]Studio_.*_aarch64\.dmg$/i,
    "mac-intel": /^ARK[ .]Studio_.*_x64\.dmg$/i,
    "linux-deb": /^ARK[ .]Studio_.*_amd64\.deb$/i,
    "linux-appimage": /_amd64\.AppImage$/i,
    "android": /-android\.apk$/i,
    "srv-linux-amd64": /^ark-server-.*-linux-amd64\.tar\.gz$/i,
    "srv-linux-arm64": /^ark-server-.*-linux-arm64\.tar\.gz$/i,
    "srv-deb-amd64": /^ark-server_.*_amd64\.deb$/i,
    "srv-deb-arm64": /^ark-server_.*_arm64\.deb$/i,
    "srv-darwin-arm64": /^ark-server-.*-darwin-arm64\.tar\.gz$/i,
    "srv-darwin-amd64": /^ark-server-.*-darwin-amd64\.tar\.gz$/i,
    "srv-windows-amd64": /^ark-server-.*-windows-amd64\.zip$/i,
    "sums": /^SHA256SUMS\.txt$/i
  };
  function size(bytes) {
    if (!bytes) return "";
    return bytes >= 1048576 ? (bytes / 1048576).toFixed(bytes >= 104857600 ? 0 : 1) + " MB" : Math.max(1, Math.round(bytes / 1024)) + " KB";
  }
  function apply(release) {
    if (!release || !Array.isArray(release.assets)) return;
    var ver = document.getElementById("release-version");
    if (ver && release.tag_name) { ver.textContent = release.tag_name; ver.hidden = false; }
    Object.keys(PATTERNS).forEach(function (key) {
      var asset = release.assets.find(function (a) { return PATTERNS[key].test(a.name); });
      document.querySelectorAll('a[data-asset="' + key + '"]').forEach(function (link) {
        if (!asset) return;
        link.href = asset.browser_download_url;
        link.dataset.resolved = "1";
        link.title = asset.name;
        var meta = link.querySelector(".label + .meta");
        if (meta) meta.textContent = size(asset.size);
      });
    });
    renderOs();
  }
  var CACHE = "ark-site.release";
  function cached() {
    try {
      var c = JSON.parse(sessionStorage.getItem(CACHE) || "null");
      return c && Date.now() - c.at < 3600e3 ? c.release : null;
    } catch (e) { return null; }
  }
  var hit = cached();
  if (hit) apply(hit);
  else if (window.fetch) {
    fetch(API, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !data.assets) return;
        var slim = { tag_name: data.tag_name, assets: data.assets.map(function (a) {
          return { name: a.name, size: a.size, browser_download_url: a.browser_download_url };
        }) };
        try { sessionStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), release: slim })); } catch (e) { /* storage unavailable */ }
        apply(slim);
      })
      .catch(function () { /* links stay on the release page */ });
  }

  applyLang(lang());
})();
