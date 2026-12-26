import { expect, test } from '../support/test'
test('[CcBubbleList] appends in input order with per-message footers', async ({ page }) => {
  await page.goto('/?ai=bubble-list')
  await page.getByText('追加').click()
  await expect(page.getByRole('article')).toHaveText(['进度如何？编号 7', '已完成编号 2'])
})
test('[CcBubbleList] replaces streamed content without duplicating a message', async ({ page }) => {
  await page.goto('/?ai=bubble-list')
  await page.getByRole('button', { name: '更新' }).click()
  await expect(page.getByRole('article', { name: '用户' })).toHaveText('进度如何？更新编号 7')
})
