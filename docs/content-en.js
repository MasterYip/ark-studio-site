// ARK Studio User Manual — English Content

const ARCH_SVG_EN = `<svg viewBox="0 0 780 295" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARK Studio architecture diagram">
  <defs>
    <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/>
    </marker>
    <marker id="arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--green)"/>
    </marker>
    <marker id="arr-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--violet)"/>
    </marker>
  </defs>
  <!-- Left: Clients -->
  <rect x="14" y="20" width="176" height="72" rx="10" fill="var(--card2)" stroke="var(--line)" stroke-width="1.4"/>
  <text x="28" y="45" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">Desktop App / Browser</text>
  <text x="28" y="64" font-size="10.5" fill="var(--sub)" font-family="var(--mono)">127.0.0.1:18890 or HTTPS</text>
  <text x="28" y="80" font-size="10" fill="var(--mute)" font-family="var(--font)">Win · macOS · Linux</text>

  <rect x="14" y="112" width="176" height="70" rx="10" fill="var(--card2)" stroke="var(--line)" stroke-width="1.4"/>
  <text x="28" y="137" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">Android App / PWA</text>
  <text x="28" y="156" font-size="10.5" fill="var(--sub)" font-family="var(--mono)">QR #pair= / HTTPS</text>
  <text x="28" y="172" font-size="10" fill="var(--mute)" font-family="var(--font)">Review &amp; approve anywhere</text>

  <rect x="14" y="202" width="176" height="74" rx="10" fill="var(--card2)" stroke="var(--violet)" stroke-width="1.4"/>
  <text x="28" y="227" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">External Agents</text>
  <text x="28" y="246" font-size="10.5" fill="var(--violet)" font-family="var(--mono)">/api/agent/v1/*</text>
  <text x="28" y="262" font-size="10" fill="var(--mute)" font-family="var(--font)">Claude · Codex · Gemini · HTTP</text>

  <!-- Center: ARK Server -->
  <rect x="272" y="42" width="236" height="212" rx="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
  <text x="390" y="72" text-anchor="middle" font-size="14" font-weight="780" fill="var(--ink)" font-family="var(--font)">ark-server (Go Binary)</text>
  <text x="390" y="92" text-anchor="middle" font-size="10.5" fill="var(--accent-2)" font-family="var(--mono)">127.0.0.1:8890 + Caddy/Nginx</text>

  <rect x="290" y="108" width="200" height="36" rx="7" fill="var(--card)" stroke="var(--line)"/>
  <text x="390" y="130" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)" font-family="var(--font)">Project Graph · SQLite · Git History</text>

  <rect x="290" y="154" width="200" height="36" rx="7" fill="var(--card)" stroke="var(--line)"/>
  <text x="390" y="176" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)" font-family="var(--font)">Auth · Org DB · Scoped Tokens</text>

  <rect x="290" y="200" width="200" height="36" rx="7" fill="var(--card)" stroke="var(--line)"/>
  <text x="390" y="222" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)" font-family="var(--font)">Session Relay · GPU Queue · Bridge</text>

  <!-- Right: Compute & Workers -->
  <rect x="588" y="34" width="178" height="96" rx="10" fill="var(--card2)" stroke="var(--green)" stroke-width="1.4"/>
  <text x="602" y="60" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">Remote Computer (Worker)</text>
  <text x="602" y="79" font-size="10.5" fill="var(--green)" font-family="var(--mono)">ark-server worker</text>
  <text x="602" y="97" font-size="10" fill="var(--sub)" font-family="var(--font)">Outbound HTTPS/WSS mirror</text>
  <text x="602" y="113" font-size="10" fill="var(--mute)" font-family="var(--font)">Zero AI CLI · NAT-friendly</text>

  <rect x="588" y="162" width="178" height="104" rx="10" fill="var(--card2)" stroke="var(--amber)" stroke-width="1.4"/>
  <text x="602" y="188" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">GPU Cluster Nodes</text>
  <text x="602" y="207" font-size="10.5" fill="var(--amber)" font-family="var(--mono)">SSH + nvidia-smi</text>
  <text x="602" y="225" font-size="10" fill="var(--sub)" font-family="var(--font)">gpu_servers.yaml + queue</text>
  <text x="602" y="241" font-size="10" fill="var(--mute)" font-family="var(--font)">Auto-placement &amp; wake-ups</text>

  <!-- Arrows -->
  <line x1="190" y1="56" x2="270" y2="96" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <line x1="190" y1="147" x2="270" y2="147" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <line x1="190" y1="238" x2="270" y2="204" stroke="var(--violet)" stroke-width="1.8" marker-end="url(#arr-v)"/>

  <line x1="588" y1="84" x2="510" y2="120" stroke="var(--green)" stroke-width="1.8" marker-end="url(#arr-g)"/>
  <text x="548" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--green)" font-family="var(--mono)">WSS dial</text>

  <line x1="508" y1="214" x2="586" y2="214" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arr-b)"/>
  <text x="547" y="205" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--sub)" font-family="var(--mono)">Batch SSH</text>
</svg>`;

const WORKER_SVG_EN = `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Remote Worker outbound HTTPS/WSS bridge flow">
  <defs>
    <marker id="w-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--green)"/>
    </marker>
    <marker id="w-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/>
    </marker>
  </defs>
  <rect x="14" y="26" width="218" height="122" rx="11" fill="var(--card2)" stroke="var(--green)" stroke-width="1.6"/>
  <text x="28" y="52" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">Lab PC / GPU Box (Behind NAT)</text>
  <text x="28" y="74" font-size="10.5" fill="var(--green)" font-family="var(--mono)">ark-server worker --dir /data</text>
  <text x="28" y="96" font-size="10.5" fill="var(--sub)" font-family="var(--font)">• No inbound ports or SSH needed</text>
  <text x="28" y="114" font-size="10.5" fill="var(--sub)" font-family="var(--font)">• No Claude/Codex CLI required</text>
  <text x="28" y="132" font-size="10.5" fill="var(--sub)" font-family="var(--font)">• 250 ms delta sync + async exec</text>

  <rect x="302" y="26" width="186" height="122" rx="11" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
  <text x="395" y="54" text-anchor="middle" font-size="13" font-weight="750" fill="var(--ink)" font-family="var(--font)">ARK Server</text>
  <text x="395" y="74" text-anchor="middle" font-size="10.5" fill="var(--accent-2)" font-family="var(--mono)">https://ark.example.com</text>
  <text x="395" y="98" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">Verifies Bearer arka_...</text>
  <text x="395" y="117" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">Maintains live mirror &amp;</text>
  <text x="395" y="134" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">exec job queue</text>

  <rect x="556" y="26" width="190" height="122" rx="11" fill="var(--card2)" stroke="var(--violet)" stroke-width="1.6"/>
  <text x="651" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)" font-family="var(--font)">Server Agents &amp; UI</text>
  <text x="651" y="76" text-anchor="middle" font-size="10.5" fill="var(--violet)" font-family="var(--mono)">Claude · Codex · Gemini</text>
  <text x="651" y="100" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">Read/edit mirrored files</text>
  <text x="651" y="118" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">Trigger local tests/builds</text>
  <text x="651" y="136" text-anchor="middle" font-size="10.5" fill="var(--sub)" font-family="var(--font)">Inspect status on Home</text>

  <line x1="232" y1="86" x2="300" y2="86" stroke="var(--green)" stroke-width="2" marker-end="url(#w-arr-g)"/>
  <text x="266" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--green)" font-family="var(--mono)">WSS/TLS</text>
  <line x1="556" y1="86" x2="490" y2="86" stroke="var(--accent)" stroke-width="2" marker-end="url(#w-arr-b)"/>
</svg>`;

export const CONTENT_EN = {
  groups: [
    { id: "start", title: "Getting Started", chapters: ["getting-started"] },
    { id: "workflows", title: "Workflows & Safety", chapters: ["roadmap-and-diff", "autonomy-security", "home-and-plugins"] },
    { id: "deploy", title: "Deployment & Networking", chapters: ["server-setup", "device-networking", "multi-user"] },
    { id: "agents", title: "Agents & Compute", chapters: ["agent-providers", "gpu-cluster"] },
    { id: "ref", title: "Reference & FAQ", chapters: ["agent-api", "cli-reference", "troubleshooting"] }
  ],
  chapters: [
    // =========================================================================
    // 1. QUICKSTART & ARCHITECTURE
    // =========================================================================
    {
      id: "getting-started",
      shortTitle: "Quickstart & Architecture",
      title: "Quickstart & Architecture",
      subtitle: "Positioning, dual modes, client matrix, and a 60-second setup guide for researchers, PIs, operators, and extension developers.",
      tags: ["Zero-Python", "Single Go Binary", "SQLite"],
      sections: [
        {
          id: "mental-model",
          title: "The 3-Minute Mental Model",
          blocks: [
            {
              type: "p",
              text: "ARK Studio is a **research workbench and API layer** that keeps questions, claims, experiments, evidence, decisions, and tasks in one structured graph. Agents read project context and write results back over HTTP, while you stay in control by approving plans and accepting or sending back every deliverable."
            },
            {
              type: "diagram",
              title: "ARK Studio System Topology",
              svg: ARCH_SVG_EN
            },
            {
              type: "table",
              headers: ["Deployment Mode", "What Runs", "Best For", "How You Connect"],
              rows: [
                ["**Desktop Local**", "Desktop app with bundled `ark-server` (`127.0.0.1:18890`)", "Solo research on Windows, macOS, or Ubuntu", "Desktop window (auto-opens local Home)"],
                ["**Headless Server**", "`ark-server serve --config ...` + systemd + Caddy/Nginx", "Always-on team hub, mobile PWA/Android, long-running agents", "`https://ark.example.com` via browser, desktop, or phone"],
                ["**Remote Worker**", "`ark-server worker` (`ark-worker`) dialing outbound WSS", "Exposing lab PCs or firewalled workstations to server agents", "Appears automatically in Devices & project workspace"],
                ["**GPU Cluster Queue**", "`gpu_servers.yaml` + SSH `nvidia-smi` probing", "Shared multi-node CUDA training & eval jobs without Slurm", "**Execute → GPU** UI or `POST /api/agent/v1/gpu/jobs`"]
              ]
            }
          ]
        },
        {
          id: "install-quickstart",
          title: "Install in 60 Seconds",
          blocks: [
            {
              type: "p",
              text: "Pick the path that matches how you want to start. Neither the desktop app nor `ark-server` requires Python."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "Desktop App",
                  lang: "bash",
                  code: `# Download the latest installer from GitHub Releases:
#   https://github.com/MasterYip/ARK-Studio/releases/latest
#
# Windows x64:   ARK Studio_<ver>_x64-setup.exe  (or portable .zip)
# macOS Apple:   ARK Studio_<ver>_aarch64.dmg    (Intel: _x64.dmg)
# Ubuntu/Debian: sudo apt install "./ARK Studio_<ver>_amd64.deb"
# Other Linux:   chmod +x ARK-Studio_*.AppImage && ./ARK-Studio_*.AppImage

# Verify download integrity against SHA256SUMS.txt (Linux):
sha256sum -c SHA256SUMS.txt --ignore-missing

# macOS Gatekeeper (unsigned builds, one-time per version):
xattr -dr com.apple.quarantine "/Applications/ARK Studio.app"`
                },
                {
                  label: "Linux Server (One-Line)",
                  lang: "bash",
                  code: `# Install ark-server + configure & start systemd --user service:
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode server \\
  --port 8890 \\
  --public-url https://ark.example.com

# Verify health (must return ok: true, auth_required: true):
curl -fsS http://127.0.0.1:8890/api/health`
                },
                {
                  label: "Local Binary Only",
                  lang: "bash",
                  code: `# Install only ~/.local/bin/ark-server and ~/.local/bin/ark-worker:
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash

# Check version and launch a loopback-only workbench:
ark-server version
ark-server serve --root ~/ark/projects --port 8890
# Open http://127.0.0.1:8890/ in your browser`
                }
              ]
            },
            {
              type: "admonition",
              kind: "tip",
              title: "Install Git for Node History & Worktrees",
              body: "ARK runs without Git, but **Selected-node Git history** and **Agent Git worktrees** require `git` on `PATH` (`sudo apt install git` on Ubuntu, `xcode-select --install` on macOS, or [git-scm.com](https://git-scm.com) on Windows)."
            }
          ]
        },
        {
          id: "first-three-minutes",
          title: "Your First 3 Minutes",
          blocks: [
            {
              type: "steps",
              items: [
                {
                  title: "Open ARK Home & explore the PredActor demo",
                  desc: "On first run, ARK starts its local server and opens **Home** with a built-in demo project so you can inspect the Map (Roadmap and Timeline graph) and the Needs you queue right away."
                },
                {
                  title: "Create a project & register your workspace",
                  desc: "Click the project switcher (top left) → **New or open project…**. Then open **Settings → Setup / Resources** (or paste the **Setup starter prompt** from Home into Claude Code / Codex) to bind your code repositories and task space."
                },
                {
                  title: "Connect your phone (Android APK or PWA)",
                  desc: "On a server with HTTPS, open **Settings → Project → Access → Mobile / Pair phone** and scan the locally generated QR code (`#pair=...`). On a local laptop with no public IP, toggle **Cloudflare Tunnel** in Settings → Mobile to pair securely with a 6-digit confirmation code."
                }
              ]
            },
            {
              type: "cards",
              items: [
                { kicker: "Chapter 02", title: "Remote Server Setup →", desc: "One-line systemd install, server.json, Caddy & Nginx HTTPS reverse proxies.", href: "#server-setup" },
                { kicker: "Chapter 03", title: "Remote Computer (Worker) →", desc: "Expose local lab folders to server-hosted agents over outbound WSS.", href: "#remote-worker" },
                { kicker: "Chapter 06", title: "Agent HTTP API Cookbook →", desc: "Copy-paste curl & Python recipes for units, reviews, uploads, and polling.", href: "#agent-api" },
                { kicker: "Chapter 07", title: "GPU Cluster & Job Queue →", desc: "Annotated gpu_servers.yaml, SSH probing, and queueing training jobs.", href: "#gpu-cluster" }
              ]
            }
          ]
        },
        {
          id: "key-concepts",
          title: "Key Concepts & Task Spaces",
          blocks: [
            {
              type: "p",
              text: "When you start using ARK, it helps to tell **Task Space**, **Code Repository**, and **Session Workspace** apart. Here is the one-glance map (and inside the app you can click **Ask AI Assistant** on any concept card or decision at any time):"
            },
            {
              type: "table",
              headers: ["Concept", "What it holds / does", "Maintenance & backup"],
              rows: [
                ["**Task space**", "Dedicated root folder for files created during each task (`YYYYMMDD_<task ID>-<name>/` for notes, scripts, reports, logs, and downloads), **kept separate from source code**.", "Pick a permanent folder with free space and **do not rename task folders**. Start with an empty folder, or back it up in a private Git repo for hand-written text/scripts while keeping large files ignored or listed in `LARGE_FILES.tsv` + NAS/drive."],
                ["**Code repository**", "Your project's Git repo for source code, formal tests, and docs.", "Agents work on branches or Git worktrees here; keep experiment logs and downloads out."],
                ["**Session workspace**", "Temporary folder or worktree for a single agent run—like scratch paper on your desk.", "No long-term backup needed; anything worth keeping belongs in the task space."],
                ["**Setup layers (Project / Mine)**", "Project layer stores shared goals, policies, and team resources; your personal layer stores paths on your own machines so teammates never overwrite each other.", "Managed under **Settings → Setup / Resources**."],
                ["**Gate commands & secret refs**", "Gate commands tell agents which checks to run before handoff; secret refs record only variable names like `env:HF_TOKEN`, never raw credentials.", "Registered in **Settings → Setup / Resources** as needed."]
              ]
            },
            {
              type: "admonition",
              kind: "tip",
              title: "Start a versioned task space in 1 minute (ark-taskspace-template)",
              body: "Use the public GitHub template [`MasterYip/ark-taskspace-template`](https://github.com/MasterYip/ark-taskspace-template)—pre-configured with `.gitignore` (tracks hand-written `.md`/`.py`/`.sh`/`.tex`, ignores weights/videos/downloads), a 5 MB & secret pre-commit guard, `_template/` layout, and `tools/taskspace.py`. With a Git remote configured, ARK checks and syncs every **3 days** by default."
            },
            {
              type: "code",
              title: "Create a private task-space repo from the template (optional)",
              lang: "bash",
              code: `# 1. Create a PRIVATE task-space repo from the public template
gh repo create <owner>/<project>-taskspace --private --template MasterYip/ark-taskspace-template

# 2. Clone it to your chosen task-space path and enable the pre-commit guard
git clone https://github.com/<owner>/<project>-taskspace.git ~/ark-tasks/<project>
cd ~/ark-tasks/<project> && sh tools/install-hooks.sh   # Windows: powershell -File tools/install-hooks.ps1`
            }
          ]
        },
        {
          id: "reading-paths",
          title: "Target Readers & Reading Paths",
          blocks: [
            {
              type: "table",
              headers: ["Role", "Primary Goal", "Recommended Path"],
              rows: [
                ["**Researcher / Developer**", "Coordinate parallel agents, trace evidence & roadmaps, review on phone", "`01` Start → `02` Graph & Roadmap → `04` Home & Plugins → `08` Providers"],
                ["**PI / Team Lead**", "Differentiation, data sovereignty, safety rules & multi-user control", "`01` Architecture → `03` Security & Safety → `07` Multi-User → `12` Boundaries"],
                ["**Operator / Lab IT**", "Self-host over HTTPS, NAT traversal, backups & failover", "`05` Server Setup → `06` Tunnel & Worker → `07` Standby → `11` CLI"],
                ["**Agent / Plugin Developer**", "HTTP/MCP contracts, sandboxed plugins & schedules", "`03` Sandbox & Safety → `04` Plugin Manifest → `10` Agent API & MCP"]
              ]
            }
          ]
        },
        {
          id: "modes-and-clients",
          title: "Simple vs Full Mode & Client Matrix",
          blocks: [
            {
              type: "table",
              headers: ["Dimension", "Simple Mode", "Full Mode"],
              rows: [
                ["**Navigation**", "Focused 3-tab model: **Home · Map · Sessions**", "7 workspaces + VS Code-style draggable Workbench (`>980px`)"],
                ["**Home View**", "Reading feed / Hot / Waterfall for fast reviews & decisions", "12-col customizable Bento board with live Agent/GPU/Device monitors"],
                ["**Best For**", "PIs, reviewers, mobile users, first-time onboarding", "Heavy development, multi-repo debugging, editor/terminal/Git Graph"]
              ]
            },
            {
              type: "table",
              headers: ["Client", "Packaging & Access", "Status"],
              rows: [
                ["**Web / PWA**", "Modern desktop & mobile browsers (`≤760px` mobile shell, installable over HTTPS)", "Released (`v2.5.2`)"],
                ["**Desktop (Tauri 2)**", "Windows x64 / macOS (ARM & Intel) / Linux (`.deb` / `.AppImage`), bundled `ark-server`", "Released (**unsigned**; SmartScreen/Gatekeeper prompt on first run)"],
                ["**Android Native**", "Android 8+ single `.apk`, 3 modes (Simple / Full / WebView), `≥720dp` tablet split", "Released (`v2.5.2`)"],
                ["**iOS Native**", "SwiftUI Phase-1 shell aligned with QR pairing & P-256 verification", "**Phase-1 / in audit** (not yet released)"],
                ["**Headless Server**", "Single Go binary `ark-server` + outbound `ark-worker`", "Released (`v2.5.2`)"]
              ]
            },
            {
              type: "admonition",
              kind: "note",
              title: "Core Non-Goals",
              body: "ARK Studio **does not replace Git hosting** (Git Graph is read-only), **does not resell LLM billing**, **does not replace Slurm**, and **does not run fully offline without a server**. See **Chapter 12: Troubleshooting, Boundaries & FAQ** for full scope and `v2.5.2` vs `v2.5.3` notes."
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 2. GRAPH, ROADMAP & DIFF ACCEPT
    // =========================================================================
    {
      id: "roadmap-and-diff",
      shortTitle: "Graph & Roadmap",
      title: "Graph, Roadmap & Diff Accept",
      subtitle: "One Schema v12 research graph shown as Force, Mind, Topics, and evolving Roadmaps—with 14-day stalled markers, approval & acceptance steps, and atomic Current vs Proposed Diff accept.",
      tags: ["Schema v12", "Roadmap", "Diff Review", "Approval & Acceptance"],
      sections: [
        {
          id: "graph-model",
          title: "Unified Research Graph & Projections",
          blocks: [
            {
              type: "p",
              text: "ARK Studio captures research and engineering work across **21 node types** (questions, claims, evidence, experiments, tasks, decisions, milestones, artifacts), **17 relation types**, and **8 statuses**, linked inline via `[[UID]]`. The same records project into **Force (2D/3D), Mind, node graph, Roadmap, Kanban, and Living Docs**."
            },
            {
              type: "list",
              items: [
                "**Research-line tags (`branch:*`)**: Organize nested lines in the topic explorer and pin lines as dynamic rule-backed topics.",
                "**Approval & acceptance steps**: Separates `approval` (plan: `review → active`) from `acceptance` (delivery: `review → done`); entering `review` requires a **20–500 character** `review_note`.",
                "**Decisions & Dismiss**: Open decisions support side-by-side **Mark Decided** and **Dismiss** actions synced across Web and Android.",
                "**High-contrast hubs default**: Force/3D graphs default to **High-contrast hubs** (`4–34 px / linear / 0.90×`) on Web and Android."
              ]
            }
          ]
        },
        {
          id: "scoped-roadmaps",
          title: "Project & Scoped Roadmaps",
          blocks: [
            {
              type: "p",
              text: "Opening **Map** lands directly on a full-viewport, zero-scroll **Roadmap** view with a compact toolbar. Switch scope between the full project and any pinned topic or research line (`branch:*`) to derive focused milestone slices without duplicating nodes."
            },
            {
              type: "list",
              items: [
                "**Branching swimlanes**: Sub-lines reuse vertical swimlanes cleanly so long projects stay compact and readable.",
                "**14-day Stalled pause marker**: Lanes with no progress for ≥14 days (UTC) display a red-dashed `||` stalled indicator on both Web and Android.",
                "**Adaptive soft budget**: Smooth `linear → sqrt` sizing keeps small maps generous and large maps legible."
              ]
            }
          ]
        },
        {
          id: "diff-accept-flow",
          title: "One-Click Update & Atomic Diff Accept",
          blocks: [
            {
              type: "p",
              text: "Projects with a configured roadmap schedule show a **↻ Update roadmap** button directly inside **Map › Roadmap** (gated on `can_edit`). Triggering it dispatches an agent pass that creates a proposal—never mutating your live roadmap silently."
            },
            {
              type: "admonition",
              kind: "important",
              title: "Human-Only Safety Rule (roadmap_proposal_human_only)",
              body: "Roadmap proposals are explicitly blocked from auto-approval. Review the **Current vs Proposed Diff** (`+ added` / `− removed`) on Web or Android, then click **Accept** to commit atomically (stale proposals are rejected)."
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 3. SECURITY MODEL, PERMISSIONS & AUTONOMY
    // =========================================================================
    {
      id: "autonomy-security",
      shortTitle: "Security & Auto-Approval",
      title: "Security Model, Permissions & Auto-Approval",
      subtitle: "Three-axis authorization (Token × 6 Project Capabilities × GPU Scope), secure-by-default posture, off/shadow/auto modes, and 7 non-bypassable safety rules.",
      tags: ["3-Axis Auth", "7 Hard Limits", "Auto-Approval", "Sandbox"],
      sections: [
        {
          id: "three-axis-auth",
          title: "Three-Axis Authorization & Secure-by-Default",
          blocks: [
            {
              type: "p",
              text: "Every request must pass **Axis 1 (Token ceiling)** × **Axis 2 (6 Project capabilities)** × **Axis 3 (Hardware/GPU scope)**. The server binds to `127.0.0.1` by default (refusing public `0.0.0.0` listeners without auth). GPU probing, user plugins, auto-approval, Auto-Research, Cloudflare Tunnel, and optional official plugins all ship **default-off**."
            },
            {
              type: "table",
              headers: ["Axis", "Scope", "Hard Default / Boundary"],
              rows: [
                ["**Axis 1 · Token**", "Browser session / `arka_…` (`read`/`write`/`admin`/`settings:write`) / task read-only / phone `arkm_…`", "Only browser sessions may modify `/api/org/*`, tokens, or web terminals; `write` strips project admin"],
                ["**Axis 2 · Project**", "`edit_graph`, `edit_files`, `run_agents`, `use_gpu`, `manage_project`, `manage_members`", "Unauthorized projects return `404`; `org viewer` is globally read-only; `write` defaults `use_gpu: false`"],
                ["**Axis 3 · Hardware**", "`gpu_servers.yaml` 5-level scope (`owner`/`users`/`projects`/`project`/`all`)", "Multi-user defaults to `owner` private; SSH host/port/paths redacted for non-admins"],
                ["**Isolation**", "Linux account isolation, plugin `iframe` sandbox, subscription import sanitization", "No `root` terminals; plugin `connect-src 'none'`; imports enforce `O_NOFOLLOW` + 8 MiB + redaction"]
              ]
            }
          ]
        },
        {
          id: "auto-approval-redlines",
          title: "Auto-Approval Modes & 7 Non-Bypassable Safety Rules",
          blocks: [
            {
              type: "p",
              text: "Personal Assistant auto-approval ships **off** with three modes: **`off`** (manual only), **`shadow`** (dry-run evaluation and logging without writes), and **`auto`** (executes only low-risk items after a **60-second cooldown**, with Cancel/Undo, unread retention, **Dismiss**, and stage isolation). These **7 hard safety rules** in Go can never be overridden by model confidence or preference learning:"
            },
            {
              type: "table",
              headers: ["#", "Rule Code", "Hard Guarantee"],
              rows: [
                ["1", "`p0_importance`", "Never auto-approve P0 priority items"],
                ["2", "`explicit_human_tag`", "Always require humans for `needs:human` or `auto-approve:never`"],
                ["3", "`high_risk_domain`", "Block production deploy, `systemctl` / `ark-server@`, delete, `rm -rf`, force-push, public release, auth/credentials, and billing"],
                ["4", "`no_recommended_option`", "Never auto-decide open decisions without an explicit recommended option"],
                ["5", "`open_comments_or_failed_checks`", "Block delivery acceptance with failing claim checks or unresolved human comments"],
                ["6", "`consecutive_limit`", "Self-approval loop prevention and max consecutive auto-approval circuit breaker"],
                ["7", "`roadmap_proposal_human_only`", "Roadmap proposals always require human confirmation on **Map › Roadmap**"]
              ]
            }
          ]
        },
        {
          id: "rsi-loop",
          title: "Auto-Research / RRSI (Default Off)",
          blocks: [
            {
              type: "p",
              text: "**Auto-Research / RRSI** tracks convergence curves and run history with Pause / Resume / Stop controls (Web and Android) and enforces **5 hard safety rules**: `readonly_path`, `leakage`, `budget_exhausted`, `protected_branch_or_governance`, and `stall_or_target`."
            },
            {
              type: "admonition",
              kind: "note",
              title: "Release Boundary Note",
              body: "`v2.5.2` includes Auto-Research and the 5 safety rules above. `HistorySnapshot`, annealed budget `b_t`, hard `prune_set` rejection, read-only `eval_command` checking, and fail-closed Critic hooks are **`v2.5.3` upcoming / in-development** items on `main` and are not inside `v2.5.2` installers."
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 4. HOME LAYOUT, LIVING DOCS & PLUGINS
    // =========================================================================
    {
      id: "home-and-plugins",
      shortTitle: "Home, Docs & Plugins",
      title: "Home Layout, Living Docs & Plugins",
      subtitle: "Customize the 12-column Home and My Board, sync Token Curve prefs, publish single-node share links, and extend ARK safely with Manifest v2 sandboxed plugins.",
      tags: ["12-Col Home", "Living Docs", "homeWidgets", "Plugins"],
      sections: [
        {
          id: "home-layout-and-prefs",
          title: "12-Column Home Layout, Themes & Token Curve",
          blocks: [
            {
              type: "p",
              text: "Use the dual-column **Home layout** editor (interactive 12-column preview + chip toggles with collision push-down) to configure single-project Home and global My Board independently (**8,192 B** per-user cap). **Style Design** includes 6 paired light/dark themes; **Token Curve** smoothing (EMA `0.0–0.95`), `linear|sqrt|log` scale, and default window sync across Web, Desktop, and Android."
            }
          ]
        },
        {
          id: "living-docs-sharing",
          title: "Living Docs, Rich Previews & Single-Node Share Links",
          blocks: [
            {
              type: "list",
              items: [
                "**Living Markdown Docs**: Tables, KaTeX math, Mermaid diagrams, `[[UID]]` links, split sync-scroll, and optional **node Git text history** (default-off).",
                "**Sandboxed HTML & PDF Lightbox**: HTML attachments render through a cookie-stripped proxy (**30 min** TTL, auto-renewed while open); PDFs open in a fullscreen lightbox with `>=20 MiB` size warnings.",
                "**Bundles & Public Share Links**: Export Markdown+media ZIPs or full project backups. Any single node can generate a **read-only, revocable** public share link without exposing the rest of the project."
              ]
            }
          ]
        },
        {
          id: "home-widgets-api",
          title: "Official Optional Plugins & Manifest v2 (contributes.homeWidgets)",
          blocks: [
            {
              type: "p",
              text: "Enable optional official plugins in **Settings → Plugins** (default-off): **Git Graph** (read-only cross-device repo cards with Unified/Split Diff) and **Sticky Notes Board** (pin living-doc nodes into a dense Home bento panel). User plugins run inside `<iframe sandbox=\"allow-scripts\">` (`connect-src 'none'`, **2 MB** package cap), declare up to 12 scoped permissions, register custom widgets, and hook **9 menu locations** (`node/context`, `resource/context`, `session/context`, `explorer/context`, `topic/context`, `home/widget/context`, `inspector/title`, `editor/title`, `statusBar/menu`)."
            },
            {
              type: "code",
              lang: "json",
              title: "plugin.json — contributes.homeWidgets example",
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
              title: "Per-Plugin Settings Sub-View (v2.5.3 Upcoming)",
              body: "Dedicated `#/settings/plugins/<pluginId>` declarative settings pages and synced `prefs.plugin_configs` overrides are in development for `v2.5.3` and not shipped in `v2.5.2`."
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 5. REMOTE SERVER SETUP
    // =========================================================================
    {
      id: "server-setup",
      shortTitle: "Remote Server Setup",
      title: "Remote Server Setup",
      subtitle: "Deploy ark-server headless on Linux with systemd user supervision, private SQLite storage, and production HTTPS via Caddy or Nginx.",
      tags: ["install.sh", "systemd", "Caddy", "Nginx", "WebSocket"],
      sections: [
        {
          id: "install-server",
          title: "Installation Options",
          blocks: [
            {
              type: "p",
              text: "The easiest way to provision a Linux server is the official zero-dependency `install.sh` script. It downloads the latest `ark-server` release, verifies `SHA256SUMS.txt`, writes a locked-down config + password file (`0600`), creates `ark-server@.service`, and enables `systemd --user` linger."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "One-Line (Recommended)",
                  lang: "bash",
                  code: `# 1) Install & start ark-server behind a reverse proxy:
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode server \\
  --instance main \\
  --root ~/ark/projects \\
  --private-dir ~/ark/private \\
  --port 8890 \\
  --public-url https://ark.example.com

# 2) Or install BOTH ark-server + ark-worker on the same GPU box:
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode both \\
  --port 8890 \\
  --public-url https://ark.example.com \\
  --worker-token "$ARK_TOKEN" \\
  --worker-dir /data/workspace \\
  --worker-name gpu-node-1

# Tip: add --dry-run to preview every file & command without making changes.`
                },
                {
                  label: "Release .tar.gz / .deb",
                  lang: "bash",
                  code: `# --- Option A: Linux .tar.gz archive ---
VER="2.5.2"   # Replace with latest release tag
curl -fsSLO "https://github.com/MasterYip/ARK-Studio/releases/download/v\${VER}/ark-server-\${VER}-linux-amd64.tar.gz"
curl -fsSLO "https://github.com/MasterYip/ARK-Studio/releases/download/v\${VER}/SHA256SUMS.txt"
sha256sum -c SHA256SUMS.txt --ignore-missing

tar -xzf "ark-server-\${VER}-linux-amd64.tar.gz"
install -m 0755 "ark-server-\${VER}-linux-amd64/ark-server" ~/.local/bin/ark-server

# --- Option B: Debian / Ubuntu .deb (installs /usr/bin/ark-server) ---
sudo apt install "./ark-server_\${VER}_amd64.deb"

# Initialize org DB + owner account + server.json (interactive hidden password):
ark-server server-init \\
  --config ~/.config/arkstudio/main.json \\
  --data-dir ~/.local/share/arkstudio/main \\
  --owner admin \\
  --port 8890 \\
  --public-url https://ark.example.com`
                },
                {
                  label: "From Source (Go 1.27+)",
                  lang: "bash",
                  code: `git clone https://github.com/MasterYip/ARK-Studio.git ~/ARK-Studio
cd ~/ARK-Studio/ark_studio/server

# Generate embedded Web UI assets and build single binary:
go generate ./...
go build -o ~/.local/bin/ark-server ./cmd/ark-server

~/.local/bin/ark-server version`
                }
              ]
            },
            {
              type: "admonition",
              kind: "important",
              title: "Loopback-First Security Guarantee",
              body: "`ark-server` binds to `127.0.0.1` by default and **refuses to bind to `0.0.0.0` without authentication**. Keep `host: \"127.0.0.1\"` and terminate TLS in Caddy or Nginx in front of it."
            }
          ]
        },
        {
          id: "server-json",
          title: "Complete server.json Reference",
          blocks: [
            {
              type: "p",
              text: "Store your instance configuration outside any Git repository (for example `~/.config/arkstudio/main.json` with mode `0600`). Relative paths inside JSON resolve relative to the config file; explicit CLI flags override JSON fields."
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
              title: "Keep trust_proxy Safe",
              body: "Set `\"trust_proxy\": true` **only** when `ark-server` is reachable exclusively through your trusted reverse proxy (e.g. bound to `127.0.0.1`). That allows ARK to honor `X-Forwarded-For`, `X-Forwarded-Proto`, and `X-Forwarded-Prefix`."
            }
          ]
        },
        {
          id: "systemd",
          title: "systemd User Service & Linger",
          blocks: [
            {
              type: "p",
              text: "Run ARK as a user-level systemd template unit (`ark-server@.service`) so you can supervise multiple isolated instances (`main`, `staging`, `lab`) without needing root for daily restarts."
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
              title: "Enable, linger, inspect logs & healthcheck",
              code: `# Reload unit files and start instance 'main':
systemctl --user daemon-reload
systemctl --user enable --now ark-server@main.service

# CRITICAL: allow user services to survive SSH logout and auto-start on boot:
sudo loginctl enable-linger "$USER"

# Everyday operations:
systemctl --user status ark-server@main.service
systemctl --user restart ark-server@main.service
journalctl --user -u ark-server@main.service -f

# Health check (expect ok: true and auth_required: true):
curl --fail -s http://127.0.0.1:8890/api/health | python3 -m json.tool`
            },
            {
              type: "admonition",
              kind: "tip",
              title: "Zero-Interruption Agent Sessions on Restart",
              body: "Managed agent sessions run under `ark-server session-relay`, so restarting or upgrading `ark-server@main.service` does **not** kill active Claude Code or Codex app-server sessions—the new server process re-attaches automatically."
            }
          ]
        },
        {
          id: "caddy",
          title: "Production HTTPS Reverse Proxy (Caddy & Nginx)",
          blocks: [
            {
              type: "p",
              text: "ARK Studio uses **WebSockets** (Remote Worker bridge & interactive Terminals), **NDJSON / SSE streaming** (live agent logs and chat), and **base64 media uploads**. Your reverse proxy must support WebSocket upgrades, disable response buffering, and permit larger request bodies (`50M`)."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "Caddy (Auto-HTTPS)",
                  lang: "caddy",
                  code: `# /etc/caddy/Caddyfile — Automatic Let's Encrypt TLS + WebSockets out of the box

# Option A: Dedicated subdomain (recommended)
ark.example.com {
    request_body {
        max_size 50MB
    }
    reverse_proxy 127.0.0.1:8890 {
        # Flush SSE / NDJSON streams immediately
        flush_interval -1
    }
}

# Option B: Subpath deployment (set "public_url": "https://lab.example.com/ark/")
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
                  label: "Nginx (WebSocket + 50M)",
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

    # Allow image/video/bundle uploads (avoid HTTP 413)
    client_max_body_size 64M;   # Matches 64 MB base64 cap; raise to 2G for large stream videos

    location / {
        proxy_pass http://127.0.0.1:8890;
        proxy_http_version 1.1;

        # Required for Remote Worker WSS & Web Terminals
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # Required for NDJSON agent streams, SSE & long-polling updates
        proxy_buffering off;
        proxy_read_timeout 600s;
        proxy_send_timeout 600s;
    }
}`
                },
                {
                  label: "SSH Tunnel (Private)",
                  lang: "bash",
                  code: `# No domain yet? Forward loopback securely over SSH:
ssh -N -L 8890:127.0.0.1:8890 user@your-server

# Then open http://127.0.0.1:8890/ locally.
# SSH encrypts transport and ARK still enforces account sign-in.`
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 6. DEVICE NETWORKING: TUNNEL & WORKER
    // =========================================================================
    {
      id: "device-networking",
      shortTitle: "Tunnel & Remote Worker",
      title: "Device Networking: Tunnel & Remote Worker",
      subtitle: "Connect personal workstations with zero commands via Desktop, or attach headless Linux/GPU machines over outbound WSS with ark-worker—unified with soft affinity, device CLI/MCP, and cross-device Git Diff.",
      tags: ["Tunnel", "ark-worker", "ark-server device", "MCP"],
      sections: [
        {
          id: "tunnel-devices",
          title: "Zero-Command Desktop Attach, My Devices & Tunnel CLI",
          blocks: [
            {
              type: "admonition",
              kind: "tip",
              title: "Using a personal computer? Start with the Desktop app",
              body: "Sign in to your remote ARK server from the desktop app and tick the project folders you want to share—it connects over outbound WSS automatically with zero commands and zero open ports."
            },
            {
              type: "p",
              text: "In **Settings → Personal → My devices**, ARK unifies remote Tunnel computers and phone QR pairing (OS, version, synced file count, and last-seen time). Offline computers stay hidden from session dropdowns unless currently bound and can be removed with **Forget** (`DELETE /api/devices/{id}`). New sessions can run **Server only** or bind an online Tunnel device (**soft session affinity**)."
            },
            {
              type: "code",
              lang: "bash",
              title: "ark-server device CLI quick reference",
              code: `# List online Tunnel devices visible to your token
ark-server device list

# Execute a command on a connected device
ark-server device exec --cwd /data/research --timeout 120 dev-laptop -- pytest -q

# Browse, read, or copy files across devices
ark-server device ls dev-laptop /data/research
ark-server device cat dev-laptop /data/research/configs/eval.yaml
ark-server device cp ./results.csv gpu-01:/data/runs/results.csv

# Detached background job lifecycle
ark-server device job launch gpu-01 -- python3 train.py
ark-server device job poll gpu-01 <job_id>
ark-server device job logs gpu-01 <job_id>`
            },
            {
              type: "table",
              headers: ["Surface", "Identifier", "Purpose"],
              rows: [
                ["MCP Tools", "`ark_device_list`, `ark_device_exec`, `ark_device_job`, `ark_device_fs`", "Structured access for all 9 driver classes / 12 built-in ACP engines"],
                ["REST API", "`$ARK_URL/api/agent/v1/devices/<id>/exec|jobs|fs`", "HTTP calls scoped to the caller's token"],
                ["Hard Guards", "`--read-only` / `--no-exec`", "Block writes back to local disk or disallow remote command exec"],
                ["Git Diff", "Official **Git Graph** plugin", "Merges identical repo checkouts across devices with Unified/Split Diff"]
              ]
            }
          ]
        },
        {
          id: "remote-worker",
          title: "How Remote Workers Work",
          blocks: [
            {
              type: "p",
              text: "`ark-server worker` (and its convenience wrapper `ark-worker`) turns any directory on a remote machine into a live, sub-second bidirectional workspace mirror for server-hosted agents. Because the worker **dials outbound** over HTTPS/WSS, it works cleanly behind campus NATs, office firewalls, and VPNs."
            },
            {
              type: "diagram",
              title: "Outbound HTTPS/WSS Worker Bridge",
              svg: WORKER_SVG_EN
            },
            {
              type: "admonition",
              kind: "tip",
              title: "Using the Desktop App? Zero Commands Needed",
              body: "If you run the **ARK Studio Desktop App** on Windows, macOS, or Linux desktop and connect to a remote server, the app auto-attaches your machine and lets you authorize multiple project directories directly in **Settings → Remote PC Access**—no `ark-worker` CLI needed. Use `ark-worker` for **headless Linux servers, GPU nodes, or persistent systemd daemons**."
            }
          ]
        },
        {
          id: "create-token",
          title: "Step 1: Generate a Personal Token (arka_...)",
          blocks: [
            {
              type: "steps",
              items: [
                {
                  title: "Open Settings → Personal → Agent access (Tokens)",
                  desc: "Sign in to your ARK server (`https://ark.example.com`) and navigate to **Settings → Personal → Agent access**."
                },
                {
                  title: "Create a write-scoped personal token",
                  desc: "Give it a clear label such as `worker-gpu-node-1`, choose **Write** scope (or **Read** if using `--read-only --no-exec`), and copy the `arka_...` value shown once."
                },
                {
                  title: "Export it safely in your shell (never commit it)",
                  desc: "Export `ARK_TOKEN` before running `install.sh` or `ark-worker` so it stays out of process `argv` and shell scripts."
                }
              ]
            },
            {
              type: "code",
              lang: "bash",
              title: "Export token in current shell session",
              code: `export ARK_URL="https://ark.example.com"
export ARK_TOKEN="arka_paste_your_personal_token_here"`
            }
          ]
        },
        {
          id: "one-line",
          title: "Step 2: One-Line Worker Install",
          blocks: [
            {
              type: "p",
              text: "Use `install.sh --mode worker` to install `ark-server` + `ark-worker`, write a private env file (`0600`) at `~/.config/arkstudio/worker-<name>.env`, and start `ark-worker@<name>.service` automatically."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "Single Folder",
                  lang: "bash",
                  code: `curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode worker \\
  --worker-server https://ark.example.com \\
  --worker-token "$ARK_TOKEN" \\
  --worker-dir /data/workspace \\
  --worker-name gpu-node-1`
                },
                {
                  label: "Multi-Folder (Repeatable)",
                  lang: "bash",
                  code: `# Pass --worker-dir multiple times to register one systemd unit per folder:
#   -> ark-worker@lab-box-repo-a.service  (display: lab-box/repo-a)
#   -> ark-worker@lab-box-datasets.service (display: lab-box/datasets)
curl -fsSL https://raw.githubusercontent.com/MasterYip/ark-studio-site/main/install.sh | bash -s -- \\
  --mode worker \\
  --worker-server https://ark.example.com \\
  --worker-token "$ARK_TOKEN" \\
  --worker-name lab-box \\
  --worker-dir /data/repo-a \\
  --worker-dir /data/datasets`
                },
                {
                  label: "Server + Worker (--mode both)",
                  lang: "bash",
                  code: `# Provision a fresh server AND connect its local workspace in one command:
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
          title: "Step 3: Manual CLI Recipes (ark-server worker / ark-worker)",
          blocks: [
            {
              type: "p",
              text: "You can also run a worker interactively in a terminal or `tmux` session. `ark-worker ...` is an exact wrapper for `ark-server worker ...`."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "Standard Bidirectional",
                  lang: "bash",
                  code: `# Reads ARK_TOKEN (or ARK_AGENT_TOKEN) from environment:
ARK_TOKEN="arka_..." ark-server worker \\
  --server https://ark.example.com \\
  --dir /data/my-project \\
  --name lab-workstation \\
  --sync-ms 250`
                },
                {
                  label: "Read-Only Mirror",
                  lang: "bash",
                  code: `# Mirror local files to ARK without applying server edits back:
ARK_TOKEN="arka_..." ark-worker \\
  --server https://ark.example.com \\
  --dir /mnt/shared/datasets \\
  --name dataset-mirror \\
  --read-only \\
  --no-exec`
                },
                {
                  label: "No Remote Exec",
                  lang: "bash",
                  code: `# Allow file sync & edits, but block remote command execution:
ARK_TOKEN="arka_..." ark-worker \\
  --server https://ark.example.com \\
  --dir ~/papers/icml2026 \\
  --name laptop-docs \\
  --no-exec`
                },
                {
                  label: "Self-Signed Staging",
                  lang: "bash",
                  code: `# Skip TLS verification ONLY for internal self-signed staging servers:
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
              headers: ["Flag", "Default", "Description"],
              rows: [
                ["`--server <url>`", "`$ARK_URL`", "ARK server HTTPS URL (required)"],
                ["`--token <arka_...>`", "`$ARK_TOKEN` / `$ARK_AGENT_TOKEN`", "Personal agent token (prefer env var over CLI arg)"],
                ["`--dir <path>`", "`.`", "Local directory to mirror and expose"],
                ["`--name <label>`", "Hostname", "Display name shown in ARK Devices monitor"],
                ["`--id <id>`", "Auto", "Optional stable worker ID across directory moves"],
                ["`--sync-ms <ms>`", "`250`", "Delta sync poll interval in milliseconds (min `50`)"],
                ["`--read-only`", "`false`", "Push local changes only; reject server file writes"],
                ["`--no-exec`", "`false`", "Disable remote non-blocking command execution"],
                ["`--insecure`", "`false`", "Skip TLS certificate check (staging only)"]
              ]
            }
          ]
        },
        {
          id: "worker-systemd",
          title: "Managing ark-worker@.service with systemd",
          blocks: [
            {
              type: "p",
              text: "Each worker instance reads `~/.config/arkstudio/worker-<instance>.env` (`0600`) and restarts automatically on network drops (`Restart=always`, `RestartSec=3`)."
            },
            {
              type: "code",
              lang: "bash",
              title: "Day-to-day worker systemd commands",
              code: `# List all active worker units on this machine:
systemctl --user list-units "ark-worker@*"

# Check status and tail live logs for a specific worker:
systemctl --user status ark-worker@gpu-node-1.service
journalctl --user -u ark-worker@gpu-node-1.service -f

# Edit flags or rotate token, then restart:
nano ~/.config/arkstudio/worker-gpu-node-1.env
systemctl --user restart ark-worker@gpu-node-1.service

# Stop and disable a worker permanently:
systemctl --user disable --now ark-worker@gpu-node-1.service`
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 7. MULTI-USER, AUTH & STANDBY
    // =========================================================================
    {
      id: "multi-user",
      shortTitle: "Multi-User, Auth & Standby",
      title: "Multi-User, Auth & Standby",
      subtitle: "Configure team accounts, project grants, Linux session isolation, encrypted backups, and 5-minute hot-standby failover.",
      tags: ["server-init", "Roles", "Linux Isolation", "Backup", "Standby"],
      sections: [
        {
          id: "init-org",
          title: "Initialize Organization & Accounts",
          blocks: [
            {
              type: "p",
              text: "Use `ark-server server-init` once on a fresh server. It creates the organization SQLite database (`org.sqlite3`) with salted **PBKDF2-SHA256** password hashes and writes `server.json` with **no plaintext password**."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "Interactive Init",
                  lang: "bash",
                  code: `ark-server server-init \\
  --config ~/.config/arkstudio/main.json \\
  --data-dir ~/.local/share/arkstudio/main \\
  --owner admin \\
  --port 8890 \\
  --public-url https://ark.example.com
# Prompts interactively for the initial owner password (hidden input).`
                },
                {
                  label: "Unattended Init",
                  lang: "bash",
                  code: `# Place initial password in a 0600 file, initialize, then shred/delete it:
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
              text: "After startup, create additional team members, teams, and per-project grants in **Settings → Admin**. Password changes persist in `org.sqlite3` across restarts."
            }
          ]
        },
        {
          id: "roles-grants",
          title: "Roles, Project Grants & Linux Isolation",
          blocks: [
            {
              type: "table",
              headers: ["Organization Role", "Default Capabilities", "Project Grants (`read` / `write` / `admin`)"],
              rows: [
                ["`owner`", "Full org administration, audit logs, Linux isolation, model accounts", "Implicit `admin` on all projects"],
                ["`admin`", "Manage users, teams, grants, GPU server list details, terminals", "Implicit `admin` on all projects"],
                ["`member`", "Access only granted projects; own personal tokens & credentials", "Per-project `read`, `write`, or `admin`"],
                ["`viewer`", "Read-only access across organization; cannot launch/steer sessions", "Capped at `read`"]
              ]
            },
            {
              type: "p",
              text: "On a shared Linux server with sign-in, **Settings → Admin → Agent sessions and Linux accounts** turns on session isolation by default so each member's coding agent runs under their own Linux OS account via non-interactive `sudo` (failing closed if unmapped)."
            },
            {
              type: "code",
              lang: "bash",
              title: "Optional: dedicated Linux account for Web Terminals",
              code: `# Create a dedicated non-privileged shell user for Settings > Admin > Terminals:
sudo useradd --create-home --shell /bin/bash ark-term

# Allow the ARK service account ('ark') to launch shells as 'ark-term':
echo 'ark ALL=(ark-term) NOPASSWD: SETENV: /usr/bin/env' | sudo tee /etc/sudoers.d/ark-term

# Grant ACL read/write on project folders:
sudo setfacl -R -m u:ark-term:rwX -m d:u:ark-term:rwX /srv/ark/data/projects`
            }
          ]
        },
        {
          id: "backup-restore",
          title: "Consistent Backup & Restore",
          blocks: [
            {
              type: "p",
              text: "Always back up your **data directory** (project SQLite DBs, `assets/`, `history.git/`, `org.sqlite3`, `private/` sealing key, `gpu-queue.sqlite3`) and **`server.json`** together. SQLite blackbox snapshots alone do not include attachment bytes or `history.git/`."
            },
            {
              type: "code",
              lang: "bash",
              title: "Consistent cold backup script",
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
              title: "Protect the private/ Sealing Key",
              body: "Personal provider API keys and sealed credentials in `org.sqlite3` are encrypted with the machine-local key inside `private/`. Losing `private/` means sealed credentials cannot be decrypted after a restore."
            }
          ]
        },
        {
          id: "standby",
          title: "Hot-Standby Server & Failover",
          blocks: [
            {
              type: "p",
              text: "For labs that want a warm off-machine replica refreshed every 5 minutes plus 7 daily integrity-checked snapshots, ARK ships standby scripts in `scripts/standby/`. The standby runs `ark-server serve` with `ARK_READ_ONLY=1`: all reads work, while writes return `503 STANDBY_READ_ONLY` and GPU queue / session nudgers stay off to prevent split-brain."
            },
            {
              type: "code",
              lang: "bash",
              title: "Standby health, promotion, and return-to-primary",
              code: `# 1) Check standby replication status & sync age (run on standby):
ark-failover.sh status
curl -fsS http://127.0.0.1:8891/api/health   # expects "read_only": true

# 2) Verify primary sync timer logs (run on primary):
journalctl --user -u ark-standby-sync -n 50

# 3) Promote standby when primary is down (verifies primary is unreachable first):
ark-failover.sh promote --approved

# 4) Once primary is repaired, copy changes back and restore standby role:
ark-failover.sh demote`
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 8. AGENT PROVIDERS
    // =========================================================================
    {
      id: "agent-providers",
      shortTitle: "Agent Providers",
      title: "Agent Providers & Worktrees",
      subtitle: "7 native agent tools (9 registered context driver classes), 12 built-in ACP engines, and 30 MCP tools—with Git worktree isolation and multi-account failover.",
      tags: ["Claude Code", "Codex", "Gemini CLI", "Worktrees", "session-watch"],
      sections: [
        {
          id: "provider-matrix",
          title: "Supported Providers at a Glance",
          blocks: [
            {
              type: "p",
              text: "ARK registers **9 context driver classes** (splitting Antigravity into ACP & Print drivers, plus generic `acp:*` covering **12 built-in ACP stdio engines**, extensible via `~/.ark/acp-engines.json`) and exposes **30 standard MCP tools**. Probes installed CLIs read-only (`GET /api/providers`), with multi-account cooldown failover and restart-safe `session-relay` for managed Claude Code and Codex sessions."
            },
            {
              type: "table",
              headers: ["Provider", "CLI Binary", "Credential Sources Checked", "Model Discovery"],
              rows: [
                ["**Claude Code**", "`claude`", "`ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`, `~/.claude/.credentials.json`", "`~/.claude/settings.json` + aliases (`opus`, `sonnet`, `haiku`)"],
                ["**Codex CLI**", "`codex`", "`OPENAI_API_KEY`, `CODEX_API_KEY`, `~/.codex/auth.json`", "`~/.codex/config.toml` + `codex debug models`"],
                ["**Gemini CLI**", "`gemini`", "`GEMINI_API_KEY`, `GOOGLE_API_KEY`, `~/.gemini/oauth_creds.json`, Vertex AI", "`gemini --list-models --output-format json`"],
                ["**Antigravity CLI**", "`agy`", "`~/.gemini/antigravity-cli/antigravity-oauth-token`, `GEMINI_API_KEY`", "`agy models` + effort levels (`low`..`max`)"],
                ["**Cursor Agent**", "`cursor-agent`", "`CURSOR_API_KEY` (keychain reported as `unknown`)", "Configured + built-in catalog"],
                ["**DeepSeek Harness**", "`dsh`", "`DEEPSEEK_API_KEY`, `TENCENTHUB_API_KEY`, `DSH_API_KEY`", "Assistant endpoint `GET {base_url}/models`"],
                ["**OpenCode**", "`opencode`", "Provider env vars, `~/.local/share/opencode/auth.json`", "`opencode models` + `opencode.json`"]
              ]
            }
          ]
        },
        {
          id: "provider-setup",
          title: "Copy-Paste Provider Setup",
          blocks: [
            {
              type: "tabs",
              tabs: [
                {
                  label: "Claude Code",
                  lang: "bash",
                  code: `# Install Claude Code CLI (Node.js 20+):
npm install -g @anthropic-ai/claude-code
claude --version

# Sign in interactively (or configure ANTHROPIC_API_KEY in Settings -> Agents):
claude /login

# Optional: configure a second subscription account in ARK Settings -> Agent providers
# ARK isolates each subscription account under its own CLAUDE_CONFIG_DIR.`
                },
                {
                  label: "Codex CLI",
                  lang: "bash",
                  code: `# Install OpenAI Codex CLI:
npm install -g @openai/codex
codex --version

# Device-code sign-in (works seamlessly over SSH):
codex login --device-auth

# With Codex >= 0.172, ARK automatically uses persistent 'codex app-server'
# (supports mid-turn steer messages and survives ark-server restarts).
# Force fallback to per-message exec if needed:
export ARK_CODEX_APP_SERVER=0`
                },
                {
                  label: "Gemini CLI",
                  lang: "bash",
                  code: `# 1) Install Node.js 20+ and Gemini CLI:
npm install -g @google/gemini-cli
gemini --version

# 2) Authenticate via Google sign-in (or set GEMINI_API_KEY in Settings -> Agents -> Gemini CLI):
NO_BROWSER=true gemini
# For Vertex AI, set GOOGLE_GENAI_USE_VERTEXAI=true and GOOGLE_CLOUD_PROJECT.

# 3) Refresh Settings -> Providers in ARK.
# Headless modes mapped automatically:
#   read_only   -> --approval-mode default (no shell)
#   plan        -> --approval-mode plan
#   full_access -> --approval-mode yolo`
                },
                {
                  label: "Cursor / DSH / OpenCode",
                  lang: "bash",
                  code: `# --- Antigravity CLI (Google personal accounts) ---
curl -fsSL https://antigravity.google/cli/install.sh | bash
agy acp --login

# --- OpenCode ---
curl -fsSL https://opencode.ai/install | bash
opencode auth login
opencode models

# --- Cursor Agent & DeepSeek Harness (DSH) ---
# Ensure 'cursor-agent' or 'dsh' is on PATH and configure API keys in:
#   Settings -> Agent providers -> Add account
# Supported keys: CURSOR_API_KEY, DEEPSEEK_API_KEY, DSH_API_KEY`
                }
              ]
            },
            {
              type: "admonition",
              kind: "tip",
              title: "Gemini CLI Token Redaction Tip",
              body: "If `security.environmentVariableRedaction` is enabled in Gemini CLI settings, Gemini hides variables containing `TOKEN` from shell subcommands. ARK also exports the session token as `$ARKT`, which Gemini passes through untouched."
            }
          ]
        },
        {
          id: "worktrees",
          title: "Git Worktree Isolation",
          blocks: [
            {
              type: "p",
              text: "When running parallel coding agents on the same repository, give each session its own managed Git worktree so agents never collide on uncommitted edits. ARK places worktrees in a sibling directory `<repo-parent>/<repo-name>-worktrees` (or `$ARK_AGENT_WORKTREE_ROOT`) and refuses a second active session in the same worktree (`409`) unless `allow_shared_worktree: true` is passed."
            },
            {
              type: "code",
              lang: "bash",
              title: "Create a managed worktree via API or inspect status",
              code: `# Create a new worktree on branch agent/ablation-wbg from main:
curl -fsS -X POST "$ARK_URL/api/worktrees/create" \\
  -H "Content-Type: application/json" \\
  -b cookies.txt \\
  -d '{"name": "ablation-wbg", "base": "main"}'

# List all managed worktrees, dirty counts, and active session IDs:
curl -fsS "$ARK_URL/api/worktrees" -b cookies.txt`
            }
          ]
        },
        {
          id: "session-watch",
          title: "Streaming External Session Transcripts (session-watch)",
          blocks: [
            {
              type: "p",
              text: "When you launch an external coordinator (Claude Code, Codex, DSH) from a Home starter prompt, the prompt includes an `ark-ses-...` session ID. With the user's permission, run `ark-server session-watch` to stream its JSONL transcript into ARK periodically."
            },
            {
              type: "code",
              lang: "bash",
              title: "Upload an external agent session JSONL to ARK",
              code: `export ARK_URL="https://ark.example.com"
export ARK_PROJECT="prj_your_project_id"
export ARK_TOKEN="arka_your_personal_token"

# Watch and incrementally upload a Claude/Codex session transcript every 60s:
ark-server session-watch \\
  --id ark-ses-01abcdef \\
  --file ~/.claude/projects/my-proj/session.jsonl \\
  --agent claude-code \\
  --interval 60

# Or run a single one-shot upload:
ark-server session-watch --id ark-ses-01abcdef --file ./session.jsonl --once`
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 9. GPU CLUSTER & JOB QUEUE
    // =========================================================================
    {
      id: "gpu-cluster",
      shortTitle: "GPU Cluster & Job Queue",
      title: "GPU Cluster & Job Queue",
      subtitle: "Probe remote NVIDIA GPUs over SSH, schedule multi-GPU training jobs with memory-claim colocation, and wake agents automatically on completion.",
      tags: ["gpu_servers.yaml", "SSH", "nvidia-smi", "Job Queue"],
      sections: [
        {
          id: "yaml",
          title: "Complete Annotated gpu_servers.yaml",
          blocks: [
            {
              type: "p",
              text: "GPU probing and queueing are **opt-in and read-only by default**. Place your YAML configuration in the first path that applies: `gpu_servers_config` in `server.json` (or `$ARK_GPU_SERVERS_CONFIG`), `$ARK_PRIVATE_DIR/gpu_servers.yaml`, or `~/.ark/gpu_servers.yaml`. Changes take effect immediately—no restart required."
            },
            {
              type: "code",
              lang: "yaml",
              title: "~/.ark/gpu_servers.yaml (or $ARK_PRIVATE_DIR/gpu_servers.yaml)",
              code: `# Set true to allow read-only nvidia-smi probing (or start with ARK_GPU_PROBE=1)
enabled: true

defaults:
  port: 22
  user: ubuntu
  timeout_seconds: 8          # per-server SSH timeout (1–60s)

servers:
  - name: gpu-a               # unique label: letters, digits, dot, dash, underscore
    host: gpu-a.lab.internal  # hostname, IP, or alias in ~/.ssh/config
    port: 22
    user: ubuntu
    tags: [a100, primary]     # up to 12 tags for job targeting
    note: "8x A100-80GB primary training node"

  - name: gpu-b
    host: gpu-b.lab.internal
    user: ubuntu
    tags: [h100, fast]
    timeout_seconds: 12       # override for slower links
    note: "4x H100-80GB node"

  - name: gpu-c
    host: 10.20.0.45
    port: 2222
    user: lab
    tags: [rtx4090, eval]
    note: "Port-forwarded evaluation node"

# Optional bare-metal execution queue (persisted in SQLite, resumes on startup)
queue:
  enabled: true
  state_dir: /tmp/ark-gpu-queue
  poll_seconds: 5
  default_timeout_minutes: 240
  # Colocation policy: share a GPU while memory & utilization allow.
  # Set allow_colocation: false or max_jobs_per_gpu: 1 for exclusive cards.
  allow_colocation: true
  max_jobs_per_gpu: 0         # 0 = unlimited while memory/util fit
  max_utilization_pct: 10     # require GPU util <= 10% before placing a new job
  min_free_memory_mb: 1024    # default per-GPU VRAM claim if job omits it
  # Shell preamble executed before every job (e.g. activate conda/venv):
  setup: "source ~/miniconda3/etc/profile.d/conda.sh && conda activate research"
  # Rewrite paths between ARK host and remote GPU nodes:
  path_map:
    - from: /mnt/shared/research
      to: /srv/research
  # Non-secret environment variables injected into every remote job:
  env:
    PYTHONUNBUFFERED: "1"
    OMP_NUM_THREADS: "8"`
            },
            {
              type: "admonition",
              kind: "warning",
              title: "No Passwords or Private Keys in YAML",
              body: "ARK strictly rejects credential fields (`password`, `private_key`, `identity_file`, `secret`, `token`) in `gpu_servers.yaml`. Always delegate SSH authentication to your SSH agent and `~/.ssh/config`."
            }
          ]
        },
        {
          id: "ssh-setup",
          title: "SSH Config, Smoke Test & Project Registration",
          blocks: [
            {
              type: "p",
              text: "ARK runs OpenSSH with `BatchMode=yes` so missing keys fail fast rather than hanging. Verify passwordless SSH works as the same OS user running `ark-server`."
            },
            {
              type: "code",
              lang: "bash",
              title: "Configure ~/.ssh/config and run the smoke test",
              code: `# 1) Generate a dedicated Ed25519 key (if you don't have one) and copy it:
ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519_ark -N ""
ssh-copy-id -i ~/.ssh/id_ed25519_ark.pub ubuntu@gpu-a.lab.internal

# 2) Optional: add host aliases & jump hosts in ~/.ssh/config:
cat <<'EOF' >> ~/.ssh/config
Host gpu-a.lab.internal
  User ubuntu
  IdentityFile ~/.ssh/id_ed25519_ark
  ServerAliveInterval 30
EOF
chmod 600 ~/.ssh/config

# 3) Smoke test (must exit 0 with zero prompts!):
ssh -o BatchMode=yes ubuntu@gpu-a.lab.internal "nvidia-smi --query-gpu=index,name,memory.free --format=csv,noheader"`
            },
            {
              type: "admonition",
              kind: "important",
              title: "Register GPU Servers in Each Project",
              body: "A project only sees, probes, and queues jobs on GPU servers registered in its Setup (**Settings → Setup / Resources**, add a compute resource of kind `ssh` with `gpu_server: \"gpu-a\"`). Unregistered servers return `404 GPU_SERVER_NOT_REGISTERED`."
            }
          ]
        },
        {
          id: "submit-monitor",
          title: "Submit, Monitor & Cancel GPU Jobs",
          blocks: [
            {
              type: "p",
              text: "Submit jobs from **Execute → GPU** in the web UI or programmatically via `/api/agent/v1/gpu/jobs` using a write-scoped personal token. When a job finishes (`completed`, `errored`, or `canceled`), ARK automatically emits a `gpu_job_done` update that wakes the submitting agent session."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# 1) Submit a 2-GPU training job (claims 24 GB VRAM per card on 'a100' nodes):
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

# 2) Filter running or errored jobs by prefix:
curl --get -fsS "$ARK_URL/api/agent/v1/gpu/jobs" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  --data-urlencode "status=queued,running,errored" \\
  --data-urlencode "name_prefix=wbg-ablation-" \\
  --data-urlencode "limit=100"

# 3) Tail the last 50 lines of a job's remote log:
curl -fsS "$ARK_URL/api/agent/v1/gpu/jobs/gpu_0123456789abcdef/logs?tail=50" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT"

# 4) Cancel a queued or running job:
curl -fsS -X POST "$ARK_URL/api/agent/v1/gpu/jobs/gpu_0123456789abcdef/cancel" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT"`
                },
                {
                  label: "Python",
                  lang: "python",
                  code: `# Submit a GPU job (reuses ark_req from Chapter 06)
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
print("Queued job:", job_id)

# Inspect status & fetch remote log tail
detail = ark_req("GET", f"/api/agent/v1/gpu/jobs/{job_id}")
print("Status:", detail["job"]["status"], "Server:", detail["job"]["server"])

logs = ark_req("GET", f"/api/agent/v1/gpu/jobs/{job_id}/logs?tail=40")
print(logs.get("log", ""))`
                }
              ]
            }
          ]
        },
        {
          id: "gpu-boundaries",
          title: "Mobile & Resource Map Boundaries",
          blocks: [
            {
              type: "list",
              items: [
                "**Read-only on mobile**: For security, the Android/mobile GPU queue is read-only; submit or cancel jobs from desktop or via agents.",
                "**2D compact grid Resource Map (`v2.5.3` upcoming)**: `v2.5.2` ships the layered Resource topology (15-minute online window); the **2D compact grid** layout for 12+ nodes and Simple Desktop Resources tab are in development for `v2.5.3`."
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 10. AGENT HTTP API COOKBOOK
    // =========================================================================
    {
      id: "agent-api",
      shortTitle: "Agent HTTP API Cookbook",
      title: "Agent HTTP API Cookbook",
      subtitle: "Runnable curl and Python recipes for every real agent workflow: context, units, acceptance reviews, base64 uploads, long-poll updates, comments, and decisions.",
      tags: ["/api/agent/v1/*", "curl", "Python", "JSON"],
      sections: [
        {
          id: "auth-headers",
          title: "Authentication & Required Headers",
          blocks: [
            {
              type: "p",
              text: "ARK's official agent interface is plain HTTP+JSON—no SDK required. Send your personal `arka_...` bearer token and project ID on every request. Optionally include `X-ARK-Host` (from `ark-server agent host-id`), `X-ARK-Session`, and `X-Agent-Name` for clean attribution."
            },
            {
              type: "table",
              headers: ["Header", "Required?", "Example / Purpose"],
              rows: [
                ["`Authorization`", "**Yes**", "`Bearer arka_...` (personal token from Settings → Personal → Agent access)"],
                ["`X-ARK-Project`", "**Yes** (multi-project)", "`prj_01j9...` (selects target project)"],
                ["`X-ARK-Host`", "Recommended", "12-hex device ID from `ark-server agent host-id` (resolves per-device paths)"],
                ["`X-ARK-Session`", "Optional", "`ark-ses-...` (links writes and GPU wake-ups to the active session)"],
                ["`X-Agent-Name`", "Optional", "`codex-worker-1` (attribution + `@codex-worker-1` comment mentions)"]
              ]
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `export ARK_URL="https://ark.example.com"
export ARK_TOKEN="arka_your_personal_token"
export ARK_PROJECT="prj_your_project_id"
export ARK_HOST="$(ark-server agent host-id 2>/dev/null || printf 'ark|%s' "$(cat /etc/machine-id)" | sha256sum | cut -c1-12)"

# Verify token identity, scope (read/write), and reachable projects:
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
          title: "1. Fetch Project Context & Rules",
          blocks: [
            {
              type: "p",
              text: "Start every agent run by reading the compact project context, current rules (`GET /api/agent/v1/rules`), and device paths (`GET /api/agent/v1/setup/paths`)."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# Compact project summary (nodes, branches, open tasks, recent activity):
curl -fsS "$ARK_URL/api/agent/v1/context" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT"

# Current protocol & project rules + per-device workspace paths:
curl -fsS "$ARK_URL/api/agent/v1/rules" \\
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
print("Project:", ctx.get("project", {}).get("name"))

rules = ark_req("GET", "/api/agent/v1/rules")
print("Rules version:", rules.get("version"))

# Fetch embedded documentation index on demand:
docs_index = ark_req("GET", "/api/agent/v1/docs")
print("Available docs:", docs_index.get("count"))`
                }
              ]
            }
          ]
        },
        {
          id: "units-reviews",
          title: "2. Create, Update & Submit Units for Acceptance",
          blocks: [
            {
              type: "p",
              text: "Create tasks, experiments, or artifacts via `POST /api/agent/v1/units` and link them with `POST /api/agent/v1/links` (`part_of`, `derived_from`, `relates_to`). Carry over `branch:<line>` tags so new nodes stay grouped in the Timeline graph."
            },
            {
              type: "admonition",
              kind: "important",
              title: "review_note Is Mandatory When Submitting for Review",
              body: "When an agent transitions a node to `status: \"review\"`, you **must** include `review_note` (1–3 sentences stating what to check and linking to the body or media) and optionally `review_kind` (`\"approval\"` for plans, `\"acceptance\"` for finished deliverables). Omitting `review_note` returns HTTP `422 REVIEW_NOTE_REQUIRED`."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# 1) List open tasks (slim mode):
curl -fsS "$ARK_URL/api/agent/v1/units?types=task&statuses=open,active&slim=1&limit=200" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT"

# 2) Create a new task unit:
curl -fsS -X POST "$ARK_URL/api/agent/v1/units" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{
    "type": "task",
    "title": "Run Q4 WBG ablation across 3 seeds",
    "status": "active",
    "importance": "p1",
    "tags": ["branch:wbg-guidance"],
    "body": "## Plan\n- Run seeds 0, 1, 2 with lr=3e-4\n- Log FID & latency table"
  }'

# 3) Update unit T-0001 and submit for human acceptance (Needs you):
curl -fsS -X POST "$ARK_URL/api/agent/v1/units/T-0001" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{
    "status": "review",
    "review_kind": "acceptance",
    "review_note": "Completed all 3 seeds: WBG drops FID by 1.4 pts (see Results table and attached curve).",
    "body": "## Results\n| Seed | Baseline | WBG |\n|---|---|---|\n| 0 | 14.2 | 12.8 |"
  }'

# 4) Link an experiment result back to its parent task:
curl -fsS -X POST "$ARK_URL/api/agent/v1/links" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{"source": "E-0014", "target": "T-0001", "relation": "derived_from"}'`
                },
                {
                  label: "Python",
                  lang: "python",
                  code: `# Create a task node
created = ark_req("POST", "/api/agent/v1/units", {
    "type": "task",
    "title": "Run Q4 WBG ablation across 3 seeds",
    "status": "active",
    "importance": "p1",
    "tags": ["branch:wbg-guidance"],
    "body": "## Plan\\n- Run seeds 0, 1, 2\\n- Compare against baseline",
})
uid = created["unit"]["uid"]
print("Created:", uid)

# Submit for acceptance in Needs you
ark_req("POST", f"/api/agent/v1/units/{uid}", {
    "status": "review",
    "review_kind": "acceptance",
    "review_note": "All 3 seeds finished; WBG improves FID by 1.4 pts. Check the Results section.",
    "body": "## Results\\n- Mean FID: 12.8 vs 14.2 baseline\\n- Zero NaNs across 50k steps",
})

# Link a child artifact back to the task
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
          title: "3. Upload Image, Video & File Attachments",
          blocks: [
            {
              type: "p",
              text: "Both `POST /api/agent/v1/assets/upload` (any file: PNG, SVG, MP4, PDF, CSV) and `POST /api/agent/v1/media/upload` (images) accept a **JSON body with base64-encoded `data`**, not `multipart/form-data`. Once uploaded, embed the returned raw URL directly in Markdown (`![caption](/api/media/<id>/raw)`)."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# Base64-encode a PNG/SVG/MP4 and upload via JSON to unit T-0001:
B64="$(base64 -w 0 ./figures/loss_curve.png)"

curl -fsS -X POST "$ARK_URL/api/agent/v1/assets/upload" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d "{
    \\"unit\\": \\"T-0001\\",
    \\"filename\\": \\"loss_curve.png\\",
    \\"data\\": \\"\${B64}\\",
    \\"caption\\": \\"Training & validation loss across 3 seeds\\"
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
    "caption": "Policy rollout video after 50k steps",
})
print("Uploaded media:", res)`
                }
              ]
            }
          ]
        },
        {
          id: "updates-comments",
          title: "4. Poll Human Updates, Reply & Resolve Comments",
          blocks: [
            {
              type: "p",
              text: "When a human leaves a comment, clicks **Send back**, answers a decision, or a GPU job finishes, it appears in `GET /api/agent/v1/updates`. Use long-polling (`wait=30`..`50`) with `mine=1&for_you=1` and save the returned `cursor` between calls—or use the built-in `ark-server agent watch` helper."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# 1) Long-poll for human updates addressed to you (up to 30s):
curl -fsS "$ARK_URL/api/agent/v1/updates?mine=1&for_you=1&wait=30&since=$CURSOR" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "X-Agent-Name: codex-worker-1"

# 2) Reply to comment #42 on unit T-0001:
curl -fsS -X POST "$ARK_URL/api/agent/v1/units/T-0001/comments" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{"body": "Re-ran with weight_decay=0.01 and updated the Results table.", "reply_to": 42}'

# 3) Mark comment #42 resolved:
curl -fsS -X POST "$ARK_URL/api/agent/v1/units/T-0001/comments/42/resolve" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{}'

# Tip: Or use the zero-boilerplate CLI watcher (reads ~/.ark/tokens/<project> or ARK_TOKEN):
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
        print("Update:", item.get("kind"), item.get("unit"), item.get("summary"))
        if item.get("kind") == "comment" and item.get("comment_id"):
            uid = item["unit"]
            cid = item["comment_id"]
            # Reply in thread and resolve
            ark_req("POST", f"/api/agent/v1/units/{uid}/comments", {
                "body": "Acknowledged—updating the experiment now.",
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
          title: "5. Ask Questions & Record Decisions",
          blocks: [
            {
              type: "p",
              text: "Never bury open questions in chat or comments. Open a `type: \"decision\"` node (`status: \"open\"`) with explicit `## Options`, or record a settled choice as `status: \"done\"` linked via `part_of` to the active task."
            },
            {
              type: "tabs",
              tabs: [
                {
                  label: "curl",
                  lang: "bash",
                  code: `# Record a settled architectural decision (status: done):
curl -fsS -X POST "$ARK_URL/api/agent/v1/units" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{
    "type": "decision",
    "title": "Use cosine LR decay with 2k warmup steps",
    "status": "done",
    "tags": ["branch:wbg-guidance"],
    "body": "## Context\nLinear decay plateaued at step 35k.\n\n## Chosen\nCosine decay to 1e-5 with 2,000 warmup steps (approved by researcher)."
  }'

# Or ask a blocking question in one call (creates open decision + part_of link):
curl -fsS -X POST "$ARK_URL/api/agent/v1/ask" \\
  -H "Authorization: Bearer $ARK_TOKEN" \\
  -H "X-ARK-Project: $ARK_PROJECT" \\
  -H "Content-Type: application/json" \\
  -d '{
    "task": "T-0001",
    "title": "Which checkpoint should we evaluate on ImageNet-1k?",
    "body": "Two runs finished within 0.2 FID.\n\n## Options\n- Option A: ckpt-40k (lower latency)\n- Option B: ckpt-50k (best FID)"
  }'`
                },
                {
                  label: "Python",
                  lang: "python",
                  code: `# Record an accepted decision node
dec = ark_req("POST", "/api/agent/v1/units", {
    "type": "decision",
    "title": "Use cosine LR decay with 2k warmup steps",
    "status": "done",
    "tags": ["branch:wbg-guidance"],
    "body": "## Context\\nLinear decay stalled at 35k.\\n\\n## Chosen\\nCosine decay to 1e-5.",
})
dec_uid = dec["unit"]["uid"]
ark_req("POST", "/api/agent/v1/links", {
    "source": dec_uid,
    "target": "T-0001",
    "relation": "part_of",
})
print("Recorded decision:", dec_uid)`
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 11. CLI & ENVIRONMENT REFERENCE
    // =========================================================================
    {
      id: "cli-reference",
      shortTitle: "CLI & Env Reference",
      title: "CLI & Environment Reference",
      subtitle: "Complete quick-reference for every ark-server subcommand, install.sh flag, and ARK_* environment variable.",
      tags: ["ark-server", "ark-worker", "install.sh", "ARK_*"],
      sections: [
        {
          id: "cli-commands",
          title: "ark-server Subcommands",
          blocks: [
            {
              type: "table",
              headers: ["Command", "Key Flags", "Purpose"],
              rows: [
                ["`ark-server serve`", "`--config`, `--root`, `--host`, `--port`, `--expose`, `--require-auth`, `--public-url`, `--trust-proxy`, `--no-demo`", "Run the ARK Studio HTTP/WS server (default subcommand)"],
                ["`ark-server worker` (`ark-worker`)", "`--server`, `--token`, `--dir`, `--name`, `--id`, `--sync-ms`, `--read-only`, `--no-exec`, `--insecure`", "Connect a local directory to a remote ARK server over outbound WSS"],
                ["`ark-server device`", "`list`, `exec`, `ls`, `cat`, `cp`, `job <launch|poll|logs|cancel>`", "List and operate connected Tunnel devices as SSH-equivalent remotes"],
                ["`ark-server session-tokens cleanup`", "`--apply`, `--keep-id`", "Dry-run or revoke redundant duplicate `ARK session` tokens safely"],
                ["`ark-server server-init`", "`--config`, `--data-dir`, `--owner`, `--password-file`, `--port`, `--public-url`", "Initialize org SQLite database, owner hash, and private server.json"],
                ["`ark-server agent watch`", "`--url`, `--project`, `--name`, `--once`, `--until-update`, `--json`, `--kinds`, `--mine`, `--for-you`, `--wait`", "Long-poll human replies, send-backs, decisions, and `gpu_job_done`"],
                ["`ark-server agent host-id`", "(none)", "Print the stable 12-hex device ID for `X-ARK-Host`"],
                ["`ark-server agent context`", "`--project`, `--root`", "Print compact project context directly from a local project folder"],
                ["`ark-server session-watch`", "`--id`, `--file`, `--agent`, `--server`, `--project`, `--interval`, `--once`", "Incrementally upload an external agent's JSONL transcript"],
                ["`ark-server export`", "`--format` (`json`|`bundle`|`project`), `--units`, `--depth`, `--out`", "Export a project snapshot or Markdown+media ZIP bundle"],
                ["`ark-server skills`", "`render`, `validate`, `brief`, `setup`", "Discover, render, and validate ARK agent skill contracts"],
                ["`ark-server mobile-tunnel`", "`--ssh`, `--ssh-port`, `--ark-port`, `--local-port`, `--bind`", "Create an SSH tunnel helper for phone access on a LAN"],
                ["`ark-server device <list|exec|ls|cat|cp|job>`", "Operate connected online Tunnel devices"],
                ["`ark-server mcp` / `ark-server skills`", "Run the 30-tool MCP stdio server / manage skill contracts"],
                ["`ark-server version`", "`--version`", "Print binary version and exit"]
              ]
            },
            {
              type: "code",
              lang: "bash",
              title: "Handy CLI one-liners",
              code: `# Export unit F-0045 and its 1-hop neighborhood as a portable Markdown ZIP bundle:
ark-server export --format bundle --units F-0045 --depth 1 --out ./bundle.zip

# Print your deterministic device ID for X-ARK-Host:
ark-server agent host-id

# Run a single JSON check for human replies & send-backs:
ark-server agent watch --once --json --kinds comment,reply,sent_back,decided`
            }
          ]
        },
        {
          id: "install-flags",
          title: "install.sh Flags Reference",
          blocks: [
            {
              type: "table",
              headers: ["Flag", "Default", "Scope & Description"],
              rows: [
                ["`--mode <binary|server|worker|both>`", "`binary`", "What to install and configure"],
                ["`--version <latest|vX.Y.Z>`", "`latest`", "Pin a specific GitHub Release tag"],
                ["`--bin-dir <dir>`", "`~/.local/bin`", "Target directory for `ark-server` & `ark-worker`"],
                ["`--binary <path>` / `--from-source <dir>`", "Download", "Install from a local binary or compile from checkout"],
                ["`--instance <name>`", "`main`", "Server: systemd instance name (`ark-server@<name>`)"],
                ["`--root <dir>` / `--private-dir <dir>`", "`~/ark/projects` / `~/ark/private`", "Server: project & private key directories"],
                ["`--host <addr>` / `--port <port>`", "`127.0.0.1` / `8890`", "Server: listen address and port"],
                ["`--public-url <url>`", "Local URL", "Server: external HTTPS URL behind reverse proxy"],
                ["`--auth-user` / `--auth-password`", "`admin` / auto-gen", "Server: initial admin credentials (stored `0600`)"],
                ["`--worker-server <url>`", "`$ARK_URL`", "Worker: ARK server URL to dial"],
                ["`--worker-token <arka_...>`", "`$ARK_TOKEN`", "Worker: personal agent token"],
                ["`--worker-dir <path>`", "`$PWD`", "Worker: directory to mirror (**repeatable**)"],
                ["`--worker-name <name>`", "Hostname", "Worker: display name & systemd prefix"],
                ["`--worker-read-only` / `--worker-no-exec` / `--worker-insecure`", "`false`", "Worker: security & staging switches"],
                ["`--no-start` / `--dry-run`", "`false`", "Write configs without starting, or print planned actions only"]
              ]
            }
          ]
        },
        {
          id: "env-vars",
          title: "ARK_* Environment Variables",
          blocks: [
            {
              type: "table",
              headers: ["Variable", "Default", "Effect"],
              rows: [
                ["`ARK_URL` / `ARK_PROJECT` / `ARK_TOKEN`", "—", "Target server, project ID, and bearer token for CLI helpers & workers"],
                ["`ARK_PORT` / `ARK_ROOT` / `ARK_PRIVATE_DIR`", "`8890` / `~/ark/...`", "Server port, projects directory, and private credentials directory"],
                ["`ARK_ORG_DB` / `ARK_ORG_SECRET_KEY`", "`runtime/org.sqlite3`", "Override organization database path or credential sealing key"],
                ["`ARK_PUBLIC` / `ARK_PUBLIC_URL` / `ARK_TRUST_PROXY`", "`0` / — / `0`", "Public bind (`--expose`), advertised HTTPS URL, trust proxy headers"],
                ["`ARK_AUTH_USER` / `ARK_AUTH_PASSWORD_FILE` / `ARK_AUTH_PASSWORD_HASH`", "—", "Bootstrap auth credentials (prefer `server-init` + `server.json`)"],
                ["`ARK_AUTH_SESSION_TTL`", "`43200` (12h)", "Browser session lifetime in seconds (max 7 days)"],
                ["`ARK_GPU_SERVERS_CONFIG` / `ARK_GPU_PROBE` / `ARK_GPU_SSH`", "`~/.ark/gpu_servers.yaml`", "GPU YAML path, force probe on (`1`), custom `ssh` binary"],
                ["`ARK_CODEX_APP_SERVER`", "Auto (`>=0.172`)", "`0` forces `codex exec`; `1` forces `codex app-server`"],
                ["`ARK_CODEX_STALL` / `ARK_CLAUDE_STREAM_IDLE`", "`5m` / `30m`", "Stalled rate-limit turn timeout / idle process close timeout"],
                ["`ARK_AGENT_WORKTREE_ROOT`", "Sibling folder", "Custom safe root directory for managed Git worktrees"],
                ["`ARK_READ_ONLY` / `ARK_STANDBY_STATUS`", "`0` / —", "Enable hot-standby read-only mode (`503 STANDBY_READ_ONLY` on writes)"]
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 12. TROUBLESHOOTING & FAQ
    // =========================================================================
    {
      id: "troubleshooting",
      shortTitle: "Troubleshooting & Limits",
      title: "Troubleshooting, Boundaries & FAQ",
      subtitle: "Fast one-line diagnostics and fixes for the most common real-world server, reverse proxy, systemd, GPU, and Agent API issues.",
      tags: ["Diagnostics", "systemd", "Nginx", "SSH", "PWA"],
      sections: [
        {
          id: "port-busy",
          title: "Port 8890 Already in Use",
          blocks: [
            {
              type: "p",
              text: "If `ark-server serve` exits with `bind: address already in use`, identify the process holding the port or pick a different port in `~/.config/arkstudio/main.json`."
            },
            {
              type: "code",
              lang: "bash",
              title: "Inspect what is listening on 8890",
              code: `# Find the PID listening on port 8890 (Linux):
ss -tlnp | grep 8890 || lsof -iTCP:8890 -sTCP:LISTEN

# Run on an alternate port if another service owns 8890:
ark-server serve --config ~/.config/arkstudio/main.json --port 8892`
            }
          ]
        },
        {
          id: "proxy-ws-413",
          title: "Reverse Proxy: WebSocket Drops or HTTP 413 Uploads",
          blocks: [
            {
              type: "p",
              text: "Two symptoms point directly to Nginx defaults: (1) Remote Workers or Web Terminals disconnect with code `1006`, or (2) uploads return `413 Request Entity Too Large`. Verified server caps: JSON/base64 embedded media hard-caps at **64 MB** (above that, use `/api/media/upload/stream`), while streaming uploads default to **24 MB soft confirm / 2048 MB hard cap** (override with `ARK_UPLOAD_SOFT_MB` / `ARK_UPLOAD_HARD_MB`)."
            },
            {
              type: "code",
              lang: "bash",
              title: "Verify proxy headers & reload Nginx",
              code: `# Ensure your Nginx location block has ALL FOUR of these directives:
#   proxy_http_version 1.1;
#   proxy_set_header Upgrade $http_upgrade;
#   proxy_set_header Connection $connection_upgrade;
#   proxy_buffering off;
#   client_max_body_size 64M;   # Matches 64 MB base64 cap; raise to 2G for stream videos

sudo nginx -t && sudo systemctl reload nginx

# Test HTTPS health endpoint through your proxy:
curl -i https://ark.example.com/api/health`
            }
          ]
        },
        {
          id: "systemd-linger",
          title: "systemd --user Stops on SSH Logout or Fails to Connect",
          blocks: [
            {
              type: "p",
              text: "On Linux servers without linger enabled, `systemd --user` shuts down your `ark-server` and `ark-worker` units the moment your SSH session closes. Also, non-login shells sometimes lack `XDG_RUNTIME_DIR`."
            },
            {
              type: "code",
              lang: "bash",
              title: "Enable linger and fix XDG_RUNTIME_DIR",
              code: `# 1) Enable linger once (persists across reboots):
sudo loginctl enable-linger "$USER"
loginctl show-user "$USER" -p Linger   # must print Linger=yes

# 2) If 'systemctl --user' prints "Failed to connect to bus":
export XDG_RUNTIME_DIR="/run/user/$(id -u)"
systemctl --user status ark-server@main.service`
            }
          ]
        },
        {
          id: "path-missing",
          title: "ark-server: command not found (~/.local/bin not in PATH)",
          blocks: [
            {
              type: "p",
              text: "`install.sh` installs binaries to `~/.local/bin` by default so no `sudo` is needed. Add it to your shell profile once:"
            },
            {
              type: "code",
              lang: "bash",
              title: "Add ~/.local/bin to PATH (bash / zsh)",
              code: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc   # or ~/.zshrc
source ~/.bashrc
which ark-server ark-worker && ark-server version`
            }
          ]
        },
        {
          id: "pwa-cache",
          title: "Stale UI After Upgrading ark-server (PWA / Service Worker)",
          blocks: [
            {
              type: "p",
              text: "If you upgraded `ark-server` and the browser still displays an older UI shell, force-refresh the Service Worker cache:"
            },
            {
              type: "list",
              items: [
                "**Desktop browser**: Open DevTools (`F12`) → **Application → Service Workers** → click **Unregister**, then hard-reload (`Ctrl+Shift+R` / `Cmd+Shift+R`).",
                "**Android / Mobile Chrome**: Long-press the site lock icon → **Site settings → Clear & reset**, or pull-to-refresh twice.",
                "**Verify backend version**: `curl -s https://ark.example.com/api/health` confirms the running server version."
              ]
            }
          ]
        },
        {
          id: "ssh-gpu-api",
          title: "GPU Probe SSH Failures & Agent API Errors",
          blocks: [
            {
              type: "table",
              headers: ["Error / Symptom", "Root Cause", "One-Line Fix"],
              rows: [
                ["`404 GPU_SERVER_NOT_REGISTERED`", "Server is in `gpu_servers.yaml`, not in project Setup", "Add compute resource (`kind: ssh`, `gpu_server: <name>`) in **Settings → Setup**"],
                ["Probe `kind: auth` or `timeout`", "SSH key needs passphrase or missing in `ssh-agent`", "Run `ssh -o BatchMode=yes user@host nvidia-smi` as the ARK OS user"],
                ["`422 REVIEW_NOTE_REQUIRED`", "Agent set `status: \"review\"` without `review_note`", "Include a 1–3 sentence `review_note` in the same `POST /api/agent/v1/units/<uid>`"],
                ["`401` / `403` on Agent API", "Missing `X-ARK-Project`, read-only token, or revoked token", "Verify with `curl -H \"Authorization: Bearer $ARK_TOKEN\" $ARK_URL/api/agent/v1/whoami`"],
                ["`503 STANDBY_READ_ONLY`", "Request hit a hot-standby server (`ARK_READ_ONLY=1`)", "Wait for primary or switch `ARK_URL` to the promoted primary URL"],
                ["Offline Tunnel device clutter", "Old PCs remain registered after hardware swap", "Open **Settings → Personal → My devices** and click **Forget** (`DELETE /api/devices/{id}`)"],
                ["Roadmap proposal not auto-approved", "Intended protection (roadmap changes need your Accept, `roadmap_proposal_human_only`)", "Open **Map → Roadmap**, review Current vs Proposed Diff, and click **Accept**"]
              ]
            }
          ]
        },
        {
          id: "known-boundaries",
          title: "Non-Goals, Known Boundaries & Release Scope",
          blocks: [
            {
              type: "table",
              headers: ["Area", "Current Boundary", "Guidance"],
              rows: [
                ["**Non-Goals**", "No Git hosting, no LLM billing resale, no Slurm replacement", "Git Graph is read-only; pair with GitHub/Gitea webhooks or `external_watch`"],
                ["**Release boundary (`v2.5.2`)**", "2D compact grid Resource Map, RRSI `HistorySnapshot`/Critic, and per-plugin synced settings are not in `v2.5.2`", "Those items belong to **`v2.5.3` upcoming / in-development**"],
                ["**iOS client**", "Phase-1 SwiftUI shell (not yet released)", "Use HTTPS Web/PWA on iOS Safari in the meantime"],
                ["**Unsigned desktop builds**", "Not yet commercially code-signed", "Approve once in SmartScreen/Gatekeeper and verify `SHA256SUMS.txt`"],
                ["**Browser sessions**", "`ark_session` cookies live in memory", "Server restarts require browser re-login; paired phone tokens persist"],
                ["**Mobile GPU**", "Read-only queue view", "Submit/cancel jobs from desktop or agents"]
              ]
            }
          ]
        }
      ]
    }
  ]
};
