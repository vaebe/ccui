import { expect, test } from '../support/test'
test('[CcMermaid] renders valid source and falls back to text on invalid input', async ({ page }) => {
  await page.goto('/?ai=mermaid')
  await expect(page.locator('img')).toBeVisible({ timeout: 12000 })
  await expect.poll(() => page.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  await page.getByText('修改').click()
  await expect(page.locator('[aria-busy=true]')).toHaveCount(0)
  await expect(page.getByText('bad diagram', { exact: true })).toBeVisible()
})
test('[CcMermaid] markdown fences only render with the extension enabled', async ({ page }) => {
  await page.goto('/?ai=mermaid')
  await expect(page.locator('section code')).toHaveText('graph TD;A-->B')
  await page.getByText('修改').click()
  await expect(page.locator('section img')).toBeVisible({ timeout: 12000 })
})
