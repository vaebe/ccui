import { defineComponent, ref, type ExtractPublicPropTypes, type PropType } from 'vue'
import { CcButton } from '@vaebe/ccui'
import { uiProps, useAiText, useNamespace } from '../../shared/ui'
import { invocationProps, invocation, type ToolInvocation } from '../../shared/tool'

export type ApprovalDecision = ToolInvocation & { decision: 'approve' | 'reject' }
type Label = 'approve' | 'reject' | 'waiting'
const approvalProps = {
  ...invocationProps,
  ...uiProps<'actions' | 'approve' | 'reject' | 'waiting'>(),
  pending: Boolean,
  labels: Object as PropType<Partial<Record<Label, string>>>,
}
export type ApprovalProps = ExtractPublicPropTypes<typeof approvalProps>
export const CcApproval = defineComponent({
  name: 'CcApproval',
  props: approvalProps,
  emits: { decide: (_event: ApprovalDecision) => true },
  setup(props, { emit }) {
    const ns = useNamespace('approval')
    const t = useAiText<Label>({
      'zh-CN': { approve: '同意', reject: '拒绝', waiting: '等待确认' },
      'en-US': { approve: 'Approve', reject: 'Deny', waiting: 'Awaiting confirmation' },
      'ja-JP': { approve: '承認', reject: '拒否', waiting: '確認待ち' },
      'ko-KR': { approve: '승인', reject: '거절', waiting: '확인 대기 중' },
    })
    const decided = ref(new Set<ToolInvocation['callId']>())
    function decide(decision: ApprovalDecision['decision']) {
      if (props.pending || decided.value.has(props.callId)) return
      decided.value.add(props.callId)
      emit('decide', { ...invocation(props), decision })
    }
    return () => {
      const waiting = props.pending || decided.value.has(props.callId)
      return (
        <div class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
          <div
            role="group"
            aria-label={props.operation + ' ' + props.target}
            class={[ns.e('actions'), props.ui?.actions]}
          >
            {(['reject', 'approve'] as const).map((key) => (
              <CcButton
                key={key}
                unstyled={props.unstyled}
                class={[ns.e(key), props.ui?.[key]]}
                autoInsertSpace={false}
                type={key === 'approve' ? 'primary' : 'default'}
                disabled={waiting}
                onClick={() => decide(key)}
              >
                {t(key, props.labels?.[key])}
              </CcButton>
            ))}
          </div>
          <div role="status" class={[ns.e('waiting'), props.ui?.waiting]}>
            {waiting ? t('waiting', props.labels?.waiting) : ''}
          </div>
        </div>
      )
    }
  },
})
