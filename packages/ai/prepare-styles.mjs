import { cpSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Ship the same mixins for consumers compiling per-component SCSS.
cpSync('ui', 'dist/ui', { recursive: true, filter: (path) => !path.includes('.') || path.endsWith('.scss') })
cpSync('../ccui/ui/shared/styles/_control.scss', 'dist/ui/shared/styles/_control.scss')
for (const path of readdirSync('dist', { recursive: true })) {
  if (!path.endsWith('.d.ts')) continue
  const file = join('dist', path)
  writeFileSync(file, readFileSync(file, 'utf8').replace(/^\s*import ['"][^'"]+\.s?css['"];?$/gm, ''))
}
