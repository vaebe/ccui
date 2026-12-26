import type { App } from 'vue'
import { register } from '../shared/register'
import TableColumn from './src/table-column'

TableColumn.install = function (app: App): void {
  register(app, TableColumn)
}

export { TableColumn, TableColumn as CcTableColumn }

export type { TableColumnProps } from './src/table-column-types'

export default {
  title: 'TableColumn 表格列',
  category: '数据展示',
  status: '90%',
  install(app: App): void {
    register(app, TableColumn)
  },
}
