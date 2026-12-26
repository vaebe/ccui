/// <reference types="node" />
import { readdirSync } from 'node:fs'
import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    install: 'src/install.ts',
    'icons/caret-right-outlined': 'src/icons/caret-right-outlined.tsx',
    ...Object.fromEntries(
      readdirSync('src/generated')
        .filter((file) => file.endsWith('.ts') && file !== 'index.ts')
        .map((file) => ['icons/' + file.slice(0, -3), 'src/generated/' + file]),
    ),
  },
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  target: 'es2020',
  platform: 'neutral',
  treeshake: true,
  external: ['vue', '@iconify/vue'],
  sourcemap: false,
  outDir: 'dist',
})
