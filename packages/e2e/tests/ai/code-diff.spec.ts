import { expect, test } from '../support/test'
test('[CcCodeDiff] renders new lines', async ({ page }) => {
  await page.goto('/?ai=code-diff')
  await page.getByText('更新差异').click()
  await expect(page.getByRole('region', { name: '代码差异 · A' })).toContainText('+定稿')
})
test('[CcCodeDiff] supports keyboard focus for scrolling', async ({ page }) => {
  await page.goto('/?ai=code-diff')
  await page.getByRole('button').press('Shift+Tab')
  await expect(page.locator('pre')).toBeFocused()
  await expect(page.locator('pre')).toHaveText('-草稿')
})
