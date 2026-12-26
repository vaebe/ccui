import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'

const propsDef = {
  label: String,
  callId: { type: String, required: true },
  ...uiProps<'content' | 'line'>(),
  diff: { type: String, required: true },
} as const
export type CodeDiffProps = ExtractPublicPropTypes<typeof propsDef>
export const CcCodeDiff = defineComponent({
  name: 'CcCodeDiff',
  props: propsDef,
  setup(props) {
    const ns = useNamespace('code-diff')
    const t = useAiText({
      'zh-CN': { label: '代码差异' },
      'en-US': { label: 'Code diff' },
      'ja-JP': { label: 'コード差分' },
      'ko-KR': { label: '코드 변경 사항' },
    })

    return () => {
      const label = t('label', props.label) + ' · ' + props.callId
      return (
        <section aria-label={label} class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
          <header>{label}</header>
          <pre tabindex="0" aria-label={label} class={[ns.e('content'), props.ui?.content]}>
            {props.diff.split(/(?<=\n)/).map((line, index) => (
              <span
                key={index}
                class={[ns.e('line'), props.ui?.line]}
                data-change={line.startsWith('+') ? 'add' : line.startsWith('-') ? 'remove' : undefined}
              >
                {line}
              </span>
            ))}
          </pre>
        </section>
      )
    }
  },
})
