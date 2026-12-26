import { uiProps } from '../../shared/ui'
import type { ComputedRef, ExtractPropTypes, InjectionKey, PropType } from 'vue'
import type { TabProps } from './components/tab/tab-types'

export type ModelValueType = string | number | null

export type ITabsType = '' | 'card' | 'border-card'

export type ITabPositionType = 'top' | 'right' | 'bottom' | 'left'

export type Active = string | number | null
export type BeforeChangeType = (id: Active) => boolean

export interface TabsState {
  data?: TabProps[]
  readonly unstyled: boolean
  active: ModelValueType
  slots: any[]
}

export const tabsProps = {
  ...uiProps<'nav' | 'tab'>(),
  modelValue: {
    type: [String, Number] as PropType<ModelValueType>,
    default: null,
  },
  type: {
    type: String as () => ITabsType,
    default: '',
  },
  customWidth: {
    type: String,
    default: '',
  },
  cssClass: {
    type: String,
    default: '',
  },
  beforeChange: {
    type: Function as PropType<BeforeChangeType>,
    default: null,
  },
  tabPosition: {
    type: String as () => ITabPositionType,
    default: 'top',
  },
} as const

export type TabsProps = ExtractPropTypes<typeof tabsProps>

export interface UseTabsEvent {
  onUpdateModelValue: (value: string | number) => void
  onActiveTabChange: (value: string) => void
  onTabChange: (id: string | undefined, type: string) => void
}

/** KTabs 注入 tab 的 key 值 */
export const tabsInjectionKey: InjectionKey<TabsState> = Symbol('CcTabs')

export interface UseTabsRender {
  tabsClasses: ComputedRef<Record<string, boolean>>
}
