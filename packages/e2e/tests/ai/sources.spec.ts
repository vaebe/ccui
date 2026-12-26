import { expect, test } from '../support/test'
test('[CcSources] shows the ordered source details', async ({ page }) => {
  await page.goto('/?ai=sources')
  await expect(page.getByRole('list', { name: '参考来源' }).getByRole('listitem')).toHaveText([
    /\[1\].*发布计划.*example.org/,
    /\[2\].*会议记录.*周五发布/,
  ])
})
test('[CcSources] moves selection to a different record', async ({ page }) => {
  await page.goto('/?ai=sources')
  const list = page.getByRole('list')
  await list.getByRole('button', { name: /会议记录/ }).click()
  await expect(page.getByRole('status')).toHaveText('会议记录')
  await list.getByRole('button', { name: /发布计划/ }).press('Space')
  await expect(page.getByRole('status')).toHaveText('发布计划')
})
