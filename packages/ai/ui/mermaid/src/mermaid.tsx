import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'
import { useRendered } from '../../shared/use-rendered'

const props = { ...uiProps<'fallback' | 'image'>(), content: { type: String, required: true as const }, alt: String }
export type MermaidProps = ExtractPublicPropTypes<typeof props>
export const CcMermaid = defineComponent({
  name: 'CcMermaid',
  props,
  setup(props, { slots }) {
    const ns = useNamespace('mermaid')
    const { result: rendered, pending } = useRendered(async () => {
      const content = props.content
      const { default: mermaid } = await import('mermaid')
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        suppressErrorRendering: true,
        htmlLabels: false,
      })
      const container = document.createElement('div')
      container.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;inset:0;overflow:hidden'
      document.body.append(container)
      try {
        const { svg } = await mermaid.render(
          'cc-' + crypto.getRandomValues(new Uint32Array(3)).join('-'),
          content,
          container,
        )
        // Do not insert SVG markup or attach diagram event handlers to the page.
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
      } finally {
        container.remove()
      }
    })
    return () => (
      <div class={[ns.b(), props.ui?.root]} aria-busy={pending.value} data-unstyled={props.unstyled || undefined}>
        {rendered.value ? (
          <img
            onError={() => {
              rendered.value = undefined
            }}
            class={props.ui?.image}
            src={rendered.value}
            alt={props.alt ?? props.content}
          />
        ) : (
          <pre class={props.ui?.fallback}>{slots.fallback?.({ content: props.content }) ?? props.content}</pre>
        )}
      </div>
    )
  },
})
