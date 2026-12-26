import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { sourcesProp, type SourceItem } from '../../shared/source'

const sourcesProps = {
  ...uiProps<'item' | 'title' | 'detail'>(),
  sources: sourcesProp,
  activeId: [String, Number],
  label: String,
}
export type SourcesProps = ExtractPublicPropTypes<typeof sourcesProps>
export const CcSources = defineComponent({
  name: 'CcSources',
  props: sourcesProps,
  emits: { select: (_source: SourceItem) => true },
  setup(props, { emit, slots }) {
    const ns = useNamespace('sources')
    const t = useAiText({
      'zh-CN': { sources: '参考来源' },
      'en-US': { sources: 'Sources' },
      'ja-JP': { sources: '参考資料' },
      'ko-KR': { sources: '참고 자료' },
    })
    return () => (
      <ol
        class={[ns.b(), props.ui?.root]}
        aria-label={t('sources', props.label)}
        data-unstyled={props.unstyled || undefined}
      >
        {props.sources.map((source, i) => (
          <li key={source.id}>
            <button
              type="button"
              class={[ns.e('item'), props.ui?.item]}
              aria-current={props.activeId === source.id || undefined}
              onClick={() => emit('select', source)}
            >
              <span>[{i + 1}]</span>
              <span>
                {slots.default?.({ source, number: i + 1 }) ?? (
                  <>
                    <strong class={[ns.e('title'), props.ui?.title]}>{source.title}</strong>
                    {(source.description || source.url) && (
                      <span class={[ns.e('detail'), props.ui?.detail]}>{source.description || source.url}</span>
                    )}
                  </>
                )}
              </span>
            </button>
          </li>
        ))}
      </ol>
    )
  },
})
