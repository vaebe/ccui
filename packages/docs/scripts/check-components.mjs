import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { compileScript, compileTemplate, parse } from 'vue/compiler-sfc'

const root = new URL('../components/', import.meta.url)
const headers = {
  Props: '属性名 说明 类型 默认值',
  Events: '事件名 说明 回调参数',
  Slots: '插槽名 说明 作用域参数',
  Methods: '方法名 说明 类型',
}

let pages = 0
let examples = 0
for (const dir of readdirSync(root, { withFileTypes: true })) {
  if (!dir.isDirectory() || ['theme', 'util'].includes(dir.name)) continue
  const folder = new URL(dir.name + '/', root)
  if (!readdirSync(folder).includes('index.md')) continue
  const file = dir.name + '/index.md'
  const source = readFileSync(new URL('index.md', folder), 'utf8')
  const headings = [...source.matchAll(/^## (.+)$/gm)].map((match) => match[1])
  assert.equal(headings[0], '基本使用', file)
  assert.equal(headings.at(-1), 'API', file)
  assert.equal(new Set(headings).size, headings.length, file + ' 有重复标题')
  const api = source.split('\n## API\n')[1]
  assert.match(api, /^### /m, file)
  for (const section of api.split(/^### /m).slice(1)) {
    const [title, ...lines] = section.split('\n')
    const expected = headers[title.split(' ').at(-1)]
    if (!expected) continue
    const rows = lines.filter((line) => line.startsWith('|'))
    assert.ok(rows.length >= 3, file + ' 缺少 ' + title + ' 数据')
    assert.equal(
      rows[0]
        .split('|')
        .map((cell) => cell.trim())
        .filter(Boolean)
        .join(' '),
      expected,
      file + ' ' + title,
    )
  }
  pages++
  for (const [, code] of source.matchAll(/^```vue\n([\s\S]*?)^```/gm)) {
    examples++
    const filename = file + '#' + examples + '.vue'
    assert.doesNotMatch(code, /<button\b/i, filename + ' 请使用 c-button')
    const { descriptor, errors } = parse(code, { filename })
    assert.deepEqual(errors, [], filename)
    const id = dir.name
    const bindingMetadata = descriptor.scriptSetup ? compileScript(descriptor, { id }).bindings : {}
    const template = compileTemplate({
      filename,
      id,
      source: descriptor.template.content,
      compilerOptions: { bindingMetadata, expressionPlugins: ['typescript'] },
    })
    assert.deepEqual(template.errors, [], filename)
  }
}
console.log(`已检查 ${pages} 个组件页面和 ${examples} 段 Vue 示例`)
