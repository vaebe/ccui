// 对构建后的公开入口做消费检查，避免源码测试掩盖导出或打包遗漏。
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import manifest from '../../ccui/ui/shared/components.json' with { type: 'json' }
import * as ui from '../../ccui/build/vue-ccui.es.js'
import pkg from '../../ccui/build/package.json' with { type: 'json' }

const require = createRequire(new URL('../../ccui/package.json', import.meta.url))
const app = require('vue').createApp({}).use(ui.default)
for (const [name, entry] of Object.entries(manifest.packages['@vaebe/ccui'])) {
  if (!entry.imperative) {
    assert.ok(app.component(name), name)
    if (entry.legacy) assert.equal(app.component(name), app.component(entry.legacy), name)
  }
  if (entry.globalOnly) continue
  const sub = await import(`../../ccui/build/${entry.dir}/index.es.js`)
  for (const lib of [ui, sub]) {
    assert.ok(lib[name], name)
    if (entry.legacy) assert.equal(lib[name], lib[name.slice(manifest.prefix.length)], name)
  }
  if (entry.hasStyle === false || entry.imperative) continue
  const dir = entry.styleDir ?? entry.dir
  const path = `./ui/${dir}/src/${dir}.scss`
  assert.equal(pkg.exports[path], path)
  assert.ok(existsSync(new URL(`../../ccui/build/${path}`, import.meta.url)), path)
}
for (const path of ['locale/index.d.ts', 'shared/hooks/use-semantic.d.ts']) {
  assert.ok(existsSync(new URL(`../../ccui/build/${path}`, import.meta.url)), path)
}
