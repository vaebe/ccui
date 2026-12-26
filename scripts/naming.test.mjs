import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('generated entry imports local names and declares Vue template types', () => {
  execFileSync(process.execPath, ['index.js', 'create', '-t', 'ccui'], {
    cwd: new URL('../packages/cli/', import.meta.url),
  })
  const entry = readFileSync(new URL('../packages/ccui/ui/vue-ccui.ts', import.meta.url), 'utf8')
  assert.match(entry, /import AffixInstall, \{ Affix \} from '.\/affix'/)
  assert.match(entry, /CAffix: typeof Affix/)
  assert.match(entry, /CLayoutHeader: typeof Header/)
  assert.doesNotMatch(entry, /CMessage: typeof/)
})

test('new component scaffolds keep local names and prefix public registration', async () => {
  const { createComponentTemplate, createIndexTemplate, createTestsTemplate, createDocumentTemplate } =
    await import('../packages/cli/templates/component.js')
  const options = { componentName: 'demo-widget', hasComponent: true, title: '示例' }
  assert.match(createComponentTemplate(options), /name: 'CDemoWidget'/)
  assert.match(createIndexTemplate(options), /export \{ DemoWidget \}/)
  assert.match(createTestsTemplate(options), /shallowMount\(DemoWidget/)
  assert.match(createDocumentTemplate(options), /<c-demo-widget/)
})
