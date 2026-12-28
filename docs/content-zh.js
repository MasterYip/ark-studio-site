// ARK Studio 用户手册 — 中文内容

const ARCH_SVG_ZH = `<svg viewBox="0 0 780 295" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARK Studio 系统架构图">
  <defs>
    <marker id="arr-bz" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/>
    </marker>
    <marker id="arr-gz" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--green)"/>
    </marker>
    <marker id="arr-vz" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--violet)"/>
    </marker>
  </defs>
  <!-- 左侧：客户端 -->
  <rect x="14" y="20" width="176" height="72" rx="10" fill="var(--card2)" stroke="var(--line)" stroke-width="1.4"/>
  <text x="28" y="45" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">桌面应用 / 浏览器</text>
  <text x="28" y="64" font-size="10.5" fill="var(--sub)" font-family="var(--mono)">127.0.0.1:18890 或 HTTPS</text>
  <text x="28" y="80" font-size="10" fill="var(--mute)" font-family="var(--font)">Win · macOS · Linux</text>

  <rect x="14" y="112" width="176" height="70" rx="10" fill="var(--card2)" stroke="var(--line)" stroke-width="1.4"/>
  <text x="28" y="137" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">Android 应用 / PWA</text>
  <text x="28" y="156" font-size="10.5" fill="var(--sub)" font-family="var(--mono)">扫码 #pair= / HTTPS</text>
  <text x="28" y="172" font-size="10" fill="var(--mute)" font-family="var(--font)">随时审阅与验收结果</text>

  <rect x="14" y="202" width="176" height="74" rx="10" fill="var(--card2)" stroke="var(--violet)" stroke-width="1.4"/>
  <text x="28" y="227" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">外部智能体 (Agent)</text>
  <text x="28" y="246" font-size="10.5" fill="var(--violet)" font-family="var(--mono)">/api/agent/v1/*</text>
  <text x="28" y="262" font-size="10" fill="var(--mute)" font-family="var(--font)">Claude · Codex · Gemini · HTTP</text>

  <!-- 中间：ARK Server -->
  <rect x="272" y="42" width="236" height="212" rx="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
  <text x="390" y="72" text-anchor="middle" font-size="14" font-weight="780" fill="var(--ink)" font-family="var(--font)">ark-server（单 Go 二进制）</text>
  <text x="390" y="92" text-anchor="middle" font-size="10.5" fill="var(--accent-2)" font-family="var(--mono)">127.0.0.1:8890 + Caddy/Nginx</text>

  <rect x="290" y="108" width="200" height="36" rx="7" fill="var(--card)" stroke="var(--line)"/>
  <text x="390" y="130" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)" font-family="var(--font)">研究图谱 · SQLite · Git 节点历史</text>

  <rect x="290" y="154" width="200" height="36" rx="7" fill="var(--card)" stroke="var(--line)"/>
  <text x="390" y="176" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)" font-family="var(--font)">账号权限 · 组织库 · 个人令牌</text>

  <rect x="290" y="200" width="200" height="36" rx="7" fill="var(--card)" stroke="var(--line)"/>
  <text x="390" y="222" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)" font-family="var(--font)">会话中继 · GPU 队列 · Worker 桥</text>

  <!-- 右侧：算力与远程电脑 -->
  <rect x="588" y="34" width="178" height="96" rx="10" fill="var(--card2)" stroke="var(--green)" stroke-width="1.4"/>
  <text x="602" y="60" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">远程电脑 (Worker)</text>
  <text x="602" y="79" font-size="10.5" fill="var(--green)" font-family="var(--mono)">ark-server worker</text>
  <text x="602" y="97" font-size="10" fill="var(--sub)" font-family="var(--font)">主动出站 HTTPS/WSS 镜像</text>
  <text x="602" y="113" font-size="10" fill="var(--mute)" font-family="var(--font)">零 AI CLI · 穿透内网 NAT</text>

  <rect x="588" y="162" width="178" height="104" rx="10" fill="var(--card2)" stroke="var(--amber)" stroke-width="1.4"/>
  <text x="602" y="188" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">GPU 集群节点</text>
  <text x="602" y="207" font-size="10.5" fill="var(--amber)" font-family="var(--mono)">SSH + nvidia-smi</text>
  <text x="602" y="225" font-size="10" fill="var(--sub)" font-family="var(--font)">gpu_servers.yaml + 队列</text>
  <text x="602" y="241" font-size="10" fill="var(--mute)" font-family="var(--font)">自动选卡与完工唤醒</text>

  <!-- 箭头 -->
  <line x1="190" y1="56" x2="270" y2="96" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr-bz)"/>
  <line x1="190" y1="147" x2="270" y2="147" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr-bz)"/>
  <line x1="190" y1="238" x2="270" y2="204" stroke="var(--violet)" stroke-width="1.8" marker-end="url(#arr-vz)"/>

  <line x1="588" y1="84" x2="510" y2="120" stroke="var(--green)" stroke-width="1.8" marker-end="url(#arr-gz)"/>
  <text x="548" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--green)" font-family="var(--mono)">WSS 出站</text>

  <line x1="508" y1="214" x2="586" y2="214" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr-bz)"/>
  <text x="547" y="205" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--sub)" font-family="var(--mono)">Batch SSH</text>
</svg>`;

const WORKER_SVG_ZH = `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="远程电脑出站 WSS 桥接示意图">
  <defs>
    <marker id="w-arr-gz" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--green)"/>
    </marker>
    <marker id="w-arr-bz" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/>
    </marker>
  </defs>
  <rect x="14" y="26" width="218" height="122" rx="11" fill="var(--card2)" stroke="var(--green)" stroke-width="1.6"/>
  <text x="28" y="52" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">实验室电脑 / 内网 GPU 机</text>
  <text x="28" y="74" font-size="10.5" fill="var(--green)" font-family="var(--mono)">ark-server worker --dir /data</text>
  <text x="28" y="96" font-size="10.5" fill="var(--sub)" font-family="var(--font)">• 无需公网 IP 或开放入站端口</text>
  <text x="28" y="114" font-size="10.5" fill="var(--sub)" font-family="var(--font)">• 无需安装 Claude/Codex CLI</text>
  <text x="28" y="132" font-size="10.5" fill="var(--sub)" font-family="var(--font)">• 250ms 增量同步 + 异步命令</text>

  <rect x="302" y="26" width="186" height="122" rx="11" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
  <text x="395" y="54" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)" font-family="var(--font)">ARK 服务器</text>
  <text x="395" y="74" text-anchor="middle" font-size="10.5" fill="var(--accent-2)" font-family="var(--mono)">https://ark.example.com</text>
  <text x="395" y="98" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">校验 Bearer arka_...</text>
  <text x="395" y="117" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">维护双向工作区镜像与</text>
  <text x="395" y="134" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">远程执行任务队列</text>

  <rect x="556" y="26" width="190" height="122" rx="11" fill="var(--card2)" stroke="var(--violet)" stroke-width="1.6"/>
  <text x="651" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">服务端智能体与网页 UI</text>
  <text x="651" y="76" text-anchor="middle" font-size="10.5" fill="var(--violet)" font-family="var(--mono)">Claude · Codex · Gemini</text>
  <text x="651" y="100" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">直接读写镜像工作区代码</text>
  <text x="651" y="118" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">触发本地编译与测试任务</text>
  <text x="651" y="136" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">在首页实时监控在线状态</text>

  <line x1="232" y1="86" x2="300" y2="86" stroke="var(--green)" stroke-width="2" marker-end="url(#w-arr-gz)"/>
  <text x="266" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--green)" font-family="var(--mono)">WSS/TLS</text>
  <line x1="556" y1="86" x2="490" y2="86" stroke="var(--accent)" stroke-width="2" marker-end="url(#w-arr-bz)"/>
</svg>`;

export const CONTENT_ZH = {
  groups: [
    { id: "start", title: "快速入门", chapters: ["getting-started"] },
    { id: "workflows", title: "工作流与安全", chapters: ["roadmap-and-diff", "autonomy-security", "home-and-plugins"] },
    { id: "deploy", title: "部署与组网", chapters: ["server-setup", "device-networking", "multi-user"] },
    { id: "agents", title: "智能体与算力", chapters: ["agent-providers", "gpu-cluster"] },
    { id: "ref", title: "参考与排错", chapters: ["agent-api", "cli-reference", "troubleshooting"] }
  ],
  chapters: [
    // =========================================================================
    // 1. 快速入门与架构
    // =========================================================================
    {
      id: "getting-started",
      shortTitle: "快速入门与架构",
      title: "快速入门与架构",
      subtitle: "从产品定位、双模式与端形态到 60 秒安装：面向研究者、团队负责人、运维与开发者的统一入口。",
      tags: ["零 Python 依赖", "单 Go 二进制", "SQLite"],
      sections: [
        {
          id: "mental-model",
          title: "3 分钟理解整体架构",
          blocks: [
            {
              type: "p",
              text: "ARK Studio 是面向研究者与智能体的**研究工作台与数据 API 层**：问题、论断、实验、证据、决策与任务保存在同一张研究图谱中。多个智能体通过 HTTP API 读取项目上下文并写回成果，你则专注于方向决策与逐项验收。"
            },
            {
              type: "diagram",
              title: "ARK Studio 系统拓扑图",
              svg: ARCH_SVG_ZH
            },
            {
              type: "table",
              headers: ["部署形态", "运行组件", "适用场景", "访问方式"],
              rows: [
                ["**本机桌面端**", "桌面应用内置 `ark-server`（监听 `127.0.0.1:18890`）", "Windows / macOS / Ubuntu 个人单机研究", "直接打开桌面窗口进入本地首页"],
                ["**无头团队服务器**", "`ark-server serve --config ...` + systemd + Caddy/Nginx", "7×24 团队协作、手机端访问、长时运行智能体", "浏览器、桌面端或 Android 访问 `https://ark.example.com`"],
                ["**远程电脑 (Remote Worker)**", "`ark-server worker`（`ark-worker`）主动出站 WSS", "将实验室电脑或内网工作站目录暴露给服务端智能体", "自动显示在首页「设备」监控与项目工作区"],
                ["**GPU 集群队列**", "`gpu_servers.yaml` + SSH `nvidia-smi` 探测", "无 Slurm 环境下多机多卡共享调度训练与评测", "网页 **执行 → GPU** 或 `POST /api/agent/v1/gpu/jobs`"]
              ]
            }
          ]
        },
        {
          id: "install-quickstart",
          title: "60 秒快速安装",
          blocks: [
            {
              type: "p",
              text: "桌面端与 `ark-server` 均为独立编译产物，**无需安装 Python 或任何运行时**。按你的使用方式选择下方标签页直接复制命令："
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "桌面应用",
                  lang: "bash",
                  code: `# 前往 GitHub Releases 下载对应系统安装包：
#   https://github.com/MasterYip/ARK-Studio/releases/latest
#
# Windows x64:   ARK Studio_<版本>_x64-setup.exe  （或便携版 .zip）
# macOS Apple:   ARK Studio_<版本>_aarch64.dmg    （Intel 芯片选 _x64.dmg）
# Ubuntu/Debian: sudo apt install "./ARK Studio_<版本>_amd64.deb"
# 其他 Linux:    chmod +x ARK-Studio_*.AppImage && ./ARK-Studio_*.AppImage

# 校验安装包 SHA256 哈希（Linux）：
sha256sum -c SHA256SUMS.txt --ignore-missing

# macOS 未签名版本首次运行解除隔离（每个版本仅需一次）：
xattr -dr com.apple.quarantine "/Applications/ARK Studio.app"`
                },
                {
                  label: "Linux 服务器一键部署",
                  lang: "bash",
                  code: `# 一键下载 ark-server、生成配置文件并启动 systemd --user 服务：
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode server \\
  --port 8890 \\
  --public-url https://ark.example.com

# 检查健康状态（预期返回 ok: true 且 auth_required: true）：
curl -fsS http://127.0.0.1:8890/api/health`
                },
                {
                  label: "仅安装命令行二进制",
                  lang: "bash",
                  code: `# 仅安装 ~/.local/bin/ark-server 和 ~/.local/bin/ark-worker：
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash

# 查看版本并启动仅本机访问的工作台：
ark-server version
ark-server serve --root ~/ark/projects --port 8890
# 浏览器打开 http://127.0.0.1:8890/`
                }
              ]
            },
            {
              type: "admonition",
              kind: "tip",
              title: "建议安装 Git 以启用节点历史与工作树",
              body: "没有 Git 时 ARK 仍可正常运行，但**节点文本 Git 历史**和**智能体 Git Worktree 隔离**依赖系统 `PATH` 中的 `git`（Ubuntu：`sudo apt install git`；macOS：`xcode-select --install`）。"
            }
          ]
        },
        {
          id: "first-three-minutes",
          title: "上手前 3 分钟",
          blocks: [
            {
              type: "steps",
              items: [
                {
                  title: "打开首页并浏览 PredActor 示例项目",
                  desc: "首次启动会自动初始化一个示例项目，你可以立即体验地图（含路线图与时间节点图）和「待处理」队列。"
                },
                {
                  title: "新建项目并登记代码仓库与任务空间",
                  desc: "点击左上角项目切换器 → **新建或打开项目…**，然后进入 **设置 → 配置与资源**（或直接复制首页的「环境配置启动提示词」交给智能体）登记代码仓库与任务空间。"
                },
                {
                  title: "扫码连接手机（Android 应用或 PWA）",
                  desc: "在已配 HTTPS 的服务器上，进入 **设置 → 项目 → 访问 → 移动端配对**，用手机扫描本地生成的二维码（`#pair=...`）。如果是无公网 IP 的本机桌面端，可在设置中一键开启 **Cloudflare Tunnel** 并通过 6 位确认码安全配对。"
                }
              ]
            },
            {
              type: "cards",
              items: [
                { kicker: "第 02 章", title: "远程服务器部署 →", desc: "一键安装脚本、server.json 详解、systemd 托管与 Caddy / Nginx 反向代理。", href: "#server-setup" },
                { kicker: "第 03 章", title: "远程电脑 (Worker) →", desc: "一条命令把内网电脑目录通过出站 WSS 接入服务端智能体。", href: "#remote-worker" },
                { kicker: "第 06 章", title: "Agent HTTP API 实战手册 →", desc: "开箱即用的 curl 与 Python 代码示例：节点、验收、传图与轮询。", href: "#agent-api" },
                { kicker: "第 07 章", title: "GPU 集群与任务队列 →", desc: "完整 gpu_servers.yaml 注释模板、SSH 探测与 API 提交任务。", href: "#gpu-cluster" }
              ]
            }
          ]
        },
        {
          id: "key-concepts",
          title: "核心概念与任务空间（Task Space）",
          blocks: [
            {
              type: "p",
              text: "第一次接触 ARK 时，最容易混淆的是**任务空间**、**代码仓库**和**会话工作区**。下面这张表用最直白的话帮你一眼分清（在产品内随时也可以点 **问 AI 助手** 一键提问）："
            },
            {
              type: "table",
              headers: ["概念", "放什么文件 / 做什么用", "维护与备份建议"],
              rows: [
                ["**任务空间 (Task space)**", "本项目专门存放「每次任务干活产生的文件」的根目录（按 `YYYYMMDD_任务编号-名称/` 自动建子目录，放笔记、脚本、交付报告、日志和下载产物），**与代码仓库分开**。", "选空间充足、长期保留的目录，**不要手动改任务文件夹名**。先用普通空目录就能开始；推荐单独建一个私有 Git 仓备份手写文本与脚本，大文件忽略或记进 `LARGE_FILES.tsv` 拷到 NAS/硬盘。"],
                ["**代码仓库 (Repository)**", "存放项目正式源码、正式测试与文档的 Git 仓库。", "智能体按分支或 Git Worktree 开发；不要把实验日志和下载包塞进代码仓。"],
                ["**会话工作区 (Session workspace)**", "单次智能体会话运行的临时目录或工作树，相当于书桌上的草稿纸。", "无需长期备份；真正要留存的脚本和报告会放进任务空间。"],
                ["**配置分层（项目层 / 个人层）**", "项目层放全队共享的目标、规则与公共资源；个人层只记你自己每台机器上的本机路径，多人协作互不覆盖。", "在 **项目设置 → 配置与资源** 中管理。"],
                ["**门禁命令与密钥引用**", "门禁命令告诉智能体交付前要跑哪些测试；密钥只填 `env:NAME` 变量名引用，绝不存明文密码。", "同样在 **配置与资源** 中按需登记。"]
              ]
            },
            {
              type: "admonition",
              kind: "tip",
              title: "用公开模板库 1 分钟建好可备份的任务空间（ark-taskspace-template）",
              body: "我们提供了公开 GitHub 模板库 [`MasterYip/ark-taskspace-template`](https://github.com/MasterYip/ark-taskspace-template)，已预配好 `.gitignore`（保留手写 `.md`/`.py`/`.sh`/`.tex`，忽略权重/视频/下载）、5 MB 与密钥防误提交钩子、`_template/` 目录骨架和 `tools/taskspace.py` 大文件助手。配好 Git 远程后，ARK 默认每隔 **3 天**会自动检查并提醒同步。"
            },
            {
              type: "code",
              title: "基于模板库创建私有任务空间仓库（可选）",
              lang: "bash",
              code: `# 1. 用公开模板新建一个属于该项目的【私有】任务空间仓库
gh repo create <你的用户名>/<项目名>-taskspace --private --template MasterYip/ark-taskspace-template

# 2. 克隆到本机选定的任务空间目录，并启用防误提交钩子
git clone https://github.com/<你的用户名>/<项目名>-taskspace.git ~/ark-tasks/<项目名>
cd ~/ark-tasks/<项目名> && sh tools/install-hooks.sh   # Windows: powershell -File tools/install-hooks.ps1`
            }
          ]
        },
        {
          id: "reading-paths",
          title: "目标读者与阅读路径",
          blocks: [
            {
              type: "table",
              headers: ["读者角色", "核心关切", "推荐章节"],
              rows: [
                ["**研究者 / 开发者**", "管住多智能体、实验证据与路线图，手机快速验收", "`01` 入门 → `02` 图谱与路线图 → `04` 主页与插件 → `08` 提供方"],
                ["**课题组 PI / 团队负责人**", "定位差异、数据主权、安全规则与多人协作", "`01` 架构 → `03` 安全与规则 → `07` 多用户与热备 → `12` 边界"],
                ["**运维 / 实验室网管**", "自托管 HTTPS、出站组网、备份与故障切换", "`05` 服务器部署 → `06` Tunnel 与 Worker → `07` 备份热备 → `11` CLI"],
                ["**Agent / 插件开发者**", "HTTP/MCP 契约、沙箱插件与定时任务", "`03` 沙箱与安全规则 → `04` 插件清单 → `10` Agent API 与 MCP"]
              ]
            }
          ]
        },
        {
          id: "modes-and-clients",
          title: "简单模式 vs 完整模式与客户端矩阵",
          blocks: [
            {
              type: "table",
              headers: ["维度", "简单模式（Simple Mode）", "完整模式（Full Mode）"],
              rows: [
                ["**界面心智**", "精简三栏：**首页 · 地图 · 会话**，卡片内直接验收与决策", "完整 7 工作区 + 桌面 `>980px` VS Code 式可拖拽多面板工作台"],
                ["**首页形态**", "阅读流 / 热榜 / 瀑布流，零门槛处理待办", "12 栏可自定义 Bento 看板与 Agent/GPU/设备实时监控台"],
                ["**适用人群**", "导师/PI、移动端、初次体验者", "重度研发、多仓库调试、编辑器/终端/Git 图谱用户"]
              ]
            },
            {
              type: "table",
              headers: ["端形态", "发行与接入", "状态"],
              rows: [
                ["**Web / PWA**", "现代桌面/移动浏览器；`≤760px` 自动切换移动布局，HTTPS 下可安装", "已发布 (`v2.5.2`)"],
                ["**桌面端 (Tauri 2)**", "Windows x64 / macOS (ARM & Intel) / Linux (`.deb` / `.AppImage`)，内置本地 `ark-server`", "已发布（**未代码签名**，首次需 SmartScreen / Gatekeeper 确认）"],
                ["**Android 原生**", "Android 8+ 单 `.apk`，支持默认简单 / 高级完整 / Web 三模式与平板 `≥720dp` 分栏", "已发布 (`v2.5.2`)"],
                ["**iOS 原生**", "SwiftUI Phase-1 壳，对齐扫码与安全验签架构", "**适配/审计中**（尚未正式发版）"],
                ["**无头服务端**", "`ark-server` 单 Go 二进制 + `ark-worker` 出站代理", "已发布 (`v2.5.2`)"]
              ]
            },
            {
              type: "admonition",
              kind: "note",
              title: "核心边界（Non-Goals）",
              body: "ARK Studio **不替代 Git 托管平台**（Git Graph 为只读）、**不托管模型账单**、**不替代 Slurm**，且不承诺无服务端的完全离线运行。完整边界与 `v2.5.2` / `v2.5.3` 区分见 **第 12 章「排错、边界与常见问题」**。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 2. 图谱、路线图与 Diff 采纳
    // =========================================================================
    {
      id: "roadmap-and-diff",
      shortTitle: "图谱与路线图",
      title: "图谱、路线图与 Diff 采纳",
      subtitle: "同一张图谱（Schema v12）投影为研究线树、Force/Mind 视图与演进式路线图；支持 14 天停滞标、一键更新、双阶段审阅与 Current vs Proposed Diff 原子采纳。",
      tags: ["Schema v12", "路线图", "Diff 审批", "双阶段审阅"],
      sections: [
        {
          id: "graph-model",
          title: "统一研究图谱与多视图投影",
          blocks: [
            {
              type: "p",
              text: "ARK Studio 以 **21 类标准节点**（问题、论断、证据、实验、任务、决策、里程碑、产物等）、**17 种关系**与 **8 种状态**把整个研究过程串起来，统一使用 `[[UID]]` 内联引用。同一批节点可无缝投影为 **Force（2D/3D）、Mind 导图、节点图、路线图、看板与活文档**。"
            },
            {
              type: "list",
              items: [
                "**研究线标签（`branch:*`）**：通过标签组织嵌套研究线树，可固定为动态规则专题。",
                "**双阶段审阅与审阅组**：严格区分 `approval`（方案审批：`review → active`）与 `acceptance`（成果验收：`review → done`）；智能体进入 `review` 必填 **20–500 字符** `review_note`。",
                "**决策与弃用（Dismiss）**：开放决策支持并列的 **标记已决策** 与 **弃用** 操作（Web 与 Android 同步）。",
                "**枢纽强对比默认大小**：Web 与 Android 的 Force/3D 图谱统一默认 **枢纽强对比**（`4–34 px / linear / 0.90×`）。"
              ]
            }
          ]
        },
        {
          id: "scoped-roadmaps",
          title: "项目级与作用域路线图",
          blocks: [
            {
              type: "p",
              text: "打开 **地图** 默认进入全视口零滚动的 **路线图（Roadmap）** 视图与单行紧凑工具栏。可在「全部项目」与任意固定专题/研究线（`branch:*`）之间切换作用域，自动派生聚焦切片而无需复制节点。"
            },
            {
              type: "list",
              items: [
                "**分支泳道复用**：子研究线自动复用纵向泳道空间，复杂长项目依然清晰紧凑。",
                "**14 天停滞红虚线暂停标**：连续 ≥14 天（UTC）无推进的泳道在 Web 与 Android 同步标出红虚线 `||` 暂停标记。",
                "**分段自适应软上限**：采用 `linear → sqrt` 软预算，小图舒展、大图收敛。"
              ]
            }
          ]
        },
        {
          id: "diff-accept-flow",
          title: "一键更新与 Diff 原子采纳",
          blocks: [
            {
              type: "p",
              text: "配置了自动计划任务的项目会在 **地图 › 路线图** 直接显示 **↻ 更新路线图** 按钮（受 `can_edit` 权限保护）。点击后派发更新轮次并生成建议提案，不会静默覆盖现有路线图。"
            },
            {
              type: "admonition",
              kind: "important",
              title: "人工专用规则（roadmap_proposal_human_only）",
              body: "路线图修改提案始终禁止自动审批。请在 Web 或 Android 审阅 **Current vs Proposed Diff**（`+ 新增` / `− 移除` 高亮），确认无误后点击 **采纳** 原子落盘（含过期冲突拦截）。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 3. 安全模型、权限与自动审批
    // =========================================================================
    {
      id: "autonomy-security",
      shortTitle: "安全与自动审批",
      title: "安全模型、权限与自动审批",
      subtitle: "三轴授权（凭证 × 项目 6 项能力 × GPU 作用域）、默认关闭策略、off/shadow/auto 与不可绕过的 7 条安全规则。",
      tags: ["三轴授权", "7 条安全规则", "自动审批", "沙箱安全"],
      sections: [
        {
          id: "three-axis-auth",
          title: "三轴授权模型与默认安全基线",
          blocks: [
            {
              type: "p",
              text: "每个请求必须同时通过三道独立门禁：**Axis 1 凭证通道上限** × **Axis 2 项目 6 项能力** × **Axis 3 硬件/GPU 作用域**。服务器默认仅绑定 `127.0.0.1`（无账号认证时拒绝启动公网监听）；GPU 探测、用户插件、自动审批、Auto-Research、Cloudflare Tunnel 与可选官方插件全部**默认关闭**。"
            },
            {
              type: "table",
              headers: ["安全轴", "控制维度", "关键默认与硬边界"],
              rows: [
                ["**Axis 1 · 凭证**", "浏览器会话 / `arka_…`（`read`/`write`/`admin`/`settings:write`） / 任务只读令牌 / 配对手机 `arkm_…`", "仅浏览器会话可写 `/api/org/*`、管令牌与开终端；`write` 剥离项目管理权"],
                ["**Axis 2 · 项目**", "`edit_graph`、`edit_files`、`run_agents`、`use_gpu`、`manage_project`、`manage_members`", "未授权项目统一 `404` 防枚举；`org viewer` 全局只读；`write` 默认 `use_gpu: false`"],
                ["**Axis 3 · 硬件**", "`gpu_servers.yaml` 五级作用域（`owner`/`users`/`projects`/`project`/`all`）", "多用户模式默认 `owner` 私有；非管理员自动脱敏 SSH 主机/端口/路径"],
                ["**沙箱与隔离**", "Linux 账号隔离、插件 `iframe` 沙箱、订阅导入净化", "严禁 `root` 终端；插件 `connect-src 'none'`；订阅导入 `O_NOFOLLOW` + 8 MiB + 脱敏"]
              ]
            }
          ]
        },
        {
          id: "auto-approval-redlines",
          title: "自动审批三档模式与不可绕过的 7 条安全规则",
          blocks: [
            {
              type: "p",
              text: "个人助手自动审批默认关闭，提供三档模式：**`off`**（纯人工）、**`shadow`**（影子演练记录建议不写入）与 **`auto`**（仅低风险事项进入 **60 秒冷静期**，支持一键取消/撤回、保留待处理未读记录、**弃用（Dismiss）** 决策及严格跨阶段隔离）。以下 **7 条确定性 Go 安全规则** 不可被 LLM 置信度或偏好学习覆盖："
            },
            {
              type: "table",
              headers: ["#", "规则标识", "不可绕过安全保障"],
              rows: [
                ["1", "`p0_importance`", "P0 最高优先级事项永不自动审批"],
                ["2", "`explicit_human_tag`", "带 `needs:human` 或 `auto-approve:never` 标签强制人工处理"],
                ["3", "`high_risk_domain`", "拦截生产部署、`systemctl` / `ark-server@`、删库、`rm -rf`、force-push、公开发布、凭证权限与付费操作"],
                ["4", "`no_recommended_option`", "开放决策缺少明确推荐选项时永不自动拍板"],
                ["5", "`open_comments_or_failed_checks`", "存在未通过声明核验或未解决人工批注时强制拦截"],
                ["6", "`consecutive_limit`", "防自审批循环与连续自动审批次数熔断上限"],
                ["7", "`roadmap_proposal_human_only`", "路线图修改提案必须在 **地图 › 路线图** 由真人确认"]
              ]
            }
          ]
        },
        {
          id: "rsi-loop",
          title: "自动研究（Auto-Research / RRSI，默认关闭）",
          blocks: [
            {
              type: "p",
              text: "**自动研究（Auto-Research / RRSI）**内置收敛曲线、运行历史与暂停/继续/停止控制（Web 与 Android 同步），并强制执行 **5 条安全规则**：`readonly_path`、`leakage`、`budget_exhausted`、`protected_branch_or_governance`、`stall_or_target`。"
            },
            {
              type: "admonition",
              kind: "note",
              title: "版本边界说明",
              body: "`v2.5.2` 已包含上述自动研究功能与 5 条安全规则；`HistorySnapshot` 退火预算 `b_t`、`prune_set` 硬拒、只读 `eval_command` 校验器与独立 Critic 钩子属于主干后续 **`v2.5.3` 计划/开发中** 能力，尚未打入 `v2.5.2` 安装包。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 4. 工作台定制、活文档与插件
    // =========================================================================
    {
      id: "home-and-plugins",
      shortTitle: "主页、活文档与插件",
      title: "工作台定制、活文档与插件生态",
      subtitle: "自定义 12 栏首页与总看板、跨端同步 Token 曲线、活文档与单节点只读分享链接，以及沙箱插件 Manifest v2 与菜单扩展。",
      tags: ["12 栏主页", "活文档", "homeWidgets", "沙箱插件"],
      sections: [
        {
          id: "home-layout-and-prefs",
          title: "12 栏自定义主页、主题与 Token 曲线",
          blocks: [
            {
              type: "p",
              text: "通过双列 **主页布局** 编辑器（左侧 12 栏交互线框预览 + 右侧控件芯片开关，防重叠自动推下）分别定制单项目首页与跨项目总看板（单用户持久化上限 **8,192 B**）。**Style Design** 提供 6 套内置风格与亮/暗成对主题；**Token 曲线** 平滑系数（EMA `0.0–0.95`）、`linear|sqrt|log` 纵轴与默认窗口均随账号跨 Web、桌面与 Android 同步。"
            }
          ]
        },
        {
          id: "living-docs-sharing",
          title: "活文档、富媒体预览与单节点分享",
          blocks: [
            {
              type: "list",
              items: [
                "**Markdown 活文档**：支持表格、KaTeX 公式、Mermaid 图表、`[[节点引用]]`、分栏同步滚动与可选 **节点 Git 文本历史**（默认关闭）。",
                "**沙箱 HTML 与 PDF 灯箱**：HTML 附件经剥离认证 Cookie 的隔离代理预览（链接有效期 **30 分钟**，打开期间自动续期）；PDF 支持全屏灯箱与 `>=20 MiB` 体积提示。",
                "**导出与公开只读分享**：可导出 Markdown+媒体 ZIP 包或完整项目备份 ZIP；任意单个节点可生成**只读、可吊销**的公开分享链接，不暴露其余项目内容。"
              ]
            }
          ]
        },
        {
          id: "home-widgets-api",
          title: "官方可选插件与 Manifest v2（contributes.homeWidgets）",
          blocks: [
            {
              type: "p",
              text: "可选官方插件默认关闭，可在 **设置 → 插件** 按需启用：**Git Graph**（只读跨设备统一仓库卡片与 Unified/Split Diff）与 **便签看板（Sticky Notes Board）**（将活文档节点固定至首页智能密铺便签）。第三方插件运行在无 `allow-same-origin`、`connect-src 'none'` 的沙箱 `iframe` 中（包上限 **2 MB**），可声明 12 项细粒度权限、自定义控件及 **9 处菜单扩展点**（`node/context`、`resource/context`、`session/context`、`explorer/context`、`topic/context`、`home/widget/context`、`inspector/title`、`editor/title`、`statusBar/menu`）。"
            },
            {
              type: "code",
              lang: "json",
              title: "plugin.json — contributes.homeWidgets 示例",
              code: `{
  "manifest_version": 2,
  "id": "ops-radar",
  "name": "Ops Radar",
  "version": "1.0.0",
  "entry": "index.html",
  "permissions": ["project:read"],
  "contributes": {
    "homeWidgets": [
      {
        "id": "deploy_status",
        "titles": { "en": "Deploy Status", "zh": "部署状态" },
        "entry": "widgets/deploy.html",
        "defaultW": 6,
        "defaultH": 4,
        "minW": 3,
        "maxW": 12,
        "scopes": ["project", "global"]
      }
    ]
  }
}`
            },
            {
              type: "admonition",
              kind: "note",
              title: "分插件统一设置子视图（v2.5.3 计划中）",
              body: "按插件拆分的 `#/settings/plugins/<pluginId>` 声明式设置页与 `prefs.plugin_configs` 账号同步覆写属于 `v2.5.3` 开发分支能力，尚未随 `v2.5.2` 发布。"
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 5. 远程服务器部署
    // =========================================================================
    {
      id: "server-setup",
      shortTitle: "远程服务器部署",
      title: "远程服务器部署",
      subtitle: "在 Linux 服务器上无头部署 ark-server：一键脚本或手动安装、systemd 用户态常驻、以及生产级 Caddy / Nginx HTTPS 反代配置。",
      tags: ["install.sh", "systemd", "Caddy", "Nginx", "WebSocket"],
      sections: [
        {
          id: "install-server",
          title: "安装方式选择",
          blocks: [
            {
              type: "p",
              text: "推荐使用官方无依赖的 `install.sh` 一键脚本：它会自动检测 CPU 架构（amd64/arm64）、下载最新 Release 并校验 `SHA256SUMS.txt`、写入权限为 `0600` 的配置与密码文件，并注册 `ark-server@.service`。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "一键安装（推荐）",
                  lang: "bash",
                  code: `# 1) 仅部署 ark-server（配合 Caddy/Nginx 提供 HTTPS）：
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode server \\
  --instance main \\
  --root ~/ark/projects \\
  --private-dir ~/ark/private \\
  --port 8890 \\
  --public-url https://ark.example.com

# 2) 在同一台 GPU 服务器上同时部署 ark-server + ark-worker：
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode both \\
  --port 8890 \\
  --public-url https://ark.example.com \\
  --worker-token "$ARK_TOKEN" \\
  --worker-dir /data/workspace \\
  --worker-name gpu-node-1

# 提示：追加 --dry-run 可先预览计划执行的所有步骤，不修改任何文件。`
                },
                {
                  label: "手动 .tar.gz / .deb",
                  lang: "bash",
                  code: `# --- 方式 A：Linux .tar.gz 压缩包 ---
VER="2.5.2"   # 替换为最新 Release 版本号
curl -fsSLO "https://github.com/MasterYip/ARK-Studio/releases/download/v\${VER}/ark-server-\${VER}-linux-amd64.tar.gz"
curl -fsSLO "https://github.com/MasterYip/ARK-Studio/releases/download/v\${VER}/SHA256SUMS.txt"
sha256sum -c SHA256SUMS.txt --ignore-missing

tar -xzf "ark-server-\${VER}-linux-amd64.tar.gz"
install -m 0755 "ark-server-\${VER}-linux-amd64/ark-server" ~/.local/bin/ark-server

# --- 方式 B：Ubuntu / Debian .deb 包（安装至 /usr/bin/ark-server） ---
sudo apt install "./ark-server_\${VER}_amd64.deb"

# 初始化组织数据库、管理员账号与 server.json（交互式隐藏密码输入）：
ark-server server-init \\
  --config ~/.config/arkstudio/main.json \\
  --data-dir ~/.local/share/arkstudio/main \\
  --owner admin \\
  --port 8890 \\
  --public-url https://ark.example.com`
                },
                {
                  label: "从源码编译 (Go 1.27+)",
                  lang: "bash",
                  code: `git clone https://github.com/MasterYip/ARK-Studio.git ~/ARK-Studio
cd ~/ARK-Studio/ark_studio/server

# 生成内嵌 Web UI 资源并编译单二进制：
go generate ./...
go build -o ~/.local/bin/ark-server ./cmd/ark-server

~/.local/bin/ark-server version`
                }
              ]
            },
            {
              type: "admonition",
              kind: "important",
              title: "默认仅监听环回地址的安全保障",
              body: "`ark-server` 默认仅绑定 `127.0.0.1`，且**禁止在未开启账号认证的情况下监听 `0.0.0.0`**。生产环境请始终保持 `host: \"127.0.0.1\"`，并由前置 Caddy 或 Nginx 负责 HTTPS 终结。"
            }
          ]
        },
        {
          id: "server-json",
          title: "完整 server.json 配置示例",
          blocks: [
            {
              type: "p",
              text: "请将实例配置存放在代码仓库之外（例如 `~/.config/arkstudio/main.json`，权限 `0600`）。JSON 中的相对路径会相对于该配置文件目录解析；命令行显式参数优先级高于 JSON。"
            },
            {
              type: "code",
              lang: "json",
              title: "~/.config/arkstudio/main.json",
              code: `{
  "root": "/srv/ark/data/projects",
  "org_db": "/srv/ark/data/org.sqlite3",
  "private_dir": "/srv/ark/data/private",
  "sessions_root": "/srv/ark/data/agent-sessions",
  "gpu_servers_config": "/srv/ark/data/private/gpu_servers.yaml",
  "gpu_queue_db": "/srv/ark/data/gpu-queue.sqlite3",
  "blackbox_dir": "/srv/ark/data/blackbox",
  "require_auth": true,
  "host": "127.0.0.1",
  "port": 8890,
  "public_url": "https://ark.example.com",
  "trust_proxy": true,
  "no_demo": true
}`
            },
            {
              type: "admonition",
              kind: "warning",
              title: "谨慎开启 trust_proxy",
              body: "仅当 `ark-server` 只能通过受信任的反向代理访问（例如仅绑定 `127.0.0.1`）时，才应设置 `\"trust_proxy\": true`，以允许 ARK 读取 `X-Forwarded-For` / `X-Forwarded-Proto` / `X-Forwarded-Prefix`。"
            }
          ]
        },
        {
          id: "systemd",
          title: "systemd 用户态托管与 Linger 保活",
          blocks: [
            {
              type: "p",
              text: "使用模板单元 `ark-server@.service` 可在同一台机器上隔离运行多个实例（如 `main`、`staging`），日常重启无需 `sudo` 权限。"
            },
            {
              type: "code",
              lang: "systemd",
              title: "~/.config/systemd/user/ark-server@.service",
              code: `[Unit]
Description=ARK Studio server (%i)
After=network-online.target
Wants=network-online.target
StartLimitIntervalSec=60
StartLimitBurst=5

[Service]
Type=simple
WorkingDirectory=%h
ExecStart=%h/.local/bin/ark-server serve --config %h/.config/arkstudio/%i.json
Restart=on-failure
RestartSec=3
TimeoutStopSec=20
KillMode=control-group
UMask=0077

[Install]
WantedBy=default.target`
            },
            {
              type: "code",
              lang: "bash",
              title: "启用服务、开启 Linger 与健康检查",
              code: `# 重载单元并启动 main 实例：
systemctl --user daemon-reload
systemctl --user enable --now ark-server@main.service

# 关键一步：开启 linger，确保退出 SSH 后服务不停止且开机自启：
sudo loginctl enable-linger "$USER"

# 日常运维命令：
systemctl --user status ark-server@main.service
systemctl --user restart ark-server@main.service
journalctl --user -u ark-server@main.service -f

# 健康检查（需确认 ok: true 且 auth_required: true）：
curl --fail -s http://127.0.0.1:8890/api/health | python3 -m json.tool`
            },
            {
              type: "admonition",
              kind: "tip",
              title: "重启升级不中断运行中的智能体会话",
              body: "服务端托管的 Claude Code 与 Codex app-server 会话运行在 `ark-server session-relay` 守护进程下，重启或升级 `ark-server@main.service` 时正在工作的智能体不会中断，新进程启动后会自动重新接管。"
            }
          ]
        },
        {
          id: "caddy",
          title: "生产级 HTTPS 反向代理（Caddy 与 Nginx）",
          blocks: [
            {
              type: "p",
              text: "ARK Studio 同时使用了 **WebSocket**（远程 Worker 桥接与网页终端）、**NDJSON / SSE 流式输出**（实时智能体日志与对话）以及 **大体积媒体上传**。反向代理必须支持 WebSocket 升级、关闭代理缓冲（`proxy_buffering off`）并放宽上传体积至 `50M`。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "Caddy（自动 HTTPS）",
                  lang: "caddy",
                  code: `# /etc/caddy/Caddyfile — 自动签发 Let's Encrypt 证书并原生支持 WebSocket

# 方式 A：独立子域名（推荐）
ark.example.com {
    request_body {
        max_size 50MB
    }
    reverse_proxy 127.0.0.1:8890 {
        # 立即刷新 SSE / NDJSON 流，不缓冲
        flush_interval -1
    }
}

# 方式 B：子路径部署（同时在 server.json 设置 "public_url": "https://lab.example.com/ark/"）
# lab.example.com {
#     handle_path /ark/* {
#         reverse_proxy 127.0.0.1:8890 {
#             header_up X-Forwarded-Prefix /ark
#             flush_interval -1
#         }
#     }
# }`
                },
                {
                  label: "Nginx（WebSocket + 50M）",
                  lang: "nginx",
                  code: `# /etc/nginx/sites-available/ark.conf
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

server {
    listen 443 ssl http2;
    server_name ark.example.com;

    ssl_certificate     /etc/letsencrypt/live/ark.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/ark.example.com/privkey.pem;

    # 允许图片、视频与导出包上传（避免 413 Request Entity Too Large）
    client_max_body_size 64M;   # 对齐 base64 上传上限 64 MB；大视频流式上传可调至 2G

    location / {
        proxy_pass http://127.0.0.1:8890;
        proxy_http_version 1.1;

        # 必须：远程 Worker WSS 与网页终端 WebSocket 升级头
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # 必须：关闭缓冲，确保 NDJSON 日志流与长轮询实时送达
        proxy_buffering off;
        proxy_read_timeout 600s;
        proxy_send_timeout 600s;
    }
}`
                },
                {
                  label: "SSH 隧道（无域名私密访问）",
                  lang: "bash",
                  code: `# 暂无公网域名时，通过 SSH 端口转发安全访问：
ssh -N -L 8890:127.0.0.1:8890 user@your-server

# 然后在本机浏览器打开 http://127.0.0.1:8890/
# 传输层由 SSH 加密，ARK 依然会校验账号登录。`
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 6. 设备组网：Tunnel 与远程 Worker
    // =========================================================================
    {
      id: "device-networking",
      shortTitle: "设备组网 (Tunnel/Worker)",
      title: "设备组网：桌面直连、Tunnel 与远程 Worker",
      subtitle: "推荐先用桌面端零命令图形化接入；无头 Linux/GPU 机器可通过主动出站 WSS 的 ark-worker 接入，统一支持会话软亲和、device CLI/MCP 与跨设备 Git Diff。",
      tags: ["Tunnel", "ark-worker", "ark-server device", "MCP"],
      sections: [
        {
          id: "tunnel-devices",
          title: "桌面零命令接入、「我的设备」与 Tunnel 操作",
          blocks: [
            {
              type: "admonition",
              kind: "tip",
              title: "日常使用个人电脑？优先桌面端零命令接入",
              body: "安装 ARK Studio 桌面应用后连接远程服务器，在界面勾选需要开放的本地项目目录即可自动通过出站 WSS 注册上线，无需手写 Token、无需开放公网端口。"
            },
            {
              type: "p",
              text: "在 **设置 → 个人 → 我的设备** 中，ARK 统一管理远程 Tunnel 电脑与手机扫码配对（实时汇报系统、版本、同步文件数与最近在线时间）。离线旧电脑默认从会话下拉框隐藏（除非当前会话已绑定），并可一键 **遗忘**（`DELETE /api/devices/{id}`）。新建会话可选择 **仅在服务器运行** 或绑定在线远程电脑（**会话软亲和**）。"
            },
            {
              type: "code",
              lang: "bash",
              title: "ark-server device CLI 常用命令",
              code: `# 列出当前令牌可见的在线 Tunnel 设备
ark-server device list

# 在远程电脑上直接执行命令
ark-server device exec --cwd /data/research --timeout 120 dev-laptop -- pytest -q

# 跨设备浏览、查看与拷贝文件
ark-server device ls dev-laptop /data/research
ark-server device cat dev-laptop /data/research/configs/eval.yaml
ark-server device cp ./results.csv gpu-01:/data/runs/results.csv

# 后台分离任务生命周期管理
ark-server device job launch gpu-01 -- python3 train.py
ark-server device job poll gpu-01 <job_id>
ark-server device job logs gpu-01 <job_id>`
            },
            {
              type: "table",
              headers: ["入口", "标识", "用途"],
              rows: [
                ["MCP 工具", "`ark_device_list`, `ark_device_exec`, `ark_device_job`, `ark_device_fs`", "供全部 9 类驱动 / 12 个内置 ACP 引擎结构化调用"],
                ["REST 接口", "`$ARK_URL/api/agent/v1/devices/<id>/exec|jobs|fs`", "受调用令牌作用域约束的 HTTP 接口"],
                ["安全边界", "`--read-only` / `--no-exec`", "禁用回写本地或禁止远程命令执行（默认仅出站 WSS）"],
                ["Git Diff", "官方插件 **Git Graph**", "多台设备上同一仓库自动合并，支持 Unified/Split Diff"]
              ]
            }
          ]
        },
        {
          id: "remote-worker",
          title: "工作原理",
          blocks: [
            {
              type: "p",
              text: "`ark-server worker`（及其快捷命令 `ark-worker`）将本地目录以亚秒级延迟双向镜像到 ARK 服务器，并支持服务端智能体非阻塞地触发本地构建与测试命令。因为 Worker **主动向服务器发起出站 WSS 连接**，可以无痛穿透校园网 NAT 与企业防火墙。"
            },
            {
              type: "diagram",
              title: "远程 Worker 出站 HTTPS/WSS 桥接流程",
              svg: WORKER_SVG_ZH
            },
            {
              type: "admonition",
              kind: "tip",
              title: "日常使用桌面客户端？零命令即可接入",
              body: "在 Windows / macOS / Linux 桌面端登录远程服务器后，客户端会自动接入本机，并在 **设置 → 远程电脑访问** 中图形化勾选多个项目目录，无需手动敲 `ark-worker`。`ark-worker` 主要用于 **无头 Linux 服务器、算力节点或需要 systemd 长期常驻的场景**。"
            }
          ]
        },
        {
          id: "create-token",
          title: "第一步：在设置中生成个人令牌（arka_...）",
          blocks: [
            {
              type: "steps",
              items: [
                {
                  title: "打开 设置 → 个人 → 智能体访问（Tokens）",
                  desc: "登录你的 ARK 服务器（`https://ark.example.com`），进入个人令牌管理页。"
                },
                {
                  title: "新建 Write 权限个人令牌",
                  desc: "填好易于区分的备注（如 `worker-gpu-node-1`），选择 **Write** 权限（若仅使用 `--read-only --no-exec` 可选 **Read**），复制仅展示一次的 `arka_...` 令牌。"
                },
                {
                  title: "通过环境变量导入（避免明文留在脚本与历史中）",
                  desc: "在当前终端导出 `ARK_TOKEN`，供 `install.sh` 或 `ark-worker` 自动读取。"
                }
              ]
            },
            {
              type: "code",
              lang: "bash",
              title: "在终端中设置环境变量",
              code: `export ARK_URL="https://ark.example.com"
export ARK_TOKEN="arka_粘贴你的个人令牌"`
            }
          ]
        },
        {
          id: "one-line",
          title: "第二步：一键安装并启动 Worker 服务",
          blocks: [
            {
              type: "p",
              text: "执行 `install.sh --mode worker` 会自动安装 `ark-server` 与 `ark-worker`、生成权限为 `0600` 的环境文件 `~/.config/arkstudio/worker-<名称>.env`，并启用 `ark-worker@<名称>.service`。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "单目录接入",
                  lang: "bash",
                  code: `curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode worker \\
  --worker-server https://ark.example.com \\
  --worker-token "$ARK_TOKEN" \\
  --worker-dir /data/workspace \\
  --worker-name gpu-node-1`
                },
                {
                  label: "多目录接入（可重复传参）",
                  lang: "bash",
                  code: `# 多次传入 --worker-dir，自动为每个目录生成独立 systemd 实例：
#   -> ark-worker@lab-box-repo-a.service   （显示名：lab-box/repo-a）
#   -> ark-worker@lab-box-datasets.service （显示名：lab-box/datasets）
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode worker \\
  --worker-server https://ark.example.com \\
  --worker-token "$ARK_TOKEN" \\
  --worker-name lab-box \\
  --worker-dir /data/repo-a \\
  --worker-dir /data/datasets`
                },
                {
                  label: "同机部署 Server + Worker",
                  lang: "bash",
                  code: `# 一条命令同时拉起 ark-server 和本机 ark-worker：
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode both \\
  --port 8890 \\
  --public-url https://ark.example.com \\
  --worker-server https://ark.example.com \\
  --worker-token "$ARK_TOKEN" \\
  --worker-dir /data/research \\
  --worker-name main-gpu`
                }
              ]
            }
          ]
        },
        {
          id: "manual-cli",
          title: "第三步：手动 CLI 运行示例（ark-server worker / ark-worker）",
          blocks: [
            {
              type: "p",
              text: "你也可以直接在终端或 `tmux` 中前台运行 Worker。`ark-worker ...` 与 `ark-server worker ...` 参数完全一致。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "标准双向模式",
                  lang: "bash",
                  code: `# 自动读取环境变量 ARK_TOKEN（或 ARK_AGENT_TOKEN）：
ARK_TOKEN="arka_..." ark-server worker \\
  --server https://ark.example.com \\
  --dir /data/my-project \\
  --name lab-workstation \\
  --sync-ms 250`
                },
                {
                  label: "只读镜像模式",
                  lang: "bash",
                  code: `# 仅把本地文件镜像到服务器，拒绝服务端反向写回修改与命令执行：
ARK_TOKEN="arka_..." ark-worker \\
  --server https://ark.example.com \\
  --dir /mnt/shared/datasets \\
  --name dataset-mirror \\
  --read-only \\
  --no-exec`
                },
                {
                  label: "禁用远程命令执行",
                  lang: "bash",
                  code: `# 允许读写同步文件，但禁止远程执行本机 Shell 命令：
ARK_TOKEN="arka_..." ark-worker \\
  --server https://ark.example.com \\
  --dir ~/papers/icml2026 \\
  --name laptop-docs \\
  --no-exec`
                },
                {
                  label: "自签名测试服 (--insecure)",
                  lang: "bash",
                  code: `# 仅限内网自签名证书测试环境，跳过 TLS 校验：
ARK_TOKEN="arka_..." ark-worker \\
  --server https://192.168.1.50:8443 \\
  --dir /tmp/test-ws \\
  --name staging-box \\
  --insecure`
                }
              ]
            },
            {
              type: "table",
              headers: ["参数", "默认值", "说明"],
              rows: [
                ["`--server <url>`", "`$ARK_URL`", "ARK 服务器 HTTPS 地址（必填）"],
                ["`--token <arka_...>`", "`$ARK_TOKEN` / `$ARK_AGENT_TOKEN`", "个人智能体令牌（建议用环境变量传入）"],
                ["`--dir <path>`", "`.`", "要镜像并暴露的本地工作目录"],
                ["`--name <label>`", "本机主机名", "在 ARK 设备监控面板中的显示名称"],
                ["`--id <id>`", "自动生成", "可选的固定 Worker ID"],
                ["`--sync-ms <ms>`", "`250`", "增量变更轮询周期（毫秒，最低 `50`）"],
                ["`--read-only`", "`false`", "只读镜像：仅上传本地变更，不应用服务端编辑"],
                ["`--no-exec`", "`false`", "禁止服务端在此机器上执行远程命令"],
                ["`--insecure`", "`false`", "跳过 HTTPS 证书校验（仅限内网自签名测试服）"]
              ]
            }
          ]
        },
        {
          id: "worker-systemd",
          title: "使用 systemd 管理 ark-worker@.service",
          blocks: [
            {
              type: "p",
              text: "每个 Worker 实例通过 `~/.config/arkstudio/worker-<实例名>.env` 加载配置，断网或重启后会自动重连（`Restart=always`、`RestartSec=3`）。"
            },
            {
              type: "code",
              lang: "bash",
              title: "Worker 日常运维命令",
              code: `# 查看本机所有已注册的 Worker 服务：
systemctl --user list-units "ark-worker@*"

# 查看某个 Worker 的运行状态与实时日志：
systemctl --user status ark-worker@gpu-node-1.service
journalctl --user -u ark-worker@gpu-node-1.service -f

# 轮换令牌或修改参数后重启：
nano ~/.config/arkstudio/worker-gpu-node-1.env
systemctl --user restart ark-worker@gpu-node-1.service

# 停止并移除开机自启：
systemctl --user disable --now ark-worker@gpu-node-1.service`
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 7. 多用户、权限与热备
    // =========================================================================
    {
      id: "multi-user",
      shortTitle: "多用户、权限与热备",
      title: "多用户、权限与热备",
      subtitle: "配置团队账号体系、按项目授权、Linux 会话隔离、一致性冷备，以及每 5 分钟同步一次的热备容灾切换。",
      tags: ["server-init", "角色权限", "Linux 隔离", "备份恢复", "热备"],
      sections: [
        {
          id: "init-org",
          title: "初始化组织数据库与管理员",
          blocks: [
            {
              type: "p",
              text: "在新服务器上运行一次 `ark-server server-init`：它会创建组织库 `org.sqlite3`（使用加盐 **PBKDF2-SHA256** 保存密码哈希）并写入不包含明文密码的 `server.json`。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "交互式初始化",
                  lang: "bash",
                  code: `ark-server server-init \\
  --config ~/.config/arkstudio/main.json \\
  --data-dir ~/.local/share/arkstudio/main \\
  --owner admin \\
  --port 8890 \\
  --public-url https://ark.example.com
# 命令会提示你以隐藏输入方式设置初始管理员密码。`
                },
                {
                  label: "无人值守初始化",
                  lang: "bash",
                  code: `# 将初始密码写入 0600 临时文件，初始化完成后立即删除：
(umask 077 && printf '%s' 'StrongRandomPass!2026' > /tmp/init.pw)

ark-server server-init \\
  --config ~/.config/arkstudio/main.json \\
  --data-dir ~/.local/share/arkstudio/main \\
  --owner admin \\
  --password-file /tmp/init.pw

rm -f /tmp/init.pw`
                }
              ]
            },
            {
              type: "p",
              text: "服务启动后，在网页 **设置 → 管理员（Admin）** 中创建团队成员、分组和项目授权。后续在界面中修改的密码会直接持久化到 `org.sqlite3`，重启后依然生效。"
            }
          ]
        },
        {
          id: "roles-grants",
          title: "组织角色、项目授权与 Linux 隔离",
          blocks: [
            {
              type: "table",
              headers: ["组织角色", "全局能力", "项目权限（`read` / `write` / `admin`）"],
              rows: [
                ["`owner`", "最高管理员、审计日志、Linux 隔离与模型账号管理", "自动拥有所有项目 `admin` 权限"],
                ["`admin`", "管理成员、团队、授权、GPU 服务器连接详情与终端开关", "自动拥有所有项目 `admin` 权限"],
                ["`member`", "仅访问被授权的项目；独立管理个人令牌与私密凭据", "按项目授予 `read`、`write` 或 `admin`"],
                ["`viewer`", "跨组织只读查看；不可启动或干预智能体会话", "上限为 `read`"]
              ]
            },
            {
              type: "p",
              text: "在多人共享的 Linux 服务器上，**设置 → 管理员 → 智能体会话与 Linux 账号** 默认开启会话隔离：每位成员启动的编码智能体会通过非交互 `sudo` 在其专属 Linux 账号下运行（未映射时默认拒绝启动，绝不回落至服务主账号）。"
            },
            {
              type: "code",
              lang: "bash",
              title: "可选：为网页终端创建独立的低权限 Linux 账号",
              code: `# 为 设置 > 管理员 > 终端 创建专用非特权账号：
sudo useradd --create-home --shell /bin/bash ark-term

# 允许 ARK 服务账号（如 ark）免密切换到 ark-term：
echo 'ark ALL=(ark-term) NOPASSWD: SETENV: /usr/bin/env' | sudo tee /etc/sudoers.d/ark-term

# 授予项目目录 ACL 读写权限：
sudo setfacl -R -m u:ark-term:rwX -m d:u:ark-term:rwX /srv/ark/data/projects`
            }
          ]
        },
        {
          id: "backup-restore",
          title: "一致性备份与恢复",
          blocks: [
            {
              type: "p",
              text: "备份时务必同时打包**完整数据目录**（各项目 SQLite、附件 `assets/`、节点历史 `history.git/`、`org.sqlite3`、`private/` 密钥目录、`gpu-queue.sqlite3`）与 **`server.json`**。仅备份 SQLite 快照会丢失附件和 Git 历史。"
            },
            {
              type: "code",
              lang: "bash",
              title: "一致性冷备脚本",
              code: `umask 077
mkdir -p ~/ark-backups
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"

systemctl --user stop ark-server@main.service
tar -czf "$HOME/ark-backups/ark-main-\${STAMP}.tar.gz" \\
  -C "$HOME" .local/share/arkstudio/main .config/arkstudio/main.json
systemctl --user start ark-server@main.service

sha256sum "$HOME/ark-backups/ark-main-\${STAMP}.tar.gz"`
            },
            {
              type: "admonition",
              kind: "warning",
              title: "妥善保管 private/ 加密主密钥",
              body: "`org.sqlite3` 中的个人模型 API Key 等加密凭据使用 `private/` 目录中的本机密封密钥加解密。若恢复时缺失 `private/`，已保存的加密凭据将无法解密。"
            }
          ]
        },
        {
          id: "standby",
          title: "热备服务器与故障切换 (Standby)",
          blocks: [
            {
              type: "p",
              text: "仓库 `scripts/standby/` 提供了开箱即用的异机热备方案：主节点每 5 分钟通过 SQLite 在线备份 API + `rsync` 同步至备机，备机每天保留 7 份经 `PRAGMA integrity_check` 校验的硬链接快照。备机通过 `ARK_READ_ONLY=1` 运行在只读模式（写请求返回 `503 STANDBY_READ_ONLY`），关闭 GPU 队列与隧道避免脑裂。"
            },
            {
              type: "code",
              lang: "bash",
              title: "热备巡检、升主与回切命令",
              code: `# 1) 在备机查看角色、同步延迟与版本一致性：
ark-failover.sh status
curl -fsS http://127.0.0.1:8891/api/health   # 预期包含 "read_only": true

# 2) 在主节点查看 5 分钟同步定时器日志：
journalctl --user -u ark-standby-sync -n 50

# 3) 主节点故障时，在备机执行显式升主（脚本会自动确认主节点已失联）：
ark-failover.sh promote --approved

# 4) 主节点修复后，在当前升主节点执行回切，将增量写回主节点：
ark-failover.sh demote`
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 8. 智能体提供方配置
    // =========================================================================
    {
      id: "agent-providers",
      shortTitle: "智能体提供方配置",
      title: "智能体提供方与工作树",
      subtitle: "统一覆盖 7 大原生工具（9 类上下文驱动）、12 个内置 ACP 引擎与 30 个 MCP 工具，配合 Git Worktree 隔离和多账号限额自动切换。",
      tags: ["Claude Code", "Codex", "Gemini CLI", "Worktree", "session-watch"],
      sections: [
        {
          id: "provider-matrix",
          title: "支持的提供方一览",
          blocks: [
            {
              type: "p",
              text: "ARK 注册了 **9 类上下文驱动**（其中 Antigravity 拆分为 ACP 与 Print 双驱动，另含通用 `acp:*` 覆盖 **12 个内置 ACP stdio 引擎**，可通过 `~/.ark/acp-engines.json` 扩展），并统一暴露 **30 个标准 MCP 工具**。系统只读探测本机已安装 CLI（`GET /api/providers`），每个工具支持绑定多个 **模型账号** 并自动限额切换；托管 Claude Code / Codex 会话支持跨重启 `session-relay` 存活。"
            },
            {
              type: "table",
              headers: ["提供方", "CLI 命令", "自动检测的凭据来源", "模型发现方式"],
              rows: [
                ["**Claude Code**", "`claude`", "`ANTHROPIC_API_KEY`、`ANTHROPIC_AUTH_TOKEN`、`~/.claude/.credentials.json`", "`~/.claude/settings.json` + 内置别名 (`opus`/`sonnet`/`haiku`)"],
                ["**Codex CLI**", "`codex`", "`OPENAI_API_KEY`、`CODEX_API_KEY`、`~/.codex/auth.json`", "`~/.codex/config.toml` + `codex debug models`"],
                ["**Gemini CLI**", "`gemini`", "`GEMINI_API_KEY`、`GOOGLE_API_KEY`、`~/.gemini/oauth_creds.json`、Vertex AI", "`gemini --list-models --output-format json`"],
                ["**Antigravity CLI**", "`agy`", "`~/.gemini/antigravity-cli/antigravity-oauth-token`、`GEMINI_API_KEY`", "`agy models` + 推理强度 (`low`..`max`)"],
                ["**Cursor Agent**", "`cursor-agent`", "`CURSOR_API_KEY`（系统钥匙串不读取，显示 `unknown`）", "自定义配置 + 内置模型列表"],
                ["**DeepSeek Harness**", "`dsh`", "`DEEPSEEK_API_KEY`、`TENCENTHUB_API_KEY`、`DSH_API_KEY`", "请求助手接口 `GET {base_url}/models`"],
                ["**OpenCode**", "`opencode`", "各厂商 Key 环境变量、`~/.local/share/opencode/auth.json`", "`opencode models` + `opencode.json`"]
              ]
            }
          ]
        },
        {
          id: "provider-setup",
          title: "各智能体开箱配置命令",
          blocks: [
            {
              type: "tabs",
              tabs: [
                {
                  label: "Claude Code",
                  lang: "bash",
                  code: `# 安装 Claude Code CLI（需 Node.js 20+）：
npm install -g @anthropic-ai/claude-code
claude --version

# 交互登录（或在 ARK 设置 -> 智能体提供方 添加 ANTHROPIC_API_KEY 账号）：
claude /login

# 多账号支持：在 ARK 设置 -> 智能体提供方点击「添加账号」，
# ARK 会为每个订阅账号分配独立的 CLAUDE_CONFIG_DIR 目录，互不干扰。`
                },
                {
                  label: "Codex CLI",
                  lang: "bash",
                  code: `# 安装 OpenAI Codex CLI：
npm install -g @openai/codex
codex --version

# 设备码登录（在远程 SSH 服务器上最方便）：
codex login --device-auth

# Codex >= 0.172 时，ARK 默认以常驻 'codex app-server' 运行会话
# （支持运行中途插话 steer，且 ark-server 重启不中断）。
# 如需强制回退到按轮调用 codex exec：
export ARK_CODEX_APP_SERVER=0`
                },
                {
                  label: "Gemini CLI",
                  lang: "bash",
                  code: `# 1) 安装 Node.js 20+ 与 Gemini CLI：
npm install -g @google/gemini-cli
gemini --version

# 2) 终端登录 Google 账号（或在 设置 -> 智能体 -> Gemini CLI 配置 GEMINI_API_KEY）：
NO_BROWSER=true gemini
# 如使用 Vertex AI，设置 GOOGLE_GENAI_USE_VERTEXAI=true 与 GOOGLE_CLOUD_PROJECT。

# 3) 在 ARK 的 设置 -> 提供方 点击刷新。
# 无头模式权限映射：
#   read_only   -> --approval-mode default（仅读文件，禁止 Shell）
#   plan        -> --approval-mode plan
#   full_access -> --approval-mode yolo`
                },
                {
                  label: "Cursor / DSH / OpenCode",
                  lang: "bash",
                  code: `# --- Antigravity CLI（Google 个人账号推荐使用） ---
curl -fsSL https://antigravity.google/cli/install.sh | bash
agy acp --login

# --- OpenCode ---
curl -fsSL https://opencode.ai/install | bash
opencode auth login
opencode models

# --- Cursor Agent 与 DeepSeek Harness (DSH) ---
# 确保 'cursor-agent' 或 'dsh' 在 PATH 中，并在
#   设置 -> 智能体提供方 -> 添加账号
# 绑定 CURSOR_API_KEY / DEEPSEEK_API_KEY / DSH_API_KEY。`
                }
              ]
            },
            {
              type: "admonition",
              kind: "tip",
              title: "Gemini CLI 环境变量脱敏提示",
              body: "如果 Gemini CLI 开启了 `security.environmentVariableRedaction`，它会自动屏蔽子进程中名称包含 `TOKEN` 的变量。ARK 会同时把会话令牌导出为 `$ARKT`，在 Gemini Shell 中可直接读取 `$ARKT`。"
            }
          ]
        },
        {
          id: "worktrees",
          title: "Git Worktree 并行隔离",
          blocks: [
            {
              type: "p",
              text: "在同一个代码库中并行跑多个编码智能体时，为每个会话分配独立的受管 Git Worktree，避免互相覆盖未提交修改。ARK 默认在仓库同级目录创建 `<repo>-worktrees`（可用 `$ARK_AGENT_WORKTREE_ROOT` 覆盖），并阻止两个活跃会话在未显式传 `allow_shared_worktree: true` 时冲突写入同一工作树（返回 `409`）。"
            },
            {
              type: "code",
              lang: "bash",
              title: "通过 API 创建与查看受管工作树",
              code: `# 基于 main 分支创建独立工作树（分支 agent/ablation-wbg）：
curl -fsS -X POST "$ARK_URL/api/worktrees/create" \\
  -H "Content-Type: application/json" \\
  -b cookies.txt \\
  -d '{"name": "ablation-wbg", "base": "main"}'

# 查看全部工作树、脏文件数及当前占用的会话 ID：
curl -fsS "$ARK_URL/api/worktrees" -b cookies.txt`
            }
          ]
        },
        {
          id: "session-watch",
          title: "同步外部智能体会话记录 (session-watch)",
          blocks: [
            {
              type: "p",
              text: "当你从首页复制启动提示词交给外部 Claude Code / Codex / DSH 运行时，提示词会附带一个 `ark-ses-...` 会话 ID。经用户同意后，可用 `ark-server session-watch` 将本地 JSONL 对话日志增量同步至 ARK。"
            },
            {
              type: "code",
              lang: "bash",
              title: "增量上传外部智能体 JSONL 会话日志",
              code: `export ARK_URL="https://ark.example.com"
export ARK_PROJECT="prj_你的项目ID"
export ARK_TOKEN="arka_你的个人令牌"

# 每 60 秒增量上传一次 Claude / Codex 的会话 JSONL：
ark-server session-watch \\
  --id ark-ses-01abcdef \\
  --file ~/.claude/projects/my-proj/session.jsonl \\
  --agent claude-code \\
  --interval 60

# 或仅执行一次单次上传：
ark-server session-watch --id ark-ses-01abcdef --file ./session.jsonl --once`
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 9. GPU 集群与任务队列
    // =========================================================================
    {
      id: "gpu-cluster",
      shortTitle: "GPU 集群与任务队列",
      title: "GPU 集群与任务队列",
      subtitle: "通过 SSH 实时探测多台 NVIDIA 机器显存与利用率，按显存声明自动排卡混部，并在任务结束后自动唤醒对应智能体会话。",
      tags: ["gpu_servers.yaml", "SSH", "nvidia-smi", "任务队列"],
      sections: [
        {
          id: "yaml",
          title: "完整带注释的 gpu_servers.yaml",
          blocks: [
            {
              type: "p",
              text: "GPU 探测与任务队列**默认关闭且仅限只读**。配置文件按以下优先级读取：`server.json` 中的 `gpu_servers_config`（或 `$ARK_GPU_SERVERS_CONFIG`）→ `$ARK_PRIVATE_DIR/gpu_servers.yaml` → `~/.ark/gpu_servers.yaml`。修改后立即生效，无需重启服务器。"
            },
            {
              type: "code",
              lang: "yaml",
              title: "~/.ark/gpu_servers.yaml（或 $ARK_PRIVATE_DIR/gpu_servers.yaml）",
              code: `# 设为 true 开启只读 nvidia-smi 探测（或启动时传 ARK_GPU_PROBE=1）
enabled: true

defaults:
  port: 22
  user: ubuntu
  timeout_seconds: 8          # 单台主机 SSH 超时时间（1–60 秒）

servers:
  - name: gpu-a               # 唯一名称：字母、数字、点、横线或下划线
    host: gpu-a.lab.internal  # 主机名、IP，或 ~/.ssh/config 中的 Host 别名
    port: 22
    user: ubuntu
    tags: [a100, primary]     # 最多 12 个标签，供提交任务筛选机型
    note: "8x A100-80GB 主训练节点"

  - name: gpu-b
    host: gpu-b.lab.internal
    user: ubuntu
    tags: [h100, fast]
    timeout_seconds: 12       # 对网络较慢的节点单独加长超时
    note: "4x H100-80GB 节点"

  - name: gpu-c
    host: 10.20.0.45
    port: 2222
    user: lab
    tags: [rtx4090, eval]
    note: "端口转发评测机"

# 可选：裸机持久化任务队列（状态落盘 SQLite，服务重启后自动恢复）
queue:
  enabled: true
  state_dir: /tmp/ark-gpu-queue
  poll_seconds: 5
  default_timeout_minutes: 240
  # 同卡混部策略：显存与利用率满足时允许共享同一张卡；
  # 如需整卡独占，请设为 allow_colocation: false 或 max_jobs_per_gpu: 1
  allow_colocation: true
  max_jobs_per_gpu: 0         # 0 表示不额外限制单卡任务数（仅按显存与利用率约束）
  max_utilization_pct: 10     # 仅将新任务调度到利用率 <= 10% 的卡上
  min_free_memory_mb: 1024    # 任务未显式声明显存时的默认门槛
  # 每个任务启动前自动执行的环境初始化命令（如激活 conda / venv）：
  setup: "source ~/miniconda3/etc/profile.d/conda.sh && conda activate research"
  # 自动将 ARK 服务器路径映射为 GPU 节点上的实际路径：
  path_map:
    - from: /mnt/shared/research
      to: /srv/research
  # 注入每个远程任务的非敏感默认环境变量：
  env:
    PYTHONUNBUFFERED: "1"
    OMP_NUM_THREADS: "8"`
            },
            {
              type: "admonition",
              kind: "warning",
              title: "禁止在 YAML 中写入密码或私钥",
              body: "ARK 会直接拒绝包含 `password`、`private_key`、`identity_file`、`secret`、`token` 等字段的配置。SSH 认证完全交由系统 `ssh-agent` 与 `~/.ssh/config` 管理。"
            }
          ]
        },
        {
          id: "ssh-setup",
          title: "配置免密 SSH、连通性测试与项目登记",
          blocks: [
            {
              type: "p",
              text: "ARK 内部以 `BatchMode=yes` 调用 OpenSSH，缺少密钥时会快速失败而不会卡死等待输入。请以运行 `ark-server` 的同一系统用户验证免密登录："
            },
            {
              type: "code",
              lang: "bash",
              title: "配置 ~/.ssh/config 并执行烟雾测试",
              code: `# 1) 生成专用 Ed25519 密钥（若尚未生成）并分发公钥：
ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519_ark -N ""
ssh-copy-id -i ~/.ssh/id_ed25519_ark.pub ubuntu@gpu-a.lab.internal

# 2) 可选：在 ~/.ssh/config 中配置别名与跳板机：
cat <<'EOF' >> ~/.ssh/config
Host gpu-a.lab.internal
  User ubuntu
  IdentityFile ~/.ssh/id_ed25519_ark
  ServerAliveInterval 30
EOF
chmod 600 ~/.ssh/config

# 3) 烟雾测试（必须无任何交互提示且退出码为 0）：
ssh -o BatchMode=yes ubuntu@gpu-a.lab.internal "nvidia-smi --query-gpu=index,name,memory.free --format=csv,noheader"`
            },
            {
              type: "admonition",
              kind: "important",
              title: "每个项目需显式登记允许使用的 GPU 节点",
              body: "即使 `gpu_servers.yaml` 配好了多台机器，**项目也只能看到并调度其 Setup 中登记过的 GPU 节点**（在 **设置 → Setup / 资源** 中新增 `kind: ssh`、`gpu_server: \"gpu-a\"` 的计算资源）。未登记节点会返回 `404 GPU_SERVER_NOT_REGISTERED`。"
            }
          ]
        },
        {
          id: "submit-monitor",
          title: "提交、监控与取消 GPU 任务",
          blocks: [
            {
              type: "p",
              text: "既可在网页 **执行 → GPU** 手动提交，也可让智能体通过 `/api/agent/v1/gpu/jobs` 自动排队。任务进入 `completed`、`errored` 或 `canceled` 终态时，ARK 会自动生成一条 `gpu_job_done` 更新并唤醒提交该任务的智能体会话。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# 1) 提交 2 卡训练任务（每卡声明 24GB 显存，限定标签 a100）：
curl -fsS -X POST "$ARK_URL/api/agent/v1/gpu/jobs" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{
    "job": "wbg-ablation-seed0",
    "task": "T-0001",
    "tags": ["a100"],
    "gpu_count": 2,
    "min_free_memory_mb": 24576,
    "timeout_minutes": 180,
    "work_dir": "/srv/research/predactor",
    "command": "torchrun --nproc_per_node=2 train.py --seed 0 --wbg 1.5",
    "env": {"WANDB_MODE": "offline"}
  }'

# 2) 按状态与名称前缀筛选任务列表：
curl --get -fsS "$ARK_URL/api/agent/v1/gpu/jobs" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  --data-urlencode "status=queued,running,errored" \\
  --data-urlencode "name_prefix=wbg-ablation-" \\
  --data-urlencode "limit=100"

# 3) 拉取远程训练日志末尾 50 行：
curl -fsS "$ARK_URL/api/agent/v1/gpu/jobs/gpu_0123456789abcdef/logs?tail=50" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT"

# 4) 取消排队中或运行中的任务：
curl -fsS -X POST "$ARK_URL/api/agent/v1/gpu/jobs/gpu_0123456789abcdef/cancel" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT"`
                },
                {
                  label: "Python",
                  lang: "python",
                  code: `# 提交 GPU 任务（复用第 06 章的 ark_req 辅助函数）
res = ark_req("POST", "/api/agent/v1/gpu/jobs", {
    "job": "wbg-ablation-seed0",
    "task": "T-0001",
    "tags": ["a100"],
    "gpu_count": 2,
    "min_free_memory_mb": 24576,
    "timeout_minutes": 180,
    "work_dir": "/srv/research/predactor",
    "command": "torchrun --nproc_per_node=2 train.py --seed 0 --wbg 1.5",
    "env": {"WANDB_MODE": "offline"},
})
job_id = res["job"]["id"]
print("已入队任务 ID:", job_id)

# 查询状态与末尾 40 行日志
detail = ark_req("GET", f"/api/agent/v1/gpu/jobs/{job_id}")
print("状态:", detail["job"]["status"], "分配节点:", detail["job"]["server"])

logs = ark_req("GET", f"/api/agent/v1/gpu/jobs/{job_id}/logs?tail=40")
print(logs.get("log", ""))`
                }
              ]
            }
          ]
        },
        {
          id: "gpu-boundaries",
          title: "移动端与资源地图边界说明",
          blocks: [
            {
              type: "list",
              items: [
                "**移动端只读**：出于安全边界限制，Android / 手机端 GPU 队列仅支持只读查看；调度与取消请在桌面端或通过智能体工具完成。",
                "**2D 紧凑网格资源地图（`v2.5.3` 计划/开发中）**：`v2.5.2` 已提供完整资源拓扑图（15 分钟在线窗口）；面向 12+ 台规模的 **2D 紧凑网格布局**与简单版桌面「资源」Tab 处于主干后续版本开发阶段。"
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 10. Agent HTTP API 实战手册
    // =========================================================================
    {
      id: "agent-api",
      shortTitle: "Agent HTTP API 实战手册",
      title: "Agent HTTP API 实战手册",
      subtitle: "可直接复制运行的 curl 与 Python 实战代码：认证头、拉取项目上下文、创建更新节点与提交验收、Base64 上传图片视频、长轮询人类回复以及记录决策。",
      tags: ["/api/agent/v1/*", "curl", "Python", "JSON"],
      sections: [
        {
          id: "auth-headers",
          title: "认证方式与常用请求头",
          blocks: [
            {
              type: "p",
              text: "ARK 的智能体接口是标准的 HTTP+JSON，无需额外 SDK，任何脚本或智能体都能直接调用。每次请求携带个人 `arka_...` 令牌和项目 ID 即可。"
            },
            {
              type: "table",
              headers: ["请求头", "是否必填", "示例与作用"],
              rows: [
                ["`Authorization`", "**必填**", "`Bearer arka_...`（在 设置 → 个人 → 智能体访问 生成）"],
                ["`X-ARK-Project`", "**必填**（多项目）", "`prj_01j9...`（指定目标项目）"],
                ["`X-ARK-Host`", "推荐", "由 `ark-server agent host-id` 生成的 12 位设备指纹，用于解析本机路径"],
                ["`X-ARK-Session`", "可选", "`ark-ses-...`（将写入与 GPU 完工唤醒绑定到当前会话）"],
                ["`X-Agent-Name`", "可选", "`codex-worker-1`（标识来源并接收 `@codex-worker-1` 提及）"]
              ]
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `export ARK_URL="https://ark.example.com"
export ARK_TOKEN="arka_你的个人令牌"
export ARK_PROJECT="prj_你的项目ID"
export ARK_HOST="$(ark-server agent host-id 2>/dev/null || printf 'ark|%s' "$(cat /etc/machine-id)" | sha256sum | cut -c1-12)"

# 校验令牌身份、读写权限与可访问项目列表：
curl -fsS "$ARK_URL/api/agent/v1/whoami" \\
  -H "Authorization: Bearer $ARK_TOKEN"`
                },
                {
                  label: "Python",
                  lang: "python",
                  code: `import json, os, urllib.request

ARK_URL = os.environ["ARK_URL"].rstrip("/")
HEADERS = {
    "Authorization": f"Bearer {os.environ['ARK_TOKEN']}",
    "X-ARK-Project": os.environ["ARK_PROJECT"],
    "X-Agent-Name": "python-agent",
    "Content-Type": "application/json",
}

def ark_req(method, path, payload=None):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(f"{ARK_URL}{path}", data=data, headers=HEADERS, method=method)
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))

print(ark_req("GET", "/api/agent/v1/whoami"))`
                }
              ]
            }
          ]
        },
        {
          id: "context",
          title: "1. 获取项目上下文与工作规则",
          blocks: [
            {
              type: "p",
              text: "每次开始任务前，先读取精简项目上下文、当前协议与项目偏好规则（`GET /api/agent/v1/rules`），以及当前设备的任务目录路径（`GET /api/agent/v1/setup/paths`）。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# 拉取项目精简上下文（核心节点、研究线、未完成任务与近期动态）：
curl -fsS "$ARK_URL/api/agent/v1/context" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT"

# 拉取中文工作规则与当前设备的登记路径：
curl -fsS "$ARK_URL/api/agent/v1/rules?lang=zh" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT"

curl -fsS "$ARK_URL/api/agent/v1/setup/paths" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "X-ARK-Host: $ARK_HOST"`
                },
                {
                  label: "Python",
                  lang: "python",
                  code: `ctx = ark_req("GET", "/api/agent/v1/context")
print("当前项目:", ctx.get("project", {}).get("name"))

rules = ark_req("GET", "/api/agent/v1/rules?lang=zh")
print("规则版本:", rules.get("version"))

# 按需获取服务端内置的完整文档索引：
docs_index = ark_req("GET", "/api/agent/v1/docs")
print("可检索文档数:", docs_index.get("count"))`
                }
              ]
            }
          ]
        },
        {
          id: "units-reviews",
          title: "2. 查询、创建、更新节点并提交验收",
          blocks: [
            {
              type: "p",
              text: "通过 `POST /api/agent/v1/units` 创建任务、实验或产出节点，并通过 `POST /api/agent/v1/links` 建立 `part_of`、`derived_from` 或 `relates_to` 关联。记得延续父节点的 `branch:<研究线>` 标签，让时间节点图自动归类。"
            },
            {
              type: "admonition",
              kind: "important",
              title: "提交审阅（review）时必须附带 review_note",
              body: "智能体将节点状态改为 `status: \"review\"` 推送到首页「待你处理」时，**必须在同一次请求中提供 `review_note`**（1～3 句话说明验收要点并锚定正文或图表），并可指定 `review_kind`（计划审批用 `\"approval\"`，成果验收默认 `\"acceptance\"`）。缺少 `review_note` 会返回 HTTP `422 REVIEW_NOTE_REQUIRED`。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# 1) 列出未完成任务（slim 精简模式）：
curl -fsS "$ARK_URL/api/agent/v1/units?types=task&statuses=open,active&slim=1&limit=200" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT"

# 2) 创建任务节点：
curl -fsS -X POST "$ARK_URL/api/agent/v1/units" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{
    "type": "task",
    "title": "运行 Q4 WBG 三随机种子消融实验",
    "status": "active",
    "importance": "p1",
    "tags": ["branch:wbg-guidance"],
    "body": "## 计划\n- 运行 seed 0/1/2，lr=3e-4\n- 汇总 FID 与推理延迟对比表"
  }'

# 3) 更新节点 T-0001 并提交给研究者验收（进入首页 Needs you）：
curl -fsS -X POST "$ARK_URL/api/agent/v1/units/T-0001" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{
    "status": "review",
    "review_kind": "acceptance",
    "review_note": "3 个种子全部跑完，WBG 平均降低 FID 1.4 分，请查看正文对比表与附带曲线图。",
    "body": "## 实验结果\n| Seed | Baseline | WBG |\n|---|---|---|\n| 0 | 14.2 | 12.8 |"
  }'

# 4) 将实验节点关联回父任务：
curl -fsS -X POST "$ARK_URL/api/agent/v1/links" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{"source": "E-0014", "target": "T-0001", "relation": "derived_from"}'`
                },
                {
                  label: "Python",
                  lang: "python",
                  code: `# 创建任务节点
created = ark_req("POST", "/api/agent/v1/units", {
    "type": "task",
    "title": "运行 Q4 WBG 三随机种子消融实验",
    "status": "active",
    "importance": "p1",
    "tags": ["branch:wbg-guidance"],
    "body": "## 计划\\n- 运行 seed 0, 1, 2\\n- 对比基线 FID 与延迟",
})
uid = created["unit"]["uid"]
print("已创建:", uid)

# 提交验收（自动出现在研究者首页「待你处理」）
ark_req("POST", f"/api/agent/v1/units/{uid}", {
    "status": "review",
    "review_kind": "acceptance",
    "review_note": "3 个随机种子全部完成，WBG 相比基线 FID 下降 1.4 分，请核对实验结果章节。",
    "body": "## 实验结果\\n- 平均 FID：12.8（基线 14.2）\\n- 50k 步全程无 NaN",
})

# 将产出报告节点关联到任务
ark_req("POST", "/api/agent/v1/links", {
    "source": "F-0022",
    "target": uid,
    "relation": "part_of",
})`
                }
              ]
            }
          ]
        },
        {
          id: "upload",
          title: "3. 上传图片、视频与文件附件（JSON 64 MB / 流式 24 MB 软限 · 2048 MB 硬限）",
          blocks: [
            {
              type: "p",
              text: "`POST /api/agent/v1/assets/upload`（支持任意文件：PNG、SVG、MP4、PDF、CSV）和 `POST /api/agent/v1/media/upload`（图片）均采用 **JSON + Base64 编码的 `data` 字段**，**不是** `multipart/form-data`。上传后可直接在节点正文中以 Markdown 引用返回的原始地址（`![说明](/api/media/<id>/raw)`）。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# 将 PNG/SVG/MP4 做单行 Base64 编码后通过 JSON 上传并挂到节点 T-0001：
B64="$(base64 -w 0 ./figures/loss_curve.png)"

curl -fsS -X POST "$ARK_URL/api/agent/v1/assets/upload" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d "{
    \\"unit\\": \\"T-0001\\",
    \\"filename\\": \\"loss_curve.png\\",
    \\"data\\": \\"\${B64}\\",
    \\"caption\\": \\"3 个随机种子的训练与验证 Loss 曲线\\"
  }"`
                },
                {
                  label: "Python",
                  lang: "python",
                  code: `import base64
from pathlib import Path

file_path = Path("figures/rollout_demo.mp4")
encoded = base64.b64encode(file_path.read_bytes()).decode("ascii")

res = ark_req("POST", "/api/agent/v1/assets/upload", {
    "unit": "T-0001",
    "filename": file_path.name,
    "data": encoded,
    "caption": "50k 步策略实测回放视频",
})
print("上传结果:", res)`
                }
              ]
            }
          ]
        },
        {
          id: "updates-comments",
          title: "4. 轮询人类反馈、回复并解决评论",
          blocks: [
            {
              type: "p",
              text: "研究者在界面上发表评论、点击「退回（Send back）」、做出决策，或 GPU 队列任务结束时，都会进入 `GET /api/agent/v1/updates`。推荐使用长轮询参数 `mine=1&for_you=1&wait=30` 并持久化 `cursor`，或直接调用内置的 `ark-server agent watch`。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# 1) 长轮询发给你的更新（最长挂起 30 秒）：
curl -fsS "$ARK_URL/api/agent/v1/updates?mine=1&for_you=1&wait=30&since=$CURSOR" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "X-Agent-Name: codex-worker-1"

# 2) 回复节点 T-0001 下的评论 #42：
curl -fsS -X POST "$ARK_URL/api/agent/v1/units/T-0001/comments" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{"body": "已按建议改为 weight_decay=0.01 重跑并更新了结果表。", "reply_to": 42}'

# 3) 将评论 #42 标记为已解决：
curl -fsS -X POST "$ARK_URL/api/agent/v1/units/T-0001/comments/42/resolve" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{}'

# 技巧：也可以直接用内置 CLI 监听，收到更新自动退出：
ark-server agent watch --until-update --url "$ARK_URL" --project "$ARK_PROJECT" --name codex-worker-1`
                },
                {
                  label: "Python",
                  lang: "python",
                  code: `import urllib.parse

cursor = ""
while True:
    qs = urllib.parse.urlencode({
        "mine": "1",
        "for_you": "1",
        "wait": "30",
        "since": cursor,
    })
    feed = ark_req("GET", f"/api/agent/v1/updates?{qs}")
    cursor = feed.get("cursor", cursor)

    for item in feed.get("items", []):
        print("收到更新:", item.get("kind"), item.get("unit"), item.get("summary"))
        if item.get("kind") == "comment" and item.get("comment_id"):
            uid = item["unit"]
            cid = item["comment_id"]
            # 在原评论楼层回复并标记解决
            ark_req("POST", f"/api/agent/v1/units/{uid}/comments", {
                "body": "已收到指示，正在按新参数重跑实验。",
                "reply_to": cid,
            })
            ark_req("POST", f"/api/agent/v1/units/{uid}/comments/{cid}/resolve", {})
            break`
                }
              ]
            }
          ]
        },
        {
          id: "decisions",
          title: "5. 发起决策提问与记录决策",
          blocks: [
            {
              type: "p",
              text: "需要研究者拍板的问题不要只留在聊天记录里：使用 `type: \"decision\"`（状态 `open`）附带 `## Options` 列出选项，或直接调用 `POST /api/agent/v1/ask` 一步建节点并关联任务；已敲定的方案则记为 `status: \"done\"`。"
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# 记录一项已敲定的技术决策（status: done）：
curl -fsS -X POST "$ARK_URL/api/agent/v1/units" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{
    "type": "decision",
    "title": "采用 Cosine 学习率衰减 + 2k 步预热",
    "status": "done",
    "tags": ["branch:wbg-guidance"],
    "body": "## 背景\n线性衰减在 35k 步出现平台期。\n\n## 结论\n改为 Cosine 衰减至 1e-5 并配合 2000 步 warmup（研究者已确认）。"
  }'

# 或者一步发起待拍板的决策提问（自动创建 open decision 并 part_of 关联任务）：
curl -fsS -X POST "$ARK_URL/api/agent/v1/ask" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{
    "task": "T-0001",
    "title": "ImageNet-1k 评测选用哪个检查点？",
    "body": "两个权重 FID 仅差 0.2。\n\n## Options\n- 方案 A：ckpt-40k（延迟更低）\n- 方案 B：ckpt-50k（FID 最优）"
  }'`
                },
                {
                  label: "Python",
                  lang: "python",
                  code: `# 记录已确认的决策节点并关联回任务
dec = ark_req("POST", "/api/agent/v1/units", {
    "type": "decision",
    "title": "采用 Cosine 学习率衰减 + 2k 步预热",
    "status": "done",
    "tags": ["branch:wbg-guidance"],
    "body": "## 背景\\n线性衰减在 35k 步停滞。\\n\\n## 结论\\n统一采用 Cosine 衰减至 1e-5。",
})
dec_uid = dec["unit"]["uid"]
ark_req("POST", "/api/agent/v1/links", {
    "source": dec_uid,
    "target": "T-0001",
    "relation": "part_of",
})
print("已记录决策:", dec_uid)`
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 11. CLI 与环境变量参考
    // =========================================================================
    {
      id: "cli-reference",
      shortTitle: "CLI 与环境变量参考",
      title: "CLI 与环境变量参考",
      subtitle: "速查手册：覆盖全部 ark-server 子命令、install.sh 安装参数与 ARK_* 环境变量。",
      tags: ["ark-server", "ark-worker", "install.sh", "ARK_*"],
      sections: [
        {
          id: "cli-commands",
          title: "ark-server 子命令速查",
          blocks: [
            {
              type: "table",
              headers: ["子命令", "常用参数", "用途"],
              rows: [
                ["`ark-server serve`", "`--config`, `--root`, `--host`, `--port`, `--expose`, `--require-auth`, `--public-url`, `--trust-proxy`, `--no-demo`", "启动 ARK Studio Web/API 服务（默认子命令）"],
                ["`ark-server worker`（`ark-worker`）", "`--server`, `--token`, `--dir`, `--name`, `--id`, `--sync-ms`, `--read-only`, `--no-exec`, `--insecure`", "通过出站 WSS 将本地目录接入远程 ARK 服务器"],
                ["`ark-server device`", "`list`, `exec`, `ls`, `cat`, `cp`, `job <launch|poll|logs|cancel>`", "列出并操作已接入的 Tunnel 远程电脑（SSH 等效）"],
                ["`ark-server session-tokens cleanup`", "`--apply`, `--keep-id`", "默认演练，安全吊销重复冗余的 `ARK session` 令牌"],
                ["`ark-server server-init`", "`--config`, `--data-dir`, `--owner`, `--password-file`, `--port`, `--public-url`", "初始化组织 SQLite 库、管理员哈希与 `server.json`"],
                ["`ark-server agent watch`", "`--url`, `--project`, `--name`, `--once`, `--until-update`, `--json`, `--kinds`, `--mine`, `--for-you`, `--wait`", "长轮询人类评论、退回、决策及 `gpu_job_done` 通知"],
                ["`ark-server agent host-id`", "（无）", "输出用于 `X-ARK-Host` 的 12 位稳定设备 ID"],
                ["`ark-server agent context`", "`--project`, `--root`", "直接从本机项目目录输出精简上下文 JSON"],
                ["`ark-server session-watch`", "`--id`, `--file`, `--agent`, `--server`, `--project`, `--interval`, `--once`", "增量上传外部智能体 JSONL 会话日志"],
                ["`ark-server export`", "`--format` (`json`|`bundle`|`project`), `--units`, `--depth`, `--out`", "导出项目快照或含媒体的 Markdown ZIP 包"],
                ["`ark-server skills`", "`render`, `validate`, `brief`, `setup`", "发现、渲染并校验 ARK 智能体技能契约"],
                ["`ark-server mobile-tunnel`", "`--ssh`, `--ssh-port`, `--ark-port`, `--local-port`, `--bind`", "为局域网手机访问建立 SSH 隧道辅助进程"],
                ["`ark-server device <list|exec|ls|cat|cp|job>`", "操作已接入的在线 Tunnel 远程设备"],
                ["`ark-server mcp` / `ark-server skills`", "启动 30 工具 MCP stdio 服务 / 管理可复用技能契约"],
                ["`ark-server version`", "`--version`", "打印版本号并退出"]
              ]
            },
            {
              type: "code",
              lang: "bash",
              title: "高频 CLI 实用一行命令",
              code: `# 导出节点 F-0045 及其 1 跳关联节点为便携 Markdown+图片 ZIP 包：
ark-server export --format bundle --units F-0045 --depth 1 --out ./bundle.zip

# 获取本机 X-ARK-Host 设备指纹：
ark-server agent host-id

# 单次检查是否有新评论、退回或决策（JSON 行输出，便于脚本解析）：
ark-server agent watch --once --json --kinds comment,reply,sent_back,decided`
            }
          ]
        },
        {
          id: "install-flags",
          title: "install.sh 参数一览",
          blocks: [
            {
              type: "table",
              headers: ["参数", "默认值", "适用范围与说明"],
              rows: [
                ["`--mode <binary|server|worker|both>`", "`binary`", "选择仅安装二进制、服务端、Worker 或两者同时部署"],
                ["`--version <latest|vX.Y.Z>`", "`latest`", "指定要下载的 GitHub Release 版本号"],
                ["`--bin-dir <dir>`", "`~/.local/bin`", "`ark-server` 与 `ark-worker` 安装目录"],
                ["`--binary <path>` / `--from-source <dir>`", "在线下载", "使用本地现成二进制或从本地仓库源码编译"],
                ["`--instance <name>`", "`main`", "Server：systemd 实例名（`ark-server@<name>`）"],
                ["`--root <dir>` / `--private-dir <dir>`", "`~/ark/projects` / `~/ark/private`", "Server：项目数据根目录与私密密钥目录"],
                ["`--host <addr>` / `--port <port>`", "`127.0.0.1` / `8890`", "Server：监听地址与端口"],
                ["`--public-url <url>`", "本地地址", "Server：反向代理后的外部 HTTPS 地址"],
                ["`--auth-user` / `--auth-password`", "`admin` / 自动生成", "Server：初始管理员账号与密码（`0600` 文件保存）"],
                ["`--worker-server <url>`", "`$ARK_URL`", "Worker：目标 ARK 服务器地址"],
                ["`--worker-token <arka_...>`", "`$ARK_TOKEN`", "Worker：个人智能体令牌"],
                ["`--worker-dir <path>`", "`$PWD`", "Worker：需要暴露的本地目录（**可重复多次指定**）"],
                ["`--worker-name <name>`", "主机名", "Worker：显示名称与 systemd 单元前缀"],
                ["`--worker-read-only` / `--worker-no-exec` / `--worker-insecure`", "`false`", "Worker：只读镜像、禁用远程执行、跳过自签名 TLS 校验"],
                ["`--no-start` / `--dry-run`", "`false`", "仅写配置不启动服务，或仅打印计划步骤"]
              ]
            }
          ]
        },
        {
          id: "env-vars",
          title: "ARK_* 环境变量一览",
          blocks: [
            {
              type: "table",
              headers: ["环境变量", "默认值", "作用"],
              rows: [
                ["`ARK_URL` / `ARK_PROJECT` / `ARK_TOKEN`", "—", "CLI 工具与 Worker 的默认服务器、项目与令牌"],
                ["`ARK_PORT` / `ARK_ROOT` / `ARK_PRIVATE_DIR`", "`8890` / `~/ark/...`", "监听端口、项目根目录与私密凭据目录"],
                ["`ARK_ORG_DB` / `ARK_ORG_SECRET_KEY`", "`runtime/org.sqlite3`", "覆盖组织数据库路径或凭据密封密钥"],
                ["`ARK_PUBLIC` / `ARK_PUBLIC_URL` / `ARK_TRUST_PROXY`", "`0` / — / `0`", "公开监听（`--expose`）、对外 HTTPS 地址、信任反代头"],
                ["`ARK_AUTH_USER` / `ARK_AUTH_PASSWORD_FILE` / `ARK_AUTH_PASSWORD_HASH`", "—", "引导认证凭据（持久化部署优先使用 `server-init`）"],
                ["`ARK_AUTH_SESSION_TTL`", "`43200`（12 小时）", "浏览器登录会话有效期（秒，最长 7 天）"],
                ["`ARK_GPU_SERVERS_CONFIG` / `ARK_GPU_PROBE` / `ARK_GPU_SSH`", "`~/.ark/gpu_servers.yaml`", "GPU 配置文件路径、强制开启探测（`1`）、自定义 `ssh` 路径"],
                ["`ARK_CODEX_APP_SERVER`", "自动 (`>=0.172`)", "`0` 强制 `codex exec`；`1` 强制 `codex app-server`"],
                ["`ARK_CODEX_STALL` / `ARK_CLAUDE_STREAM_IDLE`", "`5m` / `30m`", "限流卡死轮次超时 / 空闲会话进程自动休眠时间"],
                ["`ARK_AGENT_WORKTREE_ROOT`", "仓库同级目录", "自定义受管 Git Worktree 的安全根目录"],
                ["`ARK_READ_ONLY` / `ARK_STANDBY_STATUS`", "`0` / —", "开启热备只读模式（写请求返回 `503 STANDBY_READ_ONLY`）"]
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 12. 排错与常见问题
    // =========================================================================
    {
      id: "troubleshooting",
      shortTitle: "排错、边界与 FAQ",
      title: "排错、边界与常见问题 (FAQ)",
      subtitle: "针对端口冲突、反代断连/413、systemd 退出断服、PATH 缺失、PWA 缓存与 SSH/API 报错的一行排查与修复方案。",
      tags: ["排错", "systemd", "Nginx", "SSH", "PWA"],
      sections: [
        {
          id: "port-busy",
          title: "端口 8890 已被占用",
          blocks: [
            {
              type: "p",
              text: "若启动报错 `bind: address already in use`，排查占用进程或修改 `~/.config/arkstudio/main.json` 中的 `port` 字段："
            },
            {
              type: "code",
              lang: "bash",
              title: "排查占用 8890 端口的进程",
              code: `# 查看谁占用了 8890 端口（Linux）：
ss -tlnp | grep 8890 || lsof -iTCP:8890 -sTCP:LISTEN

# 临时改用其他端口启动：
ark-server serve --config ~/.config/arkstudio/main.json --port 8892`
            }
          ]
        },
        {
          id: "proxy-ws-413",
          title: "反向代理：WebSocket 断连或上传报 413 错误",
          blocks: [
            {
              type: "p",
              text: "如果远程 Worker / 网页终端立即断开（错误码 `1006`），或上传图片、视频返回 `413 Request Entity Too Large`，通常是 Nginx 未配置 WebSocket 升级头或默认上传上限（1 MB）过小。服务端当前默认限制：JSON/base64 上传硬限 **64 MB**（超限须改用 `/api/media/upload/stream`），流式上传默认 **24 MB 软提示 / 2048 MB 硬上限**（可通过 `ARK_UPLOAD_SOFT_MB` / `ARK_UPLOAD_HARD_MB` 调整）。"
            },
            {
              type: "code",
              lang: "bash",
              title: "检查 Nginx 关键指令并热重载",
              code: `# 确认 location / 中完整包含以下五项：
#   proxy_http_version 1.1;
#   proxy_set_header Upgrade $http_upgrade;
#   proxy_set_header Connection $connection_upgrade;
#   proxy_buffering off;
#   client_max_body_size 64M;   # JSON/base64 上限 64 MB；视频流式上传建议 2G

sudo nginx -t && sudo systemctl reload nginx

# 验证反代后的健康接口：
curl -i https://ark.example.com/api/health`
            }
          ]
        },
        {
          id: "systemd-linger",
          title: "退出 SSH 后服务停止，或 systemctl --user 无法连接总线",
          blocks: [
            {
              type: "p",
              text: "Linux 默认在用户注销 SSH 后终止其 `systemd --user` 进程；此外在非登录 Shell 中可能缺少 `XDG_RUNTIME_DIR` 环境变量。"
            },
            {
              type: "code",
              lang: "bash",
              title: "开启 Linger 并修复 XDG_RUNTIME_DIR",
              code: `# 1) 为当前用户开启 linger（一次配置，重启后永久生效）：
sudo loginctl enable-linger "$USER"
loginctl show-user "$USER" -p Linger   # 必须输出 Linger=yes

# 2) 若 systemctl --user 报 "Failed to connect to bus"：
export XDG_RUNTIME_DIR="/run/user/$(id -u)"
systemctl --user status ark-server@main.service`
            }
          ]
        },
        {
          id: "path-missing",
          title: "提示 ark-server: command not found（~/.local/bin 未在 PATH 中）",
          blocks: [
            {
              type: "p",
              text: "`install.sh` 默认免 `sudo` 安装到 `~/.local/bin`。将其加入你的 Shell 配置文件即可："
            },
            {
              type: "code",
              lang: "bash",
              title: "将 ~/.local/bin 加入 PATH（bash / zsh）",
              code: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc   # zsh 请改为 ~/.zshrc
source ~/.bashrc
which ark-server ark-worker && ark-server version`
            }
          ]
        },
        {
          id: "pwa-cache",
          title: "升级 ark-server 后网页仍是旧界面（PWA / Service Worker 缓存）",
          blocks: [
            {
              type: "p",
              text: "升级后端后若浏览器仍渲染旧版前端壳，可按以下步骤清理 Service Worker 缓存："
            },
            {
              type: "list",
              items: [
                "**桌面浏览器**：按 `F12` 打开开发者工具 → **Application → Service Workers** → 点击 **Unregister**，随后强制刷新（`Ctrl+Shift+R` / `Cmd+Shift+R`）。",
                "**手机 Chrome / PWA**：点击地址栏锁图标 → **网站设置 → 清除并重置**，或连续下拉刷新两次。",
                "**确认后端已升级**：执行 `curl -s https://ark.example.com/api/health` 检查实际运行版本。"
              ]
            }
          ]
        },
        {
          id: "ssh-gpu-api",
          title: "GPU 探测失败与 Agent API 常见错误速查",
          blocks: [
            {
              type: "table",
              headers: ["报错 / 现象", "常见原因", "一行修复方法"],
              rows: [
                ["`404 GPU_SERVER_NOT_REGISTERED`", "节点已在 `gpu_servers.yaml`，但未登记到当前项目", "在 **设置 → Setup / 资源** 添加 `kind: ssh`、`gpu_server: <名称>` 计算资源"],
                ["探测返回 `auth` 或 `timeout`", "SSH 私钥有口令或未加入 `ssh-agent`", "用 ARK 所在系统用户测试 `ssh -o BatchMode=yes user@host nvidia-smi`"],
                ["`422 REVIEW_NOTE_REQUIRED`", "智能体设置 `status: \"review\"` 时未附带 `review_note`", "在同一次 `POST /api/agent/v1/units/<uid>` 中补充 1～3 句 `review_note`"],
                ["Agent API 返回 `401` / `403`", "漏传 `X-ARK-Project`、使用了只读令牌或令牌已吊销", "执行 `curl -H \"Authorization: Bearer $ARK_TOKEN\" $ARK_URL/api/agent/v1/whoami` 核验"],
                ["`503 STANDBY_READ_ONLY`", "请求发往了只读热备服务器（`ARK_READ_ONLY=1`）", "等待主节点恢复，或将 `ARK_URL` 切换至升主后的地址"],
                ["旧 Tunnel 设备残留", "更换电脑后离线设备仍出现在列表中", "打开 **设置 → 个人 → 我的设备** 点击 **遗忘**（`DELETE /api/devices/{id}`）"],
                ["路线图提案未被自动审批", "这是正常保护（路线图改动需要你点「采纳」，`roadmap_proposal_human_only`）", "打开 **地图 › 路线图** 审阅 Current vs Proposed Diff 并点击 **采纳**"]
              ]
            }
          ]
        },
        {
          id: "known-boundaries",
          title: "非目标、已知边界与版本说明",
          blocks: [
            {
              type: "table",
              headers: ["类别", "当前边界 / 现状", "说明与建议"],
              rows: [
                ["**非目标 (Non-Goals)**", "不替代 Git 托管、不托管模型账单、不替代 Slurm", "Git Graph 只读；可经 Webhook/Queue 联动外部系统"],
                ["**版本边界 (`v2.5.2`)**", "2D 紧凑网格资源地图、RRSI `HistorySnapshot`/Critic、分插件设置同步未包含在 `v2.5.2`", "上述项均属于主干 **`v2.5.3` 计划/开发中** 周期"],
                ["**iOS 客户端**", "SwiftUI Phase-1 壳，尚未正式发布", "正式发版前可先在 iOS Safari 通过 HTTPS 访问 Web"],
                ["**桌面端代码签名**", "安装包暂未商业签名", "首次运行按 SmartScreen / Gatekeeper 提示放行，并核验 `SHA256SUMS.txt`"],
                ["**浏览器会话存储**", "`ark_session` Cookie 存内存", "重启 `ark-server` 后浏览器需重登；配对手机 Token 哈希持久化不受影响"],
                ["**移动端 GPU**", "只读查看", "出于安全 allowlist，提交/取消 GPU 任务在桌面端或由智能体执行"]
              ]
            }
          ]
        }
      ]
    }
  ]
};
