import { expect, test } from '../support/test'
test('[CcWelcome] shows the supplied heading and description', async ({ page }) => {
  await page.goto('/?ai=welcome')
  await expect(page.getByRole('heading')).toHaveText('欢迎')
  await expect(page.getByText('开始第一次对话')).toBeVisible()
})
test('[CcWelcome] hosts an application entry point', async ({ page }) => {
  await page.goto('/?ai=welcome')
  await page.getByRole('button').press('Space')
  await expect(page.getByText('会话已开启')).toBeVisible()
})
