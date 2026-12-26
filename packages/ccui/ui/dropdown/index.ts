import type { App } from 'vue'
import { register } from '../shared/register'
import Dropdown from './src/dropdown'

Dropdown.install = function (app: App): void {
  register(app, Dropdown)
}

export { Dropdown, Dropdown as CcDropdown }

export default {
  title: 'Dropdown 下拉菜单',
  category: '通用',
  status: '100%',
  install(app: App): void {
    register(app, Dropdown)
  },
}
