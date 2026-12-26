import { expect, test } from '../support/test'

test('[CcApproval] locks both choices until the application responds', async ({ page }) => {
  await page.goto('/?ai=approval')
  const reject = page.getByRole('button', { name: '拒绝' })
  await reject.press('Enter')
  await expect(page.getByText('等待确认')).toBeVisible()
  await expect(reject).toBeDisabled()
  const approve = page.getByRole('button', { name: '同意' })
  await expect(approve).toBeDisabled()
  await approve.dispatchEvent('click')
  await expect(page.locator('output')).toHaveText('meeting:保存:摘要.md:reject')
})

test('[CcApproval] keeps localized decisions equal and on one row at narrow widths', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 540 })
  await page.goto('/?ai=approval')
  const buttons = page.getByRole('group', { name: '保存 摘要.md' }).getByRole('button')
  for (const pair of [
    ['拒绝', '同意'],
    ['Deny', 'Approve'],
    ['拒否', '承認'],
    ['거절', '승인'],
  ]) {
    if (pair[0] !== '拒绝') await page.getByText('Switch').click()
    await expect(buttons).toHaveText(pair)
    const [a, b] = await buttons.evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().toJSON()))
    expect([b.y, b.height, b.width, b.x - a.right]).toEqual([a.y, a.height, a.width, 8])
    expect(a.height).toBeGreaterThanOrEqual(36)
    expect(b.right).toBeLessThanOrEqual(320)
  }
})
