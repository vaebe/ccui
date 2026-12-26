import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('generated entry imports public alias names and declares Vue template types', () => {
  execFileSync(process.execPath, ['index.js', 'create', '-t', 'ccui'], {
    cwd: new URL('../packages/cli/', import.meta.url),
  })
  const entry = readFileSync(new URL('../packages/ccui/ui/vue-ccui.ts', import.meta.url), 'utf8')
  assert.match(entry, /import ButtonInstall, \{ [^}]*\bCcButton\b[^}]*\} from '.\/button'/)
  assert.match(entry, /CcButton: typeof CcButton/)
  assert.doesNotMatch(entry, /CButton: typeof CcButton/)
  assert.doesNotMatch(entry, /CcMessage: typeof/)
})

test('new component scaffolds use the same name in script, tests and docs', async () => {
  const { createComponentTemplate, createIndexTemplate, createTestsTemplate, createDocumentTemplate } =
    await import('../packages/cli/templates/component.js')
  const options = { componentName: 'demo-widget', hasComponent: true, title: '示例' }
  assert.match(createComponentTemplate(options), /name: 'CcDemoWidget'/)
  assert.match(createIndexTemplate(options), /export \{ CcDemoWidget \}/)
  assert.match(createTestsTemplate(options), /shallowMount\(CcDemoWidget/)
  assert.match(createDocumentTemplate(options), /<cc-demo-widget/)
})
