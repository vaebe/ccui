import type { DividerProps } from './divider-types'
import { computed, defineComponent, mergeProps, useAttrs } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { dividerProps } from './divider-types'
import './divider.scss'

export default defineComponent({
  name: 'CcDivider',
  inheritAttrs: false,
  props: dividerProps,
  setup(props: DividerProps, { slots }) {
    const ns = useNamespace('divider')
    const attrs = useAttrs()

    const dividerStyle = computed(() => {
      if (props.unstyled) return { borderColor: props.color }
      const borderStyleObj =
        props.direction !== 'horizontal'
          ? { 'border-left-style': props.borderStyle }
          : { 'border-top-style': props.borderStyle }
      return {
        ...borderStyleObj,
        'border-color': props.color,
      }
    })

    const dividerCls = computed(() => {
      return props.direction === 'horizontal' ? ns.b() : ns.m('vertical')
    })

    const dividerTextStyle = computed(() => {
      return {
        color: props.contentColor,
        'background-color': props.contentBackgroundColor,
      }
    })

    const dividerTextCls = computed(() => {
      return `${ns.e('text')} ${ns.is(props.contentPosition)}`
    })

    return () => (
      <div
        {...mergeProps(attrs, {
          class: [dividerCls.value, props.ui?.root],
          'data-unstyled': props.unstyled || undefined,
          style: dividerStyle.value,
          role: 'separator',
          'aria-orientation': props.direction,
        })}
      >
        {props.direction === 'horizontal' && slots.default ? (
          <div class={[dividerTextCls.value, props.ui?.text]} style={dividerTextStyle.value}>
            {slots.default()}
          </div>
        ) : null}
      </div>
    )
  },
})
