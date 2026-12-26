import { gzipSync } from 'node:zlib'
import { execFileSync } from 'node:child_process'
import { cpus } from 'node:os'
import { writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'
import { build } from 'vite'
import { summarize } from './baseline.mjs'

const markdown = process.argv.includes('--markdown')
const source = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const [bundle] = await build({
  root: 'packages/e2e',
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    write: false,
    lib: {
      entry: markdown ? 'scripts/markdown-chat-page.js' : 'scripts/long-chat-page.js',
      formats: ['iife'],
      name: 'fixture',
    },
  },
})
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })
  await page.setContent('<!doctype html><div id="app"></div>')
  for (const file of bundle.output) {
    if (file.fileName.endsWith('.css')) await page.addStyleTag({ content: file.source })
  }
  await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}#app{width:960px}' })
  await page.addScriptTag({ content: bundle.output.find((file) => file.isEntry).code })
  if (markdown && (await page.locator('article pre').count()) !== 100)
    throw new Error('Expected 100 rendered code blocks')
  const samples = await page.evaluate(async () => {
    const messages = document.querySelectorAll('article')
    if (messages.length !== 501) throw new Error('Incomplete chat history')
    const tail = messages[500]
    const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))
    const times = []
    let expected = ''
    const origin = performance.now()
    for (let i = 0; i < 60; i++) {
      const chunk = String(i).padStart(2, '0') + '补充会议记录'.repeat(5)
      expected += chunk
      await new Promise((resolve) => setTimeout(resolve, origin + (i + 1) * 100 - performance.now()))
      const start = performance.now()
      await window.appendChunk(chunk)
      await frame()
      await frame()
      const bounds = tail.getBoundingClientRect()
      if (tail.innerText !== expected || bounds.bottom > innerHeight + 1 || bounds.bottom <= 0 || !bounds.height)
        throw new Error('Missing visible update')
      times.push(performance.now() - start)
    }
    return times
  })
  const ms = samples.slice(10)
  const data = {
    source,
    markdown,
    assets: bundle.output.map((file) => {
      const bytes = Buffer.from(file.type === 'chunk' ? file.code : file.source)
      return { file: file.fileName, raw: bytes.length, gzip: gzipSync(bytes, { level: 9 }).length }
    }),
    cpu: cpus()[0].model,
    node: process.version,
    browser: browser.version(),
    warmup: samples.slice(0, 10),
    ms,
    ...summarize(ms),
  }
  writeFileSync(process.argv[2], JSON.stringify(data, null, 2) + '\n')
} finally {
  await browser.close()
}
