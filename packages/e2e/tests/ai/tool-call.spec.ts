import { expect, test } from '../support/test'
test('[CcToolCall] shows operation and target before approval and hides progress on cancellation', async ({ page }) => {
  await page.goto('/?ai=tool-call')
  await expect(page.getByText('保存', { exact: true })).toBeVisible()
  await expect(page.getByText('摘要.md', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: '拒绝' }).click()
  await expect(page.getByText('已取消')).toBeVisible()
  await expect(page.getByRole('progressbar')).toHaveCount(0)
  await expect(page.getByRole('button', { name: '同意' })).toHaveCount(0)
})
test('[CcToolCall] shows supplied progress only once the application starts the call', async ({ page }) => {
  await page.goto('/?ai=tool-call')
  await expect(page.getByText('等待授权')).toBeVisible()
  await expect(page.getByRole('progressbar')).toHaveCount(0)
  await page.getByRole('button', { name: '同意' }).click()
  await expect(page.getByText('执行中')).toBeVisible()
  await expect(page.getByRole('progressbar')).toBeVisible()
})
