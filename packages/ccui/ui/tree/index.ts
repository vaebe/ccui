import type { App } from 'vue'
import { register } from '../shared/register'
import Tree from './src/tree'

// 作为插件引入
Tree.install = function (app: App): void {
  register(app, Tree)
}

export { Tree, Tree as CcTree }

// 按需
export default {
  title: 'Tree 树',
  category: '数据展示',
  status: '100%',
  install(app: App): void {
    register(app, Tree)
  },
}
