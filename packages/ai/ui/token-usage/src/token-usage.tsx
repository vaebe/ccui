import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { tokenCount } from '../../shared/token-count'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
const usageProps = {
  ...uiProps<'input' | 'output' | 'total'>(),
  input: Number,
  output: Number,
  total: Number,
  label: String,
  inputLabel: String,
  outputLabel: String,
  totalLabel: String,
}
export type TokenUsageProps = ExtractPublicPropTypes<typeof usageProps>
export const CcTokenUsage = defineComponent({
  name: 'CcTokenUsage',
  props: usageProps,
  setup(props) {
    const ns = useNamespace('token-usage')
    const t = useAiText({
      'zh-CN': { label: 'Token 用量', input: '输入', output: '输出', total: '合计' },
      'en-US': { label: 'Token usage', input: 'Input', output: 'Output', total: 'Total' },
      'ja-JP': { label: 'トークン使用量', input: '入力', output: '出力', total: '合計' },
      'ko-KR': { label: '토큰 사용량', input: '입력', output: '출력', total: '합계' },
    })
    return () => {
      const input = tokenCount(props.input)
      const output = tokenCount(props.output)
      const total =
        props.total == null && input !== undefined && output !== undefined
          ? tokenCount(input + output)
          : tokenCount(props.total)
      return (
        <span
          role="group"
          class={[ns.b(), props.ui?.root]}
          data-unstyled={props.unstyled || undefined}
          aria-label={t('label', props.label)}
        >
          <span class={[ns.e('input'), props.ui?.input]}>
            {t('input', props.inputLabel)} {input ?? '—'}
          </span>
          <span class={[ns.e('output'), props.ui?.output]}>
            {t('output', props.outputLabel)} {output ?? '—'}
          </span>
          <strong class={[ns.e('total'), props.ui?.total]}>
            {t('total', props.totalLabel)} {total ?? '—'}
          </strong>
        </span>
      )
    }
  },
})
