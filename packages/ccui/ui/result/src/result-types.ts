import { uiProps } from '../../shared/ui'
import type { ExtractPropTypes, PropType } from 'vue'

export type ResultStatus = 'success' | 'error' | 'info' | 'warning' | '404' | '403' | '500'

export const resultProps = {
  ...uiProps<'title' | 'subtitle' | 'icon' | 'extra' | 'content'>(),
  status: {
    type: String as PropType<ResultStatus>,
    default: 'info',
  },
  title: {
    type: String,
    default: '',
  },
  subTitle: {
    type: String,
    default: '',
  },
} as const

export type ResultProps = ExtractPropTypes<typeof resultProps>
