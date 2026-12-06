---
title: Install
description: Install the plugin on DeepSeek Harness Web or Desktop — prerequisite checks, post-install verification, uninstall and rollback.
sidebar:
  order: 1
---

## Overview

DeepSeek Harness **0.2.x** only (`0.2.0` / `0.2.1`, rc and beta included; `0.3.x` is not supported yet). The plugin installs into **the current profile**, not globally.

> [!WARNING]
> This package is **not published to npm**, so `dsh plugin ... add @minglink/dsh-jailbreak-workflow` returns 404.
> Clone and pack it locally once, then use `dsh-workflow` everywhere below:
>
> ```bash
> git clone https://github.com/Minglink/dsh-jailbreak-workflow && cd dsh-jailbreak-workflow
> pnpm install && pnpm build
> node scripts/install-local.mjs
> ```

Run the three prerequisite checks first; if any fails, stop.

```bash
node -v                       # v22 or newer
echo "$env:DSH_PROFILE"       # current profile, e.g. desktop / web
echo "$env:DSH_PROFILE_DIR"   # that profile's directory — this is where the plugin goes
```

- Node < 22: `engines` blocks it — upgrade Node first.
- Empty `DSH_PROFILE`: the Harness was launched without a profile, so no tab will appear afterwards. Start it with a profile.
- With several profiles on one machine, **pass the right `--profile`** below; installing into the wrong one is the same as not installing.

## Web

```bash
dsh plugin --profile "$env:DSH_PROFILE" add <absolute path to this repo>
dsh web
```

`dsh plugin` forwards its remaining arguments to pnpm inside the profile directory, so `add`, `remove` and `list` all work.

## Desktop

1. Sidebar **Plugins** → **Add plugin** → **Install third-party plugin**.
2. Enter the **absolute path to this repo** (not the package name) and click **Install**.
3. **Restart** DeepSeek Harness.

## Verify the install (all three must pass)

1. **It shows in config**: `dsh --profile "$env:DSH_PROFILE" --dump-config` should print `dsh-jailbreak-workflow`.
2. **The tab appears**: open a new session; a **Workflows** tab shows at the top.
3. **The data directory is writable**: `~/.dsh/workflow-lite` exists and is writable (created on first run; a lock or read-only mount breaks it).

If a step fails, check the table below, then the [FAQ](/dsh-jailbreak-workflow/en/faq/).

## Failure table

| Symptom | Likely cause | Fix |
|---|---|---|
| `dsh: command not found` | CLI not on PATH | Launch with the full path to `dsh web`, or add dsh to PATH and reopen the terminal |
| `Unsupported engine` / peer conflict | Node < 22, or DSH is 0.3.x | Upgrade to Node 22+; step DSH back to 0.2.x |
| No Workflows tab after restart | Wrong profile, or no restart | Check which profile `--dump-config` resolves, remove, reinstall into the current profile |
| Tab present but canvas blank, 404s in console | Client assets not loaded (cache or half install) | Hard refresh (`Ctrl+F5`); if still blank, uninstall and reinstall |
| `EACCES` / `EPERM` writing the profile | Profile permissions, or a scanner holding files | Close the holder, confirm `%USERPROFILE%\.dsh\profiles` is writable, retry |
| 401 / 403 from a team registry | Stale private-registry credentials | Check `npm whoami`, run `npm login` again |
| Writing `~/.dsh/workflow-lite` fails | Data directory points somewhere read-only | Reset it to `~/.dsh/workflow-lite` in plugin settings |

## Uninstall and rollback

```bash
dsh plugin --profile "$env:DSH_PROFILE" remove <absolute path to this repo>
```

On Desktop, select the row in **Plugins** and click **Uninstall**. Uninstalling removes the plugin only — **data stays**:

| To clear | Location | Note |
|---|---|---|
| Workflows, versions, run records | `~/.dsh/workflow-lite` | Copy the whole directory as a backup before deleting |
| Skills the plugin installed | the entries it wrote under `~/.agents/skills` | Delete only those entries, not the directory |

Pin a previous version with `dsh plugin --profile "$env:DSH_PROFILE" add <absolute path to the older checkout or .tgz>`.

## Other hosts (without the DSH plugin)

Antigravity / Claude Code / Codex / Grok connect over MCP — nothing to install:

```bash
dsh-workflow mcp
```

Run `dsh-workflow setup all` for each host's registration snippet.

### Magpie

Magpie keeps one registry and hands the server to every agent:

```bash
magpie library mcp add jailbreak-workflow dsh-workflow mcp agents=codex,antigravity,qoder,zcode,workbuddy,workbuddy-ai
magpie library sync
magpie library mcp show jailbreak-workflow
```

No global command yet? Point at the source tree:

```bash
magpie library mcp add jailbreak-workflow node "<repo>\lib\cli.mjs" mcp agents=codex
```

Next: [create your first workflow](/dsh-jailbreak-workflow/en/start/first-workflow/).
