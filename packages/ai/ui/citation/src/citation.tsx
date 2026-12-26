import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { sourcesProp, type SourceItem } from '../../shared/source'

const citationProps = {
  ...uiProps<'marker'>(),
  sources: sourcesProp,
  sourceId: { type: [String, Number], required: true as const },
  missingLabel: String,
}
export type CitationProps = ExtractPublicPropTypes<typeof citationProps>
export const CcCitation = defineComponent({
  name: 'CcCitation',
  props: citationProps,
  emits: { select: (_source: SourceItem) => true },
  setup(props, { emit, slots }) {
    const ns = useNamespace('citation')
    const t = useAiText({
      'zh-CN': { missing: '来源缺失' },
      'en-US': { missing: 'Source unavailable' },
      'ja-JP': { missing: '出典なし' },
      'ko-KR': { missing: '출처 없음' },
    })
    return () => {
      const index = props.sources.findIndex((item) => item.id === props.sourceId)
      const source = props.sources[index]
      const number = index + 1
      return (
        <sup class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
          {source ? (
            <button
              type="button"
              class={[ns.e('marker'), props.ui?.marker]}
              aria-label={`[${number}] ${source.title}`}
              onClick={() => emit('select', source)}
            >
              {slots.default?.({ source, number }) ?? `[${number}]`}
            </button>
          ) : (
            t('missing', props.missingLabel)
          )}
        </sup>
      )
    }
  },
})
