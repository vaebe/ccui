import { uiProps, type Ui, type ControlSize } from '../../shared/ui'
import type { Component, PropType } from 'vue'

export type IconSizePreset = ControlSize | 'small' | 'default' | 'large'
// Use `(string & {})` to keep IconSizePreset literal autocomplete without lint absorbing them into string.
export type IconSize = IconSizePreset | number | (string & {})
export type IconTheme = 'outlined' | 'filled' | 'two-tone'
export type IconSpinDirection = 'cw' | 'ccw'
export type IconThemePrefixMap = Partial<Record<IconTheme, string>>

export interface IconProps {
  ui?: Ui<'content' | 'loadingIcon'>
  unstyled?: boolean
  name?: string
  component?: Component
  size?: IconSize
  color?: string
  twoToneColor?: string
  theme?: IconTheme
  themePrefixMap?: IconThemePrefixMap
  rotate?: number
  spin?: boolean
  spinDirection?: IconSpinDirection
  loading?: boolean
  clickable?: boolean
  disabled?: boolean
  iconifyPrefix?: string
  title?: string
  ariaLabel?: string
  prefixCls?: string
}

export const iconProps = {
  ...uiProps<'content' | 'loadingIcon'>(),
  name: {
    type: String,
    default: '',
  },
  component: {
    type: [Object, Function] as PropType<Component>,
    default: undefined,
  },
  size: {
    type: [Number, String] as PropType<IconSize>,
    default: undefined,
  },
  color: {
    type: String,
    default: '',
  },
  twoToneColor: {
    type: String,
    default: '',
  },
  theme: {
    type: String as PropType<IconTheme>,
    default: undefined,
  },
  themePrefixMap: {
    type: Object as PropType<IconThemePrefixMap>,
    default: undefined,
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
  iconifyPrefix: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  ariaLabel: {
    type: String,
    default: '',
  },
  prefixCls: {
    type: String,
    default: '',
  },
} as const
