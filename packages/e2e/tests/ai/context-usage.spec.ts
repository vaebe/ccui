import { expect, test } from '../support/test'
test.beforeEach(async ({ page }) => {
  await page.goto('/?ai=context-usage')
})
test('[CcContextUsage] exposes a meter only for known usage', async ({ page }) => {
  await expect(page.getByText('— / 100', { exact: false })).toBeVisible()
  await expect(page.getByRole('meter')).toHaveCount(0)
  await page.getByText('清空').click()
  await expect(page.getByRole('meter')).toHaveAttribute('aria-valuenow', '0')
})
test('[CcContextUsage] preserves excess usage and caps the meter', async ({ page }) => {
  await page.getByText('超出').click()
  await expect(page.getByRole('meter')).toHaveAttribute('aria-valuenow', '100')
  await expect(page.getByRole('meter')).toHaveAttribute('aria-valuetext', '120 / 100')
})
