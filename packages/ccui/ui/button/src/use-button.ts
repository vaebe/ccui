import { computed, inject } from 'vue'
import { CONFIG_INJECT_KEY, type ConfigContext } from '../../config-provider/src/config-provider-types'
import { buttonGroupInjectionKey, type ButtonProps } from './button-types'

export function useButton(props: Pick<ButtonProps, 'size' | 'disabled' | 'unstyled'>) {
  const group = inject(buttonGroupInjectionKey, null)
  const config = inject<ConfigContext | null>(CONFIG_INJECT_KEY, null)
  const size = computed(
    () => props.size || group?.size.value || (config?.componentSize === 'middle' ? '' : (config?.componentSize ?? '')),
  )
  const disabled = computed(() => props.disabled || !!group?.disabled.value)
  const unstyled = computed(() => props.unstyled || !!group?.unstyled.value)
  return { size, disabled, unstyled }
}
