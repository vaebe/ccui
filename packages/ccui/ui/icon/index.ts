import type { App } from 'vue'
import { register } from '../shared/register'
import Icon from './src/icon'
export type { IconProps, IconSize, IconSizePreset, IconSpinDirection } from './src/icon-types'

Icon.install = function (app: App): void {
  register(app, Icon)
}

export { Icon as CcIcon }

export default {
  title: 'Icon 图标',
  category: '通用',
  status: '100%',
  install(app: App): void {
    register(app, Icon)
  },
}
