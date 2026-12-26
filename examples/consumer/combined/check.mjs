export async function check(page, expect) {
  const button = page.getByRole('button', { name: 'Switch' })
  const sender = page.locator('.ccui-sender')
  await expect(button).toHaveCSS('height', '36px')
  await expect(sender).toHaveCSS('display', 'grid')
  await expect(page.getByRole('textbox', { name: '输入消息' })).toBeVisible()
  await expect(button).toHaveCSS('background-color', 'rgb(85, 68, 51)')
  await button.click()
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel' }).click()
  await expect(button).toHaveCSS('background-color', 'rgb(24, 85, 56)')
  for (const element of [button, sender]) {
    await expect(element.locator('xpath=ancestor::*[@data-palette][1]')).toHaveAttribute('data-mode', 'dark')
    await expect(element.locator('xpath=ancestor::*[@data-palette][1]')).toHaveAttribute('data-palette', 'clay')
    await expect(element.locator('xpath=ancestor::*[@data-palette][1]')).toHaveAttribute('lang', 'en-US')
  }
  await page.getByRole('textbox', { name: 'Message' }).fill('Hello')
  const send = page.getByRole('button', { name: 'Send', exact: true })
  await expect(send).toHaveCSS('background-color', 'rgb(24, 85, 56)')
  await send.click()
  await expect(page.locator('output')).toHaveText('Hello')
}
