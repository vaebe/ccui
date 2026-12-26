import { chromium, expect } from '@playwright/test'

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  page.setDefaultTimeout(2500)
  await page.goto(new URL('../../../examples/preview/index.html', import.meta.url).href)
  const assistant = page.getByRole('region', { name: '会议助手' })
  const button = (name) => assistant.getByRole('button', { name, exact: true })
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 844 })
    const actions = await Promise.all(
      ['拒绝', '同意'].map((name) =>
        button(name).evaluate((el) => {
          const { width, height, y } = el.getBoundingClientRect()
          const { borderWidth, lineHeight, padding } = getComputedStyle(el)
          return { width, height, y, borderWidth, lineHeight, padding }
        }),
      ),
    )
    expect(actions[0]).toEqual(actions[1])
    expect(actions[0].width).toBeGreaterThanOrEqual(72)
  }
  const draft = assistant.getByRole('textbox')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await draft.fill('会议记录')
  await draft.press('Shift+Enter')
  const height = (await draft.boundingBox()).height
  const notes = '确认排期，周五前交付。\n'.repeat(12)
  await page.keyboard.insertText(notes)
  expect((await draft.boundingBox()).height).toBeGreaterThan(height)
  await draft.press('/')
  await expect(button('/摘要')).toBeVisible()
  await draft.press('Escape')
  await expect(draft).toHaveValue('会议记录\n' + notes)
  await draft.press('/')
  await draft.press('Enter')
  await expect(button('移除摘要指令')).toBeVisible()
  await draft.press('Enter')
  await expect(assistant.getByLabel('你的消息')).toContainText('确认排期')
  await expect(draft).toHaveValue('')
  await expect(assistant.getByText('整理中')).toHaveCSS('animation-name', 'none')
  await assistant.getByText('公开摘要').click()
  await expect(assistant.getByText('已提取本周决策和责任人。')).toBeVisible()
  await assistant.getByText('公开摘要').press('Enter')
  await expect(assistant.getByText('已提取本周决策和责任人。')).toBeHidden()
  await button('展开完整纪要').click()
  await expect(assistant.getByRole('article')).toContainText('会后复盘')
  for (const name of ['排期表', '示例代码']) {
    const area = assistant.getByRole('region', { name })
    await area.focus()
    await area.press('ArrowRight')
    await expect.poll(() => area.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)

  const tool = assistant.getByRole('group', { name: '保存摘要' })
  const status = tool.getByRole('status')
  const history = tool.getByRole('list')
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now() + 1000))
  async function repeat(name, pending) {
    await button(name).evaluate((el) => {
      for (let i = 0; i < 10; i++) el.click()
    })
    await expect(status).toHaveText(pending)
    await expect(button(name)).toBeDisabled()
    await page.clock.runFor(800)
  }
  await repeat('拒绝', '等待授权确认')
  await expect(status).toHaveText('已取消')
  await expect(history).toHaveText('已拒绝')
  await expect(tool.getByRole('progressbar')).toBeHidden()
  await button('重新演示').click()
  await repeat('同意', '等待授权确认')
  await expect(status).toHaveText('执行中')
  await repeat('停止', '等待停止确认')
  await expect(status).toHaveText('已停止')
  await expect(history).toHaveText('已同意已请求停止已停止')
  await expect(tool).toContainText('草稿')
  await button('重新演示').click()
  await tool.getByRole('combobox').selectOption({ label: '失败' })
  await repeat('同意', '等待授权确认')
  await page.clock.runFor(6000)
  await expect(status).toHaveText('失败')
  await repeat('重试', '等待重试确认')
  await expect(history).toContainText('写入失败')
  await expect(status).toHaveText('等待授权')
  await tool.getByRole('combobox').selectOption({ label: '成功' })
  await repeat('同意', '等待授权确认')
  await page.clock.runFor(6000)
  await expect(status).toHaveText('成功')
  await tool.getByText('查看摘要.md').click()
  await expect(tool.getByText('周五发布前完成试用。', { exact: true })).toBeVisible()
} finally {
  await browser.close()
}
