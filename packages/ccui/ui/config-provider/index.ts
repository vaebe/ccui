import type { App } from 'vue'
import { register } from '../shared/register'
import { ConfigProvider, useConfig } from './src/config-provider'

import './src/config-provider.scss'
export type { ConfigProviderProps, EffectiveConfig, Locale, ThemeConfig } from './src/config-provider-types'

;(ConfigProvider as any).install = function (app: App): void {
  register(app, ConfigProvider)
}

export { ConfigProvider, ConfigProvider as CcConfigProvider, useConfig }

export default {
  title: 'ConfigProvider 全局配置',
  category: '其他',
  status: '100%',
  install(app: App): void {
    register(app, ConfigProvider)
  },
}
