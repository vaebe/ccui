import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import manifest from '../ccui/ui/shared/components.json' with { type: 'json' }
import { discoverComponents } from '../cli/shared/discover-components.js'

const ui = new URL('./ui/', import.meta.url)
const directories = discoverComponents(fileURLToPath(ui)).sort()
const definitions = Object.entries(manifest.packages['@vaebe/ccui-ai'])
const components = directories.map((dir) => {
  const entry = definitions.find(([, definition]) => definition.dir === dir)
  if (!entry) throw new Error('Unregistered AI component: ' + dir)
  return { name: entry[0], dir }
})
writeFileSync(new URL('entries.json', ui), JSON.stringify(components))
writeFileSync(
  new URL('index.ts', ui),
  `import type { App } from 'vue'
export type { AiMessages, AiLanguage, ControlSize, Ui } from './shared/ui'
${components.map(({ dir, name }) => `import { ${name} } from './${dir}'\nexport * from './${dir}'`).join('\n')}

declare module 'vue' {
  interface GlobalComponents {
    ${components.map(({ name }) => `${name}: typeof ${name}`).join('\n    ')}
  }
}

export default {
  install(app: App) {
    ${components.map(({ name }) => `app.component('${name}', ${name})`).join('\n    ')}
  }
}
`,
)
