import { Copy } from '@vaebe/ccui-icons/icons/copy'
import { defineComponent, ref, watch, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { useRendered } from '../../shared/use-rendered'
const props = {
  ...uiProps<'code' | 'copy'>(),
  content: { type: String, required: true as const },
  language: String,
  copyLabel: String,
  highlight: { type: Boolean, default: true },
}
export type CodeBlockProps = ExtractPublicPropTypes<typeof props>
export const CcCodeBlock = defineComponent({
  name: 'CcCodeBlock',
  props,
  emits: { copy: (_content: string) => true, copyError: (_error: unknown) => true },
  setup(props, { emit }) {
    const ns = useNamespace('code-block')
    const t = useAiText({
      'zh-CN': { copy: '复制', done: '已复制', error: '复制失败' },
      'en-US': { copy: 'Copy', done: 'Copied', error: 'Copy failed' },
      'ja-JP': { copy: 'コピー', done: 'コピーしました', error: 'コピーに失敗しました' },
      'ko-KR': { copy: '복사', done: '복사됨', error: '복사 실패' },
    })
    const { result: highlighted } = useRendered(async () => {
      const { language, content, highlight } = props
      if (!highlight || !language || !content) return
      const { default: hljs } = await import('highlight.js/lib/common')
      if (hljs.getLanguage(language)) return hljs.highlight(content, { language }).value
    })
    const status = ref<'done' | 'error'>()
    watch(
      () => props.content,
      () => {
        status.value = undefined
      },
    )
    async function copy() {
      const content = props.content
      try {
        await navigator.clipboard.writeText(content)
      } catch (error) {
        if (content === props.content) status.value = 'error'
        emit('copyError', error)
        return
      }
      if (content === props.content) status.value = 'done'
      emit('copy', content)
    }
    return () => (
      <div class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
        <header>
          <span>{props.language}</span>
          <span role="status">{status.value && t(status.value)}</span>
          <button
            class={props.ui?.copy}
            type="button"
            aria-label={t('copy', props.copyLabel)}
            title={t('copy', props.copyLabel)}
            onClick={copy}
          >
            <Copy size={16} />
          </button>
        </header>
        <pre tabindex="0">
          {highlighted.value ? (
            <code key="highlight" class={props.ui?.code} innerHTML={highlighted.value} />
          ) : (
            <code key="plain" class={props.ui?.code}>
              {props.content}
            </code>
          )}
        </pre>
      </div>
    )
  },
})
