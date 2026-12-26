import type { App } from 'vue'
import { register } from '../shared/register'
import Cascader from './src/cascader'

Cascader.install = function (app: App): void {
  register(app, Cascader)
}

export { Cascader, Cascader as CcCascader }

export { CASCADER_SHOW_CHILD, CASCADER_SHOW_PARENT } from './src/cascader-types'
export type { CascaderShowCheckedStrategy } from './src/cascader-types'

export default {
  title: 'Cascader 级联选择',
  category: '数据录入',
  status: '80%',
  install(app: App): void {
    register(app, Cascader)
  },
}
