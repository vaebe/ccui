import { expect, test } from '../support/test'
test.beforeEach(async ({ page }) => {
  await page.goto('/?ai=voice-input')
})
test('[CcVoiceInput] waits for the application before showing stop', async ({ page }) => {
  const start = page.getByRole('button', { name: '开始录音' })
  await start.press('Enter')
  await expect(start).toBeDisabled()
  await expect(start).toHaveAttribute('aria-pressed', 'false')
})
test('[CcVoiceInput] stops recording from keyboard', async ({ page }) => {
  await page.getByText('开始录音').click()
  await page.getByText('允许').click()
  const stop = page.getByRole('button', { name: '停止录音' })
  await expect(stop).toHaveAttribute('aria-pressed', 'true')
  await stop.press('Space')
  await expect(page.getByText('开始录音')).toBeEnabled()
})
