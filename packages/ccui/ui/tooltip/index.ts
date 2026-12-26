import type { App } from 'vue'
import { register } from '../shared/register'
import Tooltip from './src/tooltip'

Tooltip.install = function (app: App): void {
  register(app, Tooltip)
}

export { Tooltip, Tooltip as CcTooltip }

export default {
  title: 'Tooltip 文字提示',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    register(app, Tooltip)
  },
}
