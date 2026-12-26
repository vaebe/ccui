import { expect, test } from '../support/test'
test('[CcMessageActions] targets the selected reply even after reorder', async ({ page }) => {
  await page.goto('/?ai=message-actions')
  await page.getByText('反转').click()
  const reply = page.getByRole('article').filter({ hasText: '第一条' })
  for (const [label, action] of [
    ['复制', 'copy'],
    ['重试', 'retry'],
    ['有帮助', 'like'],
    ['踩', 'dislike'],
  ]) {
    await reply.getByRole('button', { name: label }).click()
    await expect(page.locator('output')).toHaveText(action + '-0')
  }
})
test('[CcMessageActions] updates built-in labels and preserves custom labels', async ({ page }) => {
  await page.goto('/?ai=message-actions')
  await page.getByText('English').click()
  const reply = page.getByRole('article').last()
  const like = reply.getByRole('button', { name: '有帮助' })
  await expect(like).toHaveAttribute('title', '有帮助')
  await expect(like.locator('svg')).toBeVisible()
  await reply.getByRole('button', { name: 'Retry' }).press('Enter')
  await expect(page.locator('output')).toHaveText('retry-7')
})
