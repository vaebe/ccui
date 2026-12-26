import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { chromium } from '@playwright/test'
import { build } from 'vite'

export function summarize(samples) {
  const sorted = samples.toSorted((a, b) => a - b)
  return { median: (sorted[24] + sorted[25]) / 2, p95: sorted[47] }
}

function size(directory) {
  const root = 'packages/ccui/build/' + directory
  const files = readdirSync(root)
    .filter((file) => file === 'style.css' || (file.endsWith('.js') && !file.endsWith('.umd.js')))
    .sort()
  if (!files.includes('style.css') || !files.includes(directory ? 'index.es.js' : 'vue-ccui.es.js'))
    throw new Error('Missing build files in ' + root)
  const parts = files.map((file) => {
    const bytes = readFileSync(root + '/' + file)
    return { file, raw: bytes.length, gzip: gzipSync(bytes, { level: 9 }).length }
  })
  return { parts, raw: parts.reduce((sum, p) => sum + p.raw, 0), gzip: parts.reduce((sum, p) => sum + p.gzip, 0) }
}

if (import.meta.main) {
  const out = process.argv[2]
  const sizes = { full: size(''), button: size('button'), select: size('select') }
  const [bundle] = await build({
    configFile: false,
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    root: 'packages/e2e',
    build: { write: false, lib: { entry: 'scripts/baseline-page.js', name: 'fixture', formats: ['iife'] } },
  })
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
    page.on('pageerror', (error) => console.error(error))
    await page.setContent('<!doctype html><div id="app"></div>')
    await page.addStyleTag({ path: 'packages/ccui/build/style.css' })
    await page.addStyleTag({ path: 'packages/theme/darkTheme.css' })
    await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' })
    await page.addScriptTag({ content: bundle.output[0].code })
    await page.waitForFunction(() => document.querySelectorAll('button').length === 100, null, { timeout: 5000 })
    await page.screenshot({ path: out + '/light.png' })
    const samples = await page.evaluate(async () => {
      const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))
      const color = () => getComputedStyle(document.querySelector('button')).backgroundColor
      const values = []
      for (let i = 0; i < 60; i++) {
        const before = color()
        const start = performance.now()
        window.toggleTheme()
        await frame()
        await frame()
        if (color() === before) throw new Error('Button background unchanged')
        values.push(performance.now() - start)
      }
      return values
    })
    await page.evaluate(() => window.toggleTheme())
    await page.screenshot({ path: out + '/dark.png' })
    const ms = samples.slice(10)
    const data = { browser: browser.version(), sizes, warmup: samples.slice(0, 10), ms, ...summarize(ms) }
    writeFileSync(out + '/performance.json', JSON.stringify(data, null, 2) + '\n')
  } finally {
    await browser.close()
  }
}
