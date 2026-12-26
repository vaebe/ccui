import { defineComponent, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'

export interface ArtifactItem {
  id: string | number
  title: string
  content?: string
}
const artifactProps = {
  ...uiProps<'title' | 'content'>(),
  artifact: { type: Object as PropType<ArtifactItem>, required: true as const },
}
export type ArtifactProps = ExtractPublicPropTypes<typeof artifactProps>
export const CcArtifact = defineComponent({
  name: 'CcArtifact',
  props: artifactProps,
  emits: { open: (_artifact: ArtifactItem) => true },
  setup(props, { emit, slots }) {
    const ns = useNamespace('artifact')
    return () => {
      const artifact = props.artifact
      return (
        <article class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
          <button type="button" class={[ns.e('title'), props.ui?.title]} onClick={() => emit('open', artifact)}>
            {artifact.title}
          </button>

          {(slots.default || artifact.content) && (
            <div class={[ns.e('content'), props.ui?.content]}>{slots.default?.({ artifact }) ?? artifact.content}</div>
          )}
        </article>
      )
    }
  },
})
