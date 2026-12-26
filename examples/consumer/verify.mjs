import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { preview } from 'vite'

const fixture = import.meta.dirname
const root = resolve(fixture, '../..')
const { chromium, expect } = createRequire(join(root, 'packages/e2e/package.json'))('@playwright/test')
const base = '@vaebe/ccui'
const icons = '@vaebe/ccui-icons'
const resolver = '@vaebe/unplugin-vue-components-ccui'
const read = (path) => readFileSync(path, 'utf8')
const json = (path) => JSON.parse(read(path))
const hash = (path, algorithm = 'sha256', encoding = 'hex') =>
  createHash(algorithm).update(readFileSync(path)).digest(encoding)

function pnpm(cwd, ...args) {
  execFileSync('pnpm', args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' })
}

function inspectInstall(dir, archives) {
  const lock = read(join(dir, 'pnpm-lock.yaml'))
  assert.doesNotMatch(lock, /workspace:|link:/)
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

async function browse(dir, results) {
  const server = await preview({ root: dir, configFile: false, preview: { host: '127.0.0.1', port: 0 } })
  try {
    const browser = await chromium.launch()
    try {
      for (const path of ['full', 'named', 'subpath', 'auto']) {
        const page = await browser.newPage()
        const errors = []
        page.on('pageerror', (err) => errors.push(err.message))
        await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/?path=' + path)

        const button = page.getByRole('button', { name: path })
        await expect(button).toHaveCSS('height', '36px')
        await button.click()
        await expect(page.getByRole('dialog')).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(page.getByRole('dialog')).toBeHidden()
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

async function consume(dir, archives, reportDir, result, offline) {
  const pkg = json(join(fixture, 'package.json'))
  pkg.packageManager = json(join(root, 'package.json')).packageManager
  for (const file of ['index.html', 'tsconfig.json', 'vite.config.ts']) cpSync(join(fixture, file), join(dir, file))
  cpSync(join(fixture, 'src'), join(dir, 'src'), { recursive: true })
  const files = {}
  for (const archive of archives) {
    cpSync(archive.tarball, join(dir, archive.filename))
    files[archive.name] = 'file:./' + archive.filename
  }
  pkg.dependencies[base] = files[base]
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
  result.installed = inspectInstall(dir, archives)
  pnpm(dir, 'exec', 'vite', 'build')
  result.build = 'passed'
  const declarations = read(join(dir, 'components.d.ts'))
  for (const name of ['Button', 'Modal']) {
    assert.ok(declarations.includes('C' + name + ": typeof import('" + base + "')['" + name + "']"), name)
  }
  pnpm(dir, 'exec', 'vue-tsc', '--noEmit')
  result.types = 'passed'
  result.browser = []
  await browse(dir, result.browser)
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
    const result = { project: 'base' }
    report.projects.push(result)
    const dir = mkdtempSync(join(tmpdir(), 'ccui-base-'))
    try {
      await consume(dir, archives, reportDir, result, offline)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
    report.passed = true
  } catch (err) {
    report.error = String(err)
    throw err
  } finally {
    writeFileSync(join(reportDir, 'report.json'), JSON.stringify(report, null, 2))
  }
}
