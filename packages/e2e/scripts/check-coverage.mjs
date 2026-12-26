import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import manifest from '../../ccui/ui/shared/components.json' with { type: 'json' }
import { aiCompositions, coverageRequirements, coverageSuites } from '../coverage-manifest.mjs'

const e2eRoot = fileURLToPath(new URL('..', import.meta.url))
const baseRoot = fileURLToPath(new URL('../../ccui/ui', import.meta.url))
const entries = new Map(
  Object.entries(manifest.packages['@vaebe/ccui']).map(([name, entry]) => [
    entry.exportName ?? name.slice(manifest.prefix.length),
    { ...entry, registration: name },
  ]),
)
const publicComponents = new Set()
const errors = []
if (!(coverageRequirements.minimumTotalTests >= 280 && coverageRequirements.defaultMinimumScenarios >= 2)) {
  errors.push('Global minimums must retain 280 tests and two scenarios per component')
}
function recordExport(name, ai) {
  if (ai && (!manifest.packages['@vaebe/ccui-ai'][name] || publicComponents.has(name)))
    errors.push(name + ': missing or duplicate AI registration')
  publicComponents.add(name)
}

for (const uiRoot of [baseRoot, fileURLToPath(new URL('../../ai/ui', import.meta.url))]) {
  for (const entry of readdirSync(uiRoot, { withFileTypes: true })) {
    const indexFile = `${uiRoot}/${entry.name}/index.ts`
    if (!entry.isDirectory() || entry.name === 'locale' || !existsSync(indexFile)) continue
    let source = readFileSync(indexFile, 'utf8')
    // AI barrel 常用 export *，只跟随本组件的本地源码，不把清单中的计划项当成导出。
    for (const [, path] of source.matchAll(/export\s+\*\s+from\s+['"](\.\/src\/[\w-]+)['"]/g)) {
      const module = ['tsx', 'ts'].map((ext) => `${uiRoot}/${entry.name}/${path}.${ext}`).find(existsSync)
      if (!module) errors.push(`${indexFile}: missing ${path}`)
      else source += '\n' + readFileSync(module, 'utf8')
    }
    for (const match of source.matchAll(/export\s*\{([^}]+)\}/g)) {
      for (const rawExport of match[1].split(',')) {
        const name = rawExport
          .trim()
          .split(/\s+as\s+/)
          .at(-1)
        if (/^[A-Z][A-Za-z0-9]*$/.test(name) && !/^[A-Z0-9_]+$/.test(name)) {
          recordExport(name, uiRoot !== baseRoot)
        }
      }
    }
    for (const match of source.matchAll(/export\s+const\s+([A-Z][A-Za-z0-9]*)\b/g)) {
      const name = match[1]
      if (!/^[A-Z0-9_]+$/.test(name)) recordExport(name, uiRoot !== baseRoot)
    }
  }
}
const assigned = new Map()
for (const [name, entry] of entries) {
  if (!entry.globalOnly && !publicComponents.has(name)) errors.push(`${name}: missing public export`)
}

// 与迁移前的独立基线比较，防止改名时显式门槛悄悄回退到默认值。
const baseline = readFileSync(new URL('../baseline/entries.tsv', import.meta.url), 'utf8')
for (const line of baseline.trim().split(/\r?\n/).slice(1)) {
  const [name, registration, , minimum] = line.split('\t')
  const entry = entries.get(name)
  if (!entry || (!entry.imperative && entry.registration !== registration)) errors.push(name + ': changed registration')
  if (!publicComponents.has(name)) errors.push(`${name}: missing baseline component`)
  if (Number(minimum) > 2 && !(coverageRequirements.minimumScenarios[name] >= Number(minimum))) {
    errors.push(`${name}: must retain minimum of ${minimum} scenarios`)
  }
}

for (const [suiteName, suite] of Object.entries(coverageSuites)) {
  for (const relativePath of [suite.spec, suite.fixture].filter(Boolean)) {
    if (!existsSync(`${e2eRoot}/${relativePath}`)) {
      errors.push(`${suiteName}: missing ${relativePath}`)
    }
  }
  if (!suite.covers.length) errors.push(`${suiteName}: covers must not be empty`)
  for (const component of suite.covers) {
    if (assigned.has(component)) {
      errors.push(`${component}: assigned to both ${assigned.get(component)} and ${suiteName}`)
    }
    assigned.set(component, suiteName)
  }
}

const compareNames = (left, right) => left.localeCompare(right)
const missing = [...publicComponents].filter((component) => !assigned.has(component)).sort(compareNames)
const unknown = [...assigned.keys()].filter((component) => !publicComponents.has(component)).sort(compareNames)
if (missing.length) errors.push(`public components without E2E coverage: ${missing.join(', ')}`)
if (unknown.length) errors.push(`unknown manifest components: ${unknown.join(', ')}`)

function collectSpecFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = `${directory}/${entry.name}`
    if (entry.isDirectory()) return collectSpecFiles(path)
    return entry.name.endsWith('.spec.ts') ? [path] : []
  })
}

const scenarioCounts = new Map()
const scenarioTitles = new Set()
let totalTests = 0
const fixtureBySpec = {
  'theme.spec.ts': 'src/fixtures/ThemeFixtures.vue',
  'components.spec.ts': 'src/App.vue',
  'display.spec.ts': 'src/fixtures/DisplayFixtures.vue',
  'inputs.spec.ts': 'src/fixtures/InputFixtures.vue',
  'navigation-data.spec.ts': 'src/fixtures/NavigationDataFixtures.vue',
  'overlays.spec.ts': 'src/fixtures/OverlayFixtures.vue',
}
for (const specFile of collectSpecFiles(`${e2eRoot}/tests`)) {
  const specSource = readFileSync(specFile, 'utf8')
  const specName = specFile.split('/').at(-1)
  const fixtureFile = specFile.includes('/tests/ai/')
    ? coverageSuites['ai/' + specName.replace('.spec.ts', '')]?.fixture
    : fixtureBySpec[specName]
  if (!fixtureFile) errors.push(specFile + ': missing fixture mapping')
  const fixtureSource = fixtureFile ? readFileSync(`${e2eRoot}/${fixtureFile}`, 'utf8') : ''
  const mountedComponents = new Set()
  for (const match of fixtureSource.matchAll(
    /import\s*\{([^}]+)\}\s*from\s*['"](?:@ccui\/|@vaebe\/ccui(?:-ai)?['"])/g,
  )) {
    for (const rawImport of match[1].split(',')) {
      const name = rawImport
        .trim()
        .split(/\s+as\s+/)
        .at(0)
      const localName = rawImport
        .trim()
        .split(/\s+as\s+/)
        .at(-1)
      const kebab = localName.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase()
      const tag = new RegExp('<(?:' + localName + '|' + kebab + ')(?=[\\s/>])')
      const command = entries.get(name)?.imperative && new RegExp('\\b' + localName + '[.(]').test(fixtureSource)
      const render = new RegExp('\\bh\\(\\s*' + localName + '\\s*[,)]')
      if (command || render.test(fixtureSource) || tag.test(fixtureSource.replace(/<!--[\s\S]*?-->/g, '')))
        mountedComponents.add(name)
    }
  }
  for (const [parent, children] of Object.entries(aiCompositions)) {
    if (!mountedComponents.has(parent)) continue
    const dir = manifest.packages['@vaebe/ccui-ai'][parent]?.dir
    if (!dir) continue
    const source = readFileSync(new URL(`../../ai/ui/${dir}/src/${dir}.tsx`, import.meta.url), 'utf8')
    for (const child of children) {
      if (new RegExp('<' + child + '(?=[\\s/>])').test(source)) mountedComponents.add(child)
    }
  }
  if (/\btest(?:\.describe)?\.(?:only|skip|fixme|fail)\s*\(/.test(specSource)) {
    errors.push(`${specFile}: committed focused, skipped, fixme, or expected-failure tests are not allowed`)
  }
  if (!/from\s+['"][^'"]*support\/test['"]/.test(specSource)) {
    errors.push(`${specFile}: must import test/expect from support/test to enforce browser error checks`)
  }
  if (/waitForTimeout\s*\(/.test(specSource)) {
    errors.push(`${specFile}: waitForTimeout is not allowed; wait for an observable condition instead`)
  }
  for (const match of specSource.matchAll(/\btest\(\s*(['"`])(\[([^\]]+)](?:\\.|[^\n])*?)\1\s*,/g)) {
    totalTests++
    const title = match[2]
    if (scenarioTitles.has(title)) errors.push(`${specFile}: duplicate test title ${title}`)
    scenarioTitles.add(title)
    const taggedComponents = match[3].split(',').map((name) => name.trim())
    if (new Set(taggedComponents).size !== taggedComponents.length) {
      errors.push(`${specFile}: duplicate component tag in ${title}`)
    }
    for (const component of taggedComponents) {
      if (!publicComponents.has(component)) {
        errors.push(`${specFile}: unknown component scenario tag ${component}`)
        continue
      }
      if (fixtureFile && !mountedComponents.has(component)) {
        errors.push(`${specFile}: ${component} is tagged but not mounted by ${fixtureFile}`)
      }
      scenarioCounts.set(component, (scenarioCounts.get(component) ?? 0) + 1)
    }
  }
}

for (const component of publicComponents) {
  const componentName = String(component)
  const minimum = Number(
    coverageRequirements.minimumScenarios[componentName] ?? coverageRequirements.defaultMinimumScenarios,
  )
  const actual = scenarioCounts.get(componentName) ?? 0
  if (actual < minimum) errors.push(`${componentName}: requires ${minimum} scenarios, found ${actual}`)
}
if (totalTests < coverageRequirements.minimumTotalTests) {
  errors.push(`requires at least ${coverageRequirements.minimumTotalTests} tagged tests, found ${totalTests}`)
}

const playwright = spawnSync(`${e2eRoot}/node_modules/.bin/playwright`, ['test', '--list'], {
  cwd: e2eRoot,
  encoding: 'utf8',
})
const listOutput = `${playwright.stdout ?? ''}\n${playwright.stderr ?? ''}`
const registeredMatch = listOutput.match(/Total:\s+(\d+)\s+tests?/)
const registeredTests = registeredMatch ? Number(registeredMatch[1]) : 0
if (playwright.status !== 0 || !registeredMatch) {
  errors.push(`unable to list registered Playwright tests: ${listOutput.trim()}`)
} else if (registeredTests < coverageRequirements.minimumTotalTests) {
  errors.push(`Playwright registers ${registeredTests} tests, requires ${coverageRequirements.minimumTotalTests}`)
}

for (const title of scenarioTitles) {
  const parts = title.split(/\$\{[^}]+\}/g)
  if (!listOutput.split('\n').some((line) => parts.every((part) => line.includes(part))))
    errors.push('Playwright did not register ' + title)
}
// 用 Playwright 展开后的完整标题逐条对照，快捷命令的每个变体都必须存在。
const registered = new Map()
for (const line of listOutput.split('\n')) {
  const match = line.match(/ › \[([^\]]+)\] (.+)$/)
  if (!match) continue
  const tags = match[1].split(',').map((name) => name.trim())
  const group = registered.get(match[2]) ?? []
  group.push(tags)
  registered.set(match[2], group)
}
const scenarios = readFileSync(new URL('../baseline/scenarios.tsv', import.meta.url), 'utf8')
for (const row of scenarios.trim().split(/\r?\n/).slice(1)) {
  const [location, title] = row.split('\t')
  const [, tags, description] = title.match(/^\[([^\]]+)\] (.+)$/)
  const expected = tags.split(',').map((name) => name.trim())
  if (!registered.get(description)?.some((names) => expected.every((name) => names.includes(name)))) {
    errors.push(`${location}: missing baseline scenario ${title}`)
  }
}
if (process.argv.includes('--report')) {
  console.log('入口\t旧源码\t新源码\t旧最低\t新最低\t旧登记\t新登记')
  const counts = [...registered.values()].flat()
  const previous = new Map(
    baseline
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((row) => {
        const [name, , source, min, total] = row.split('\t')
        return [name, { source, min, total }]
      }),
  )
  for (const name of [...publicComponents].sort(compareNames)) {
    const old = previous.get(name)
    const min = coverageRequirements.minimumScenarios[name] ?? coverageRequirements.defaultMinimumScenarios
    console.log(
      [
        name,
        old?.source ?? '-',
        scenarioCounts.get(name),
        old?.min ?? '-',
        min,
        old?.total ?? '-',
        counts.filter((tags) => tags.includes(name)).length,
      ].join('\t'),
    )
  }
}
if (errors.length) {
  console.error(`E2E coverage check failed:\n- ${errors.join('\n- ')}`)
  process.exitCode = 1
} else {
  console.log(
    `E2E coverage covers all ${publicComponents.size} public UI exports with ${totalTests} tagged scenarios and ${registeredTests} registered browser tests.`,
  )
}
