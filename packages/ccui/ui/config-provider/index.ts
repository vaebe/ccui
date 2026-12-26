import type { App } from 'vue'
import { register } from '../shared/register'
import { ConfigProvider, useConfig } from './src/config-provider'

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
