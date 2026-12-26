import { expect, test } from '../support/test'

test('[CcBubble] distinguishes speakers and follows the surrounding locale and theme', async ({ page }) => {
  await page.goto('/?ai=bubble')
  await expect(page.getByRole('article', { name: '用户' })).toHaveText('进度如何？')
  await expect(page.getByRole('article', { name: '助手' })).toHaveCSS('color', 'rgb(18, 52, 86)')
  await page.getByRole('button', { name: 'Switch' }).click()
  await expect(page.getByRole('article', { name: 'Assistant' })).toHaveCSS('color', 'rgb(171, 205, 239)')
  await expect(page.getByRole('article', { name: 'User' })).toHaveText('进度如何？')
})

test('[CcBubble] wraps long replies and keeps the custom footer operable', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/?ai=bubble')
  const reply = page.getByRole('article', { name: '助手' })
  await expect(reply).toContainText('来自团队')
  await reply.getByRole('button', { name: '展开' }).click()
  await expect(reply).toContainText('a'.repeat(256))
  expect(await reply.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  await reply.getByRole('button', { name: '收起' }).click()
  await expect(reply).not.toContainText('aaaa')
})
