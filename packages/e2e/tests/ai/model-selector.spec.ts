import { expect, test } from '../support/test'
test.beforeEach(async ({ page }) => {
  await page.goto('/?ai=model-selector')
})
test('[CcModelSelector] selection disables unavailable models and reports the target', async ({ page }) => {
  const select = page.getByRole('combobox', { name: '模型' })
  await expect(select).toHaveValue('fast')
  await expect(select.locator('option[value=offline]')).toBeDisabled()
  await select.selectOption('deep')
  await expect(select).toHaveValue('deep')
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
