// ARK Studio product site: shared top nav, language, theme, screenshot tabs and release downloads.
(function () {
  "use strict";
  var REPO = "MasterYip/ARK-Studio";
  var API = "https://api.github.com/repos/" + REPO + "/releases/latest";
  var root = document.documentElement;

  var ZH = {
    "nav.why": "简介",
    "nav.lines": "研究线",
    "tour.eyebrow": "动画导览", "tour.title": "五个场景看懂 ARK Studio",
    "tour.lead": "研究地图逐步生长，资料从 InfoHub 导入，智能体并行工作，结果等待你审阅，GPU 任务持续运行。可在下方切换场景，也可让它自动播放。",
    "lines.eyebrow": "路线图与研究线", "lines.title": "每条研究线，汇入可演进的路线图",
    "lines.lead": "地图默认打开全视口零滚动路线图：支持项目级与按专题/研究线切换范围、分支泳道复用、14 天停滞红虚线暂停标、一键更新路线图，以及网页和手机同步的 Current vs Proposed Diff 原子采纳。",
    "lines.note": "悬停或点击任意节点可追踪跨线血缘；切换建议 Diff (+1 / −1) 并点击「采纳」可体验审批流程。路线图提案始终受 <code>roadmap_proposal_human_only</code> 规则保护（必须由你点「采纳」）。",
    "lines.bar": "研究 › 专题 · 时间节点图",
    "lines.aria": "《流浪地球 FPS》示例的交互式时间节点图：在左侧选择研究线可仅显示其节点，横向拖动可沿时间轴浏览。",
    "lines.cap": "时间节点图按日期排列节点，每条研究线占据一条泳道。存在关联的节点始终位于其来源节点右侧，各研究线的交汇之处因此清晰可见。示例为一个日常游戏开发项目《流浪地球 FPS》：玩法、美术与发行三条研究线。",
    "lines.p1.t": "以标签划分研究线", "lines.p1.p": "带有 <code>branch:m3-art</code> 标签的节点归入「美术」这条研究线，<code>branch:release/trailer</code> 表示 release 下的「预告片」子线。智能体由某一节点派生新工作时，会沿用其研究线标签。",
    "lines.p2.t": "专题浏览器中的研究线", "lines.p2.p": "专题浏览器以树形结构列出全部研究线，并显示其状态与最近活动时间。单击可打开一条研究线，按住 Ctrl 单击可将多条研究线合并查看。",
    "lines.p3.t": "待处理事项按研究线分组", "lines.p3.p": "首页、审阅页与总看板中的决策、验收及智能体提问均按研究线分组，并支持按研究线筛选。",
    "lines.f1": "《流浪地球 FPS》的首页：待验收、待审批与待决策卡片以瀑布流呈现，可按研究线筛选，并直接在卡片上处理。",
    "lines.f2": "专题页：左侧为研究线树（打磨、玩法、美术及其子线），右侧为「美术」研究线的节点图。",
    "lines.p4.t": "将研究线固定为专题", "lines.p4.p": "研究线固定为专题后，将拥有独立的专题页，提供图、文档与时间线三种视图。专题持续跟随标签，新增的同标签节点会自动纳入。",
    "hero.motto": "一人执舵，众智同行",
    "hero.lead": "让 Claude Code、Codex、Gemini 等智能体并行写代码、跑实验、调度 GPU；计划、证据与待决事项实时推到电脑和手机，离席也能几秒审批、批注与指挥。",
    "hero3d.aria": "ARK Studio 跨端三维交互演示：左侧电脑展示《流浪地球 FPS》项目简单版首页，右侧手机依次演示刷首页瀑布流、点开卡片看视频一键验收、消息中心查看并回复评论，以及离席给智能体会话发消息，电脑、网页和手机同步。",
    "hero3d.phasesAria": "工作流演示阶段",
    "hero3d.p0": "刷首页瀑布流",
    "hero3d.p1": "点开看视频验收",
    "hero3d.p2": "查看并回复评论",
    "hero3d.p3": "离席给会话发消息",
    "hero3d.hint": "点击电脑或手机即可正面查看 · 点击其他位置恢复全景",
    "p1.t": "研究的每一步，都在图上",
    "p1.p": "一个研究想法被逐步分解为问题与论断，再落实为实验与任务，各环节在图中相互关联。多个智能体并行承担任务，并将结果作为节点写回图中。每项结果须经你验收才会计入，因此一位研究者即可统筹多个智能体的工作。",
    "p1.v.aria": "ARK Studio 专题思维导图与路线图：支持在因果图谱、返工追踪与可交互演进路线图（分支泳道、14 天停滞标、合入与 Diff 采纳）三个切片间无缝切换。",
    "p2.t": "代码、机器与 GPU，统一纳入项目上下文",
    "p2.p": "代码仓库、运行环境、存储、工作站与 GPU 服务器只需在项目中登记一次。桌面端可零命令自动接入远程电脑并授权多个项目目录供智能体访问；首页监控面板与资源图实时展示各台机器与 GPU 的在线状态及使用情况。",
    "p2.v.aria": "ARK Studio 资源拓扑图：工作站、笔记本与已配对手机接入共享项目中心，向右串联 Git 代码仓库、素材存储与多台 GPU 服务器，实时展示成员归属与显存负载。",
    "p3.t": "一个项目，一整个团队",
    "p3.p": "多位成员带着各自的智能体，在同一个项目里并行推进：每个智能体认领任务，把进展与成果写回同一张研究图；每项产出都要经你验收才算数。账户、角色与项目授权决定每位成员能做什么。",
    "p3.v.aria": "三个智能体在同一个项目中并行推进不同任务：进度与日志实时更新，产出写回共享的研究地图，完成后进入你的验收队列。",
    "f.runs.t": "并行智能体会话",
    "f.runs.p": "支持 Claude Code、Codex、Gemini CLI、Cursor、DSH 与 OpenCode 等独立工作树隔离运行，实时显示 tok/s 吞吐并支持会话中途插话。",
    "f.res.t": "2D 紧凑网格资源地图",
    "f.res.p": "紧凑 2D 网格布局（折叠高度 −75% / 展开 −89.3%），支持 180ms 平滑折叠展开与网格/分层切换。",
    "f.acc.t": "账户与角色",
    "f.acc.p": "组织角色、项目授权，个人凭据仅限本人使用。",
    "f.roadmap.t": "路线图与 Diff 采纳",
    "f.roadmap.p": "按研究线筛选路线图、14 天停滞红虚线标、一键更新，网页和手机同步采纳 Diff。",
    "f.tunnel.t": "Tunnel 与跨设备 Git",
    "f.tunnel.p": "SSH 等效出站 WSS 设备接入、会话软亲和、「我的设备」清理与跨设备 Unified/Split Diff。",
    "f.auto.t": "自动审批、RSI 与公开分享",
    "f.auto.p": "off/shadow/auto 三档、7 条不可绕过的安全规则、60s 撤回、自动研究（Auto-Research / RRSI：b_t / prune_set / Critic）与单节点只读分享链接。",
    "hero.harnesses": "9 大 Harness · 30 个 MCP 工具",
    "hl.eyebrow": "v2.5.2 主要更新",
    "hl.title": "路线图演进、Tunnel 组网与可控自动审批",
    "hl.lead": "汇总 v2.4.2–v2.5.2 主要更新与 T-1070 2D 紧凑网格资源地图：把你的电脑、GPU、路线图和智能体放进同一个工作台。",
    "hl.m1": "资源地图高度（折叠 / 展开）",
    "hl.m2": "Android 冷恢复提速（12.27s → 0.77s）",
    "hl.m3": "统一 Harness 与 MCP 工具数",
    "hl.m4": "不可绕过的安全规则（6 核心 + 路线图）",
    "hl.m5": "2D 网格零重叠设备布局规模",
    "hl.c1.tag": "路线图",
    "hl.c1.t": "项目与作用域路线图 + Diff 审批",
    "hl.c1.p": "分支泳道复用、14 天停滞红虚线暂停标、全视口零滚动地图、一键更新路线图，以及 Web 与 Android 同步的 Current vs Proposed Diff 原子采纳。",
    "hl.c1.l": "查看路线图演示 →",
    "hl.c2.tag": "Tunnel 与 Git",
    "hl.c2.t": "Tunnel 设备组网与跨设备 Git 图谱",
    "hl.c2.p": "将 Windows、macOS、Linux 个人电脑接入为 SSH 等效设备，支持会话软亲和、「我的设备」统一管理及多设备同仓 Unified/Split Diff。",
    "hl.c2.l": "查看 Tunnel 与 Git →",
    "hl.c3.tag": "自动审批与插件",
    "hl.c3.t": "自动审批规则、插件生态与自动研究",
    "hl.c3.p": "off/shadow/auto 三档与 60s 撤回、12 栏可拖拽主页、便签看板活文档插件、自动研究（Auto-Research）、单节点分享链接与 Android 平板 50/50 分栏。",
    "hl.c3.l": "查看自动审批与插件 →",
    "hl.c3.rl": "7 条不可绕过的安全规则拦截高风险写入",
    "hl.grid.tag": "资源地图 2D 网格",
    "hl.grid.t": "35+ 算力节点一屏看清",
    "hl.grid.p": "全新紧凑 2D 网格取代超长纵向分层栈，搭配 180ms 平滑折叠展开动画，无需反复缩放与无尽滚动即可全局掌握算力状态。",
    "hl.grid.s1": "折叠态高度",
    "hl.grid.s2": "展开态高度",
    "hl.grid.s3": "默认可视放大",
    "hl.grid.btn": "打开实时预览与网格切换 →",
    "rm.bar": "地图 › 路线图 · 真实 layoutRoadmap() 引擎 · 轨道复用 · 14 天停滞标 · Diff 审批",
    "rm.m.cur": "当前基线",
    "rm.m.diff": "建议 Diff",
    "rm.m.acc": "已采纳",
    "rm.btn.update": "↻ 更新路线图",
    "rm.l1.sub": "主干工作线",
    "rm.l2.sub": "分支泳道复用",
    "rm.l3.sub": "派生切片视图",
    "rm.stall": "|| 停滞 14 天",
    "rm.diff.t": "Current vs Proposed Diff 预览",
    "rm.btn.accept": "采纳建议 Diff",
    "rm.diff.guard": "人工专用规则：路线图提案必须由你点「采纳」",
    "rm.meta.budget": "linear → sqrt 软上限",
    "rm.meta.hubs": "枢纽强对比 4–34 px",
    "tn.eyebrow": "Tunnel 组网 · v2.5.0–v2.5.2",
    "tn.title": "把你的电脑直接接入智能体团队",
    "tn.lead": "通过主动出站 WSS 将 Windows、macOS、Linux 电脑接入为 SSH 等效远程设备，无需公网端口。支持会话软亲和、「我的设备」统一纳管，并在同一卡片中切换多设备 Git 图谱与 Diff。",
    "tn.bar": "设置 › 个人 › 我的设备  &  跨设备 Git 图谱",
    "tn.diff.u": "Unified",
    "tn.diff.s": "Split",
    "tn.dev.h": "外部 Tunnel 设备",
    "tn.dev.sub": "2 台在线 · SSH 等效",
    "tn.forget": "遗忘",
    "tn.aff.l": "会话软亲和：",
    "tn.aff.tip": "悬浮说明清晰区分「标准服务器会话」与「远程电脑会话」权限。",
    "tn.git.h": "统一跨设备 Git 图谱",
    "au.eyebrow": "自动审批、插件与自动研究",
    "au.title": "低风险自动处理，关键决定留给你",
    "au.lead": "7 条不可绕过的安全规则保护低风险自动审批；同时支持自动研究（Auto-Research）、可拖拽主页、便签活文档插件和只读分享链接。",
    "au.bar": "个人助手 · 自动审批与 12 栏自定义主页",
    "au.rl.h": "不可绕过的 7 条安全规则",
    "au.rl.badge": "跨阶段隔离",
    "au.r1": "P0 最高优先级事项永不自动审批",
    "au.r2": "尊重 needs:human / auto-approve:never 标签",
    "au.r3": "拦截生产部署、systemctl、删库、force-push、权限与付费",
    "au.r4": "开放决策缺少明确推荐选项时永不自动拍板",
    "au.r5": "声明核验未通过或存在未解决批注时强制拦截",
    "au.r6": "防自审批循环与连续自动审批次数熔断上限",
    "au.r7": "路线图修改提案必须在「地图 › 路线图」由真人确认",
    "au.cd.t": "60s 冷静期 · 随时可撤回",
    "au.cd.p": "已执行事项仍保留在「待处理」未读并支持一键撤回，配套「弃用（Dismiss）」决策与「减少类似推送」双向偏好学习。",
    "au.hm.h": "12 栏自定义主页与活文档插件",
    "au.hm.hint": "点击磁贴预览显隐",
    "au.b1": "待处理信息流",
    "au.b2": "Token 曲线",
    "au.b3": "便签活文档看板",
    "au.b4": "GPU 与设备",
    "au.b5": "第三方插件控件 (contributes.homeWidgets)",
    "au.sn1.t": "消融实验实时总榜",
    "au.sn1.p": "gpu-01 自动刷新基准快照（val loss 0.284）。",
    "au.sn2.t": "v2.5.2 发版检查单",
    "au.sn2.p": "G0–G4 门禁全绿 · 只读分享链接已就绪。",
    "au.chip1": "Auto-Research / RSI（b_t、prune_set、Critic）",
    "au.chip2": "统一 Queue + external_watch 回调唤醒",
    "au.chip3": "Android：恢复提速 15.9× · 平板 50/50 分栏",
    "au.shot.plugins": "统一官方插件列表（T-1063）：Git Graph 与默认关闭的「便签看板」插件，以及沙箱用户插件。",
    "au.shot.curve": "跨端账号同步的 Token 曲线设置（T-1059 / T-1065）：EMA 平滑、线性/平方根/对数纵轴与默认时间窗口。",
    "au.shot.android": "Android 跨阶段规则隔离保护（T-1060）：高风险方案审批清晰提示需人工确认。",
    "rg.bar": "T-1070 · 全新 2D 紧凑网格资源地图（43 台设备：35 算力 + 7 客户端 + 1 中心）",
    "rg.col": "折叠态 (4×9)",
    "rg.exp": "展开态 (12×3)",
    "d.roadmap.t": "路线图与 Diff 采纳",
    "d.roadmap.p": "作用域路线图、14 天停滞标、一键更新与原子 Diff",
    "d.tunnel.t": "Tunnel 设备组网（CLI 与 MCP）",
    "d.tunnel.p": "ark-server device 命令、我的设备、亲和与跨设备 Diff",
    "d.auto.t": "安全规则、自定义主页与插件",
    "d.auto.p": "7 条自动审批规则、homeWidgets 与 9 处右键菜单扩展",
    "tab.resources": "资源",
    "cap.resources": "真实 ARK 执行 › 资源视图：展示 workstation-1、ark-server、gpu-01（4× RTX 4090）与 gpu-02（2× A100 80GB）的实时显存占用、温度、功耗与 SSH 连接。",
    "nav.about": "关于",
    "nav.product": "产品详解", "nav.home": "首页",
    "more.eyebrow": "深入了解", "more.title": "想看更多细节？",
    "more.lines.t": "路线图与研究线", "more.lines.p": "分支泳道、停滞红虚线与 Diff 采纳",
    "more.tunnel.t": "Tunnel 与 Git 图谱", "more.tunnel.p": "个人电脑组网、软亲和与跨设备 Diff",
    "more.auto.t": "自动审批与插件", "more.auto.p": "7 条安全规则、12 栏主页、便签与自动研究",
    "more.shots.t": "真实界面预览", "more.shots.p": "在浏览器中直接体验真实 UI",
    "more.sh.t": "团队自托管", "more.sh.p": "一个二进制，一条命令部署",
    "more.docs.t": "使用手册", "more.docs.p": "部署指南、device CLI、安全规则与 API 示例",
    "prod.back": "← 返回首页", "prod.title": "产品详解",
    "prod.lead": "面向研究者与智能体的研究工作台——智能体干活，每条结果都能追溯来源。",
    "pos.eyebrow": "产品定位", "pos.title": "为什么需要研究工作台，而不只是 CLI 或工单工具",
    "pos.lead": "一名研究者或小团队 + 多类编码智能体 + 一张可追溯图谱 + 自有算力与设备。",
    "pos.p1.t": "多智能体并行不冲突", "pos.p1.p": "独立 Git Worktree 隔离、统一上下文驱动（9 类驱动 / 30 个 MCP 工具）与会话实时监控，避免互改覆盖。",
    "pos.p2.t": "过程可追溯、结论有来源", "pos.p2.p": "问题、论断、证据、实验与任务在同一张图中关联留痕，先审批方案、再验收结果才生效。",
    "pos.p3.t": "打通设备与算力孤岛", "pos.p3.p": "主动出站 Tunnel/Worker 穿透 NAT，搭配 SSH GPU 探针与统一队列，告别人工抢卡。",
    "pos.p4.t": "电脑、网页和手机同步审阅", "pos.p4.p": "首页卡片流、决策卡与路线图 Diff 在桌面端、Web/PWA 与 Android 原生同步流转。",
    "cmp.h0": "对比维度", "cmp.h2": "AI 编程工具 / IDE 插件", "cmp.h3": "项目管理工具（Linear / Jira）", "cmp.h4": "实验与算力平台（Slurm / W&B）",
    "cmp.r1.c0": "<strong>问题到结论的完整记录</strong>", "cmp.r1.c1": "<strong>统一研究图谱</strong>：问题、证据、实验、决策与任务互相关联，每条结论都能追溯来源", "cmp.r1.c2": "对话和本地文件分散，事后难还原依据", "cmp.r1.c3": "平面工单与看板，难表达研究推理", "cmp.r1.c4": "只记作业和指标，缺少背景和决策",
    "cmp.r2.c0": "<strong>项目进展与 Roadmap</strong>", "cmp.r2.c1": "<strong>自动按研究线和日期整理</strong>：路线图、时间节点图与图谱一键切换", "cmp.r2.c2": "没有全局进展视图", "cmp.r2.c3": "靠人工维护看板和排期", "cmp.r2.c4": "只看单次运行曲线，没有项目主线",
    "cmp.r3.c0": "<strong>多智能体与 Harness</strong>", "cmp.r3.c1": "<strong>支持 9 大 Harness</strong>（Claude Code、Codex、Gemini 等）· <strong>30 个 MCP 工具</strong> · Git Worktree 并行隔离", "cmp.r3.c2": "通常一次只盯 1 个工具、1 个会话", "cmp.r3.c3": "只能外接零散 Webhook 通知", "cmp.r3.c4": "不管理智能体会话",
    "cmp.r4.c0": "<strong>审阅、审批与安全把关</strong>", "cmp.r4.c1": "<strong>先审批方案、再验收结果</strong>；低风险自动审批受 <strong>7 条安全规则</strong> 保护，支持 60s 撤回", "cmp.r4.c2": "靠终端逐条确认，易打断也易误点", "cmp.r4.c3": "人工流转状态，没有针对智能体的限制", "cmp.r4.c4": "只有作业成败告警",
    "cmp.r5.c0": "<strong>Tunnel 远程电脑与 GPU 队列</strong>", "cmp.r5.c1": "<strong>接入 Tunnel 个人电脑与 SSH GPU</strong>，排队提交训练任务，完成后自动唤醒并继续原会话", "cmp.r5.c2": "局限于本机或手动 SSH", "cmp.r5.c3": "不感知电脑和 GPU 资源", "cmp.r5.c4": "专注集群作业，与写代码和审阅脱节",
    "cmp.r6.c0": "<strong>RRSI 自动研究</strong>", "cmp.r6.c1": "<strong>内置 Auto-Research</strong>：改方案、跑评测、变好保留、变差放弃，触及预算或目标自动停下问你", "cmp.r6.c2": "需要人盯着反复发提示", "cmp.r6.c3": "不支持", "cmp.r6.c4": "偏传统超参扫描，不理解代码与方案",
    "cmp.r7.c0": "<strong>Desktop / Web / Android</strong>", "cmp.r7.c1": "<strong>三端实时同步</strong>：出门在外也能用手机审批、批注、看日志和指挥智能体", "cmp.r7.c2": "基本离不开电脑终端", "cmp.r7.c3": "移动应用偏查看工单", "cmp.r7.c4": "移动端体验较弱",
    "cmp.r8.c0": "<strong>活文档、API 与插件</strong>", "cmp.r8.c1": "<strong>持续更新的报告与便签看板</strong>，支持单节点只读分享、HTTP API、Webhook 与插件扩展", "cmp.r8.c2": "靠手工整理和导出", "cmp.r8.c3": "文档与任务分离，偏云端集成", "cmp.r8.c4": "偏图表仪表盘，不适合写完整研究文档",
    "cmp.r9.c0": "<strong>私有部署与开源掌控</strong>", "cmp.r9.c1": "<strong>数据留在自己服务器</strong>（SQLite 本地存储），<strong>AGPL-3.0</strong> 免费开源，部署备份简单", "cmp.r9.c2": "依赖厂商云服务或散落本机日志", "cmp.r9.c3": "以云端 SaaS 为主", "cmp.r9.c4": "集群运维门槛高，或依赖云端 SaaS",
    "arch.eyebrow": "双模式与安全", "arch.title": "上手精简，深入完整",
    "arch.lead": "简单模式与完整模式共享同一本地优先数据库与项目，随时一键切换，无需迁移数据。",
    "arch.m1.t": "简单模式", "arch.m1.s": "移动端默认",
    "arch.m1.p": "精简三栏——<strong>首页 · 地图 · 会话</strong>，专注看进展、做决策与轻量化推进。",
    "arch.m1.l1": "阅读流 / 热榜 / 瀑布流，卡片内直接验收与弃用",
    "arch.m1.l2": "Android 8+ 单 APK（简单 / 完整 / Web 三模式）与平板 50/50 分栏",
    "arch.m2.t": "完整模式", "arch.m2.s": ">980px 工作台",
    "arch.m2.p": "完整 7 工作区与 VS Code 式可拖拽多面板工作台，覆盖编码、调试、监控与扩展。",
    "arch.m2.l1": "12 栏可自定义项目首页与跨项目总看板",
    "arch.m2.l2": "编辑器、终端、Git 图谱、资源拓扑与跨端同步 Token 曲线",
    "arch.clients": "已发布 (v2.5.2)：Web/PWA · 桌面端（Win/macOS/Linux，未代码签名）· Android APK · 无头 Go 服务端 &nbsp;|&nbsp; iOS SwiftUI：Phase-1 审计/适配中。",
    "arch.sec.sum": "默认安全：三轴授权模型与不可绕过的 7 条安全规则",
    "arch.sec.p": "默认仅绑定 <code>127.0.0.1</code>，无认证拒绝公网监听。GPU 探测、用户插件、自动审批、自动研究（Auto-Research）、Cloudflare Tunnel 与可选官方插件全部<strong>默认关闭</strong>。每个请求须同时通过 <strong>凭证上限 × 项目 6 项能力 × GPU 作用域</strong>；启用自动审批（<code>off/shadow/auto</code>，60 秒冷静期）时，以下 <strong>7 条 Go 硬规则</strong>始终强制转人工：",
    "arch.r1": "P0 最高优先级事项永不自动审批",
    "arch.r2": "尊重 needs:human / auto-approve:never 标签",
    "arch.r3": "拦截生产部署、systemctl、删库、force-push、权限与付费",
    "arch.r4": "开放决策缺少明确推荐项时永不自动拍板",
    "arch.r5": "声明核验未通过或有未解决人工批注时拦截",
    "arch.r6": "防自审批循环与连续自动审批次数熔断上限",
    "arch.r7": "路线图提案必须在「地图 › 路线图」由真人采纳",
    "arch.sec.more": "阅读完整安全与权限模型 →",
    "vd.1.t": "工作台与视图体验", "vd.1.p": "简单/完整双模式、12 栏自定义首页与总看板、Style Design 主题、同步 Token 曲线与全局查找替换。",
    "vd.2.t": "任务图谱与路线图", "vd.2.p": "Schema v12（21 类节点 × 17 种关系）、Force/Mind/路线图投影、14 天停滞标、双阶段审阅与弃用决策。",
    "vd.3.t": "智能体与工作树", "vd.3.p": "7 大原生工具（9 类驱动）、12 个内置 ACP 引擎、30 个 MCP 工具、Git Worktree 隔离、中途插话与跨重启 relay。",
    "vd.4.t": "设备、Tunnel 与算力", "vd.4.p": "桌面零命令接入、出站 WSS Worker、「我的设备」、软亲和、SSH GPU 队列与统一队列完工唤醒。",
    "vd.5.t": "活文档与对外分享", "vd.5.p": "四空间分离、Markdown（KaTeX/Mermaid/<code>[[UID]]</code>）、沙箱 HTML/PDF 预览、导出包与单节点只读分享链接。",
    "vd.6.t": "扩展与开放 API", "vd.6.p": "沙箱 Manifest v2 插件（<code>homeWidgets</code> 与 9 处菜单）、Git Graph、便签看板、HTTP API v1、签名 Webhook 与定时任务。",
    "vd.more": "查看手册 →",
    "j.eyebrow": "怎么用", "j.title": "真实团队如何运行 ARK Studio", "j.lead": "四种常见用法，从提问到验收都在一处。",
    "j.1.t": "个人做实验", "j.1.p": "关联假设与任务 → 智能体向队列提交 GPU 作业 → 完工自动唤醒原会话 → 手机审阅报告并生成分享链接。",
    "j.2.t": "Tunnel 远程开发与 Git Diff", "j.2.p": "桌面端或 <code>ark-worker</code> 接入工作站 → 会话软亲和绑定设备 → 在 Git Graph 跨设备统一审查提交与 Diff。",
    "j.3.t": "多智能体并行与隔离", "j.3.p": "为 Claude Code、Codex 与 Gemini CLI 分配独立 Worktree → 监控吞吐并中途插话 → 审阅组验收或回滚节点历史。",
    "j.4.t": "导师 / 主管移动端审阅", "j.4.p": "扫码配对 Android APK（可选只读/读写）→ 快速处理决策卡（决策/弃用）与 14 天停滞支线 → 碎片时间采纳路线图 Diff。",
    "mock.aria": "ARK Studio 动画导览：研究地图生长、从 InfoHub 导入资料、智能体并行工作、审阅结果、GPU 任务运行。",
    "mock.home": "首页",
    "mock.research": "研究",
    "mock.map": "地图",
    "mock.execute": "执行",
    "mock.output": "产出",
    "mock.tasks": "任务",
    "mock.active": "进行中",
    "about.eyebrow": "关于",
    "about.by": "开发者",
    "about.p": "ARK Studio 由 MasterYip 设计与开发，以 <span class=\"nowrap\">GNU AGPL-3.0</span> 许可证开源。欢迎在 GitHub 提交 Issue 与 Pull Request。",
    "about.affil": "所属机构",
    "about.hit": "哈尔滨工业大学",
    "about.sii": "上海创智学院",
    "lic.commercial": "商业授权请联系 <a href=\"mailto:raymon-yip@qq.com\">raymon-yip@qq.com</a>",
    "af.rp.aria": "RoboParty Lab 官方网站（在新标签页打开）",
    "af.rp.title": "RoboParty Lab",
    "af.hit.aria": "哈尔滨工业大学官方网站（在新标签页打开）",
    "af.hit.title": "哈尔滨工业大学",
    "af.sii.aria": "上海创智学院官方网站（在新标签页打开）",
    "af.sii.title": "上海创智学院",
    "about.rp": "RoboParty Lab",
    "close.title": "下一个发现，从这里开始。",
    "mock.examples": "场景",
    "f.apps.t": "桌面与 Android（提速 15.9×）",
    "f.apps.p": "Windows、macOS、Linux 与 Android；冷恢复提速 15.9×、平板 ≥720dp 按需 50/50 分栏、底部 + 快派抽屉与沙箱 HTML/PDF 预览。",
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
    "hero.title": "自动研究无缝运行，<span class=\"accent\">审批决策直达掌心</span>",
    "hero.download": "下载", "hero.github": "在 GitHub 上查看",
    "hero.note": "支持 Windows、macOS、Linux 与 Android，以 <span class=\"nowrap\">GNU AGPL-3.0</span> 许可证免费开源。", "hero.all": "全部安装包",
    "hero.works": "支持的智能体", "hero.http": "以及任意 HTTP 客户端",
    "how.eyebrow": "工作方式", "how.title": "从提问到验收，都在一处",
    "how.lead": "智能体承担具体执行，并完整记录工作过程；研究方向由你把握。",
    "how.s1.t": "记录", "how.s1.p": "问题、想法与论文以节点形式记录，并附带来源。",
    "how.s2.t": "计划", "how.s2.p": "智能体在开始执行前，先将计划写入任务节点。",
    "how.s3.t": "证据", "how.s3.p": "资料与论断相互关联，尚缺证据支撑的论断在图中清晰可辨。",
    "how.s4.t": "执行", "how.s4.p": "智能体在会话中运行，每个会话具有独立的权限、工作树与 GPU 资源。",
    "how.s5.t": "审阅与验收", "how.s5.p": "结果、决策与智能体提问汇集于首页，由你逐项处理。",
    "who.you": "你", "who.agent": "智能体",
    "how.note": "<strong>面向长时间运行的智能体。</strong>首页提供两段启动提示词：一段用于配置环境，另一段用于组建研究团队。",
    "feat.eyebrow": "六大功能", "feat.title": "六大功能，一个工作台",
    "feat.lead": "每项能力直连站内双语用户手册，无营销堆砌、无隐性 SaaS 依赖。",
    "f.map.t": "研究地图", "f.map.p": "同一张图提供力导向、Mind、节点图与时间节点图四种布局。",
    "f.topic.t": "专题", "f.topic.p": "为一条故事线或一项实验整理的子图。",
    "f.home.t": "自定义主页与总看板", "f.home.p": "双列 12 栏实时预览布局设置、顶部吸附阅读流 / 瀑布流、跨端同步 Token 曲线与跨项目会话侧边栏。",
    "f.lines.t": "研究线", "f.lines.p": "将一个研究问题或一条工作主线的节点归为一组，并支持子线。",
    "f.time.t": "时间节点图", "f.time.p": "节点按日期排列，每条研究线占据一条泳道。",
    "f.inbox.t": "Inbox", "f.inbox.p": "接收脚本与其他工具推送的条目，并由助手建议所属项目、研究线与执行智能体。",
    "f.agent.t": "9 大 Harness 协议与 Agent API", "f.agent.p": "统一上下文注入、规则重锚、30 个 MCP 工具与合规自动纠偏，面向 9 大 Harness 提供最小作用域令牌。",
    "f.setup.t": "项目环境登记", "f.setup.p": "代码仓库、运行环境与存储，按项目一次登记。",
    "f.gpu.t": "统一队列与 GPU 集群", "f.gpu.p": "将 GPU、CPU、DAG 与 external_watch webhook 第三方任务纳入同一 Queue，并支持跨项目会话完工自动唤醒。",
    "f.plug.t": "插件与右键菜单扩展", "f.plug.p": "支持 contributes.homeWidgets、9 处右键菜单扩展点、Git Graph 与默认关闭的「便签看板」活文档插件。",
    "f.srv.t": "自托管服务器", "f.srv.p": "单个 Go 可执行文件，内置 SQLite，可部署于自有 HTTPS 之后。",
    "shots.eyebrow": "实时预览", "shots.title": "真实界面，在本页中运行",
    "shots.lead": "像切换多段协同镜头一样，在 6 个真实 ARK Studio 面板之间自由切换——全部基于 ARK 真实界面、图引擎与样式在公开的 PredActor 与 RoboBench 示例项目上渲染，可滚动体验顶部吸附、切换阅读流/瀑布流与监控曲线，不连接任何服务器。",
    "shots.aria": "实时预览面板切换",
    "tab.home": "首页", "tab.home.sub": "吸附阅读流 · 曲线",
    "tab.myboard": "总看板", "tab.myboard.sub": "跨项目 · 会话侧栏",
    "tab.lines": "研究线", "tab.lines.sub": "力导向图 · 子图切换",
    "tab.mind": "导图", "tab.mind.sub": "Mind 大纲布局",
    "tab.board": "任务", "tab.board.sub": "多状态看板",
    "tab.resources.sub": "GPU · 主机拓扑",
    "bar.home": "PredActor · #/home · 向下滚动体验顶部吸附搜索与频道栏",
    "bar.myboard": "全部项目 · #/myboard · 跨项目吸附阅读流与全部项目会话侧边栏",
    "bar.lines": "PredActor · #/research · 研究线力导向图 · 选择研究线即可切换子图",
    "bar.mind": "PredActor · #/map · Mind 导图布局",
    "bar.board": "PredActor · #/execute/board · 任务看板",
    "bar.resources": "PredActor · #/execute/resources · 资源拓扑图",
    "cap.home": "真实 ARK 渲染的 PredActor 首页：待办条与近 14 天节奏图、平滑 Fritsch–Carlson 智能体曲线、GPU 队列与在线设备，以及滚动时自动吸附在顶部的阅读流 / 瀑布流频道栏。",
    "cap.myboard": "真实 ARK 总看板（PredActor + RoboBench）：跨项目顶部吸附阅读流与直接展开的「全部项目会话侧边栏」，统一查看 Claude Code、Codex、DSH 与 Gemini CLI 会话。",
    "cap.lines": "真实 ARK 研究线工作区：左侧为研究线树，右侧以 ARK 自身的力导向物理布局呈现所选研究线（颜色表示节点类型，图标表示状态）。点选研究线或子线、或使用「子图」菜单即可切换；「文档」以大纲形式展示同一研究线。",
    "cap.mind": "导图：同一组节点以 Mind 大纲形式排列，依次为故事线、问题、论断、实验与任务。",
    "cap.board": "执行 › 任务：PredActor 的真实多状态任务看板，负责人可以是成员，也可以是智能体。",
    "dl.eyebrow": "下载", "dl.title": "获取 ARK Studio",
    "dl.lead": "桌面应用在本机运行 ARK，并可连接你的服务器。无需安装 Python，无需注册账户，也无需预先配置模型密钥。",
    "dl.detecting": "请选择与你的系统对应的版本。", "dl.rec": "适合你的系统",
    "dl.win.req": "Windows 10 或 11，x64", "dl.win.setup": "安装程序", "dl.win.msi": "MSI，适用于 IT 批量部署", "dl.win.zip": "便携版",
    "dl.mac.req": "macOS 10.15 或更高版本", "dl.mac.arm": "Apple 芯片", "dl.mac.intel": "Intel 芯片",
    "dl.linux.req": "Ubuntu 22.04+、Debian 12+，x64", "dl.linux.deb": "Ubuntu / Debian", "dl.linux.appimage": "其他发行版",
    "dl.and.req": "Android 8 及以上版本，需连接 ARK 服务器", "dl.and.app": "ARK Studio 应用",
    "dl.srv.t": "ark-server 服务端",
    "dl.notes": "发布说明", "dl.sums": "SHA256 校验和", "dl.all": "全部版本",
    "dl.unsigned": "安装包暂未进行代码签名：首次运行说明",
    "sh.eyebrow": "自托管服务器", "sh.title": "一个可执行文件，服务整个团队",
    "sh.lead": "在工作站或 GPU 服务器上运行 <code>ark-server</code>，浏览器、桌面应用与 Android 应用均可连接。",
    "sh.l1": "单个 Go 可执行文件，无需安装运行时", "sh.l2": "默认仅监听本机地址；对外开放时须登录",
    "sh.l3": "账户、组织角色和按项目授权", "sh.l4": "每个安装包均附带示例配置与 systemd 用户服务",
    "sh.ops": "服务器与 Worker 部署手册 →", "sh.c1": "Linux 一键部署（服务端与远程 Worker）", "sh.c2": "从源码构建（Go 1.27+）", "copy": "复制",
    "docs.eyebrow": "用户手册", "docs.title": "用户手册与实战指南",
    "docs.lead": "面向日常使用的在线手册：涵盖一键部署命令、systemd 与反代模板，以及可直接运行的 curl / Python Agent API 示例代码。",
    "docs.open": "打开用户手册", "docs.repo": "GitHub 仓库文档",
    "d.start.t": "快速入门与架构", "d.start.p": "读者路径、简单/完整双模式、客户端矩阵与 60 秒安装",
    "d.roadmap.t": "图谱、路线图与 Diff", "d.roadmap.p": "Schema v12、作用域路线图、14 天停滞标与原子 Diff 采纳",
    "d.sec.t": "安全规则与 7 条硬限制", "d.sec.p": "三轴授权、off/shadow/auto、自动研究与沙箱隔离",
    "d.dev.t": "Tunnel 与远程 Worker", "d.dev.p": "桌面零命令接入、我的设备、device CLI 与无头 ark-worker",
    "d.server.t": "远程服务器部署", "d.server.p": "一键脚本、server.json、systemd 保活与 Caddy / Nginx（64M/流式）",
    "d.prov.t": "智能体提供方与工作树", "d.prov.p": "7 大原生工具（9 类驱动）、12 内置 ACP 引擎与 30 MCP 工具",
    "d.gpu.t": "GPU 集群与统一队列", "d.gpu.p": "完整 gpu_servers.yaml 模板、SSH 探测、混部策略与完工唤醒",
    "d.faq.t": "排错、边界与 FAQ", "d.faq.p": "413/WS 修复、linger、PWA 缓存、非目标与 v2.5.2/v2.5.3 边界",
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
    "copied": "Copied",
    "p1.v.aria": "ARK Studio Topic Mind Graph & Roadmap: switch between Causal Graph, Rework Loop, and interactive animated Roadmap (branching, 14-day stalled marker, merging, and Diff accept).",
    "p2.v.aria": "ARK Studio Resources topology: personal workstation, laptop, and paired phone connect to the shared ARK project hub, linked to Git repositories, asset storage, and GPU servers with live member ownership and utilization.",
    "p3.v.aria": "Three agents push different tasks of one project forward in parallel: progress and logs update live, results are written back to the shared research map and land in your review queue.",
  };

  function lang() { return root.lang === "zh-CN" ? "zh" : "en"; }
  function t(key) { return lang() === "zh" ? (ZH[key] || EN_JS[key] || "") : (EN_JS[key] || ""); }

  // --------------------------------------------------------------- top nav
  // One definition for every page, so the bar never changes between pages. Hrefs are identical everywhere;
  // links that point at the page already open are scrolled in place instead of reloading it.
  var NAV = [
    { page: "index.html", en: "Home", zh: "首页" },
    { page: "index.html", hash: "why", en: "Overview", zh: "简介" },
    { page: "index.html", hash: "download", en: "Download", zh: "下载" },
    { page: "docs/", en: "Docs", zh: "文档" },
    { page: "index.html", hash: "about", en: "About", zh: "关于" },
    { page: "product.html", en: "Product tour", zh: "产品详解", children: [
      { hash: "tour", en: "Animated tour", zh: "动画导览" },
      { hash: "lines", en: "Roadmap & lines", zh: "路线图与研究线" },
      { hash: "tunnel", en: "Tunnel & Git", zh: "Tunnel 与 Git" },
      { hash: "autonomy", en: "Auto-approval & plugins", zh: "自动审批与插件" },
      { hash: "how", en: "How it works", zh: "工作方式" },
      { hash: "features", en: "Features", zh: "功能" },
      { hash: "preview", en: "Live preview", zh: "实时预览" },
      { hash: "self-host", en: "Self-host", zh: "自托管" }
    ] }
  ];
  var NAV_UI = {
    en: { menu: "Menu", open: "Open navigation menu", close: "Close navigation menu", sub: "Show product tour sections" },
    zh: { menu: "菜单", open: "打开导航菜单", close: "关闭导航菜单", sub: "展开产品详解各部分" }
  };
  var currentPage = document.body && document.body.dataset.page === "product" ? "product.html" : "index.html";
  var navEl = document.getElementById("site-nav");
  var topbar = navEl ? navEl.closest(".topbar") : null;
  var navToggle = null;
  var navLinks = [];

  function navHref(page, hash) { return page + (hash ? "#" + hash : ""); }
  function navLink(item, page, cls) {
    var a = document.createElement("a");
    a.href = navHref(page, item.hash);
    a.className = cls;
    a.dataset.page = page;
    a.dataset.hash = item.hash || "";
    a.dataset.en = item.en;
    a.dataset.zh = item.zh;
    a.textContent = item.en;
    navLinks.push(a);
    return a;
  }
  function buildNav() {
    if (!navEl) return;
    navEl.textContent = "";
    NAV.forEach(function (item) {
      if (!item.children) { navEl.appendChild(navLink(item, item.page, "nav-link")); return; }
      var group = document.createElement("div");
      group.className = "nav-group";
      var head = document.createElement("div");
      head.className = "nav-group-head";
      head.appendChild(navLink(item, item.page, "nav-link"));
      var caret = document.createElement("button");
      caret.type = "button";
      caret.className = "nav-caret";
      caret.setAttribute("aria-expanded", "false");
      caret.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      caret.addEventListener("click", function () {
        var open = !group.classList.contains("open");
        group.classList.toggle("open", open);
        caret.setAttribute("aria-expanded", String(open));
      });
      head.appendChild(caret);
      group.appendChild(head);
      var sub = document.createElement("div");
      sub.className = "nav-sub";
      item.children.forEach(function (c) { sub.appendChild(navLink(c, item.page, "nav-sublink")); });
      group.appendChild(sub);
      group.addEventListener("focusout", function (e) {
        if (!group.contains(e.relatedTarget)) { group.classList.remove("open"); caret.setAttribute("aria-expanded", "false"); }
      });
      navEl.appendChild(group);
    });

    navToggle = document.createElement("button");
    navToggle.type = "button";
    navToggle.className = "icon-btn nav-toggle";
    navToggle.setAttribute("aria-controls", "site-nav");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path class="bars" d="M3.5 6h13M3.5 10h13M3.5 14h13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path class="cross" d="M5 5l10 10M15 5 5 15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
    navToggle.addEventListener("click", function () { setMenu(!topbar.classList.contains("nav-open")); });
    var tools = topbar.querySelector(".tools");
    tools.appendChild(navToggle);

    navEl.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) return;
      setMenu(false);
      if (a.dataset.page !== currentPage || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
      e.preventDefault();
      var target = a.dataset.hash ? document.getElementById(a.dataset.hash) : null;
      if (target) target.scrollIntoView({ block: "start" });
      else window.scrollTo({ top: 0 });
      history.replaceState(null, "", a.dataset.hash ? "#" + a.dataset.hash : location.pathname + location.search);
      a.blur();
    });
    var brand = topbar.querySelector(".brand");
    if (brand && currentPage === "index.html") {
      brand.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
        e.preventDefault();
        setMenu(false);
        window.scrollTo({ top: 0 });
        history.replaceState(null, "", location.pathname + location.search);
      });
    }
    document.addEventListener("click", function (e) {
      if (topbar.classList.contains("nav-open") && !topbar.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1024) setMenu(false); });
    window.addEventListener("scroll", scheduleSpy, { passive: true });
    window.addEventListener("resize", scheduleSpy);
    window.addEventListener("hashchange", scheduleSpy);
  }
  function setMenu(open) {
    if (!topbar || !navToggle) return;
    topbar.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", NAV_UI[lang()][open ? "close" : "open"]);
  }
  function renderNavLang() {
    var l = lang();
    navLinks.forEach(function (a) { a.textContent = a.dataset[l]; });
    if (navEl) {
      navEl.setAttribute("aria-label", l === "zh" ? "主导航" : "Main");
      var caret = navEl.querySelector(".nav-caret");
      if (caret) caret.setAttribute("aria-label", NAV_UI[l].sub);
    }
    if (navToggle) navToggle.setAttribute("aria-label", NAV_UI[l][topbar.classList.contains("nav-open") ? "close" : "open"]);
  }

  // Active state: the section under the bar on this page, else the page itself.
  var spyQueued = false;
  function scheduleSpy() {
    if (spyQueued) return;
    spyQueued = true;
    requestAnimationFrame(function () { spyQueued = false; updateActive(); });
  }
  function updateActive() {
    var here = navLinks.filter(function (a) { return a.dataset.page === currentPage; });
    var line = (topbar ? topbar.offsetHeight : 60) + 24;
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    var section = "";
    here.forEach(function (a) {
      var el = a.dataset.hash && document.getElementById(a.dataset.hash);
      if (el && el.getBoundingClientRect().top <= line) section = a.dataset.hash;
    });
    if (atBottom) {
      var last = here.filter(function (a) { return a.dataset.hash && document.getElementById(a.dataset.hash); }).pop();
      if (last && document.getElementById(last.dataset.hash).getBoundingClientRect().top < window.innerHeight) section = last.dataset.hash;
    }
    navLinks.forEach(function (a) {
      var onPage = a.dataset.page === currentPage;
      var active = onPage && a.dataset.hash === section;
      a.classList.toggle("is-active", active);
      if (onPage && !a.dataset.hash) a.setAttribute("aria-current", "page");
      else if (active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    // The product tour entry stays marked on every product section.
    var group = navEl && navEl.querySelector(".nav-group");
    if (group) group.classList.toggle("is-current", currentPage === "product.html");
  }
  buildNav();

  // Arriving on page.html#section: the browser jumps before late content (3D stage, media) settles its height,
  // which can leave the section far below the bar. Re-align until the layout settles or the user scrolls.
  (function keepHashAligned() {
    var id = location.hash.slice(1);
    var target = id && document.getElementById(id);
    if (!target) return;
    var stop = false;
    var halt = function () { stop = true; };
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) {
      window.addEventListener(ev, halt, { passive: true, once: true, capture: true });
    });
    function align() {
      if (stop) return;
      var pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      if (Math.abs(target.getBoundingClientRect().top - pad) > 4) {
        var prev = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        target.scrollIntoView({ block: "start" });
        root.style.scrollBehavior = prev;
      }
    }
    var ro = window.ResizeObserver ? new ResizeObserver(align) : null;
    if (ro) ro.observe(document.body);
    window.addEventListener("load", align);
    setTimeout(function () { stop = true; if (ro) ro.disconnect(); }, 4000);
  })();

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
    if (document.body && document.body.dataset.page === "product") document.title = l === "zh" ? "产品详解 · ARK Studio" : "Product tour · ARK Studio";
    else document.title = l === "zh" ? "ARK Studio · 面向研究者与智能体的研究工作台" : "ARK Studio · Research workbench for people and agents";
    renderNavLang();
    updateActive();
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

  // ------------------------------------------------- analytics download clicks
  document.addEventListener("click", function (e) {
    var link = e.target && e.target.closest ? e.target.closest("a[data-asset], #hero-download") : null;
    if (!link || typeof window.gtag !== "function") return;
    try {
      window.gtag("event", "download_click", {
        platform: link.getAttribute("data-asset") || (link.id === "hero-download" ? "hero" : "unknown"),
        asset_label: (link.title || link.textContent || "").trim().slice(0, 120),
        link_url: link.href || "",
      });
    } catch (err) { /* ignore analytics errors */ }
  });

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
    var heroVer = document.getElementById("hero-download-ver");
    if (heroVer && release.tag_name) heroVer.textContent = release.tag_name;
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
  var isLocalPreview = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname) || location.protocol === "file:";
  var hit = cached();
  if (hit) apply(hit);
  else if (window.fetch && !isLocalPreview) {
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
