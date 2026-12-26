import { renderExecutionOutput } from '../../shared/execution-output'
import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'

const propsDef = {
  label: String,
  callId: { type: String, required: true },
  ...uiProps<'content'>(),
  output: { type: String, required: true },
} as const
export type TerminalProps = ExtractPublicPropTypes<typeof propsDef>
export const CcTerminal = defineComponent({
  name: 'CcTerminal',
  props: propsDef,
  setup(props) {
    const ns = useNamespace('terminal')
    const t = useAiText({
      'zh-CN': { label: '终端输出' },
      'en-US': { label: 'Terminal output' },
      'ja-JP': { label: '端末出力' },
      'ko-KR': { label: '터미널 출력' },
    })

    return () => renderExecutionOutput(ns, props, t('label', props.label), props.output)
  },
})
