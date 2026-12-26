import { defineComponent, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'

export interface FileInfo {
  id: string | number
  name: string
  size?: string
  description?: string
}
const fileProps = {
  ...uiProps<'title' | 'content' | 'detail'>(),
  file: { type: Object as PropType<FileInfo>, required: true as const },
}
export type FileCardProps = ExtractPublicPropTypes<typeof fileProps>
export const CcFileCard = defineComponent({
  name: 'CcFileCard',
  props: fileProps,
  emits: { open: (_file: FileInfo) => true },
  setup(props, { emit, slots }) {
    const ns = useNamespace('file-card')
    return () => {
      const file = props.file
      return (
        <article class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
          <button type="button" class={[ns.e('title'), props.ui?.title]} onClick={() => emit('open', file)}>
            {file.name}
          </button>
          {file.size && <small class={[ns.e('detail'), props.ui?.detail]}>{file.size}</small>}
          {(slots.default || file.description) && (
            <div class={[ns.e('content'), props.ui?.content]}>{slots.default?.({ file }) ?? file.description}</div>
          )}
        </article>
      )
    }
  },
})
