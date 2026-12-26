import { defineComponent, ref, type ExtractPublicPropTypes, type PropType } from 'vue'
import { CcButton } from '@vaebe/ccui'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { invocationProps, invocation, type ToolInvocation } from '../../shared/tool'
export type ToolResultStatus = 'success' | 'failed' | 'stopped'
type Label = ToolResultStatus | 'retry' | 'open' | 'waiting'
const toolResultProps = {
  ...invocationProps,
  ...uiProps<'status' | 'content' | 'action'>(),
  status: { type: String as PropType<ToolResultStatus>, required: true as const },
  content: String,
  retryable: Boolean,
  openable: Boolean,
  labels: Object as PropType<Partial<Record<Label, string>>>,
}
export type ToolResultProps = ExtractPublicPropTypes<typeof toolResultProps>
export const CcToolResult = defineComponent({
  name: 'CcToolResult',
  props: toolResultProps,
  emits: { retry: (_event: ToolInvocation) => true, open: (_event: ToolInvocation) => true },
  setup(props, { emit, slots }) {
    const ns = useNamespace('tool-result')
    const t = useAiText<Label>({
      'zh-CN': {
        success: '执行成功',
        failed: '执行失败',
        stopped: '已停止',
        retry: '重试',
        open: '查看文件',
        waiting: '已请求重试',
      },
      'en-US': {
        success: 'Succeeded',
        failed: 'Failed',
        stopped: 'Stopped',
        retry: 'Retry',
        open: 'View file',
        waiting: 'Retry requested',
      },
      'ja-JP': {
        success: '実行成功',
        failed: '実行失敗',
        stopped: '停止済み',
        retry: '再試行',
        open: 'ファイルを表示',
        waiting: '再試行をリクエスト済み',
      },
      'ko-KR': {
        success: '실행 성공',
        failed: '실행 실패',
        stopped: '중지됨',
        retry: '다시 시도',
        open: '파일 보기',
        waiting: '재시도 요청됨',
      },
    })
    const requested = ref(new Set<ToolInvocation['callId']>())
    function retry() {
      if (requested.value.has(props.callId)) return
      requested.value.add(props.callId)
      emit('retry', invocation(props))
    }
    const label = (key: Label) => t(key, props.labels?.[key])
    return () => {
      const waiting = requested.value.has(props.callId)
      const action = { class: [ns.e('action'), props.ui?.action], unstyled: props.unstyled, autoInsertSpace: false }
      return (
        <section
          class={[ns.b(), props.ui?.root]}
          aria-label={props.operation + ' ' + props.target}
          data-call-id={props.callId}
          data-status={props.status}
          data-unstyled={props.unstyled || undefined}
        >
          <strong role="status" class={[ns.e('status'), props.ui?.status]}>
            {label(props.status)}
          </strong>
          <div class={[ns.e('content'), props.ui?.content]}>
            {slots.default?.(invocation(props)) ?? props.content ?? props.target}
          </div>
          {props.status === 'failed' && props.retryable && (
            <CcButton {...action} disabled={waiting} onClick={retry}>
              {label(waiting ? 'waiting' : 'retry')}
            </CcButton>
          )}
          {props.status === 'success' && props.openable && (
            <CcButton {...action} onClick={() => emit('open', invocation(props))}>
              {label('open')}
            </CcButton>
          )}
        </section>
      )
    }
  },
})
