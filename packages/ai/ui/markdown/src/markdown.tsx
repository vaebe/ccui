import {
  MarkdownRender,
  TableNode,
  setCustomComponents,
  type CodeBlockNodeProps,
  type NodeRendererProps,
  type ImageNodeProps,
} from 'markstream-vue'
import {
  defineComponent,
  h,
  inject,
  provide,
  type InjectionKey,
  type VNodeChild,
  type ExtractPublicPropTypes,
} from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'
import { CcCodeBlock } from '../../code-block'
import { CcMath } from '../../math'
import { CcMermaid } from '../../mermaid'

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

const scope = 'ccui-markdown'
const disableHtml: NonNullable<NodeRendererProps['customMarkdownIt']> = (md) => md.set({ html: false })
const parseOptions = { validateLink: safeLink }
type Code = CodeBlockNodeProps['node']
type Formula = { type: 'math_inline' | 'math_block'; content: string; raw: string }
type Table = InstanceType<typeof TableNode>['$props']
const context: InjectionKey<{
  code: (node: Code) => VNodeChild
  formula: (node: Formula) => VNodeChild
  table: (props: Table) => VNodeChild
}> = Symbol(scope)

// Share only the node adapters. Slots and settings belong to each CcMarkdown instance.
const renderCode = ({ node }: { node: Code }) => (node.type === 'code_block' ? inject(context)!.code(node) : node.raw)
const renderFormula = ({ node }: { node: Formula }) => inject(context)!.formula(node)
const renderLiteral = ({ node }: { node: { raw: string } }) => node.raw
const components = {
  html_block: renderLiteral,
  html_inline: renderLiteral,
  code_block: renderCode,
  mermaid: renderCode,
  d2: renderCode,
  infographic: renderCode,
  image: ({ node }: ImageNodeProps) => node.alt,
  math_inline: renderFormula,
  math_block: renderFormula,
  checkbox_input: ({ node }: { node: { checked: boolean } }) =>
    h('input', { type: 'checkbox', checked: node.checked, disabled: true }),
  table: (table: Table) => inject(context)!.table(table),
}

let registered = false
export const CcMarkdown = defineComponent({
  name: 'CcMarkdown',
  props,
  setup(props, { slots }) {
    const ns = useNamespace('markdown')
    if (!registered) {
      setCustomComponents(scope, components)
      registered = true
    }
    provide(context, {
      code(node) {
        const { code: content, language } = node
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
      },
      formula(node) {
        return props.math
          ? h(CcMath, { content: node.content, inline: node.type === 'math_inline', unstyled: props.unstyled })
          : node.raw
      },
      table(table) {
        return h(TableNode, { ...table, tabindex: 0, class: [ns.e('table'), props.ui?.table] })
      },
    })
    return () => (
      <div class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
        <MarkdownRender
          content={props.content}
          customId={scope}
          mode="minimal"
          htmlPolicy="escape"
          customMarkdownIt={disableHtml}
          parseOptions={parseOptions}
          typewriter={false}
          fade={false}
          smoothStreaming={false}
        />
      </div>
    )
  },
})
