/**
 * 本地安装：把当前源码打成 tgz，再全局安装，得到 `dsh-workflow` 命令。
 *
 * 存在的理由：本包没有发布到 npm registry，README 里历史写法
 * `npx -y @minglink/dsh-jailbreak-workflow ...` 必然 404。
 * 用 `npm pack` 产出的 tgz 安装，等价于一次"私有发布"，命令名与发布版一致。
 *
 * 用法：node scripts/install-local.mjs [--no-global]
 */

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const globalInstall = !process.argv.includes('--no-global')

function run(cmd, args, options = {}) {
  return execFileSync(cmd, args, {
    cwd: repoRoot,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    ...options,
  })
}

if (!existsSync(join(repoRoot, 'lib', 'cli.mjs'))) {
  console.log('→ lib/cli.mjs 不存在，先构建')
  run('pnpm', ['run', 'build'])
}

const packDir = mkdtempSync(join(tmpdir(), 'dsh-jailbreak-pack-'))
let tgzName
try {
  // --silent keeps npm's own chatter out; --ignore-scripts stops `prepare`
  // from rebuilding into stdout (we already ensured lib/cli.mjs exists).
  const raw = execFileSync('npm', ['pack', '--silent', '--ignore-scripts', '--pack-destination', packDir], {
    cwd: repoRoot,
    encoding: 'utf8',
    shell: process.platform === 'win32',
  })
  tgzName = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.endsWith('.tgz'))
    .pop()
} catch (err) {
  console.error('npm pack 失败：', err instanceof Error ? err.message : String(err))
  process.exit(1)
}

if (!tgzName) {
  console.error('npm pack 没有返回文件名')
  process.exit(1)
}

const tgzPath = join(packDir, tgzName)
console.log(`✅ 打包完成：${tgzPath}`)

if (!globalInstall) {
  console.log(`安装（不全局）：npm i ${tgzPath}`)
  process.exit(0)
}

run('npm', ['i', '-g', tgzPath])
rmSync(packDir, { recursive: true, force: true })
console.log('✅ 已全局安装，可用命令：dsh-workflow / dsh-jailbreak-workflow')
console.log('   自检：dsh-workflow --help')
