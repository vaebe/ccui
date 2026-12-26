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
  await page.goto(new URL('playground/', base).href)
  const preview = page.frameLocator('iframe[title="运行结果"]')
  const action = preview.getByRole('button', { name: '开始对话' })
  await expect(action).toHaveCSS('background-color', 'rgb(33, 34, 37)')
  await page.getByLabel('主色', { exact: true }).fill('#125678')
  await expect(action).toHaveCSS('background-color', 'rgb(18, 86, 120)')
  await button('重置主题').click()
  await expect(action).toHaveCSS('background-color', 'rgb(33, 34, 37)')
  await action.click()
  await expect(preview.getByRole('button', { name: '已发送 1 条消息' })).toBeVisible()
  await page.getByRole('switch', { name: '暖灰陶土' }).click()
  await expect(page.getByLabel('主色', { exact: true })).toHaveValue('#954628')
  const editor = page.getByLabel('Vue 模板')
  await editor.fill('<cc-button type="primary">生成摘要</cc-button>')
  await button('运行').click()
  await expect(preview.getByRole('button', { name: '生成摘要' })).toBeVisible()
  await button('复制示例').click()
  const source = await clipboard()
  compileExample(source)
  expect(source).toContain('生成摘要')
  await editor.fill('<cc-button>')
  await button('运行').click()
  await expect(page.locator('.tools [role="alert"]')).toBeVisible()
  await button('还原示例').click()
  await expect(action).toBeVisible()
} finally {
  await browser.close()
}
