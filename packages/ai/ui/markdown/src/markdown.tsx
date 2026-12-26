import MarkdownIt from 'markdown-it'
import type Token from 'markdown-it/lib/token.mjs'
import { defineComponent, h, type VNodeChild, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'
import { CcCodeBlock } from '../../code-block'

import { CcMath } from '../../math'
import { CcMermaid } from '../../mermaid'

const md = /* @__PURE__ */ new MarkdownIt({ html: false })
const props = {
  ...uiProps<'table'>(),
  math: Boolean,
  mermaid: Boolean,
  highlight: { type: Boolean, default: true },
  content: { type: String, required: true as const },
}
export type MarkdownProps = ExtractPublicPropTypes<typeof props>
export const CcMarkdown = defineComponent({
  name: 'CcMarkdown',
  props,
  setup(props, { slots }) {
    const ns = useNamespace('markdown')
    // markdown-it validates links and builds a balanced stream of open/close tokens.
    function render(tokens: Token[]) {
      const root: VNodeChild[] = []
      const stack = [root]
      for (const token of tokens) {
        if (token.hidden) continue
        if (token.nesting === -1) {
          stack.pop()
          continue
        }
        const parent = stack[stack.length - 1]!
        switch (token.type) {
          case 'inline':
            parent.push(...render(token.children ?? []))
            break
          case 'text':
            parent.push(token.content)
            break
          case 'softbreak':
            parent.push('\n')
            break
          case 'code_inline':
            parent.push(h('code', token.content))
            break
          case 'image':
            parent.push(token.content)
            break
          case 'code_block':
          case 'fence': {
            const language = token.info.trim().split(/\s+/)[0] ?? ''
            const content = token.content
            const options = { content, unstyled: props.unstyled }
            if (language === 'math' && props.math) parent.push(h(CcMath, options))
            else if (language === 'mermaid' && props.mermaid) parent.push(h(CcMermaid, options))
            else
              parent.push(
                slots.code?.({ content, language }) ??
                  h(CcCodeBlock, {
                    ...options,
                    language,
                    highlight: props.highlight && language !== 'math' && language !== 'mermaid',
                  }),
              )
            break
          }
          default: {
            const children: VNodeChild[] = []
            const node = h(token.tag, Object.fromEntries(token.attrs ?? []), children)
            parent.push(
              token.tag === 'table' ? h('div', { tabindex: 0, class: [ns.e('table'), props.ui?.table] }, [node]) : node,
            )
            if (token.nesting === 1) stack.push(children)
          }
        }
      }
      return root
    }
    return () => (
      <div class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
        {render(md.parse(props.content, {}))}
      </div>
    )
  },
})
