// 强制 vue-tsc 在 flex.d.ts 里写明 csstype 引用，避免下游 TS2742 portable types。
import type {} from 'csstype'
import type { CSSProperties } from 'vue'
import type { FlexProps } from './flex-types'
import { computed, defineComponent, h, mergeProps } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { flexProps, PRESET_GAP } from './flex-types'
import './flex.scss'

export default defineComponent({
  name: 'CcFlex',
  inheritAttrs: false,
  props: flexProps,
  setup(props: FlexProps, { attrs, slots }) {
    const ns = useNamespace('flex')

    const style = computed<CSSProperties>(() => {
      const wrapValue = props.wrap === true ? 'wrap' : props.wrap === false ? undefined : props.wrap // 'nowrap' 是默认值，无需输出
      let gapValue: string | undefined
      if (props.gap !== undefined && props.gap !== null) {
        if (typeof props.gap === 'number') {
          gapValue = `${props.gap}px`
        } else {
          gapValue = PRESET_GAP[props.gap] ?? props.gap
        }
      }
      return {
        flexDirection: props.vertical ? 'column' : undefined,
        flexWrap: wrapValue,
        justifyContent: props.justify === 'normal' ? undefined : props.justify,
        alignItems: props.align === 'normal' ? undefined : props.align,
        flex: props.flex === 'normal' ? undefined : props.flex,
        gap: gapValue,
      }
    })

    return () =>
      h(
        props.component || 'div',
        mergeProps(attrs, {
          class: [ns.b(), props.ui?.root],
          'data-unstyled': props.unstyled || undefined,
          style: style.value,
        }),
        slots.default?.(),
      )
  },
})
