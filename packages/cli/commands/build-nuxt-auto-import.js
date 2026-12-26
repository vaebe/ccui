import path, { dirname } from 'node:path'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import manifest from '../../ccui/ui/shared/components.json' with { type: 'json' }
import { outputFile } from '../shared/fs.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outputDir = path.resolve(__dirname, '../../ccui/build')
const outputNuxtDir = path.resolve(__dirname, '../../ccui/build/nuxt')

export const createNuxtPlugin = async () => {
  const fileStr = `import { join } from 'pathe'
  import { defineNuxtModule } from '@nuxt/kit'

  export default defineNuxtModule({
    hooks: {
      'components:dirs'(dirs) {
        dirs.push({
          path: join(__dirname,'./components')
        })
      }
    }
  })`

  await outputFile(path.resolve(outputNuxtDir, 'index.js'), fileStr)
}

export const createAutoImportedComponent = async (dirName) => {
  const importStyle = existsSync(path.resolve(outputDir, `${dirName}/style.css`))
    ? `import '../../${dirName}/style.css' \n`
    : ''

  const writes = []
  for (const [name, entry] of Object.entries(manifest.packages['@vaebe/ccui'])) {
    if (entry.dir !== dirName || entry.imperative || entry.globalOnly) continue
    const local = entry.exportName ?? name.slice(manifest.prefix.length)
    const fileStr = `${importStyle}\nexport { ${local} as default } from '../../${dirName}/index.es.js'`
    writes.push(outputFile(path.resolve(outputNuxtDir, `components/${name}.js`), fileStr))
  }
  await Promise.all(writes)
}
