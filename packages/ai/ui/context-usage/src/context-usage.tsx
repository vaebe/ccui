import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { tokenCount } from '../../shared/token-count'
const contextUsageProps = {
  ...uiProps<'track' | 'fill' | 'value'>(),
  used: Number,
  limit: Number,
  label: String,
}
export type ContextUsageProps = ExtractPublicPropTypes<typeof contextUsageProps>
export const CcContextUsage = defineComponent({
  name: 'CcContextUsage',
  props: contextUsageProps,
  setup(props) {
    const ns = useNamespace('context-usage')
    const t = useAiText({
      'zh-CN': { label: '上下文占用' },
      'en-US': { label: 'Context usage' },
      'ja-JP': { label: 'コンテキスト使用量' },
      'ko-KR': { label: '컨텍스트 사용량' },
    })
    return () => {
      const used = tokenCount(props.used)
      const limit = tokenCount(props.limit)
      const label = t('label', props.label)
      const value = (used ?? '—') + ' / ' + (limit ?? '—')
      return (
        <span class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
          <span class={[ns.e('value'), props.ui?.value]}>
            {label} {value}
          </span>
          {used !== undefined && limit !== undefined && limit > 0 && (
            <span
              role="meter"
              class={[ns.e('track'), props.ui?.track]}
              aria-label={label}
              aria-valuemin={0}
              aria-valuemax={limit}
              aria-valuenow={Math.min(used, limit)}
              aria-valuetext={value}
            >
              <span
                class={[ns.e('fill'), props.ui?.fill]}
                style={{ width: Math.min(100, (100 * used) / limit) + '%' }}
              />
            </span>
          )}
        </span>
      )
    }
  },
})
