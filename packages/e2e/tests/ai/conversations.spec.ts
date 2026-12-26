import { expect, test } from '../support/test'
test('[CcConversations] selects by keyboard', async ({ page }) => {
  await page.goto('/?ai=conversations')
  const target = page.getByRole('button', { name: '选择 每周汇总' })
  await expect(page.getByText('选择 会议')).toHaveAttribute('aria-current', 'true')
  await target.press('Enter')
  await expect(page.locator('output')).toHaveText('2')
  await expect(target).toHaveAttribute('aria-current', 'true')
})
test('[CcConversations] keeps disabled entries unavailable', async ({ page }) => {
  await page.goto('/?ai=conversations')
  await expect(page.getByText('选择 停用')).toBeDisabled()
  await expect(page.locator('output')).toHaveText('0')
})
