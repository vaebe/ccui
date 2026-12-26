import { expect, test } from '../support/test'
test('[CcCitation] activates the matching bibliography entry by keyboard', async ({ page }) => {
  await page.goto('/?ai=citation')
  await page.getByRole('button', { name: '[2] 会议记录', exact: true }).press('Enter')
  await expect(page.getByRole('list').getByRole('button', { name: /会议记录/ })).toHaveAttribute('aria-current', 'true')
})
test('[CcCitation] reports a missing source without an actionable marker', async ({ page }) => {
  await page.goto('/?ai=citation')
  await expect(page.getByText('来源缺失')).toBeVisible()
  await expect(page.getByRole('button', { name: /来源缺失/ })).toHaveCount(0)
})
