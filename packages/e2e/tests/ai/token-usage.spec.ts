import { expect, test } from '../support/test'
test.beforeEach(async ({ page }) => {
  await page.goto('/?ai=token-usage')
})
test('[CcTokenUsage] does not infer a total from incomplete data', async ({ page }) => {
  const usage = page.getByRole('group', { name: 'Token 用量' })
  await expect(usage).toContainText('输入 —')
  await expect(usage).toContainText('输出 0')
  await expect(usage).toContainText('合计 —')
  await page.getByRole('button').click()
  await expect(usage).toContainText('合计 12')
})
test('[CcTokenUsage] preserves an explicit zero total', async ({ page }) => {
  await expect(page.getByRole('group', { name: '本轮' })).toContainText('合计 0')
})
