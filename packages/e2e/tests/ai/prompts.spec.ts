import { expect, test } from '../support/test'
test('[CcPrompts] selects by keyboard', async ({ page }) => {
  await page.goto('/?ai=prompts')
  const target = page.getByRole('button', { name: '选择 每周汇总' })

  await target.press('Enter')
  await expect(page.locator('output')).toHaveText('2')
})
test('[CcPrompts] keeps disabled entries unavailable', async ({ page }) => {
  await page.goto('/?ai=prompts')
  await expect(page.getByText('选择 停用')).toBeDisabled()
  await expect(page.locator('output')).toHaveText('0')
})
