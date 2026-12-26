import { createApp } from 'vue'
import { it, expect } from 'vitest'
import checks from '../check-box'
import buttons, { Button } from '../button'
import layout, { Header } from '../layout'
import messages, { Message } from '../message'

it('registers only C-prefixed names while keeping global commands available', () => {
  const app = createApp({}).use(buttons).use(layout).use(checks).use(messages)
  expect(app.component('CCheckBoxGroup')).toBeDefined()
  expect(app.component('CButton')).toBe(Button)
  expect(app.component('CLayoutHeader')).toBe(Header)
  expect(app.component('CheckBoxGroup')).toBeUndefined()
  expect(app.component('Button')).toBeUndefined()
  expect(app.component('CHeader')).toBeUndefined()
  expect(app.config.globalProperties.$message).toBe(Message)
})
