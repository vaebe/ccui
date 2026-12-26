import { chromium, expect } from '@playwright/test'

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.setDefaultTimeout(4000)
  page.setDefaultNavigationTimeout(30000)
  await page.goto(new URL('ai/assistant/', process.argv[2] ?? 'http://127.0.0.1:4173/ccui/').href)
  const app = page.getByRole('region', { name: '会议助手' })
  const button = (name, scope = app) => scope.getByRole('button', { name, exact: true })
  await expect(app).toBeVisible()
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 844 })
    const [left, right] = await Promise.all(['拒绝', '同意'].map((name) => button(name).boundingBox()))
    expect(right.width).toBeLessThanOrEqual(72)
    expect([right.width, right.height, right.y, right.x - left.x - left.width]).toEqual([
      left.width,
      left.height,
      left.y,
      8,
    ])
  }
  await button('拒绝').click()
  await expect(app).toContainText('已取消')
  const history = app.locator('details.history > summary')
  await history.click()
  await expect(app.getByRole('listitem').filter({ hasText: '已拒绝' })).toContainText('摘要.md')
  await expect(app.getByRole('progressbar')).toHaveCount(0)
  await expect(app).not.toContainText('执行成功')
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now() + 1000))
  await button('重新演示').click()
  async function choose(label, name) {
    await app.getByRole('combobox', { name: label }).click()
    await page.getByRole('option', { name, exact: true }).click()
  }
  await choose('模拟结果', '失败')
  await button('同意').click()
  await page.clock.runFor(6000)
  await expect(app).toContainText('执行失败')
  async function repeat(target) {
    await target.evaluate((el) => {
      for (let i = 0; i < 10; i++) el.click()
    })
  }
  await repeat(button('重试'))
  await history.click()
  await expect(app).toContainText('重试请求 1 次')
  await expect(app).toContainText('写入失败')
  await choose('模拟结果', '成功')
  await button('同意').click()
  await page.clock.runFor(1000)
  await button('并行保存清单').click()
  await button('同意').click()
  await page.clock.runFor(1000)
  const task = (id) => app.getByRole('region', { name: '任务进度 · ' + id })
  await expect(task(3).getByRole('progressbar')).toHaveAttribute('value', '40')
  await expect(task(4).getByRole('progressbar')).toHaveAttribute('value', '20')
  await repeat(button('停止', task(3)))
  await expect(task(3)).toContainText('正在停止')
  await expect(app).toContainText('停止请求 1 次')
  await expect(app).not.toContainText('已停止')
  await page.clock.runFor(1200)
  await expect(task(4).getByRole('progressbar')).toHaveAttribute('value', '40')
  await expect(app).toContainText('已停止')
  await expect(app).toContainText('保留草稿')
  await page.clock.runFor(4000)
  await expect(app.getByRole('progressbar')).toHaveCount(0)
  await expect(button('任务计划')).toHaveAttribute('aria-expanded', 'false')
  await button('任务计划').click()
  await expect(app.getByRole('region', { name: '任务计划 · 4' })).toContainText('清单.md')
  const result = app.getByRole('region', { name: '保存 清单.md' })
  await expect(result).toContainText('已保存')
  await expect(result).not.toContainText('已结束')
  const file = button('清单.md', result)
  await expect(file).toHaveAttribute('aria-expanded', 'false')
  await file.click()
  await expect(file).toHaveAttribute('aria-expanded', 'true')
  await expect(app).toContainText('小林负责试用反馈')
  await file.click()
  await expect(app.getByText(/小林负责试用反馈/)).toBeHidden()
  await expect(app.getByRole('region', { name: '执行时间线' })).toContainText('写入失败')
  await button('重新演示').click()
  const draft = app.getByRole('textbox')
  await draft.fill('周会记录')
  await draft.press('Shift+Enter')
  const height = (await draft.boundingBox()).height
  await page.keyboard.insertText('下周一开始试用。\n'.repeat(12))
  expect((await draft.boundingBox()).height).toBeGreaterThan(height)
  await expect(draft).toHaveCSS('outline-style', 'none')
  await expect(app.locator('.composer')).toHaveCSS('outline-style', 'solid')
  await draft.press('/')
  await expect(app.getByRole('option', { name: '/摘要' })).toBeVisible()
  await draft.press('Escape')
  await expect(draft).toHaveValue(/周会记录/)
  await draft.press('Backspace')
  await draft.press('/')
  await draft.press('Enter')
  await expect(draft).toHaveValue(/摘要/)
  await app
    .locator('input[type=file]')
    .setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('example') })
  await draft.press('Enter')
  await expect(draft).toHaveValue('')
  await expect(app.getByRole('article', { name: '用户' }).last()).toContainText('notes.txt')
  await expect(app).toContainText('下周一开始试用')
  await expect(app.getByText('生成中')).toHaveCSS('animation-name', 'none')
  await app.getByText('生成中').click()
  await expect(app.getByText('提取决定和负责人。')).toBeVisible()
  await app.locator('summary').last().press('Enter')
  await expect(app.getByText('提取决定和负责人。')).toBeHidden()
  await page.clock.runFor(1000)
  await button('展开完整纪要').click()
  await expect(app.getByRole('article', { name: '助手' }).last()).toContainText('会后复盘')
  await page.clock.resume()
  for (const area of [app.locator('.schedule'), app.locator('pre')]) {
    await area.press('ArrowRight')
    await expect.poll(() => area.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
  await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 1000)))
  await button('同意').click()
  await page.clock.runFor(1000)
  for (const [locale, send, running] of [
    ['en', 'Send', 'Running'],
    ['ja', '送信', '実行中'],
    ['ko', '전송', '실행 중'],
    ['zh', '发送', '执行中'],
  ]) {
    await choose('界面语言', { en: 'English', ja: '日本語', ko: '한국어', zh: '简体中文' }[locale])
    await expect(button(send)).toBeVisible()
    await expect(app).toContainText(running)
    await expect(app).toContainText('已生成草稿')
    await expect(app).toContainText('下周一开始试用')
    await expect(button('收起纪要')).toBeVisible()
    await expect(app.getByRole('progressbar')).toHaveAttribute('value', '20')
  }
  expect(errors).toEqual([])
} finally {
  await browser.close()
}
