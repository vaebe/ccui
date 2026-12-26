import { expect, test } from '../support/test'
test('[CcMath] renders valid source and falls back to text on invalid input', async ({ page }) => {
  await page.goto('/?ai=math')
  await expect(page.locator('math')).toBeVisible({ timeout: 12000 })
  await page.getByText('修改').click()
  await expect(page.locator('[aria-busy=true]')).toHaveCount(0)
  await expect(page.getByText('x^{', { exact: true })).toBeVisible()
})
test('[CcMath] markdown fences only render with the extension enabled', async ({ page }) => {
  await page.goto('/?ai=math')
  await expect(page.locator('section code')).toHaveText('x^2')
  await page.getByText('修改').click()
  await expect(page.locator('section math')).toBeVisible({ timeout: 12000 })
})
