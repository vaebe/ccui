import { defineComponent, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'

const propsDef = {
  label: String,
  callId: { type: String, required: true },
  ...uiProps<'step'>(),
  steps: { type: Array as PropType<readonly string[]>, required: true },
} as const
export type TaskPlanProps = ExtractPublicPropTypes<typeof propsDef>
export const CcTaskPlan = defineComponent({
  name: 'CcTaskPlan',
  props: propsDef,
  setup(props) {
    const ns = useNamespace('task-plan')
    const t = useAiText({
      'zh-CN': { label: '任务计划' },
      'en-US': { label: 'Task plan' },
      'ja-JP': { label: 'タスク計画' },
      'ko-KR': { label: '작업 계획' },
    })

    return () => {
      const label = t('label', props.label) + ' · ' + props.callId
      return (
        <section aria-label={label} class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
          <header>{label}</header>
          <ol>
            {props.steps.map((step, index) => (
              <li key={index} class={[ns.e('step'), props.ui?.step]}>
                {step}
              </li>
            ))}
          </ol>
        </section>
      )
    }
  },
})
