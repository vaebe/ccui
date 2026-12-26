import { expect, test } from '../support/test'
test('[CcTerminal] renders new lines', async ({ page }) => {
  await page.goto('/?ai=terminal')
  await page.getByText('追加输出').click()
  await expect(page.getByRole('region', { name: '终端输出 · A' })).toContainText('处理完毕')
})
test('[CcTerminal] supports keyboard focus for scrolling', async ({ page }) => {
  await page.goto('/?ai=terminal')
  await page.getByRole('button').press('Shift+Tab')
  await expect(page.locator('pre')).toBeFocused()
  await expect(page.locator('pre')).toHaveText('开始处理')
})
