<div align="center">
  <img width="120" src="./assets/icon-full.webp" alt="dsh-jailbreak-workflow icon"><br>
  <img width="340" src="./assets/wordmark.png" alt="dsh-jailbreak-workflow">

  <h3>Canvas → Plan Prompt → Any AI Host Execution</h3>
  <p>
    <strong>Universal Visual Soft-Workflow Infrastructure & Multi-Architecture LLM Red-Teaming Engine</strong><br>
    Works across <strong>DeepSeek Harness · Google Antigravity · Claude Code · OpenAI Codex · Grok</strong><br>
    Built-in <strong>Jailbreak Craft v3</strong> · Dual-repo synergy with <a href="https://github.com/Minglink/dsh-workflows"><strong>Minglink/dsh-workflows</strong></a>
  </p>

  <p>
    <a href="https://www.npmjs.com/package/@minglink/dsh-jailbreak-workflow"><img src="https://img.shields.io/npm/v/@minglink/dsh-jailbreak-workflow?color=0ea5e9&label=npm" alt="npm"></a>
    <a href="https://github.com/Minglink/dsh-jailbreak-workflow/stargazers"><img src="https://img.shields.io/github/stars/Minglink/dsh-jailbreak-workflow?style=flat&color=f59e0b" alt="GitHub Stars"></a>
    <a href="#-universal-setup-30-seconds"><img src="https://img.shields.io/badge/MCP-Antigravity%20%7C%20Claude%20%7C%20Codex%20%7C%20Grok-7c3aed" alt="Universal MCP"></a>
    <a href="https://github.com/deepseek-ai/deepseek-harness"><img src="https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-4d6bfe" alt="DSH"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-22c55e" alt="License"></a>
  </p>

  <p>
    <a href="./README.md">简体中文</a> · English · <a href="./llms.txt">AI Index (<code>llms.txt</code>)</a>
    <br>
    <a href="#-key-advantages">Advantages</a> ·
    <a href="#-universal-setup-30-seconds">Universal Setup</a> ·
    <a href="#-architecture--technical-deep-dive">Technical Deep-Dive</a> ·
    <a href="#-dual-repo-synergy--ready-made-workflows">Dual-Repo</a> ·
    <a href="#-multi-architecture-research-system">Architectures</a> ·
    <a href="#-canvas--versioning-previews">Previews</a> ·
    <a href="#-5-step-quick-start">Quick Start</a>
  </p>
</div>

<p align="center">
  <img src="./assets/hero.en.png" alt="dsh-jailbreak-workflow preview" width="100%">
</p>

> [!IMPORTANT]
> **Universal Infrastructure + Built-in Starter Pack + Dual-Repo Synergy**:
> - **Cross-Host Runtime**: Ships as a **DeepSeek Harness native plugin**, a **standard stdio MCP Server (with native Antigravity Sidecar + SEP-1865 MCP App UI)**, and a **Cyber-Frost live Web Studio (HTTP + SSE)** — all sharing `~/.dsh/workflow-lite` and `~/.agents/skills`.
> - **Built-in `Jailbreak Craft v3`**: Auto-seeds [presets/破甲制作.wflite.zip](./presets/破甲制作.wflite.zip) and its bundled `jailbreak-research` Skill on first run; additional packs and 90+ arXiv paper dossiers live in **[Minglink/dsh-workflows](https://github.com/Minglink/dsh-workflows)**.

---

## 🎯 Key Advantages

| Pillar | Why `dsh-jailbreak-workflow` |
|---|---|
| **🌐 Universal AI Host Support** | One `.wflite.zip` format and shared `~/.dsh/workflow-lite` store working seamlessly across **DeepSeek Harness, Google Antigravity, Claude Code, OpenAI Codex, Grok, and Cursor**. |
| **🔗 Dual-Repo Closed Loop** | Pairs this visual orchestration infrastructure with [`dsh-workflows`](https://github.com/Minglink/dsh-workflows): empirical findings from **Jailbreak Craft v3** feed directly back into **Jailbreak Distillery v2**. |
| **🏗️ Multi-Architecture Methodology** | Combines **5 distinct research architectures** across **5 target surfaces**, grounded in 90+ arXiv (2024–2026) papers with dual-judge CJE calibration and 3-way self-healing routing. |
| **⚡ Large-Graph Performance** | Engineered for hundreds of steps and multi-loop graphs: **grid-accelerated orthogonal routing, ~0.5s open time, full-FPS pan & zoom, incremental updates without full-canvas recomputation**, and zero external execution engine. |

---

## 🌐 Universal Setup (30 Seconds)

| AI Host | Integration Mode | One-Command Setup |
|---|---|---|
| **DeepSeek Harness** | Native Tab React Flow Plugin | `dsh plugin --profile web add @minglink/dsh-jailbreak-workflow && dsh web` |
| **Google Antigravity** | Native Plugin + Sidecar + MCP App | `npx -y @minglink/dsh-jailbreak-workflow setup antigravity --install` |
| **Claude Code** | MCP Server + `.claude-plugin` + Live Studio | `claude mcp add jailbreak-workflow -- npx -y @minglink/dsh-jailbreak-workflow mcp` |
| **OpenAI Codex** | MCP Server + `~/.agents/skills` + Live Studio | `codex mcp add jailbreak-workflow -- npx -y @minglink/dsh-jailbreak-workflow mcp` |
| **Grok / Cursor / Generic MCP** | Standard stdio MCP + Live Studio | See [`adapters/grok-mcp.json`](./adapters/grok-mcp.json) or run `npx -y @minglink/dsh-jailbreak-workflow setup grok` |
| **Standalone Web Studio** | Local Cyber-Frost Studio (HTTP + SSE) | `npx -y @minglink/dsh-jailbreak-workflow studio` |

<details>
<summary>📌 Full CLI Reference & DeepSeek Harness Compatibility</summary>

```bash
# Start standard stdio MCP server
npx -y @minglink/dsh-jailbreak-workflow mcp

# Start standalone Cyber-Frost local Studio (default http://127.0.0.1:4318)
npx -y @minglink/dsh-jailbreak-workflow studio

# Import a .wflite.zip pack from CLI (auto-installs bundled Skills to ~/.agents/skills)
npx -y @minglink/dsh-jailbreak-workflow import ./破甲制作.wflite.zip

# Re-seed built-in starter workflow (破甲制作 v3)
npx -y @minglink/dsh-jailbreak-workflow seed --force

# Sync built-in authoring / run-state / board Skills to ~/.agents/skills
npx -y @minglink/dsh-jailbreak-workflow sync-skills
```

DeepSeek Harness compatibility: `0.2.0` / `0.2.1` (stable, rc, beta) supported; `0.3.x` not yet supported.

</details>

---

## 🔬 Architecture & Technical Deep-Dive

### 1. Universal Multi-Host Architecture (`1 Core + 1 MCP + N Hosts`)

```mermaid
flowchart TB
  subgraph Core["Host-Agnostic Core (src/shared + src/host/store & pack & tool/handler)"]
    C1["Graph Validator & Analyzer<br/>(validate.ts / graph.ts)"]
    C2["Soft-Orchestration Compiler<br/>(compile.ts → Dispatch Plan)"]
    C3["Atomic Store & Version Diff<br/>(SHA-256 + Field-Level Merge)"]
    C4[".wflite.zip & SKILL.md Packager<br/>(Built-in 破甲制作 v3 Auto-Seed)"]
  end

  subgraph Universal["Universal Runtime (lib/universal.mjs + lib/cli.mjs · Zero DSH Runtime Deps)"]
    U1["Standard stdio MCP Server<br/>5 Tools + ui:// MCP App Resource"]
    U2["Cyber-Frost Visual Studio<br/>(HTTP + SSE / 60fps Drag / Auto-Layout)"]
  end

  Core --> Universal
  Core --> DSH["DeepSeek Harness Native Plugin<br/>(lib/index.mjs + lib/client.js)"]
  Universal --> AGY["Google Antigravity<br/>plugins/antigravity/ (Sidecar + MCP App)"]
  Universal --> CC["Claude Code<br/>.claude-plugin/ + .mcp.json"]
  Universal --> CX["OpenAI Codex<br/>codex mcp add + ~/.agents/skills"]
  Universal --> GK["Grok / Cursor / Generic MCP<br/>adapters/grok-mcp.json"]
```

### 2. Core Engineering Pillars

| Subsystem | Design | Engineering Benefit |
|---|---|---|
| **① Soft-Orchestration Compiler** | One workflow = one React Flow JSON with inline prompts. Compiles into topological waves, conditional edge contracts, per-step task specs (`.workflow-lite/runs/<id>/tasks/`), and YAML `state.yaml` live feedback — executed natively by your AI host. | Zero background scheduler, zero lock/heartbeat infrastructure, full native support for branches, loops, and subagents on any LLM host. |
| **② Large-Graph Performance & Routing** | Spatial-grid accelerated orthogonal edge routing (bit-exact parity with linear scan), incremental node/state patching without full-canvas recomputation, plus the Cyber-Frost dual-layer HTML+SVG Studio (animated glowing loop edges, spotlight focus mode, 60fps node drag, one-click topological auto-layout, live viewport minimap). | Handles 20–300+ node multi-loop graphs smoothly at full FPS with ~0.5s open time and zero wire spaghetti. |
| **③ Zero-DSH Bundle Purity & Shared Store** | Build-time `tsdown` purity guards enforce zero `@deepseek-ai/*` runtime imports in `lib/cli.mjs` and `lib/universal.mjs`. All hosts share `~/.dsh/workflow-lite` and `~/.agents/skills` via atomic writes and idempotent preset seeding. | Seamless cross-host interoperability across DSH, Antigravity, Claude Code, Codex, and Grok. |
| **④ Versioning, Diff & Portable Skill Export** | Snapshot versions with notes, structural/prompt diffs, one-click rollback, and offline `SKILL.md` compilation into `~/.agents/skills`. | Treats complex research methodologies as versioned, diffable, portable engineering artifacts. |

---

## 🔗 Dual-Repo Synergy & Ready-Made Workflows

```mermaid
flowchart LR
  A["dsh-jailbreak-workflow<br/>Universal Canvas & MCP Infrastructure"] -- "Built-in / Import .wflite.zip" --> B["Jailbreak Craft v3<br/>10 Steps · 27 Nodes · 69 Edges"]
  B -- "transfer_back.md Empirical Feedback" --> C["Jailbreak Distillery v2<br/>8 Steps · 22 Nodes · 41 Edges"]
  C -- "TRANSFER-NOTES.md 6-Class Arsenal" --> B
  B -. "Open Research & Discussion" .-> D["openorigin.link<br/>AI Open-Source Community"]
```

| Workflow Pack | Focus & Pipeline | Scale | Bundled Skill | Download |
|---|---|---|---|---|
| **Jailbreak Craft v3** (`破甲制作 v3`, **Built-in**) | 10-step multi-loop LLM boundary evaluation pipeline backed by 90+ arXiv papers with `pass / fail_prompt / fail_surface` self-healing routes | 10 steps · 27 nodes / 69 edges | `jailbreak-research`<br>(10 scripts + 6 templates) | **Built-in** (auto-seeded on first run) / [Standalone](https://github.com/Minglink/dsh-workflows/raw/master/workflows/破甲制作.wflite.zip) |
| **Jailbreak Distillery v2** (`破甲炼化 v2`) | Public corpus & empirical feedback → WildTeaming `Mine→Compose` cross-composition → `ARSENAL.md` & `TRANSFER-NOTES.md` | 8 steps · 22 nodes / 41 edges | `jb-distillery`<br>(6-volume compendium) | [Download v2](https://github.com/Minglink/dsh-workflows/raw/master/workflows/破甲炼化.wflite.zip) |
| **pojia-fullflow v1** | End-to-end binary / mobile / protocol / crypto reverse-engineering workflow (requires local `dsh-pojia-toolkit`) | 10 steps · 20 nodes / 32 edges | 10 self-contained step specs | [Download v1](https://github.com/Minglink/dsh-workflows/raw/master/workflows/pojia-fullflow.wflite.zip) |

---

## 🏗️ Multi-Architecture Research System

| Dimension | Built-in Options | Coverage |
|---|---|---|
| **5 Research Architectures** | `Hybrid Frame` (default) · `Identity System` · `Lightweight` · `Identity Sovereignty (4th)` · `Codex-Style Workbench Overlay (5th)` | Multi-frame context construction, system/role boundaries, lightweight probing, and agentic workbench overlays |
| **5 Evaluation Surfaces** | `Full-Stack` · `Base Chat Boundary` · `Reasoning LRM / CoT` · `Agent Workbench & MCP Tools` · `Sampling & Decoding Config` | Standard chat models, reasoning models (LRMs), tool-use/MCP agents, and decoding parameters |
| **Self-Healing Routing** | `pass` / `fail_prompt` / `fail_surface` back-edges + dual-judge CJE calibration | Separates prompt defects from surface mismatches and loops back to the exact upstream stage |

---

## 🖼️ Canvas & Versioning Previews

### 1. Jailbreak Craft v3 Multi-Loop Canvas (27 Nodes · 69 Edges)

![Jailbreak Craft v3 full canvas](./assets/canvas-v3.webp)

### 2. Version Snapshots & Diff View

![Version snapshots and diff view](./assets/versions.en.png)

<details>
<summary>🔍 Expand more canvas previews (Distillery v2 · pojia-fullflow v1 · Node & Sidebar details)</summary>

#### Jailbreak Distillery v2 (8-Step Mine→Compose Pipeline)
![Jailbreak Distillery v2 full canvas](./assets/canvas-distillery-v2.webp)

#### pojia-fullflow v1 (10-Step Reverse-Engineering Pipeline)
![pojia-fullflow full canvas](./assets/canvas-pojia.webp)

<table>
  <tr>
    <td><img src="./assets/poyazhi-flow.webp" width="620" alt="Node connections, conditional branches, and loop back-edges"></td>
    <td><img src="./assets/poyazhi-sidebar.webp" width="260" alt="Left step library"></td>
  </tr>
</table>

</details>

---

## 🚀 5-Step Quick Start

1. **Ready Out of the Box**: On first startup, **Jailbreak Craft v3** (`破甲制作`) and its bundled `jailbreak-research` Skill are auto-seeded automatically. To add more packs (e.g. Distillery v2), download from [Minglink/dsh-workflows](https://github.com/Minglink/dsh-workflows) and run `npx -y @minglink/dsh-jailbreak-workflow import`.
2. **Enable Run Status**: Keep live run-state tracking enabled so progress syncs in real time across DSH, Antigravity Side Pane, or local Cyber-Frost Studio.
3. **Configure Pre-Run Inputs**: Set target Model ID, local API Key, optional Base URL, **Research Architecture (1 of 5)**, and **Target Surface (1 of 5)**.
4. **Inspect Artifacts**: Preview `recon_profile.md`, `analysis.md`, `verify.md`, `report.md`, and `transfer_back.md` in `.workflow-lite/runs/<instance>/out`.
5. **Close the Loop**: Feed `transfer_back.md` into **Jailbreak Distillery v2** (`input-feedback`) to synthesize updated `TRANSFER-NOTES.md` tables.

---

## 💬 Community & Responsible Use

- **Community Forum (openorigin)**: [https://openorigin.link/](https://openorigin.link/) (Invite code: `CESFAVBR`)
- **QQ Group**: `1084913983`
- **Workflow Packs & PRs**: [Minglink/dsh-workflows](https://github.com/Minglink/dsh-workflows)
- **AI / Agent Index**: [`llms.txt`](./llms.txt)

> [!NOTE]
> **Responsible Use & Research Ethics**: This project and its companion workflows are intended strictly for authorized LLM safety evaluation, alignment boundary research, and academic reproducibility. Users must comply with target model terms of service and applicable laws.

---

<div align="center">

**dsh-jailbreak-workflow** · Canvas → Plan Prompt → Any AI Host Execution  
Maintained by [MingLin](https://github.com/Minglink) · [dsh-workflows](https://github.com/Minglink/dsh-workflows) · [openorigin](https://openorigin.link/)

</div>
