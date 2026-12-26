import { expect, test } from '../support/test'
test('[CcTaskPlan] updates steps in order', async ({ page }) => {
  await page.goto('/?ai=task-plan')
  await expect(page.getByRole('listitem')).toHaveText(['读取记录', '撰写摘要'])
  await page.getByText('调整计划').click()
  await expect(page.getByRole('listitem')).toHaveText(['提取标题', '保存摘要'])
})
test('[CcTaskPlan] keeps the plan separate from progress', async ({ page }) => {
  await page.goto('/?ai=task-plan')
  await expect(page.getByRole('region', { name: '任务计划 · A' })).toContainText('读取记录')
  await expect(page.getByRole('progressbar')).toHaveCount(0)
})
