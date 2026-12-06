# Workflow Studio — Antigravity Plugin

Native Google Antigravity plugin bundle for `@minglink/dsh-jailbreak-workflow`.

## Features

- **Native Side Pane & Sidebar Canvas**: `workflow_studio` renders as an Antigravity MCP App (`ui://dsh-workflow/studio.html`).
- **Shared Storage with DeepSeek Harness**: Reads/writes `~/.dsh/workflow-lite` and `~/.agents/skills` so workflows imported in DSH, Codex, Claude Code, or Antigravity stay 100% in sync.
- **Full 17-Action Graph Engine**: Complete `workflow_lite` tool parity + `.wflite.zip` import and standalone `SKILL.md` export.

## Install

```bash
dsh-workflow setup antigravity --install
```

Install the CLI once first (the package is not on npm): run `pnpm build` and
`node scripts/install-local.mjs` in the repo root, or keep using the source tree
directly with `node lib/cli.mjs setup antigravity --install`.
