import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

test('the coverage CLI rejects an unregistered AI export and both ways of weakening Modal coverage', (t) => {
  const copy = mkdtempSync(join(tmpdir(), 'ccui-coverage-'))
  t.after(() => rmSync(copy, { recursive: true, force: true }))
  const root = fileURLToPath(new URL('../', import.meta.url))
  for (const path of [
    'docs-notes/specs/baseline/entries.tsv',
    'docs-notes/specs/baseline/scenarios.tsv',
    'packages/ccui/ui',
    'packages/ai/ui',
    'packages/e2e',
  ]) {
    cpSync(join(root, path), join(copy, path), {
      recursive: true,
      filter: (source) => !/(?:node_modules|test-results|playwright-report|blob-report|__tests__)$/.test(source),
    })
  }
  const e2e = join(copy, 'packages/e2e')
  symlinkSync(join(root, 'packages/e2e/node_modules'), join(e2e, 'node_modules'), 'junction')
  const run = () => spawnSync(process.execPath, ['scripts/check-coverage.mjs'], { cwd: e2e, encoding: 'utf8' })
  function reject(path, change, expected) {
    const file = join(copy, path)
    const original = readFileSync(file, 'utf8')
    try {
      writeFileSync(file, change(original))
      const result = run()
      assert.equal(result.status, 1, result.stdout)
      assert.match(result.stderr, expected)
    } finally {
      writeFileSync(file, original)
    }
  }
  const sender = join(copy, 'packages/ai/ui/sender')
  if (!existsSync(sender)) {
    mkdirSync(sender)
    writeFileSync(join(sender, 'index.ts'), 'export const CcSender = {}')
  }
  reject(
    'packages/ccui/ui/shared/components.json',
    (s) => {
      const data = JSON.parse(s)
      delete data.packages['@vaebe/ccui-ai'].CcSender
      return JSON.stringify(data)
    },
    /CcSender: missing or duplicate AI registration/,
  )
  if (!existsSync(join(root, 'packages/ai/ui/sender'))) rmSync(sender, { recursive: true })
  const modal = join(e2e, 'tests')
  let remaining = 7
  for (const spec of ['components', 'overlays']) {
    const file = join(modal, spec + '.spec.ts')
    const source = readFileSync(file, 'utf8')
    writeFileSync(
      file,
      source.replace(/\[(?:Cc)?Modal(?=[,\]])/g, (tag) => (remaining-- > 0 ? tag : '[CcDrawer')),
    )
  }
  const tooFew = run()
  assert.equal(tooFew.status, 1)
  assert.match(tooFew.stderr, /CcModal: requires 8 scenarios, found 7/)
  for (const spec of ['components', 'overlays']) {
    cpSync(join(root, 'packages/e2e/tests', spec + '.spec.ts'), join(modal, spec + '.spec.ts'))
  }
  reject(
    'packages/e2e/coverage-manifest.mjs',
    (s) => s.replace(/CcModal:\s*8,/, ''),
    /CcModal: must retain minimum of 8/,
  )
  reject(
    'packages/e2e/tests/inputs.spec.ts',
    (s) => s.replace('increments by step with ArrowRight', 'another slider scenario'),
    /missing baseline scenario .*increments by step with ArrowRight/,
  )
  const recovered = run()
  assert.equal(recovered.status, 0, recovered.stderr)
})
