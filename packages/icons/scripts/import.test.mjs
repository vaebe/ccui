import { test } from 'node:test'
import assert from 'node:assert/strict'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { ArrowUp } from '@vaebe/ccui-icons/icons/arrow-up'
import { ArrowUp as RootArrowUp, CaretRightOutlined } from '@vaebe/ccui-icons'

test('standalone and root imports render the same adjustable button icon', async () => {
  assert.equal(ArrowUp, RootArrowUp)
  const button = await renderToString(h('button', { 'aria-label': '发送' }, [h(ArrowUp)]))
  assert.match(button, /aria-label="发送"/)
  assert.match(button, /aria-hidden="true"/)
  assert.match(button, /viewBox="0 0 24 24"/)
  assert.match(button, /stroke="currentColor"/)
  assert.match(button, /stroke-width="1.8"/)
  assert.match(await renderToString(h(ArrowUp, { strokeWidth: 2.25 })), /stroke-width="2.25"/)
  const old = await renderToString(h(CaretRightOutlined))
  assert.match(old, /viewBox="0 0 1024 1024"/)
  assert.match(old, /fill="currentColor"/)
  assert.doesNotMatch(old, /stroke-width/)
})
