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

test('[CcMarkdown] streamed code, table, math and diagram match one-shot rendering on a narrow screen', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.setViewportSize({ width: 375, height: 720 })
  await page.goto('/?ai=markdown&stream')
  const stream = page.getByTestId('stream')
  const complete = page.getByTestId('complete')
  await expect(stream.locator('code')).toContainText('const text')
  const checkWidth = async () =>
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),
    ).toBe(true)
  await checkWidth()
  for (let step = 0; step < 4; step++) {
    await page.getByText('追加').click()
    await checkWidth()
  }
  for (const message of [stream, complete]) {
    await expect(message.locator('math')).toBeVisible({ timeout: 12000 })
    await expect(message.locator('img')).toBeVisible({ timeout: 12000 })
    await expect(message.locator('code span').first()).toHaveText('const')
    await expect(message.locator('td').last()).toHaveText('y'.repeat(180))
  }
  await checkWidth()
  for (const area of [stream.locator('pre'), stream.locator('table').locator('..')]) {
    expect(
      await area.evaluate((el) => el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX === 'auto'),
    ).toBe(true)
  }
  expect(await stream.innerText()).toEqual(await complete.innerText())
  const pictures = await page.locator('img').evaluateAll(async (nodes) =>
    Promise.all(
      nodes.map(async (node) => {
        const img = node as HTMLImageElement
        await img.decode()
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        canvas.getContext('2d')!.drawImage(img, 0, 0)
        return canvas.toDataURL()
      }),
    ),
  )
  expect(pictures[0]).toEqual(pictures[1])
  await stream.getByRole('button', { name: '复制' }).click()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe('  const text = "' + 'x'.repeat(240) + '"\n\t// end\n')
})
