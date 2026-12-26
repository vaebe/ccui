import { createApp } from 'vue'
import { it, expect } from 'vitest'
import checks from '../check-box'
import buttons, { CcButton, Button } from '../button'
import layout, { CcHeader } from '../layout'
import { CcMessage, message } from '../message'

it('keeps existing plugins, template aliases and imperative calls on the same objects', () => {
  const app = createApp({}).use(buttons).use(layout).use(checks)
  expect(app.component('CcCheckBoxGroup')).toBeDefined()
  expect(app.component('CcCheckBoxGroup')).toBe(app.component('CCheckBoxGroup'))
  expect(CcButton).toBe(Button)
  expect(app.component('CcButton')).toBe(Button)
  expect(app.component('CButton')).toBe(Button)
  expect(app.component('CcHeader')).toBe(app.component('CLayoutHeader'))
  expect(app.component('CcHeader')).toBe(CcHeader)
  expect(CcMessage).toBe(message)
})
