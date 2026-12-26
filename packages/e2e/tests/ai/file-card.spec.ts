import { expect, test } from '../support/test'
test('[CcFileCard] displays the supplied size inline', async ({ page }) => {
  await page.goto('/?ai=file-card')
  await expect(page.getByRole('article')).toContainText('12 KB')
  await expect(page.getByRole('article')).toContainText('最终版')
})
test('[CcFileCard] passes the selected file to the application without navigating', async ({ page }) => {
  await page.goto('/?ai=file-card')
  await page.getByRole('button', { name: '会议记录.pdf' }).press('Enter')
  await expect(page.getByRole('status')).toHaveText('7')
  await expect(page).toHaveURL(/ai=file-card$/)
})
