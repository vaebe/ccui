import assert from 'node:assert/strict'
import { chromium } from '@playwright/test'

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.goto(new URL('../../../examples/tokens/index.html', import.meta.url).href)
  const tokens = (names) =>
    page.locator('.ccui-theme').evaluate((element, keys) => {
      const style = getComputedStyle(element)
      return keys.map((key) =>
        style
          .getPropertyValue('--ccui-' + key)
          .trim()
          .toLowerCase(),
      )
    }, names)
  assert.deepEqual(await tokens(['bg']), ['#fcfcfc'])
  for (const [palette, mode, ...colors] of [
    ['graphite', 'light', '#fcfcfc', '#202124', '#212225', '#ffffff'],
    ['graphite', 'dark', '#18191b', '#eceef0', '#e7e8ea', '#212225'],
    ['clay', 'light', '#fcfaf6', '#312b27', '#954628', '#fffefa'],
    ['clay', 'dark', '#201e1c', '#f1ede6', '#e6a17c', '#292623'],
  ]) {
    await page.getByLabel('配色').selectOption(palette)
    await page.getByLabel('模式').selectOption(mode)
    assert.deepEqual(await tokens(['bg', 'text', 'primary', 'input']), colors)
    for (const value of await tokens([
      'text-secondary',
      'text-muted',
      'text-placeholder',
      'text-disabled',
      'on-primary',
      'surface',
      'overlay',
      'border',
      'border-subtle',
      'hover',
      'pressed',
      'selected',
      'disabled',
      'focus',
      'success',
      'warning',
      'error',
      'info',
      'ai-generating',
      'ai-approval',
      'ai-running',
      'ai-failed',
    ]))
      assert.match(value, /^#[a-f0-9]{6}$/)
  }
  assert.deepEqual(await tokens(['height', 'font', 'body-size', 'body-line-height']), ['36px', '14px', '16px', '1.7'])
  assert.deepEqual(
    await page
      .locator('output')
      .evaluateAll((items) => items.map((el) => [el.offsetHeight, getComputedStyle(el).fontSize])),
    [
      [24, '12px'],
      [28, '13px'],
      [36, '14px'],
      [40, '15px'],
      [48, '16px'],
    ],
  )
  assert.deepEqual(
    await tokens(['radius-tag', 'radius-small', 'radius-control', 'radius-overlay', 'radius-dialog', 'radius-sender']),
    ['4px', '6px', '8px', '12px', '16px', '20px'],
  )
} finally {
  await browser.close()
}
