import { defineComponent, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { invocationProps, invocation } from '../../shared/tool'
export type ToolCallStatus = 'approval' | 'running' | 'cancelled' | 'finished'
const toolCallProps = {
  ...invocationProps,
  ...uiProps<'operation' | 'target' | 'status'>(),
  status: { type: String as PropType<ToolCallStatus>, default: 'approval' },
  label: String,
}
export type ToolCallProps = ExtractPublicPropTypes<typeof toolCallProps>
export const CcToolCall = defineComponent({
  name: 'CcToolCall',
  props: toolCallProps,
  setup(props, { slots }) {
    const ns = useNamespace('tool-call')
    const t = useAiText<ToolCallStatus>({
      'zh-CN': { approval: '等待授权', running: '执行中', cancelled: '已取消', finished: '已结束' },
      'en-US': { approval: 'Awaiting approval', running: 'Running', cancelled: 'Cancelled', finished: 'Finished' },
      'ja-JP': { approval: '承認待ち', running: '実行中', cancelled: 'キャンセル済み', finished: '終了' },
      'ko-KR': { approval: '승인 대기 중', running: '실행 중', cancelled: '취소됨', finished: '종료됨' },
    })
    return () => (
      <section class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined} data-call-id={props.callId}>
        <header>
          <strong class={[ns.e('operation'), props.ui?.operation]}>{props.operation}</strong>
          <bdi class={[ns.e('target'), props.ui?.target]}>{props.target}</bdi>
          <span role="status" class={[ns.e('status'), props.ui?.status]}>
            {t(props.status, props.label)}
          </span>
        </header>
        {props.status === 'approval' && slots.approval?.(invocation(props))}
        {props.status === 'running' && slots.progress?.(invocation(props))}
        {props.status === 'finished' && slots.result?.(invocation(props))}
      </section>
    )
  },
})
