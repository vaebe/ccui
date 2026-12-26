import { expect, test } from '../support/test'
test('[CcMarkdown] custom renderer remains active after closing the fence', async ({ page }) => {
  await page.goto('/?ai=markdown')
  await expect(page.locator('mark')).toHaveText('text-hello')
  await page.getByText('追加').click()
  await expect(page.locator('mark')).toHaveText('text-hello')
  await expect(page.locator('td').first()).toHaveText('A')
})
test('[CcMarkdown] keeps wide tables in a local scroll area', async ({ page }) => {
  await page.goto('/?ai=markdown')
  await page.getByText('追加').click()
  expect(
    await page
      .locator('.scroll')
      .evaluate((el) => el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX === 'auto'),
  ).toBe(true)
})
