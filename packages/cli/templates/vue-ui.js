import manifest from '../../ccui/ui/shared/components.json' with { type: 'json' }
import { relative } from 'node:path'
import { CCUI_VERSION, INDEX_FILE_NAME, VUE_UI_FILE } from '../shared/constant.js'

export const createUiTemplate = (exportModules = []) => {
  const packages = []
  const imports = []
  const installs = []

  exportModules.forEach((m) => {
    const { fileInfo } = m
    const relativePath = relative(VUE_UI_FILE, fileInfo.path)
      .replace(/\\/g, '/')
      .replace('..', '.')
      .replace(`/${INDEX_FILE_NAME}`, '')

    const importStr = `import ${m.default}, { ${m.parts.join(', ')} } from '${relativePath}';`

    packages.push(...m.parts)
    imports.push(importStr)
    installs.push(m.default)
  })

  const globals = []
  for (const [name, entry] of Object.entries(manifest.packages['@vaebe/ccui'])) {
    const parts = exportModules.find((m) => m.fileInfo.dirname === entry.dir)?.parts
    const local = entry.exportName ?? name.slice(manifest.prefix.length)
    if (!entry.globalOnly && !parts?.includes(local)) throw new Error(`${entry.dir} must export ${local}`)
    if (entry.imperative) continue
    const type = entry.globalOnly ? `typeof import('./${entry.dir}/${entry.globalOnly}').default` : `typeof ${local}`
    globals.push(`${name}: ${type}`)
  }

  return `\
import type { App } from 'vue';

import './shared/styles/base.scss';
${imports.join('\n')}

// 国际化语言包导出（cli 在 vue-ui 模板内静态注入；语言包文件不是组件、走单独路径）
export { uiProps } from './shared/ui';
export type { Ui, ControlSize } from './shared/ui';
export { useNamespace } from './shared/hooks/use-namespace';
export type { ConfigProviderProps, EffectiveConfig, Locale, ThemeConfig } from './config-provider';
export { zhCN, enUS, jaJP, koKR, defaultLocale } from './locale';

declare module 'vue' {
  interface GlobalComponents {
    ${globals.join('\n    ')}
  }
}

const installs = [
  ${installs.join(',\n\t')}
];

export {
  ${packages.join(',\n\t')}
};

export default {
  version: '${CCUI_VERSION}',
  install(app: App): void {
    installs.forEach((p) => app.use(p));
  }
};
`
}
