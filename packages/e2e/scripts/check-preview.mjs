import { chromium, expect } from '@playwright/test'

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  page.setDefaultTimeout(2000)
  await page.goto(new URL('../../../examples/preview/index.html', import.meta.url).href)
  const settings = page.getByRole('region', { name: '对话设置' })
  const title = settings.getByLabel('对话名称')
  const style = settings.getByLabel('回答风格')
  const citations = settings.getByLabel('标注来源')
  await title.fill('周报草稿')
  await style.selectOption({ label: '详细' })
  await citations.check()
  const palette = page.getByLabel('页面配色')
  const mode = page.getByLabel('页面模式')
  await page.keyboard.press('Tab')
  for (const [control, value, background] of [
    [palette, 'clay', 'rgb(252, 250, 246)'],
    [mode, 'dark', 'rgb(32, 30, 28)'],
    [palette, 'graphite', 'rgb(24, 25, 27)'],
    [mode, 'light', 'rgb(252, 252, 252)'],
  ]) {
    await control.focus()
    await control.selectOption(value)
    await expect(control).toBeFocused()
    await expect(control).toHaveCSS('outline-style', 'solid')
    await expect(page.locator('html')).toHaveCSS('background-color', background)
    await expect(title).toHaveValue('周报草稿')
    await expect(style).toHaveValue('详细')
    await expect(citations).toBeChecked()
  }
  const presets = settings.getByRole('button', { name: '常用设置' })
  await presets.press('Enter')
  await settings.getByRole('button', { name: '快速问答' }).click()
  await expect(style).toHaveValue('简洁')
  await expect(citations).not.toBeChecked()
  await expect(presets).toBeFocused()
  const save = settings.getByRole('button', { name: '保存设置' })
  await save.press('Enter')
  const dialog = page.getByRole('dialog', { name: '确认对话设置' })
  await expect(dialog).toContainText('周报草稿')
  await page.keyboard.press('Escape')
  await expect(save).toBeFocused()
  await save.click()
  await dialog.getByRole('button', { name: '确认保存' }).click()
  await expect(settings.getByRole('status')).toContainText('已保存')
  await expect(dialog).toBeHidden()
} finally {
  await browser.close()
}
