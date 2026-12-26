import { uiProps, type ControlSize } from '../../shared/ui'
import type { ExtractPropTypes, PropType } from 'vue'

export type SpinSize = ControlSize | 'small' | 'default' | 'large'

export const spinProps = {
  ...uiProps<'indicator' | 'text' | 'container' | 'overlay'>(),
  spinning: {
    type: Boolean,
    default: true,
  },
  size: {
    type: String as PropType<SpinSize>,
    default: 'default',
  },
  tip: {
    type: String,
    default: '',
  },
  delay: {
    type: Number,
    default: 0,
  },
  fullscreen: {
    type: Boolean,
    default: false,
  },
} as const

export type SpinProps = ExtractPropTypes<typeof spinProps>
