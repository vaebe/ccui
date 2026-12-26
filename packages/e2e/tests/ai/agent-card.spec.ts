import { expect, test } from '../support/test'

test('[CcAgentCard] empty and unavailable items cannot be selected', async ({ page }) => {
  await page.goto('/?ai=agent-card')
  await expect(page.getByRole('button', { name: /智能体.*暂无内容/ })).toBeDisabled()
  await page.getByText('Disable').click()
  await expect(page.getByRole('button', { name: /智能体.*不可用.*旧版/ })).toBeDisabled()
  await page.getByText('Load').click()
  const card = page.getByRole('button', { name: /智能体.*校对助手/ })
  await card.press('Enter')
  await expect(page.getByRole('status')).toHaveText('0')
  await expect(card).toHaveAttribute('aria-pressed', 'true')
})

test('[CcAgentCard] locale and theme updates preserve app content', async ({ page }) => {
  await page.goto('/?ai=agent-card')
  await page.getByText('Load').click()
  await page.getByText('Switch').click()
  await expect(page.getByRole('button', { name: /Agent.*检查文稿/ })).toHaveCSS('color', 'rgb(171, 205, 239)')
})
