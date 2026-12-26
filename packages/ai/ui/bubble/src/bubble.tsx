import { defineComponent, type PropType, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'

export type BubbleRole = 'assistant' | 'user' | 'system'
const bubbleProps = {
  ...uiProps<'avatar' | 'header' | 'content' | 'footer'>(),
  role: { type: String as PropType<BubbleRole>, default: 'assistant' },
  content: String,
  roleLabel: String,
}
export type BubbleProps = ExtractPublicPropTypes<typeof bubbleProps>
export const CcBubble = defineComponent({
  name: 'CcBubble',
  props: bubbleProps,
  setup(props, { slots }) {
    const ns = useNamespace('bubble')
    const t = useAiText({
      'zh-CN': { assistant: '助手', user: '用户', system: '系统' },
      'en-US': { assistant: 'Assistant', user: 'User', system: 'System' },
      'ja-JP': { assistant: 'アシスタント', user: 'ユーザー', system: 'システム' },
      'ko-KR': { assistant: '어시스턴트', user: '사용자', system: '시스템' },
    })
    const part = (name: 'avatar' | 'header' | 'content' | 'footer') => [ns.e(name), props.ui?.[name]]
    return () => (
      <article
        class={[ns.b(), props.ui?.root]}
        data-role={props.role}
        aria-label={t(props.role, props.roleLabel)}
        data-unstyled={props.unstyled || undefined}
      >
        {slots.avatar && <div class={part('avatar')}>{slots.avatar()}</div>}
        <div class={ns.e('body')}>
          {slots.header && <header class={part('header')}>{slots.header()}</header>}
          <div class={part('content')}>{slots.default?.() ?? props.content}</div>
          {slots.footer && <footer class={part('footer')}>{slots.footer()}</footer>}
        </div>
      </article>
    )
  },
})
