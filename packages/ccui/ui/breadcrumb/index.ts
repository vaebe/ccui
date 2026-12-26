import type { App } from 'vue'
import { register } from '../shared/register'
import { Breadcrumb, BreadcrumbItem } from './src/breadcrumb'

;(Breadcrumb as any).install = function (app: App): void {
  register(app, Breadcrumb)
  register(app, BreadcrumbItem)
}

export { Breadcrumb, Breadcrumb as CcBreadcrumb, BreadcrumbItem, BreadcrumbItem as CcBreadcrumbItem }
export type { BreadcrumbItemProps, BreadcrumbProps, BreadcrumbRoute } from './src/breadcrumb-types'

export default {
  title: 'Breadcrumb 面包屑',
  category: '导航',
  status: '100%',
  install(app: App): void {
    register(app, Breadcrumb)
    register(app, BreadcrumbItem)
  },
}
