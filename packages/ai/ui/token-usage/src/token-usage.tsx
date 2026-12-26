import { normalizeClass, defineComponent, type ExtractPublicPropTypes } from 'vue'
import { CcTooltip } from '@vaebe/ccui'
import { Layers } from '@vaebe/ccui-icons/icons/layers'
import { tokenCount } from '../../shared/token-count'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'

const usageProps = {
  ...uiProps<'input' | 'output' | 'total' | 'ring' | 'popover'>(),
  input: Number,
  output: Number,
  total: Number,
  limit: Number,
  label: String,
  inputLabel: String,
  outputLabel: String,
  totalLabel: String,
}
export type TokenUsageProps = ExtractPublicPropTypes<typeof usageProps>

function compact(value?: number) {
  if (value === undefined) return '—'
  if (value < 1000) return String(value)
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value).replace('K', 'k')
}

const exact = (value?: number) => value?.toLocaleString('en-US') ?? '—'

export const CcTokenUsage = defineComponent({
  name: 'CcTokenUsage',
  props: usageProps,
  setup(props) {
    const ns = useNamespace('token-usage')
    const t = useAiText({
      'zh-CN': { label: 'Token 用量', input: '输入', output: '输出', total: '合计', used: '已用' },
      'en-US': { label: 'Token usage', input: 'Input', output: 'Output', total: 'Total', used: 'Used' },
      'ja-JP': { label: 'トークン使用量', input: '入力', output: '出力', total: '合計', used: '使用済み' },
      'ko-KR': { label: '토큰 사용량', input: '입력', output: '출력', total: '합계', used: '사용량' },
    })
    return () => {
      const input = tokenCount(props.input)
      const output = tokenCount(props.output)
      const total =
        props.total == null && input !== undefined && output !== undefined
          ? tokenCount(input + output)
          : tokenCount(props.total)
      const limit = tokenCount(props.limit)
      const percent = total !== undefined && limit ? (100 * total) / limit : undefined
      const label = t('label', props.label)
      const ratio = percent === undefined ? '' : Number(percent.toFixed(1)) + '%'
      const summary = percent === undefined ? exact(total) : exact(total) + ' / ' + exact(limit) + ' · ' + ratio
      const showBreakdown = props.input !== undefined || props.output !== undefined
      return (
        <CcTooltip
          placement="top"
          effect="dark"
          showArrow={false}
          showAfter={100}
          hideAfter={80}
          unstyled={props.unstyled}
          ui={{
            root: normalizeClass([ns.b(), props.ui?.root]),
            popper: normalizeClass([ns.e('popover'), props.ui?.popover]),
          }}
          v-slots={{
            default: () => (
              <button type="button" class={ns.e('trigger')} aria-label={label + ' · ' + summary}>
                {percent === undefined ? (
                  <>
                    <Layers size={15} />
                    <span>{compact(total)} tokens</span>
                  </>
                ) : (
                  <svg
                    class={[ns.e('ring'), props.ui?.ring]}
                    data-over={percent >= 100 || undefined}
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                  >
                    <circle cx="10" cy="10" r="8" opacity=".22" />
                    <circle
                      cx="10"
                      cy="10"
                      r="8"
                      pathLength="100"
                      stroke-dasharray={Math.min(100, percent) + ' 100'}
                      transform="rotate(-90 10 10)"
                    />
                  </svg>
                )}
              </button>
            ),
            content: () => (
              <div class={ns.e('details')}>
                <span class={ns.e('heading')}>{label}</span>
                {percent !== undefined && (
                  <strong class={ns.e('percent')}>
                    {t('used')} {ratio}
                  </strong>
                )}
                <span class={[ns.e('total'), props.ui?.total]}>
                  {(percent === undefined || props.totalLabel) && <>{t('total', props.totalLabel)} </>}
                  {exact(total)}
                  {limit ? ' / ' + exact(limit) : ''} tokens
                </span>
                {showBreakdown && (
                  <div class={ns.e('breakdown')}>
                    <span class={[ns.e('input'), props.ui?.input]}>
                      {t('input', props.inputLabel)} {exact(input)}
                    </span>
                    <span class={[ns.e('output'), props.ui?.output]}>
                      {t('output', props.outputLabel)} {exact(output)}
                    </span>
                  </div>
                )}
              </div>
            ),
          }}
        />
      )
    }
  },
})
