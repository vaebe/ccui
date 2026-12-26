import type { App } from 'vue'
import { register } from '../shared/register'
import Pagination from './src/pagination'

Pagination.install = function (app: App): void {
  register(app, Pagination)
}

export { Pagination, Pagination as CcPagination }

export default {
  title: 'Pagination 分页',
  category: '导航',
  status: '100%',
  install(app: App): void {
    register(app, Pagination)
  },
}
