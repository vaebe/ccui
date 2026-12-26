import type { App } from 'vue'
import { register } from '../shared/register'
import Collapse from './src/collapse'
import CollapseItem from './src/collapse-item'

Collapse.install = function (app: App): void {
  register(app, Collapse)
  register(app, CollapseItem)
}

export { Collapse, Collapse as CcCollapse, CollapseItem, CollapseItem as CcCollapseItem }
export type {
  CollapseContext,
  CollapseExpandIconPosition,
  CollapseItemProps,
  CollapseModelValue,
  CollapseProps,
} from './src/collapse-types'

export default {
  title: 'Collapse 折叠面板',
  category: '数据展示',
  status: '100%',
  install(app: App): void {
    register(app, Collapse)
    register(app, CollapseItem)
  },
}
