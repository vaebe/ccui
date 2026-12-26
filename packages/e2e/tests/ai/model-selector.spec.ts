import { expect, test } from '../support/test'
test.beforeEach(async ({ page }) => {
  await page.goto('/?ai=model-selector')
})
test('[CcModelSelector] selection disables unavailable models and reports the target', async ({ page }) => {
  const select = page.getByRole('combobox', { name: '模型' })
  await expect(select).toContainText('快速')
  await expect(page.locator('select')).toHaveCount(0)
  await select.click()
  await expect(page.getByRole('option', { name: '离线' })).toBeDisabled()
  await page.getByRole('option', { name: 'Deep' }).click()
  await expect(select).toContainText('Deep')
  await expect(page.locator('output')).toHaveText('deep')
})
test('[CcModelSelector] empty options cannot be opened', async ({ page }) => {
  await expect(page.getByRole('combobox', { name: '空列表' })).toBeDisabled()
})

test('[CcModelSelector] supports keyboard selection by label', async ({ page }) => {
  const select = page.getByRole('combobox', { name: '模型' })
  await select.focus()
  await page.keyboard.press('d')
  await expect(page.locator('output')).toHaveText('deep')
})
