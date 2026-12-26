import type { CardProps } from './card-types'
import { computed, defineComponent } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { cardProps } from './card-types'
import './card.scss'

export default defineComponent({
  name: 'CcCard',
  props: cardProps,
  setup(props: CardProps, { slots }) {
    const ns = useNamespace('card')

    const boxClass = computed(() => `${ns.b()} ${ns.m(`${props.shadow}-shadow`)}`)

    return () => (
      <div
        data-unstyled={props.unstyled || undefined}
        class={[boxClass.value, props.ui?.root, props.classNames?.root]}
        style={props.styles?.root}
      >
        {slots.cover && (
          <div class={[ns.e('cover'), props.ui?.cover, props.classNames?.cover]} style={props.styles?.cover}>
            {slots.cover()}
          </div>
        )}
        <div
          class={[ns.e('header'), props.ui?.header, props.classNames?.header]}
          style={props.styles?.header}
          v-show={props.header || slots.header}
        >
          {(slots.header && slots.header()) || props.header}
        </div>
        <div
          class={[ns.e('body'), props.ui?.body, props.classNames?.body]}
          style={[props.bodyStyle, props.styles?.body] as any}
        >
          {slots.default && slots.default()}
        </div>
      </div>
    )
  },
})
