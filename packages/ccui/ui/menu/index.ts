import type { App } from 'vue'
import { register } from '../shared/register'
import Menu from './src/menu'

Menu.install = function (app: App): void {
  register(app, Menu)
}

export { Menu, Menu as CcMenu }
export type {
  MenuInfo,
  MenuItem,
  MenuKey,
  MenuMode,
  MenuOpenInfo,
  MenuProps,
  MenuTheme,
  MenuTriggerAction,
} from './src/menu-types'

export default {
  title: 'Menu 导航菜单',
  category: '导航',
  status: '100%',
  install(app: App): void {
    register(app, Menu)
  },
}
