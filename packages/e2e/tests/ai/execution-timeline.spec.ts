import { expect, test } from '../support/test'
test('[CcExecutionTimeline] retains the failed call', async ({ page }) => {
  await page.goto('/?ai=execution-timeline')
  await page.getByText('追加重试记录').click()
  await expect(page.getByRole('listitem').first()).toContainText(/A.*失败.*只读目录/)
})
test('[CcExecutionTimeline] associates success with the retry', async ({ page }) => {
  await page.goto('/?ai=execution-timeline')
  await expect(page.getByRole('listitem')).toHaveCount(1)
  await page.getByText('追加重试记录').click()
  await expect(page.getByRole('listitem').last()).toContainText(/B.*已完成.*已写入副本/)
})
