import { uiProps } from '../../shared/ui'
import type { ExtractPropTypes, PropType } from 'vue'

export const affixProps = {
  ...uiProps<'inner'>(),
  offsetTop: {
    type: Number,
    default: undefined,
  },
  offsetBottom: {
    type: Number,
    default: undefined,
  },
  target: {
    type: [String, Object, Function] as PropType<string | HTMLElement | Window | (() => HTMLElement | Window | null)>,
    default: undefined,
  },
  zIndex: {
    type: Number,
    default: 10,
  },
} as const

export type AffixProps = ExtractPropTypes<typeof affixProps>
