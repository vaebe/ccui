import type { App } from 'vue'
import { register } from '../shared/register'
import InputSearch from './src/input-search'

InputSearch.install = function (app: App): void {
  register(app, InputSearch)
}

export { InputSearch, InputSearch as CcInputSearch }

export type { InputSearchEnterButton, InputSearchProps } from './src/input-search-types'

export default {
  title: 'InputSearch 搜索框',
  category: '数据录入',
  status: '80%',
  install(app: App): void {
    register(app, InputSearch)
  },
}
