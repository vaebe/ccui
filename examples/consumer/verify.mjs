import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { preview } from 'vite'
import { check } from './combined/check.mjs'
import manifest from '../../packages/ccui/ui/shared/components.json' with { type: 'json' }

const fixture = import.meta.dirname
const root = resolve(fixture, '../..')
const { chromium, expect } = createRequire(join(root, 'packages/e2e/package.json'))('@playwright/test')
const base = '@vaebe/ccui'
const ai = '@vaebe/ccui-ai'
const icons = '@vaebe/ccui-icons'
const resolver = '@vaebe/unplugin-vue-components-ccui'
const read = (path) => readFileSync(path, 'utf8')
const json = (path) => JSON.parse(read(path))
const hash = (path, algorithm = 'sha256', encoding = 'hex') =>
  createHash(algorithm).update(readFileSync(path)).digest(encoding)

function pnpm(cwd, ...args) {
  execFileSync('pnpm', args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' })
}

function aiEntries(dir) {
  const entries = Object.entries(manifest.packages[ai])
  assert.equal(entries.length, 36)
  const checks = []
  const sources = entries.map(([name, { dir: slug }]) => {
    const example = 'packages/docs/ai/' + slug + '/index.md'
    const test =
      'packages/e2e/tests/ai/' + (['attachments', 'suggestion'].includes(slug) ? 'sender' : slug) + '.spec.ts'
    assert.ok(read(join(root, example)).trim(), example)
    assert.ok(read(join(root, test)).includes('[' + name + ']'), test)
    checks.push(
      `import { ${name} } from '${ai}'`,
      `import { ${name} as sub${name} } from '${ai}/${slug}'`,
      `const component${name}: typeof ${name} = sub${name}`,
      `if (component${name}.name !== '${name}' || ${name}.name !== '${name}') throw Error('${name}')`,
    )
    return { name, subpath: ai + '/' + slug, example, test }
  })
  writeFileSync(join(dir, 'src/entries.ts'), checks.join('\n'))
  return sources
}

function inspectInstall(dir, archives, combined) {
  const lock = read(join(dir, 'pnpm-lock.yaml'))
  assert.doesNotMatch(lock, /workspace:|link:/)
  if (!combined)
    assert.doesNotMatch(lock, /@vaebe\/ccui-ai|(?:markstream-vue|markdown-it|katex|mermaid|highlight\.js)@/)
  const resolutions = lock.split('\npackages:\n')[1].split('\nsnapshots:')[0]
  assert.equal(resolutions.match(/^  '@vaebe\//gm)?.length, archives.length)
  return archives.map(({ name, version, filename, integrity }) => {
    const source = 'file:' + filename
    assert.ok(
      resolutions.includes(`'${name}@${source}':\n    resolution: {integrity: ${integrity}, tarball: ${source}}`),
      name,
    )
    const path = join(realpathSync(dir), 'node_modules', name)
    assert.equal(realpathSync(path), path)
    const installed = json(join(path, 'package.json'))
    assert.equal(installed.name, name)
    assert.equal(installed.version, version)
    return { name, version, source, path }
  })
}

async function browse(dir, combined, results) {
  const server = await preview({ root: dir, configFile: false, preview: { host: '127.0.0.1', port: 0 } })
  try {
    const browser = await chromium.launch()
    try {
      for (const path of combined ? ['combined'] : ['full', 'named', 'subpath', 'auto']) {
        const page = await browser.newPage()
        const errors = []
        page.on('pageerror', (err) => errors.push(err.message))
        await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/?path=' + path)
        if (combined) await check(page, expect)
        else {
          const button = page.getByRole('button', { name: path })
          await expect(button).toHaveCSS('height', '36px')
          await button.click()
          await expect(page.getByRole('dialog')).toBeVisible()
          await page.keyboard.press('Escape')
          await expect(page.getByRole('dialog')).toBeHidden()
        }
        assert.deepEqual(errors, [])
        results.push(path)
        console.log(path + ' OK')
        await page.close()
      }
    } finally {
      await browser.close()
    }
  } finally {
    await server.close()
  }
}

async function consume(dir, combined, archives, reportDir, result, offline) {
  const pkg = json(join(fixture, 'package.json'))
  pkg.packageManager = json(join(root, 'package.json')).packageManager
  for (const file of ['index.html', 'tsconfig.json', 'vite.config.ts']) cpSync(join(fixture, file), join(dir, file))
  cpSync(join(fixture, combined ? 'combined' : 'src'), join(dir, 'src'), { recursive: true })
  if (combined) result.entries = aiEntries(dir)
  const files = {}
  for (const archive of archives) {
    cpSync(archive.tarball, join(dir, archive.filename))
    files[archive.name] = 'file:./' + archive.filename
  }
  pkg.dependencies[base] = files[base]
  if (combined) pkg.dependencies[ai] = files[ai]
  pkg.devDependencies[resolver] = files[resolver]
  pkg.devDependencies.vite = '8.0.10'
  writeFileSync(join(dir, 'package.json'), JSON.stringify(pkg))
  writeFileSync(
    join(dir, 'pnpm-workspace.yaml'),
    JSON.stringify({
      nodeLinker: 'hoisted',
      overrides: { [icons]: files[icons], vite: pkg.devDependencies.vite, vue: pkg.dependencies.vue },
    }),
  )
  pnpm(dir, 'install', '--ignore-scripts', offline ? '--offline' : '--prefer-offline')
  cpSync(join(dir, 'pnpm-lock.yaml'), join(reportDir, result.project + '-lock.yaml'))
  result.installed = inspectInstall(dir, archives, combined)
  pnpm(dir, 'exec', 'vite', 'build')
  result.build = 'passed'
  const declarations = read(join(dir, 'components.d.ts'))
  for (const name of ['Button', combined ? 'CcSender' : 'Modal']) {
    const owner = name === 'CcSender' ? ai : base
    const registration = owner === ai ? name : 'C' + name
    assert.ok(declarations.includes(registration + ": typeof import('" + owner + "')['" + name + "']"), name)
  }
  pnpm(dir, 'exec', 'vue-tsc', '--noEmit')
  result.types = 'passed'
  result.browser = []
  await browse(dir, combined, result.browser)
}

export async function verifyArchives(packed, version, candidate, { offline = true } = {}) {
  const reports = join(root, 'test-results/release')
  mkdirSync(reports, { recursive: true })
  const reportDir = mkdtempSync(join(reports, candidate.head.slice(0, 12) + '-'))
  const archives = packed.map(({ name, tarball }) => ({
    name,
    version,
    tarball,
    filename: basename(tarball),
    sha256: hash(tarball),
    integrity: 'sha512-' + hash(tarball, 'sha512', 'base64'),
  }))
  const report = { candidate, archives, projects: [], passed: false }
  console.log('归档验收报告', reportDir)
  try {
    for (const project of ['base', 'combined']) {
      const result = { project }
      report.projects.push(result)
      const dir = mkdtempSync(join(tmpdir(), 'ccui-' + project + '-'))
      try {
        const combined = project === 'combined'
        await consume(
          dir,
          combined,
          archives.filter(({ name }) => combined || name !== ai),
          reportDir,
          result,
          offline,
        )
      } finally {
        rmSync(dir, { recursive: true, force: true })
      }
    }
    report.passed = true
  } catch (err) {
    report.error = String(err)
    throw err
  } finally {
    writeFileSync(join(reportDir, 'report.json'), JSON.stringify(report, null, 2))
  }
}
