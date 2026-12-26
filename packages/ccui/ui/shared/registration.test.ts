import { createApp } from 'vue'
import { it, expect } from 'vitest'
import checks from '../check-box'
import buttons, { CcButton } from '../button'
import layout, { CcHeader } from '../layout'
import messages, { CcMessage } from '../message'

it('registers only Cc names while keeping global commands available', () => {
  const app = createApp({}).use(buttons).use(layout).use(checks).use(messages)
  expect(app.component('CcCheckBoxGroup')).toBeDefined()
  expect(app.component('CcButton')).toBe(CcButton)
  expect(app.component('CcHeader')).toBe(CcHeader)
  expect(app.component('CCheckBoxGroup')).toBeUndefined()
  expect(app.component('CButton')).toBeUndefined()
  expect(app.component('CLayoutHeader')).toBeUndefined()
  expect(app.config.globalProperties.$message).toBe(CcMessage)
})
