import { expect, test } from '../support/test'
test('[CcLinkPreview] displays the supplied url inline', async ({ page }) => {
  await page.goto('/?ai=link-preview')
  await expect(page.getByRole('article')).toContainText('https://example.org/guide')
  await expect(page.getByRole('article')).toContainText('入门教程')
})
test('[CcLinkPreview] passes the selected link to the application without navigating', async ({ page }) => {
  await page.goto('/?ai=link-preview')
  await page.getByRole('button', { name: '阅读指南' }).press('Enter')
  await expect(page.getByRole('status')).toHaveText('https://example.org/guide')
  await expect(page).toHaveURL(/ai=link-preview$/)
})
