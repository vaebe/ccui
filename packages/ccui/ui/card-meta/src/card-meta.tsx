import type { CardMetaProps } from './card-meta-types'
import { defineComponent, h } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { cardMetaProps } from './card-meta-types'
import './card-meta.scss'

export default defineComponent({
  name: 'CcCardMeta',
  props: cardMetaProps,
  setup(props: CardMetaProps, { slots }) {
    const ns = useNamespace('card-meta')

    return () => {
      const avatar = slots.avatar ? h('div', { class: [ns.e('avatar'), props.ui?.avatar] }, slots.avatar()) : null

      const title = slots.title ? slots.title() : props.title
      const description = slots.description ? slots.description() : props.description

      const detail = h('div', { class: [ns.e('detail'), props.ui?.detail] }, [
        title ? h('div', { class: [ns.e('title'), props.ui?.title] }, title) : null,
        description ? h('div', { class: [ns.e('description'), props.ui?.description] }, description) : null,
      ])

      return h('div', { 'data-unstyled': props.unstyled || undefined, class: [ns.b(), props.ui?.root] }, [
        avatar,
        detail,
      ])
    }
  },
})
