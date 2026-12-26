import { expect, test } from '../support/test'
test.beforeEach(async ({ page }) => {
  await page.goto('/?ai=audio-waveform')
})
test('[CcAudioWaveform] distinguishes missing samples from silence', async ({ page }) => {
  await expect(page.getByRole('img', { name: '暂无音频' })).toBeVisible()
  await page.getByText('录音').click()
  await expect(page.getByRole('img', { name: '音频波形' })).toBeVisible()
  await expect(page.locator('.sample')).toHaveCount(3)
  await page.getByText('清除').click()
  await expect(page.locator('.sample')).toHaveCount(0)
})
test('[CcAudioWaveform] scales signed amplitudes within the available height', async ({ page }) => {
  await page.getByText('录音').click()
  const wave = page.getByRole('img')
  const height = await wave.evaluate((el) => el.clientHeight)
  await expect(page.locator('.sample').nth(1)).toHaveCSS('height', height / 2 + 'px')
  await expect(page.locator('.sample').last()).toHaveCSS('height', height + 'px')
})
