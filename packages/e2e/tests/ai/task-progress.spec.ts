import { expect, test } from '../support/test'
test('[CcTaskProgress] waits for confirmation before stopping', async ({ page }) => {
  await page.goto('/?ai=task-progress')
  const a = page.getByRole('region', { name: '任务进度 · A' })
  await a.getByRole('button').press('Enter')
  await expect(a.getByRole('status')).toContainText('正在停止')
  await expect(a.getByRole('button')).toBeDisabled()
  await expect(page.getByText('A stop')).toHaveCount(1)
  await page.getByText('确认 A 已停止').click()
  await expect(a.getByRole('status')).toContainText('已停止')
  await expect(a).toContainText('已读取第一页')
})
test('[CcTaskProgress] keeps parallel progress independent', async ({ page }) => {
  await page.goto('/?ai=task-progress')
  await page.getByRole('button', { name: '停止', exact: true }).first().click()
  await page.getByText('完成 B').click()
  await expect(page.getByRole('region', { name: '任务进度 · B' })).toContainText('已完成 100%')
  await expect(page.getByRole('region', { name: '任务进度 · A' })).toContainText('正在停止 30%')
})
