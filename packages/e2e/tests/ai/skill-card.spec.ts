import { expect, test } from '../support/test'

test('[CcSkillCard] empty and unavailable items cannot be selected', async ({ page }) => {
  await page.goto('/?ai=skill-card')
  await expect(page.getByRole('button', { name: /技能.*暂无内容/ })).toBeDisabled()
  await page.getByText('Disable').click()
  await expect(page.getByRole('button', { name: /技能.*不可用.*旧版/ })).toBeDisabled()
  await page.getByText('Load').click()
  const card = page.getByRole('button', { name: /技能.*检索/ })
  await card.press('Enter')
  await expect(page.getByRole('status')).toHaveText('0')
  await expect(card).toHaveAttribute('aria-pressed', 'true')
})

test('[CcSkillCard] locale and theme updates preserve app content', async ({ page }) => {
  await page.goto('/?ai=skill-card')
  await page.getByText('Load').click()
  await page.getByText('Switch').click()
  await expect(page.getByRole('button', { name: /Skill.*查阅项目资料/ })).toHaveCSS('color', 'rgb(171, 205, 239)')
})
