// Run after vp run docs:build with the production preview serving /ccui/.
import { chromium, expect } from '@playwright/test'

const base = process.argv[2] ?? 'http://127.0.0.1:4173/ccui/'
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ colorScheme: 'light', viewport: { width: 1440, height: 900 } })
  await page.goto(base)
  const main = page.getByRole('main')
  for (const [name, path] of [
    ['基础组件', 'components/'],
    ['AI 组件', 'ai/'],
    ['图标', 'icons/'],
  ]) {
    await main.getByRole('link', { name, exact: true }).click({ timeout: 4000 })
    await expect(page).toHaveURL(new URL(path, base).href)
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toContainText(name)
    if (path === 'ai/') await expect(main.locator('a[href*="/ai/sender/"]')).toBeVisible()
    if (path === 'components/') {
      const links = await main.getByRole('link').evaluateAll((nodes) => nodes.map((node) => node.href))
      const cards = main.locator('.catalog > article > a')
      const total = await cards.count()
      expect(total).toBeGreaterThan(0)
      const previews = main.locator('.catalog [data-preview][inert]')
      await expect(previews.locator('.sample > *:first-child')).toHaveCount(total)
      const time = main.locator('[data-preview="time-picker"] .ccui-time-picker')
      await expect(time.locator('input')).toHaveValue('09:30:00')
      await expect(time.locator('.ccui-time-picker__suffix svg')).toBeVisible()
      await expect(page.locator('body')).not.toHaveAttribute('data-ccui-overlay-count')
      for (const kind of ['modal', 'drawer']) {
        const frame = main.locator(`[data-preview="${kind}"] iframe`)
        await frame.scrollIntoViewIfNeeded()
        await expect(frame.contentFrame().getByRole('dialog')).toBeVisible()
      }
      const search = main.getByRole('searchbox', { name: '搜索组件' })
      await search.fill('按钮')
      await expect(cards.filter({ hasText: 'Button 按钮' })).toBeVisible()
      await search.fill('input-otp')
      await expect(cards).toHaveCount(1)
      await expect(cards).toHaveAttribute('href', new URL('components/input-otp/', base).pathname)
      await search.press('Tab')
      await expect(cards).toBeFocused()
      await search.fill('')
      await expect(cards).toHaveCount(total)
      expect(links).toContain(new URL('components/button/', base).href)
      for (const link of new Set(links)) {
        if (link.startsWith(new URL(path, base).href)) {
          const response = await page.request.head(link)
          expect(response.status(), link).toBe(200)
        }
      }
    }
    await page.goto(base)
  }
  const start = page.getByRole('link', { name: '快速开始', exact: true }).last()
  await expect(start).toHaveCSS('background-color', 'rgb(33, 34, 37)')
  await page.getByRole('switch', { name: '暖灰陶土' }).click({ timeout: 3000 })
  await expect(start).toHaveCSS('background-color', 'rgb(149, 70, 40)')
  await page.getByRole('switch', { name: '切换至暗色' }).click()
  await expect(start).toHaveCSS('background-color', 'rgb(230, 161, 124)')
  await page.reload()
  await expect(start).toHaveCSS('background-color', 'rgb(230, 161, 124)')
  await page.getByRole('switch', { name: '暖灰陶土' }).click()
  await expect(start).toHaveCSS('background-color', 'rgb(231, 232, 234)')
} finally {
  await browser.close()
}
