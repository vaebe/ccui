import { Copy, Retry, ThumbsUp, ThumbsDown } from '@vaebe/ccui-icons'
import { defineComponent, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
const glyphs = { copy: Copy, retry: Retry, like: ThumbsUp, dislike: ThumbsDown }
const actions = ['copy', 'retry', 'like', 'dislike'] as const
export type MessageAction = (typeof actions)[number]
export interface MessageActionEvent {
  messageId: string | number
  action: MessageAction
}
const actionProps = {
  ...uiProps<'button'>(),
  messageId: { type: [String, Number], required: true as const },
  actions: { type: Array as PropType<readonly MessageAction[]>, default: () => actions },
  labels: Object as PropType<Partial<Record<MessageAction, string>>>,
}
export type MessageActionsProps = ExtractPublicPropTypes<typeof actionProps>
export const CcMessageActions = defineComponent({
  name: 'CcMessageActions',
  props: actionProps,
  emits: { action: (_event: MessageActionEvent) => true },
  setup(props, { emit, slots }) {
    const ns = useNamespace('message-actions')
    const t = useAiText<MessageAction>({
      'zh-CN': { copy: '复制', retry: '重试', like: '赞', dislike: '踩' },
      'en-US': { copy: 'Copy', retry: 'Retry', like: 'Like', dislike: 'Dislike' },
      'ja-JP': { copy: 'コピー', retry: '再試行', like: '高評価', dislike: '低評価' },
      'ko-KR': { copy: '복사', retry: '다시 시도', like: '좋아요', dislike: '싫어요' },
    })
    return () => (
      <div class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
        {props.actions.map((action) => {
          const Glyph = glyphs[action]
          const label = t(action, props.labels?.[action])
          return (
            <button
              key={action}
              type="button"
              class={[ns.e('button'), props.ui?.button]}
              aria-label={label}
              title={label}
              onClick={() => emit('action', { action, messageId: props.messageId })}
            >
              {slots.default?.({ action, label }) ?? <Glyph size={17} />}
            </button>
          )
        })}
      </div>
    )
  },
})
