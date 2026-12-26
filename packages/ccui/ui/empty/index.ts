import type { App } from 'vue'
import { register } from '../shared/register'
import Empty from './src/empty'
export type { EmptyProps } from './src/empty-types'

Empty.install = function (app: App): void {
  register(app, Empty)
}

export { Empty, Empty as CcEmpty }

export default {
  title: 'Empty 空状态',
  category: '数据展示',
  status: '100%',
  install(app: App): void {
    register(app, Empty)
  },
}
