import { expect, test } from '../support/test'
test('[CcArtifact] displays the supplied content inline', async ({ page }) => {
  await page.goto('/?ai=artifact')
  await expect(page.getByRole('article')).toContainText('周五上线')
})
test('[CcArtifact] passes the selected artifact to the application without navigating', async ({ page }) => {
  await page.goto('/?ai=artifact')
  await page.getByRole('button', { name: '项目周报' }).press('Enter')
  await expect(page.getByRole('status')).toHaveText('report')
  await expect(page).toHaveURL(/ai=artifact$/)
})
