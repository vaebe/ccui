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

  const draft = page.getByLabel('会议记录')
  await draft.focus()
  await expect(draft).toHaveCSS('outline-style', 'none')
  await expect(page.locator('#assistant form')).toHaveCSS('outline-style', 'solid')
  const local = page.locator('#local-theme')
  const picker = local.getByLabel('局部配色')
  await picker.click()
  await expect(picker).toHaveCSS('appearance', 'base-select')
  await expect(picker.locator('option:checked')).toHaveCSS('background-color', 'rgb(82, 55, 44)')
  await page.keyboard.press('Escape')
  for (const [outer, inner, outerColor, before, after] of [
    ['light', 'dark', 'rgb(32, 33, 36)', 'rgb(241, 237, 230)', 'rgb(49, 43, 39)'],
    ['dark', 'light', 'rgb(236, 238, 240)', 'rgb(49, 43, 39)', 'rgb(241, 237, 230)'],
  ]) {
    await mode.selectOption(outer)
    for (const name of ['弹窗', '菜单', '气泡']) {
      await local.getByLabel('局部模式').selectOption(inner)
      const trigger = local.getByRole('button', { name })
      await trigger.press('Enter')
      const overlay = page.locator('body > :is(dialog[open], :popover-open)')
      await expect(overlay).toHaveCSS('color', before, { timeout: 1000 })
      if (name === '弹窗') {
        const actions = overlay.locator('form')
        await expect(actions).toHaveCSS('justify-content', 'flex-end')
        await expect(overlay).toContainText(inner === 'dark' ? '陶土 · 暗色' : '陶土 · 亮色')
      }
      await overlay.getByRole('button', { name: '切换模式' }).click()
      await expect(overlay).toHaveCSS('color', after)
      await expect(trigger).toHaveCSS('color', after)
      await expect(title).toHaveCSS('color', outerColor)
      await page.keyboard.press('Escape')
      await expect(overlay).toHaveCount(0)
      await expect(trigger).toBeFocused()
    }
  }

  const motion = page.getByLabel('开启动效')
  const status = local.getByRole('status')
  const indicator = status.locator('span')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(indicator).not.toHaveCSS('animation-name', 'none', { timeout: 1000 })
  await motion.uncheck()
  await expect(indicator).toHaveCSS('animation-name', 'none')
  await expect(status).toHaveText('正在生成摘要')
  await motion.check()
  await expect(indicator).not.toHaveCSS('animation-name', 'none')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(indicator).toHaveCSS('animation-name', 'none')
  await expect(status).toHaveText('正在生成摘要')
  await local.getByRole('button', { name: '停止' }).click()
  await expect(status).toHaveText('已停止生成')
} finally {
  await browser.close()
}
