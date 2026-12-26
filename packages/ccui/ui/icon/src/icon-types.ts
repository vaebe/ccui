import { uiProps, type Ui, type ControlSize } from '../../shared/ui'
import type { PropType } from 'vue'

export type IconSizePreset = ControlSize | 'small' | 'default' | 'large'
// Use `(string & {})` to keep IconSizePreset literal autocomplete without lint absorbing them into string.
export type IconSize = IconSizePreset | number | (string & {})
export type IconSpinDirection = 'cw' | 'ccw'

export interface IconProps {
  ui?: Ui<'content' | 'loadingIcon'>
  unstyled?: boolean
  name?: string
  size?: IconSize
  color?: string
  rotate?: number
  spin?: boolean
  spinDirection?: IconSpinDirection
  loading?: boolean
  clickable?: boolean
  disabled?: boolean
  title?: string
  ariaLabel?: string
}

export const iconProps = {
  ...uiProps<'content' | 'loadingIcon'>(),
  name: {
    type: String,
    default: '',
  },
  size: {
    type: [Number, String] as PropType<IconSize>,
    default: undefined,
  },
  color: {
    type: String,
    default: '',
  },
  rotate: {
    type: Number,
    default: 0,
  },
  spin: {
    type: Boolean,
    default: false,
  },
  spinDirection: {
    type: String as PropType<IconSpinDirection>,
    default: 'cw',
  },
  loading: {
    type: Boolean,
    default: false,
  },
  clickable: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  ariaLabel: {
    type: String,
    default: '',
  },
} as const
