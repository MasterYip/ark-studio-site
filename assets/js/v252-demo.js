// Interactive client-side demos for ARK Studio v2.5.2 product tour panels.
// Pure local DOM state; zero network calls.
(function () {
  "use strict";
  const zh = () => document.documentElement.lang === "zh-CN";

  // 1) Roadmap Diff Accept preview toggle
  const rmViewBtns = document.querySelectorAll("[data-rm-view]");
  const rmPanel = document.getElementById("rm-panel");
  const rmAcceptBtn = document.getElementById("rm-accept-btn");
  const rmUpdateBtn = document.getElementById("rm-update-btn");
  const rmStatus = document.getElementById("rm-status-text");

  function setRmMode(mode) {
    if (!rmPanel) return;
    rmPanel.dataset.mode = mode;
    rmViewBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.rmView === mode)));
    rmPanel.querySelectorAll(".rm-node.proposed-add").forEach((el) => {
      el.style.display = mode === "current" ? "none" : "inline-flex";
    });
    rmPanel.querySelectorAll(".rm-node.proposed-rem").forEach((el) => {
      if (mode === "accepted") el.style.display = "none";
      else {
        el.style.display = "inline-flex";
        el.style.textDecoration = mode === "diff" ? "line-through" : "none";
        el.style.borderStyle = mode === "diff" ? "dashed" : "solid";
        el.style.borderColor = mode === "diff" ? "var(--red)" : "var(--line)";
        el.style.color = mode === "diff" ? "var(--mute)" : "var(--ink)";
        el.style.background = mode === "diff" ? "color-mix(in srgb, var(--red) 7%, var(--card))" : "var(--card)";
      }
    });
    if (rmAcceptBtn) {
      rmAcceptBtn.classList.toggle("is-done", mode === "accepted");
      rmAcceptBtn.textContent = mode === "accepted"
        ? (zh() ? "✓ 已原子采纳" : "✓ Applied atomically")
        : (zh() ? "采纳建议 Diff" : "Accept proposed diff");
    }
    if (rmStatus) {
      rmStatus.textContent = mode === "current"
        ? (zh() ? "当前基线 · 发现 1 条研究线停滞 ≥14 天" : "Current baseline · 1 lane stalled ≥14d")
        : mode === "diff"
          ? (zh() ? "审阅模式：+2 新增里程碑 / −1 已合并旧节点" : "Reviewing proposal: +2 milestones / −1 merged legacy node")
          : (zh() ? "已写入路线图 · Web 与 Android 实时同步" : "Committed atomically · synced to Web & Android");
    }
  }
  rmViewBtns.forEach((b) => b.addEventListener("click", () => setRmMode(b.dataset.rmView)));
  if (rmAcceptBtn) rmAcceptBtn.addEventListener("click", () => setRmMode("accepted"));
  if (rmUpdateBtn) {
    rmUpdateBtn.addEventListener("click", () => {
      setRmMode("diff");
      rmUpdateBtn.classList.add("is-done");
      setTimeout(() => rmUpdateBtn.classList.remove("is-done"), 900);
    });
  }
  if (rmPanel) setRmMode("diff");

  // 2) Cross-device Git Graph switcher & Unified / Split Diff toggle
  const gitDevBtns = document.querySelectorAll("[data-git-dev]");
  const gitDiffBtns = document.querySelectorAll("[data-git-diff]");
  const gitCommitList = document.getElementById("git-commit-list");
  const gitDiffLines = document.getElementById("git-diff-lines");
  const gitFileLabel = document.getElementById("git-file-label");
  const tnAffinityChip = document.getElementById("tn-affinity-chip");

  const GIT_DATA = {
    "dev-laptop": {
      file: "dev-laptop · research-repo/configs/eval.yaml",
      commits: [
        ["a83f12c", "feat(eval): add paired 4090 smoke preset", "2m ago · dev-laptop"],
        ["6c9b410", "chore(roadmap): link branch:release/bench tag", "18m ago · dev-laptop"],
      ],
      unified: [
        ["ctx", "  batch_size: 32"],
        ["rem", "- device_affinity: server_only"],
        ["add", "+ device_affinity: dev-laptop"],
        ["add", "+ sync_mode: tunnel_wss"],
        ["ctx", "  timeout_sec: 180"],
      ],
      left: [
        ["ctx", "12  batch_size: 32"],
        ["rem", "13  device_affinity: server_only"],
        ["ctx", "14  timeout_sec: 180"],
      ],
      right: [
        ["ctx", "12  batch_size: 32"],
        ["add", "13  device_affinity: dev-laptop"],
        ["add", "14  sync_mode: tunnel_wss"],
        ["ctx", "15  timeout_sec: 180"],
      ],
    },
    "gpu-01": {
      file: "gpu-01 · research-repo/scripts/train_ablation.sh",
      commits: [
        ["d40e719", "perf(gpu): pin 4×RTX4090 CUDA_VISIBLE_DEVICES", "6m ago · gpu-01"],
        ["6c9b410", "chore(roadmap): link branch:release/bench tag", "18m ago · gpu-01"],
      ],
      unified: [
        ["ctx", "  export WANDB_MODE=offline"],
        ["rem", "- torchrun --nproc_per_node=2 train.py"],
        ["add", "+ torchrun --nproc_per_node=4 train.py \\"],
        ["add", "+   --min-vram-mb 20480"],
        ["ctx", "  echo \"job complete\""],
      ],
      left: [
        ["ctx", "08  export WANDB_MODE=offline"],
        ["rem", "09  torchrun --nproc_per_node=2 train.py"],
        ["ctx", "10  echo \"job complete\""],
      ],
      right: [
        ["ctx", "08  export WANDB_MODE=offline"],
        ["add", "09  torchrun --nproc_per_node=4 train.py \\"],
        ["add", "10    --min-vram-mb 20480"],
        ["ctx", "11  echo \"job complete\""],
      ],
    },
  };

  let curDev = "dev-laptop";
  let curDiff = "unified";

  function renderGit() {
    if (!gitCommitList || !gitDiffLines) return;
    const d = GIT_DATA[curDev] || GIT_DATA["dev-laptop"];
    gitDevBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.gitDev === curDev)));
    gitDiffBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.gitDiff === curDiff)));
    if (gitFileLabel) gitFileLabel.textContent = d.file;
    if (tnAffinityChip) tnAffinityChip.textContent = `⇄ ${curDev}`;
    gitCommitList.innerHTML = d.commits
      .map(([sha, msg, meta]) => `<div class="git-commit"><code>${sha}</code><span>${msg}</span><span class="meta">${meta}</span></div>`)
      .join("");
    if (curDiff === "split") {
      gitDiffLines.classList.add("split");
      const col = (rows) => `<div class="git-diff-col">${rows.map(([k, t]) => `<div class="dl-row ${k}">${t}</div>`).join("")}</div>`;
      gitDiffLines.innerHTML = col(d.left) + col(d.right);
    } else {
      gitDiffLines.classList.remove("split");
      gitDiffLines.innerHTML = d.unified.map(([k, t]) => `<div class="dl-row ${k}">${t}</div>`).join("");
    }
  }
  gitDevBtns.forEach((b) => b.addEventListener("click", () => { curDev = b.dataset.gitDev; renderGit(); }));
  gitDiffBtns.forEach((b) => b.addEventListener("click", () => { curDiff = b.dataset.gitDiff; renderGit(); }));
  renderGit();

  // 3) Auto-approval mode toggle (off / shadow / auto)
  const auBtns = document.querySelectorAll("[data-au-mode]");
  const auDesc = document.getElementById("au-mode-desc");
  function setAuMode(mode) {
    auBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.auMode === mode)));
    if (!auDesc) return;
    if (mode === "off") {
      auDesc.innerHTML = zh()
        ? "<strong>off：</strong>全部评审、审批与决策均保持纯人工处理，不触发自动评估。"
        : "<strong>off:</strong> Every review, approval, and decision stays strictly manual.";
    } else if (mode === "shadow") {
      auDesc.innerHTML = zh()
        ? "<strong>shadow（影子模式）：</strong>仅评估并记录建议与安全规则命中结果，不执行任何写入，便于零风险校准阈值。"
        : "<strong>shadow:</strong> Evaluates confidence &amp; safety rules in dry-run mode without executing any writes.";
    } else {
      auDesc.innerHTML = zh()
        ? "<strong>auto（受控自动）：</strong>仅低风险且未触发 7 条安全规则的事项进入 60s 冷静期，随时可取消或一键撤回。"
        : "<strong>auto:</strong> Low-risk items passing all 7 hard safety rules enter a 60s cooldown with instant cancel/undo.";
    }
  }
  auBtns.forEach((b) => b.addEventListener("click", () => setAuMode(b.dataset.auMode)));
  if (auDesc) setAuMode("auto");

  // 4) Interactive 12-col Home layout preview tiles
  document.querySelectorAll(".bento-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const on = tile.classList.contains("is-on");
      tile.classList.toggle("is-on", !on);
      tile.classList.toggle("is-off", on);
      tile.setAttribute("aria-pressed", String(!on));
    });
  });

  // 5) T-1070 Resource Map Grid collapsed vs expanded switcher
  const rgBtns = document.querySelectorAll("[data-rg-view]");
  const rgImgLight = document.getElementById("rg-img-collapsed-light");
  const rgImgDark = document.getElementById("rg-img-collapsed-dark");
  const rgImgExp = document.getElementById("rg-img-expanded");
  const rgCaption = document.getElementById("rg-metrics-caption");
  rgBtns.forEach((b) => {
    b.addEventListener("click", () => {
      const v = b.dataset.rgView;
      rgBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (v === "expanded") {
        if (rgImgLight) rgImgLight.hidden = true;
        if (rgImgDark) rgImgDark.hidden = true;
        if (rgImgExp) rgImgExp.hidden = false;
        if (rgCaption) {
          rgCaption.textContent = zh()
            ? "展开态 12×3 网格：高度 18,447 → 1,965 px（降低 89.3%），fitZoom 提升 8.68×，0 重叠。"
            : "Expanded 12×3 grid: height 18,447 → 1,965 px (−89.3%), fitZoom 8.68×, 0 overlaps.";
        }
      } else {
        if (rgImgLight) rgImgLight.hidden = false;
        if (rgImgDark) rgImgDark.hidden = false;
        if (rgImgExp) rgImgExp.hidden = true;
        if (rgCaption) {
          rgCaption.textContent = zh()
            ? "折叠态 4×9 网格：高度 3,724 → 930 px（降低 75%），fitZoom 提升 3.99×，180ms 平滑折叠展开。"
            : "Collapsed 4×9 grid: height 3,724 → 930 px (−75%), fitZoom 3.99×, 180ms animated fold.";
        }
      }
    });
  });

  // Re-sync dynamic text when user toggles language button
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTimeout(() => {
        if (rmPanel) setRmMode(rmPanel.dataset.mode || "diff");
        const activeAu = document.querySelector("[data-au-mode][aria-pressed='true']");
        if (activeAu) setAuMode(activeAu.dataset.auMode);
        const activeRg = document.querySelector("[data-rg-view][aria-pressed='true']");
        if (activeRg) activeRg.click();
      }, 20);
    });
  });
})();
