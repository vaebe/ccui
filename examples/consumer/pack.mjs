import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { verifyArchives } from './verify.mjs'

const root = resolve(import.meta.dirname, '../..')
const dir = mkdtempSync(join(tmpdir(), 'ccui-consumer-'))
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
try {
  const archives = ['icons', 'ccui/build', 'ai', 'resolver'].map((source) => {
    const cwd = join(root, 'packages', source)
    const { name, version } = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'))
    const tarball = join(dir, name.split('/')[1] + '-' + version + '.tgz')
    execFileSync('pnpm', ['pack', '--out', tarball], { cwd, shell: process.platform === 'win32' })
    return { name, version, tarball }
  })
  await verifyArchives(
    archives,
    archives[0].version,
    {
      head: git('rev-parse', 'HEAD'),
      changedPaths: git('status', '--porcelain').split('\n').filter(Boolean),
    },
    { offline: false },
  )
} finally {
  rmSync(dir, { recursive: true, force: true })
}
