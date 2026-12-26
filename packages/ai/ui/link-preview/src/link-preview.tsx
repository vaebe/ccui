import { defineComponent, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'

export interface LinkInfo {
  title: string
  url: string
  description?: string
}
const linkProps = {
  ...uiProps<'title' | 'content' | 'detail'>(),
  link: { type: Object as PropType<LinkInfo>, required: true as const },
}
export type LinkPreviewProps = ExtractPublicPropTypes<typeof linkProps>
export const CcLinkPreview = defineComponent({
  name: 'CcLinkPreview',
  props: linkProps,
  emits: { open: (_link: LinkInfo) => true },
  setup(props, { emit, slots }) {
    const ns = useNamespace('link-preview')
    return () => {
      const link = props.link
      return (
        <article class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
          <button type="button" class={[ns.e('title'), props.ui?.title]} onClick={() => emit('open', link)}>
            {link.title}
          </button>
          {link.url && <small class={[ns.e('detail'), props.ui?.detail]}>{link.url}</small>}
          {(slots.default || link.description) && (
            <div class={[ns.e('content'), props.ui?.content]}>{slots.default?.({ link }) ?? link.description}</div>
          )}
        </article>
      )
    }
  },
})
