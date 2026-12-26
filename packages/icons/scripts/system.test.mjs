import assert from 'node:assert/strict'
import { test } from 'node:test'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as icons from '@vaebe/ccui-icons'
import { plan } from './plan.mjs'

test('all 60 editing, media and system icons render from standalone and package exports', async () => {
  assert.equal(new Set(plan['system']).size, 60)
  for (const slug of plan['system']) {
    const [Icon] = Object.values(await import('@vaebe/ccui-icons/icons/' + slug))
    assert.equal(Icon, icons[Icon.displayName], slug)
    assert.match(await renderToString(h(Icon)), /stroke="currentColor"/, slug)
  }
})
