import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { createApp } from 'vue'
import * as ui from '../../ccui/build/vue-ccui.es.js'
import { coverageRequirements, coverageSuites } from '../coverage-manifest.mjs'

const [input, out] = process.argv.slice(2)
const report = JSON.parse(readFileSync(input, 'utf8'))
const rows = report.suites.flatMap((suite) =>
  suite.specs.map((spec) => {
    const [test] = spec.tests
    return [spec.file + ':' + spec.line, spec.title, test.results.at(-1)?.status ?? 'unrun']
  }),
)
assert.equal(rows.length, 432)
const entries = Object.values(coverageSuites)
  .flatMap((s) => s.covers)
  .sort()
assert.equal(new Set(entries).size, 103)
const app = createApp({}).use(ui.default)
const summary = entries.map((name) => {
  const matches = rows.filter(([, title]) =>
    title
      .match(/^\[([^\]]+)\]/)[1]
      .split(',')
      .map((s) => s.trim())
      .includes(name),
  )
  const source = new Set(matches.map(([location]) => location)).size
  const min = coverageRequirements.minimumScenarios[name] ?? coverageRequirements.defaultMinimumScenarios
  const registration = ui[name].name
  if (registration) assert.equal(app.component(registration), ui[name])
  else assert.equal(app.config.globalProperties['$' + name.toLowerCase()], ui[name])
  return [
    name,
    registration || '$' + name.toLowerCase(),
    source,
    min,
    matches.length,
    matches.filter(([, , s]) => s === 'passed').length,
  ]
})
function save(name, header, data) {
  writeFileSync(out + '/' + name + '.tsv', [header, ...data].map((row) => row.join('\t')).join('\n') + '\n')
}
save('entries', ['export', 'global', 'source', 'min', 'registered', 'passed'], summary)
save('scenarios', ['location', 'title', 'result'], rows)
