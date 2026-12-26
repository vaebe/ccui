import assert from 'node:assert/strict'
import { test } from 'node:test'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as icons from '@vaebe/ccui-icons'
import { plan } from './plan.mjs'

test('selection icons keep the button name and inherit its color in both states', async () => {
  for (const [slug, label] of [
    ['star', '收藏'],
    ['thumbs-up', '点赞'],
    ['bookmark', '书签'],
  ]) {
    for (const selected of [false, true]) {
      const entry = slug + (selected ? '-filled' : '')
      const [Icon] = Object.values(await import('@vaebe/ccui-icons/icons/' + entry))
      const button = h('button', { 'aria-label': label, 'aria-pressed': selected }, [h(Icon)])
      const html = await renderToString(button)
      assert.ok(html.includes('aria-label="' + label + '"'))
      assert.match(html, /aria-hidden="true"/)
      assert.match(html, selected ? /fill="currentColor"/ : /stroke="currentColor"/)
    }
  }
})

test('all 70 action and navigation icons have standalone and package exports', async () => {
  assert.equal(new Set(plan['actions']).size, 70)
  for (const slug of plan['actions']) {
    const [Icon] = Object.values(await import('@vaebe/ccui-icons/icons/' + slug))
    assert.equal(Icon, icons[Icon.displayName], slug)
    assert.match(await renderToString(h(Icon)), /stroke="currentColor"/, slug)
  }
})
