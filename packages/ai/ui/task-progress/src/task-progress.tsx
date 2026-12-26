import { defineComponent, ref, watch, type PropType, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { useExecutionText, type ExecutionStatus } from '../../shared/execution'

export interface TaskStopEvent {
  callId: string
  action: 'stop'
}
const taskProps = {
  ...uiProps<'status' | 'progress' | 'result' | 'stop'>(),
  callId: { type: String, required: true },
  status: { type: String as PropType<Exclude<ExecutionStatus, 'rejected'>>, required: true },
  percent: Number,
  result: String,
  label: String,
  stopLabel: String,
  stoppingLabel: String,
  statusLabel: String,
} as const
export type TaskProgressProps = ExtractPublicPropTypes<typeof taskProps>
export const CcTaskProgress = defineComponent({
  name: 'CcTaskProgress',
  props: taskProps,
  emits: { stop: (_event: TaskStopEvent) => true },
  setup(props, { emit }) {
    const ns = useNamespace('task-progress')
    const state = useExecutionText()
    const t = useAiText({
      'zh-CN': { stop: '停止', stopping: '正在停止', label: '任务进度' },
      'en-US': { stop: 'Stop', stopping: 'Stopping', label: 'Task progress' },
      'ja-JP': { stop: '停止', stopping: '停止中', label: 'タスクの進捗' },
      'ko-KR': { stop: '중지', stopping: '중지 중', label: '작업 진행률' },
    })
    const pending = ref(new Set<string>())
    watch(
      () => [props.callId, props.status],
      () => {
        if (props.status !== 'running') pending.value.delete(props.callId)
      },
    )
    function stop() {
      if (props.status !== 'running' || pending.value.has(props.callId)) return
      pending.value.add(props.callId)
      emit('stop', { callId: props.callId, action: 'stop' })
    }
    return () => {
      const running = props.status === 'running'
      const waiting = running && pending.value.has(props.callId)
      const label = t('label', props.label) + ' · ' + props.callId
      const percent = props.percent === undefined ? undefined : Math.min(100, Math.max(0, props.percent))
      return (
        <section class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined} aria-label={label}>
          <header>
            {label}
            <span role="status" class={[ns.e('status'), props.ui?.status]}>
              {waiting ? t('stopping', props.stoppingLabel) : state(props.status, props.statusLabel)}{' '}
              {percent !== undefined && percent + '%'}
            </span>
            {running && (
              <button type="button" class={[ns.e('stop'), props.ui?.stop]} disabled={waiting} onClick={stop}>
                {t('stop', props.stopLabel)}
              </button>
            )}
          </header>
          {running && (
            <progress class={[ns.e('progress'), props.ui?.progress]} aria-label={label} max="100" value={percent} />
          )}
          {props.result && <div class={[ns.e('result'), props.ui?.result]}>{props.result}</div>}
        </section>
      )
    }
  },
})
