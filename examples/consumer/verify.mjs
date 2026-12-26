import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, resolve, sep } from 'node:path'

const fixture = import.meta.dirname
const packages = resolve(fixture, '../../packages')
const { chromium, expect } = createRequire(join(packages, 'e2e/package.json'))('@playwright/test')
const dir = mkdtempSync(join(tmpdir(), 'ccui-consumer-'))

function pnpm(cwd, ...args) {
  execFileSync('pnpm', args, { cwd, stdio: 'inherit' })
}

function pack(source, name) {
  const file = name + '.tgz'
  execFileSync('pnpm', ['pack', '--out', join(dir, file)], { cwd: join(packages, source) })
  console.log(source, '→', file)
  return 'file:./' + file
}

try {
  for (const file of ['index.html', 'src', 'tsconfig.json', 'vite.config.ts']) {
    cpSync(join(fixture, file), join(dir, file), { recursive: true })
  }
  const pkg = JSON.parse(readFileSync(join(fixture, 'package.json'), 'utf8'))
  pkg.packageManager = JSON.parse(readFileSync(join(fixture, '../../package.json'), 'utf8')).packageManager
  pkg.dependencies['@vaebe/ccui'] = pack('ccui/build', 'ccui')
  pkg.devDependencies['@vaebe/unplugin-vue-components-ccui'] = pack('resolver', 'resolver')
  const icons = pack('icons', 'icons')
  // Use standalone Vite instead of the workspace catalog's Vite+ alias.
  pkg.devDependencies.vite = '8.0.10'
  writeFileSync(join(dir, 'package.json'), JSON.stringify(pkg))
  writeFileSync(
    join(dir, 'pnpm-workspace.yaml'),
    JSON.stringify({
      overrides: { '@vaebe/ccui-icons': icons, vite: pkg.devDependencies.vite, vue: pkg.dependencies.vue },
    }),
  )
  pnpm(dir, 'install', '--ignore-scripts', '--prefer-offline')
  const require = createRequire(join(dir, 'package.json'))
  const fromBase = createRequire(require.resolve('@vaebe/ccui'))
  for (const entry of [
    require.resolve('@vaebe/ccui'),
    require.resolve('@vaebe/unplugin-vue-components-ccui'),
    fromBase.resolve('@vaebe/ccui-icons'),
  ]) {
    assert.ok(realpathSync(entry).startsWith(realpathSync(dir) + sep), entry)
  }
  assert.doesNotMatch(readFileSync(join(dir, 'pnpm-lock.yaml'), 'utf8'), /@vaebe\/ccui-ai/)
  pnpm(dir, 'exec', 'vite', 'build')
  const declarations = readFileSync(join(dir, 'components.d.ts'), 'utf8')
  for (const name of ['CcButton', 'CcModal']) {
    assert.ok(declarations.includes(name + ": typeof import('@vaebe/ccui')['" + name + "']"), name)
  }
  pnpm(dir, 'exec', 'vue-tsc', '--noEmit')
  console.log('vue-tsc OK')
  const { preview } = await import('vite')
  const server = await preview({ root: dir, configFile: false, preview: { host: '127.0.0.1', port: 0 } })
  try {
    const browser = await chromium.launch()
    try {
      for (const path of ['full', 'named', 'subpath', 'auto']) {
        const page = await browser.newPage()
        await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/?path=' + path)
        const button = page.getByRole('button', { name: path })
        await expect(button).toHaveCSS('height', '36px')
        await button.click()
        await expect(page.getByRole('dialog')).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(page.getByRole('dialog')).toBeHidden()
        console.log(path + ' OK')
        await page.close()
      }
    } finally {
      await browser.close()
    }
  } finally {
    await server.close()
  }
} finally {
  rmSync(dir, { recursive: true, force: true })
}
