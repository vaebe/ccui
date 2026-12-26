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

    return () => {
      const label = t('label', props.label) + ' · ' + props.callId
      return (
        <section aria-label={label} class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
          <header>{label}</header>
          <pre tabindex="0" aria-label={label} class={[ns.e('content'), props.ui?.content]}>
            {props.output}
          </pre>
        </section>
      )
    }
  },
})
