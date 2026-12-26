import { expect, test } from '../support/test'
test('[CcToolResult] keeps the failed attempt and requests a single retry without deciding authorization', async ({
  page,
}) => {
  await page.goto('/?ai=tool-result')
  const retry = page.getByRole('button', { name: '重试' })
  await retry.click()
  await retry.dispatchEvent('click')
  await expect(page.locator('output')).toHaveText('first:保存:摘要.md')
  await expect(page.getByText('磁盘已满')).toBeVisible()
  await expect(page.getByText('执行失败')).toBeVisible()
  await expect(page.getByRole('button', { name: '同意' })).toHaveCount(0)
})
test('[CcToolResult] opens only a successful target and keeps stopped output', async ({ page }) => {
  await page.goto('/?ai=tool-result')
  const stopped = page.getByRole('region', { name: '保存 草稿.md' })
  await expect(stopped).toContainText('已停止')
  await expect(stopped).toContainText('保留草稿')
  await expect(stopped.getByRole('button')).toHaveCount(0)
  await expect(page.getByText('执行成功')).toBeVisible()
  await page.getByRole('button', { name: '查看文件' }).click()
  await expect(page.locator('output')).toHaveText('second:保存:新摘要.md')
})
