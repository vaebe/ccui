import { expect, test } from '../support/test'
test('[CcCodeBlock] copies exact whitespace and text through keyboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/?ai=code-block')
  await page.getByRole('button', { name: '复制' }).press('Enter', { timeout: 5000 })
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe('  const x = "<b>"\n\t// ' + 'x'.repeat(150) + '\n')
  await expect(page.getByRole('status')).toHaveText('已复制')
})
test('[CcCodeBlock] highlights without executing markup and scrolls locally', async ({ page }) => {
  await page.goto('/?ai=code-block')
  await expect(page.locator('code span').first()).toHaveText('const')
  await expect(page.locator('code b')).toHaveCount(0)
  expect(
    await page
      .locator('pre')
      .evaluate((el) => el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX === 'auto'),
  ).toBe(true)
})
