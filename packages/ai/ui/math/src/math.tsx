import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'
import { useRendered } from '../../shared/use-rendered'
const props = { ...uiProps<'fallback'>(), content: { type: String, required: true as const }, inline: Boolean }
export type MathProps = ExtractPublicPropTypes<typeof props>
export const CcMath = defineComponent({
  name: 'CcMath',
  props,
  setup(props, { slots }) {
    const ns = useNamespace('math')
    const { result: rendered, pending } = useRendered(async () => {
      const { content, inline } = props
      const { default: katex } = await import('katex')
      return katex.renderToString(content, {
        displayMode: !inline,
        output: 'mathml',
        throwOnError: true,
        trust: false,
        maxSize: 20,
      })
    })
    return () => (
      <span
        class={[ns.b(), props.ui?.root]}
        data-inline={props.inline || undefined}
        aria-busy={pending.value}
        data-unstyled={props.unstyled || undefined}
      >
        {rendered.value ? (
          <span key="result" innerHTML={rendered.value} />
        ) : (
          <code class={props.ui?.fallback}>{slots.fallback?.({ content: props.content }) ?? props.content}</code>
        )}
      </span>
    )
  },
})
