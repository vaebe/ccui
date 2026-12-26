import { uiProps } from '../../shared/ui'
import type { ExtractPropTypes, PropType } from 'vue'

export interface BreadcrumbRoute {
  path?: string
  href?: string
  title?: string
  breadcrumbName?: string
}

export const breadcrumbProps = {
  ...uiProps<'list' | 'item' | 'link' | 'separator'>(),
  separator: {
    type: String,
    default: '/',
  },
  routes: {
    type: Array as PropType<BreadcrumbRoute[]>,
    default: () => [],
  },
} as const

export const breadcrumbItemProps = {
  ...uiProps<'link' | 'separator'>(),
  href: {
    type: String,
    default: '',
  },
  separator: {
    type: String,
    default: undefined,
  },
} as const

export type BreadcrumbProps = ExtractPropTypes<typeof breadcrumbProps>
export type BreadcrumbItemProps = ExtractPropTypes<typeof breadcrumbItemProps>
