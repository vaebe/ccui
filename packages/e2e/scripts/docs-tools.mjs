// Run against VitePress dev or the production preview after docs:build.
import { chromium, expect } from '@playwright/test'

import { parse, compileScript } from 'vue/compiler-sfc'

function compileExample(source) {
  const { descriptor, errors } = parse(source)
  expect(errors).toEqual([])
  compileScript(descriptor, { id: 'example', inlineTemplate: true })
}

const base = process.argv[2] ?? 'http://127.0.0.1:4173/ccui/'
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ permissions: ['clipboard-read', 'clipboard-write'], colorScheme: 'light' })
  page.setDefaultTimeout(10000)
  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  const button = (name) => page.getByRole('button', { name, exact: true })
  await page.goto(new URL('icons/', base).href)
  const search = page.getByRole('searchbox', { name: '搜索图标' })
  await search.fill('FILE-text')
  await expect(button('复制图标 FileText').locator('svg')).toBeVisible()
  await expect(button('复制图标 Bot')).toHaveCount(0)
  await button('复制图标 FileText').click()
  expect(await clipboard()).toContain("import { FileText } from '@vaebe/ccui-icons'")
  compileExample(await clipboard())
  await search.fill('no-such-icon')
  await expect(page.getByText('没有匹配的图标')).toBeVisible()
  await page.goto(new URL('components/icon/', base).href)
  await expect(page.getByRole('link', { name: 'Playground' })).toHaveCount(0)
  await page.getByRole('searchbox', { name: '搜索图标' }).fill('FileText')
  await button('复制图标 FileText').click()
  expect(await clipboard()).toContain('name="FileText"')
  compileExample(await clipboard())
  await page.goto(new URL('components/theme/', base).href)
  const primary = button('主按钮')
  await page.getByLabel('主色', { exact: true }).fill('#125678')
  await expect(primary).toHaveCSS('background-color', 'rgb(18, 86, 120)')
  await button('重置主题').click()
  await expect(primary).toHaveCSS('background-color', 'rgb(22, 119, 255)')
} finally {
  await browser.close()
}
