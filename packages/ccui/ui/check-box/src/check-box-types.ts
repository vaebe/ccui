import { uiProps, type ControlSize } from '../../shared/ui'
import type { ExtractPropTypes, InjectionKey, PropType, Ref } from 'vue'

export type LabelType = string | number | boolean

export type BeforeChangeType = (isChecked: boolean, v: LabelType) => boolean | Promise<boolean>

export type DirectionType = 'row' | 'column'

export const checkBoxProps = {
  ...uiProps<'input' | 'icon'>(),
  size: String as PropType<ControlSize>,
  modelValue: {
    type: Boolean,
    default: null,
  },
  label: {
    type: [String, Number, Boolean] as PropType<LabelType>,
    default: '',
  },
  name: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: undefined,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  indeterminate: {
    type: Boolean,
    default: false,
  },
  beforeChange: {
    type: Function as PropType<BeforeChangeType>,
    default: undefined,
  },
} as const

export type CheckBoxProps = ExtractPropTypes<typeof checkBoxProps>

// 多选框组
export const checkBoxGroupProps = {
  ...checkBoxProps,
  ...uiProps<'item'>(),
  modelValue: {
    type: Array,
    default: () => [],
    required: true,
  },
  direction: {
    type: String as PropType<DirectionType>,
    default: 'column',
  },
} as const

export type CheckBoxGroupProps = ExtractPropTypes<typeof checkBoxGroupProps>

/** checkBox-group 注入字段的接口 */
interface CheckBoxGroupInjection {
  appearance: CheckBoxGroupProps
  disabled: Ref<boolean>
  color: Ref<string | undefined>
  name: Ref<string>
  beforeChange: Ref<BeforeChangeType | undefined>
  toggleGroupVal: (v: LabelType) => void
  isItemChecked: (v: LabelType) => boolean
}

/** check-box-group 注入 checkBox 的 key 值 */
export const checkBoxGroupInjectionKey: InjectionKey<CheckBoxGroupInjection> = Symbol('CcCheckBoxGroup')
