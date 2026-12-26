import { test, expect } from './support/test'

test('[CcConfigProvider] switches a local theme and its portal without changing outer controls', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/theme.html')
  await expect(page.getByRole('button', { name: 'Default' })).toHaveCSS('background-color', 'rgb(33, 34, 37)')
  await expect(page.getByRole('button', { name: 'Outer' })).toHaveCSS('background-color', 'rgb(231, 232, 234)')
  const inner = page.getByRole('button', { name: 'Inner' })
  const portal = page.locator('body > aside')
  await expect(inner).toHaveCSS('background-color', 'rgb(149, 70, 40)')
  await expect(portal).toHaveCSS('--ccui-primary', '#954628')
  await page.getByRole('button', { name: 'System' }).click()
  await expect(inner).toHaveCSS('background-color', 'rgb(230, 161, 124)')
  await expect(portal).toHaveCSS('--ccui-primary', '#e6a17c')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(portal).toHaveCSS('--ccui-primary', '#954628')
  await expect(page.getByRole('button', { name: 'Outer' })).toHaveCSS('background-color', 'rgb(231, 232, 234)')
  await page.getByRole('button', { name: 'Reverse' }).click()
  await expect(page.getByRole('button', { name: 'Outer' })).toHaveCSS('background-color', 'rgb(33, 34, 37)')
  await expect(inner).toHaveCSS('background-color', 'rgb(230, 161, 124)')
  await expect(portal).toHaveCSS('--ccui-primary', '#e6a17c')
})

test('[CcButton] keeps keyboard behavior and user styles when unstyled beside a themed button', async ({ page }) => {
  await page.goto('/theme.html')
  const styled = page.getByRole('button', { name: 'Styled' })
  const custom = page.getByRole('button', { name: 'Custom' })
  await expect(custom).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expect(custom).toHaveCSS('border-width', '0px')
  await expect(custom).toHaveCSS('box-shadow', 'none')
  await expect(custom).toHaveCSS('transition-duration', '0s')
  await expect(custom).toHaveCSS('color', 'rgb(42, 87, 111)')
  await expect(custom.locator('.caption')).toHaveCSS('letter-spacing', '2px')
  await expect(styled).toHaveCSS('background-color', 'rgb(33, 34, 37)')
  await page.getByRole('button', { name: 'Reverse' }).focus()
  for (const button of [styled, custom]) {
    await page.keyboard.press('Tab')
    await expect(button).toBeFocused()
    await expect(button).toHaveCSS('outline-style', 'solid')
    await page.keyboard.press('Enter')
  }
  await expect(page.locator('output')).toHaveText('2')
  await page.getByRole('button', { name: 'Toggle disabled' }).click()
  for (const button of [styled, custom]) {
    await expect(button).toBeDisabled()
    await button.dispatchEvent('click')
  }
  await expect(page.locator('output')).toHaveText('2')
})

test('[CcButtonGroup] sizes flat and raised buttons together and keeps bare controls free of decoration', async ({
  page,
}) => {
  await page.goto('/theme.html')
  for (const [name, height, font] of [
    ['xs', 24, 12],
    ['sm', 28, 13],
    ['md', 36, 14],
    ['lg', 40, 15],
    ['xl', 48, 16],
  ] as const) {
    const group = page.getByRole('group', { name })
    for (const control of [group.getByRole('button').first(), group.locator('.face')]) {
      await expect(control).toHaveCSS('height', height + 'px')
      await expect(control).toHaveCSS('font-size', font + 'px')
    }
    await expect(group.getByRole('button').first()).toHaveCSS('border-top-left-radius', '3px')
  }
  const bare = page.locator('.minimal')
  await expect(bare.locator('.busy svg')).toHaveAttribute('fill', 'none')
  await expect(bare.locator('.busy')).toHaveCSS('animation-name', 'none')
  await expect(bare.locator('.bare')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expect(bare.getByRole('img')).toHaveCSS('animation-name', 'none')
  await expect(bare.locator('.symbol svg')).toHaveCSS('fill', 'none')
})
