import { expect, test } from '../support/test'

test('[CcBranchSelector] keyboard request waits for the app', async ({ page }) => {
  await page.goto('/?ai=branch-selector')
  await expect(page.getByRole('button', { name: '上一分支' })).toBeDisabled()
  await page.getByRole('button', { name: '下一分支' }).press('Enter')
  await expect(page.getByText('reply/b')).toBeVisible()
  await expect(page.getByRole('status')).toHaveText('1 / 3')
  await page.getByText('Accept').click()
  await expect(page.getByRole('status')).toHaveText('2 / 3')
  await page.getByRole('button', { name: '上一分支' }).click()
  await expect(page.getByText('reply/a')).toBeVisible()
})
test('[CcBranchSelector] clearing the list disables both directions', async ({ page }) => {
  await page.goto('/?ai=branch-selector')
  await page.getByText('Clear').click()
  await expect(page.getByRole('status')).toHaveText('暂无分支')
  await expect(page.getByRole('button', { name: '上一分支' })).toBeDisabled()
  await expect(page.getByRole('button', { name: '下一分支' })).toBeDisabled()
})
