import type { App } from 'vue'
import { register } from '../shared/register'
import TableSummary from './src/table-summary'

TableSummary.install = function (app: App): void {
  register(app, TableSummary)
}

export { TableSummary, TableSummary as CcTableSummary }

export type { TableSummaryProps } from './src/table-summary-types'

export default {
  title: 'TableSummary 表格汇总',
  category: '数据展示',
  status: '90%',
  install(app: App): void {
    register(app, TableSummary)
  },
}
