import { defineComponent, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { useExecutionText, type ExecutionStatus } from '../../shared/execution'
export type { ExecutionStatus }
export interface ExecutionEntry {
  callId: string
  title: string
  status: ExecutionStatus
  statusLabel?: string
  result?: string
}
const propsDef = {
  label: String,
  ...uiProps<'entry' | 'status' | 'result'>(),
  entries: { type: Array as PropType<readonly ExecutionEntry[]>, required: true },
} as const
export type ExecutionTimelineProps = ExtractPublicPropTypes<typeof propsDef>
export const CcExecutionTimeline = defineComponent({
  name: 'CcExecutionTimeline',
  props: propsDef,
  setup(props) {
    const ns = useNamespace('execution-timeline')
    const t = useAiText({
      'zh-CN': { label: '执行时间线' },
      'en-US': { label: 'Execution timeline' },
      'ja-JP': { label: '実行履歴' },
      'ko-KR': { label: '실행 기록' },
    })
    const state = useExecutionText()
    return () => {
      const label = t('label', props.label)
      return (
        <section aria-label={label} class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
          <header>{label}</header>
          <ol>
            {props.entries.map((entry) => (
              <li key={entry.callId} class={[ns.e('entry'), props.ui?.entry]}>
                <strong>{entry.title}</strong> · {entry.callId}{' '}
                <span class={[ns.e('status'), props.ui?.status]}>{state(entry.status, entry.statusLabel)}</span>
                {entry.result && <div class={[ns.e('result'), props.ui?.result]}>{entry.result}</div>}
              </li>
            ))}
          </ol>
        </section>
      )
    }
  },
})
