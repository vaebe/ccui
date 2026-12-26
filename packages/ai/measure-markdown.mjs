import { gzipSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import vueJsx from '@vitejs/plugin-vue-jsx'

// Production consumer bundle, one run. Stage 7 budget: 110% per scenario in both columns.
const { output } = await build({
  configFile: false,
  root: fileURLToPath(new URL('.', import.meta.url)),
  logLevel: 'error',
  plugins: [vueJsx({ tsTransform: 'built-in' })],
  build: {
    write: false,
    minify: true,
    cssCodeSplit: false,
    rollupOptions: {
      input: 'ui/markdown/index.ts',
      preserveEntrySignatures: 'strict',
      external: ['vue', '@vaebe/ccui'],
    },
  },
})
const chunks = output.filter((file) => file.type === 'chunk')
const entry = chunks.find((file) => file.isEntry)
const sizes = new Map(
  output.map((file) => {
    const content = file.type === 'asset' ? file.source : file.code
    return [file.fileName, [Buffer.byteLength(content), gzipSync(content, { level: 9 }).length]]
  }),
)
function total(files) {
  return [...files].reduce(
    ([raw, gzip], file) => {
      const [a, b] = sizes.get(file)
      return [raw + a, gzip + b]
    },
    [0, 0],
  )
}
const scenarios = {}
function measure(name, ...patterns) {
  const files = new Set(output.filter((file) => file.type === 'asset').map((file) => file.fileName))
  function visit(chunk) {
    if (files.has(chunk.fileName)) return
    files.add(chunk.fileName)
    for (const dep of chunk.imports) if (sizes.has(dep)) visit(chunks.find((item) => item.fileName === dep))
  }
  visit(entry)
  for (const pattern of patterns) {
    const target = chunks.find((chunk) => pattern.test(chunk.facadeModuleId))
    if (!target || files.has(target.fileName)) throw Error('Missing lazy chunk: ' + pattern)
    visit(target)
  }
  scenarios[name] = total(files)
}
measure('markdown')
measure('highlight', /highlight\.js\/es\/common/)
measure('math', /katex\.mjs/)
measure('mermaidFlowchart', /mermaid\.core\.mjs/, /flowDiagram-.*mjs/)
scenarios.allChunks = total(sizes.keys())
console.log(JSON.stringify(scenarios, null, 2))
