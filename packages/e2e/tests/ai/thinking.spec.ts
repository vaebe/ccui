import { expect, test } from '../support/test'
test('[CcThinking] toggles the public summary by keyboard', async ({ page }) => {
  await page.goto('/?ai=thinking')
  const summary = page.getByText('整理会议记录')
  await expect(summary).toBeHidden()
  await page.getByText('生成中').waitFor()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(summary).toBeVisible()
  await page.keyboard.press('Space')
  await expect(summary).toBeHidden()
})
test('[CcThinking] keeps the summary expanded after completion', async ({ page }) => {
  await page.goto('/?ai=thinking')
  await page.getByText('生成中').click()
  await page.getByRole('button', { name: '完成' }).click()
  await expect(page.getByText('生成完成')).toBeVisible()
  await expect(page.getByText('整理会议记录')).toBeVisible()
})
