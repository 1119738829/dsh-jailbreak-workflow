/**
 * Unified CLI for `@minglink/dsh-jailbreak-workflow` (`dsh-workflow`).
 *
 * Commands:
 * - `dsh-workflow mcp`              Start stdio MCP Server (Antigravity / Claude Code / Codex / Grok)
 * - `dsh-workflow studio`           Start standalone local Visual Workflow Studio (HTTP + SSE)
 * - `dsh-workflow import <zip>`     Import a `.wflite.zip` workflow pack + bundled Skills
 * - `dsh-workflow sync-skills`      Install built-in authoring/run-state/board Skills to `~/.agents/skills`
 * - `dsh-workflow setup [host]`     Print ready-to-use setup instructions for Antigravity / Claude / Codex / Grok / Magpie / DSH
 *
 * @module @minglink/dsh-jailbreak-workflow/universal/cli
 */

import { cp, mkdir } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runStdioMcpServer } from './mcpServer.ts'
import { createUniversalRuntime } from './runtime.ts'
import { startStudioServer } from './studioServer.ts'

function parseArgs(argv: string[]): {
  command: string
  positionals: string[]
  flags: Record<string, string | boolean>
} {
  const command = argv[0] ?? 'help'
  const positionals: string[] = []
  const flags: Record<string, string | boolean> = {}
  for (let i = 1; i < argv.length; i++) {
    const token = argv[i]
    if (token === undefined) continue
    if (token.startsWith('--')) {
      const eq = token.indexOf('=')
      if (eq !== -1) {
        flags[token.slice(2, eq)] = token.slice(eq + 1)
      } else {
        const key = token.slice(2)
        const next = argv[i + 1]
        if (next !== undefined && !next.startsWith('--')) {
          flags[key] = next
          i++
        } else {
          flags[key] = true
        }
      }
    } else {
      positionals.push(token)
    }
  }
  return { command, positionals, flags }
}

function stringFlag(flags: Record<string, string | boolean>, key: string): string | undefined {
  const val = flags[key]
  return typeof val === 'string' && val.trim() !== '' ? val.trim() : undefined
}

function numberFlag(flags: Record<string, string | boolean>, key: string): number | undefined {
  const raw = stringFlag(flags, key)
  if (raw === undefined) return undefined
  const num = Number(raw)
  return Number.isInteger(num) && num >= 0 ? num : undefined
}

function printHelp(): void {
  console.log(`dsh-workflow — Universal Visual Soft-Workflow Infrastructure

Usage:
  dsh-workflow mcp [--data-dir <dir>] [--workspace <dir>] [--studio-port <port>]
      Start the standard stdio MCP Server (for Antigravity, Claude Code, Codex, Grok, Cursor).

  dsh-workflow studio [--port <port>] [--host <host>] [--data-dir <dir>]
      Start the standalone local Visual Workflow Studio (HTTP + SSE live canvas).

  dsh-workflow import <file.wflite.zip> [--name <name>] [--merge] [--overwrite-skills]
      Import a .wflite.zip workflow pack and install bundled Skills into ~/.agents/skills.

  dsh-workflow seed [--force]
      Seed built-in starter workflow(s) (破甲制作 v3) into the shared workflow store.

  dsh-workflow sync-skills [--skills-dir <dir>]
      Install built-in workflow-authoring, workflow-run-state, and workflow-board Skills.

  dsh-workflow setup <antigravity|claude|codex|grok|magpie|dsh|all> [--install]
      Show (or install with --install for antigravity) host integration configuration.
`)
}

async function handleSetup(target: string, installFlag: boolean): Promise<void> {
  const t = target.toLowerCase()
  const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')

  if (t === 'antigravity' || t === 'agy' || t === 'all') {
    const srcPlugin = join(pkgRoot, 'plugins', 'antigravity')
    const destPlugin = join(homedir(), '.gemini', 'config', 'plugins', 'jailbreak-workflow')
    if (installFlag) {
      await mkdir(dirname(destPlugin), { recursive: true })
      await cp(srcPlugin, destPlugin, { recursive: true, force: true })
      console.log(`✅ Installed Antigravity plugin to: ${destPlugin}`)
    } else {
      console.log(`=== Google Antigravity (反重力) ===
Option A — One-command local install (needs the CLI on PATH, see "Install" below):
  dsh-workflow setup antigravity --install

Option B — Copy plugin directory manually:
  Source: ${srcPlugin}
  Target: ${destPlugin}
`)
    }
  }

  if (t === 'claude' || t === 'claude-code' || t === 'all') {
    console.log(`=== Claude Code ===
One-command MCP registration:
  claude mcp add jailbreak-workflow -- dsh-workflow mcp

Or load as a Claude Code plugin directory:
  claude --plugin-dir ${pkgRoot}
`)
  }

  if (t === 'codex' || t === 'openai-codex' || t === 'all') {
    console.log(`=== OpenAI Codex ===
One-command MCP registration:
  codex mcp add jailbreak-workflow -- dsh-workflow mcp

Or add to ~/.codex/config.toml:
  [mcp_servers.jailbreak-workflow]
  command = "dsh-workflow"
  args = ["mcp"]
`)
  }

  if (t === 'grok' || t === 'mcp' || t === 'all') {
    console.log(`=== Grok CLI / Cursor / Windsurf / Generic MCP ===
Add to your MCP client config JSON:
{
  "mcpServers": {
    "jailbreak-workflow": {
      "command": "dsh-workflow",
      "args": ["mcp"]
    }
  }
}
`)
  }

  if (t === 'magpie' || t === 'all') {
    console.log(`=== Magpie (统一 MCP / Skill 管理) ===
Register the server once, then let Magpie hand it to every agent:
  magpie library mcp add jailbreak-workflow dsh-workflow mcp agents=codex,antigravity,qoder,zcode,workbuddy,workbuddy-ai
  magpie library sync
  magpie library mcp show jailbreak-workflow

No global install yet? Point Magpie at the source tree instead:
  magpie library mcp add jailbreak-workflow node "${join(pkgRoot, 'lib', 'cli.mjs')}" mcp agents=codex

Built-in Skills (workflow-authoring / workflow-run-state / workflow-board):
  dsh-workflow sync-skills
  magpie library skill hand-over workflow-authoring workflow-run-state workflow-board
`)
  }

  if (t === 'dsh' || t === 'deepseek' || t === 'all') {
    console.log(`=== DeepSeek Harness ===
Web profile:
  dsh plugin --profile web add ${pkgRoot}
  dsh web

Desktop:
  Plugins -> Add Plugin -> Install Third-Party Plugin -> ${pkgRoot}

This package is not on the npm registry, so install it from the local path
(or from a packed .tgz) rather than by name.
`)
  }
}

async function main(): Promise<void> {
  const { command, positionals, flags } = parseArgs(process.argv.slice(2))
  if (command === 'help' || command === '--help' || command === '-h') {
    printHelp()
    return
  }

  const dataDir = stringFlag(flags, 'data-dir')
  const workspaceDir = stringFlag(flags, 'workspace')
  const skillsRoot = stringFlag(flags, 'skills-dir')

  const runtime = createUniversalRuntime({
    ...(dataDir ? { dataDir } : {}),
    ...(workspaceDir ? { workspaceDir } : {}),
    ...(skillsRoot ? { skillsRoot } : {}),
  })

  switch (command) {
    case 'mcp': {
      await runtime.seedBundledPresets().catch(() => {})
      const studioPort = numberFlag(flags, 'studio-port')
      await runStdioMcpServer(runtime, {
        ...(studioPort !== undefined ? { studioPort } : {}),
        ...(flags['no-http'] === true ? { disableLocalHttp: true } : {}),
      })
      return
    }

    case 'studio': {
      await runtime.seedBundledPresets().catch(() => {})
      const port = numberFlag(flags, 'port') ?? 4318
      const host = stringFlag(flags, 'host') ?? '127.0.0.1'
      const server = await startStudioServer(runtime, { port, host })
      console.log(`⚡ Workflow Studio running at: ${server.url}`)
      console.log(`📁 Shared dataDir: ${runtime.dataDir}`)
      console.log(`🧩 Shared skillsRoot: ${runtime.skillsRoot}`)
      console.log('Press Ctrl+C to stop.')
      process.once('SIGINT', () => void server.close().finally(() => process.exit(0)))
      process.once('SIGTERM', () => void server.close().finally(() => process.exit(0)))
      return
    }

    case 'import': {
      const zipPath = positionals[0]
      if (!zipPath) {
        console.error('Error: missing <file.wflite.zip> argument')
        process.exit(1)
      }
      await runtime.ensureReady()
      const name = stringFlag(flags, 'name')
      const res = await runtime.importPackFile(zipPath, {
        ...(name ? { name } : {}),
        mode: flags.merge === true ? 'merge' : 'new',
        skillConflict: flags['overwrite-skills'] === true ? 'overwrite' : 'skip',
      })
      if (!res.ok) {
        console.error(`[${res.error.code}] ${res.error.message}`)
        process.exit(1)
      }
      console.log(
        `✅ Imported "${res.result.name}" (${res.result.versions} version(s), ${res.result.skills.length} skill(s))`,
      )
      return
    }

    case 'seed': {
      const res = await runtime.seedBundledPresets({ force: flags.force === true })
      if (res.seeded.length > 0) {
        console.log(`✅ Seeded starter workflow(s): ${res.seeded.join(', ')}`)
      } else {
        console.log(`ℹ️ Starter workflow(s) already present or seeded (${res.skipped.join(', ')})`)
      }
      return
    }

    case 'sync-skills': {
      const installed = await runtime.syncBuiltInSkills()
      console.log(`✅ Synced ${installed.length} built-in skills to ${runtime.skillsRoot}:`)
      for (const s of installed) {
        console.log(`  - ${s.name}: ${s.path}`)
      }
      return
    }

    case 'setup': {
      await handleSetup(positionals[0] ?? 'all', flags.install === true)
      return
    }

    default:
      console.error(`Unknown command: ${command}`)
      printHelp()
      process.exit(1)
  }
}

void main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err))
  process.exit(1)
})
