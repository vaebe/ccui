import { createIncremarkParser, type IncrementalUpdate } from '@incremark/core'
import { computed, defineComponent, h, type VNodeChild, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'
import { CcCodeBlock } from '../../code-block'

import { CcMath } from '../../math'
import { CcMermaid } from '../../mermaid'

type MarkdownNode = IncrementalUpdate['ast']['children'][number]

function safeLink(url: string) {
  try {
    return ['https:', 'http:', 'mailto:', 'tel:'].includes(new URL(url, 'https://localhost/').protocol)
  } catch {
    return false
  }
}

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
    const parser = createIncremarkParser({ gfm: true })
    let previous = ''
    const document = computed(() => {
      const content = props.content
      if (!content.startsWith(previous)) {
        parser.reset()
        previous = ''
      }
      const update = parser.append(content.slice(previous.length))
      previous = content
      return update
    })

    function render(node: MarkdownNode): VNodeChild {
      switch (node.type) {
        case 'html':
        case 'text':
          return node.value
        case 'image':
        case 'imageReference':
          return node.alt ?? ''
        case 'inlineCode':
          return h('code', node.value)
        case 'break':
          return h('br')
        case 'thematicBreak':
          return h('hr')
        case 'link':
        case 'linkReference': {
          const link = node.type === 'link' ? node : document.value.definitions[node.identifier]
          const children = node.children.map(render)
          if (!link?.url || !safeLink(link.url)) return children
          return h('a', { href: link.url, title: link.title }, children)
        }
        case 'heading':
          return h('h' + node.depth, node.children.map(render))
        case 'paragraph':
          return h('p', node.children.map(render))
        case 'strong':
        case 'blockquote':
          return h(node.type, node.children.map(render))
        case 'emphasis':
        case 'delete':
          return h(node.type === 'emphasis' ? 'em' : 'del', node.children.map(render))
        case 'list':
          return h(node.ordered ? 'ol' : 'ul', { start: node.start ?? undefined }, node.children.map(render))
        case 'listItem':
          return h('li', [
            node.checked == null ? null : h('input', { type: 'checkbox', checked: node.checked, disabled: true }),
            ...node.children.flatMap((child) =>
              child.type === 'paragraph' && !node.spread ? child.children.map(render) : [render(child)],
            ),
          ])
        case 'table': {
          const rows = node.children.map((row, index) =>
            h(
              'tr',
              row.children.map((cell, col) =>
                h(index ? 'td' : 'th', { style: { textAlign: node.align?.[col] } }, cell.children.map(render)),
              ),
            ),
          )
          return h('div', { tabindex: 0, class: [ns.e('table'), props.ui?.table] }, [
            h('table', [h('thead', rows.slice(0, 1)), h('tbody', rows.slice(1))]),
          ])
        }
        case 'code': {
          const language = node.lang ?? ''
          // mdast omits the line break before the closing fence. Keep it for copy and slots.
          const content = node.value ? node.value + '\n' : ''
          const options = { content, unstyled: props.unstyled }
          if (language === 'math' && props.math) return h(CcMath, options)
          if (language === 'mermaid' && props.mermaid) return h(CcMermaid, options)
          return (
            slots.code?.({ content, language }) ??
            h(CcCodeBlock, {
              ...options,
              language,
              highlight: props.highlight && language !== 'math' && language !== 'mermaid',
            })
          )
        }
        default:
          return null
      }
    }
    return () => (
      <div class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
        {document.value.ast.children.map(render)}
      </div>
    )
  },
})
