import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
const thinkingProps = { ...uiProps<'status' | 'summary'>(), generating: Boolean, summary: String, label: String }
export type ThinkingProps = ExtractPublicPropTypes<typeof thinkingProps>
export const CcThinking = defineComponent({
  name: 'CcThinking',
  props: thinkingProps,
  setup(props, { slots }) {
    const ns = useNamespace('thinking')
    const t = useAiText({
      'zh-CN': { active: '生成中', done: '生成完成' },
      'en-US': { active: 'Generating', done: 'Generated' },
      'ja-JP': { active: '生成中', done: '生成完了' },
      'ko-KR': { active: '생성 중', done: '생성 완료' },
    })
    return () => {
      const attrs = { class: [ns.b(), props.ui?.root], 'data-unstyled': props.unstyled || undefined }
      const label = (
        <span role="status" class={[ns.e('status'), props.ui?.status]}>
          {t(props.generating ? 'active' : 'done', props.label)}
        </span>
      )
      if (!slots.default && !props.summary) return <div {...attrs}>{label}</div>
      return (
        <details {...attrs}>
          <summary>{label}</summary>
          <div class={[ns.e('summary'), props.ui?.summary]}>{slots.default?.() ?? props.summary}</div>
        </details>
      )
    }
  },
})
