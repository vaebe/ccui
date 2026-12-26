import { expect, test } from '../support/test'

test('[CcMemoryCard] empty and unavailable items cannot be selected', async ({ page }) => {
  await page.goto('/?ai=memory-card')
  await expect(page.getByRole('button', { name: /记忆.*暂无内容/ })).toBeDisabled()
  await page.getByText('Disable').click()
  await expect(page.getByRole('button', { name: /记忆.*不可用.*旧版/ })).toBeDisabled()
  await page.getByText('Load').click()
  const card = page.getByRole('button', { name: /记忆.*偏好/ })
  await card.press('Enter')
  await expect(page.getByRole('status')).toHaveText('0')
  await expect(card).toHaveAttribute('aria-pressed', 'true')
})

test('[CcMemoryCard] locale and theme updates preserve app content', async ({ page }) => {
  await page.goto('/?ai=memory-card')
  await page.getByText('Load').click()
  await page.getByText('Switch').click()
  await expect(page.getByRole('button', { name: /Memory.*用中文回答/ })).toHaveCSS('color', 'rgb(171, 205, 239)')
})
