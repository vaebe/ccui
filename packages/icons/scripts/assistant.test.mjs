import assert from 'node:assert/strict'
import { test } from 'node:test'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as icons from '@vaebe/ccui-icons'
import { plan } from './plan.mjs'

test('all 70 assistant and attachment icons render from standalone and package exports', async () => {
  assert.equal(new Set(plan['assistant']).size, 70)
  for (const slug of plan['assistant']) {
    const [Icon] = Object.values(await import('@vaebe/ccui-icons/icons/' + slug))
    assert.equal(Icon, icons[Icon.displayName], slug)
    assert.match(await renderToString(h(Icon)), /stroke="currentColor"/, slug)
  }
})
