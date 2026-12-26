import type { App } from 'vue'
import { register } from '../shared/register'
import Table from './src/table'

Table.install = function (app: App): void {
  register(app, Table)
}

export { Table, Table as CcTable }
export type {
  TableCellRenderProps,
  TableColumn,
  TableExpandable,
  TableFilterOption,
  TableFilters,
  TableRowSelection,
  TableSelectionKey,
  TableSelectionType,
  TableSorter,
  TableSortOrder,
} from './src/table-types'

export default {
  title: 'Table 表格',
  category: '数据展示',
  status: '95%',
  install(app: App): void {
    register(app, Table)
  },
}
