import type { App } from 'vue'
import { register } from '../shared/register'
import TableColumnGroup from './src/table-column-group'

TableColumnGroup.install = function (app: App): void {
  register(app, TableColumnGroup)
}

export { TableColumnGroup, TableColumnGroup as CcTableColumnGroup }

export type { TableColumnGroupProps } from './src/table-column-group-types'

export default {
  title: 'TableColumnGroup 表格列分组',
  category: '数据展示',
  status: '90%',
  install(app: App): void {
    register(app, TableColumnGroup)
  },
}
