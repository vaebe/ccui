import { Close } from '@vaebe/ccui-icons/icons/close'
import type { TagProps } from './tag-types'
import { computed, defineComponent, mergeProps } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { isPresetColor, tagProps } from './tag-types'
import './tag.scss'

export default defineComponent({
  name: 'CcTag',
  inheritAttrs: false,
  props: tagProps,
  emits: ['close'],
  setup(props: TagProps, { attrs, slots, emit }) {
    const ns = useNamespace('tag')

    const isPreset = computed(() => isPresetColor(props.color))

    const cls = computed(() => ({
      [ns.b()]: true,
      [ns.m(props.color)]: isPreset.value,
      [ns.m(`variant-${props.variant}`)]: true,
      [ns.m('borderless')]: props.variant !== 'outlined',
      [ns.m('has-color')]: !isPreset.value && !!props.color,
    }))

    const style = computed(() => {
      if (isPreset.value || !props.color) {
        return undefined
      }
      return {
        backgroundColor: props.color,
        borderColor: props.color,
      }
    })

    /** 只通知父组件，让受控可见状态决定何时移除标签。 */
    const onClose = (e: MouseEvent) => {
      e.stopPropagation()
      emit('close', e)
    }

    return () => (
      <span
        {...mergeProps(attrs, {
          'data-unstyled': props.unstyled || undefined,
          class: [cls.value, props.ui?.root],
          style: style.value,
        })}
      >
        {slots.icon ? (
          <span class={[ns.e('icon'), props.ui?.icon]}>{slots.icon()}</span>
        ) : (
          props.icon && <i class={[ns.e('icon'), props.ui?.icon, props.icon]} />
        )}
        <span class={[ns.e('content'), props.ui?.content]}>{slots.default?.()}</span>
        {props.closable && (
          <button type="button" class={[ns.e('close'), props.ui?.close]} aria-label="关闭标签" onClick={onClose}>
            <Close aria-hidden="true" />
          </button>
        )}
      </span>
    )
  },
})
