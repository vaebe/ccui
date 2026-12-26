import { mkdirSync, readFileSync, readdirSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { collect } from './collect.mjs'
import { plan } from './plan.mjs'

const input = '../../docs-notes/design/icons'
const files = readdirSync(input, { recursive: true })
  .filter((file) => file.endsWith('.svg'))
  .sort((a, b) => a.localeCompare(b, 'en'))
const icons = collect(files.map((file) => [file, readFileSync(join(input, file), 'utf8')]))
const output = 'src/generated'
mkdirSync(output, { recursive: true })
const exportsList = []
const sources = new Set()
for (const { name, slug, path, filled } of icons) {
  const filename = slug + '.ts'
  sources.add(filename)
  writeFileSync(
    join(output, filename),
    `import { createIcon } from '../create-icon'

export const ${name} = createIcon({
  name: '${name}',
  viewBox: '0 0 24 24',
  path: '${path}',
  outlined: ${!filled},
})
`,
  )
  exportsList.push(`export { ${name} } from './${slug}'`)
}
for (const file of readdirSync(output)) {
  if (file.endsWith('.ts') && file !== 'index.ts' && !sources.has(file)) unlinkSync(join(output, file))
}
writeFileSync(join(output, 'index.ts'), exportsList.join('\n') + '\n')
for (const [batch, names] of Object.entries(plan)) {
  const actual = icons.filter((icon) => icon.batch === batch && !icon.filled).length
  console.log(`Batch ${batch}: ${actual}/${names.length} (${names.length - actual} remaining)`)
}
