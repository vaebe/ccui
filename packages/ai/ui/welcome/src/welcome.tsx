import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'
const welcomeProps = { ...uiProps<'title' | 'description'>(), title: String, description: String }
export type WelcomeProps = ExtractPublicPropTypes<typeof welcomeProps>
export const CcWelcome = defineComponent({
  name: 'CcWelcome',
  props: welcomeProps,
  setup(props, { slots }) {
    const ns = useNamespace('welcome')
    return () => (
      <section class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
        {(props.title || slots.title) && (
          <h2 class={[ns.e('title'), props.ui?.title]}>{slots.title?.() ?? props.title}</h2>
        )}
        {(props.description || slots.description) && (
          <div class={[ns.e('description'), props.ui?.description]}>{slots.description?.() ?? props.description}</div>
        )}
        {slots.default?.()}
      </section>
    )
  },
})
