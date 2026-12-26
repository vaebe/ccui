import type { Slots, VNode } from 'vue'
import type {
  CopyableConfig,
  EditableConfig,
  EllipsisConfig,
  LinkProps,
  TextProps,
  TitleProps,
} from './typography-types'
import { computed, defineComponent, h, mergeProps, nextTick, onBeforeUnmount, ref, useAttrs, watch } from 'vue'
import { uiProps } from '../../shared/ui'
import { Check } from '@vaebe/ccui-icons/icons/check'
import { Copy } from '@vaebe/ccui-icons/icons/copy'
import { Edit } from '@vaebe/ccui-icons/icons/edit'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { linkProps, paragraphProps, textProps, titleProps } from './typography-types'
import './typography.scss'

const ns = useNamespace('typography')

function buildModifierClasses(props: TextProps) {
  return {
    [ns.b()]: true,
    [ns.m(props.type as string)]: !!props.type,
    [ns.m('disabled')]: props.disabled,
  }
}

function wrapWithDecorations(node: VNode | string, props: TextProps): VNode | string {
  let result: VNode | string = node
  if (props.code) {
    result = h('code', null, [result])
  }
  if (props.keyboard) {
    result = h('kbd', null, [result])
  }
  if (props.mark) {
    result = h('mark', null, [result])
  }
  if (props.underline) {
    result = h('u', null, [result])
  }
  if (props.delete) {
    result = h('del', null, [result])
  }
  if (props.strong) {
    result = h('strong', null, [result])
  }
  if (props.italic) {
    result = h('i', null, [result])
  }
  return result
}

function renderInner(slots: Slots, props: TextProps): VNode[] | VNode | string {
  const children = slots.default?.() ?? []
  if (children.length === 0) {
    return ''
  }
  if (children.length === 1) {
    return wrapWithDecorations(children[0], props) as VNode | string
  }
  return children.map((c) => wrapWithDecorations(c, props)) as VNode[]
}

// ── L-3.7 共享子能力：复制 / 编辑 / 截断 ───────────────────────────

function resolveConfig<T>(value: boolean | T | undefined, fallback: T): T | null {
  if (value === false || value === undefined) return null
  if (value === true) return fallback
  return value
}

function getSlotText(slots: Slots): string {
  const children = slots.default?.() ?? []
  return children
    .map((c) => {
      if (typeof c === 'string') return c
      if (typeof c.children === 'string') return c.children
      return ''
    })
    .join('')
}

// ─── Typography 主组件们 ────────────────────────────────────

// L-3.7：通用 Typography setup 工厂，复用 copy / edit / ellipsis 全部逻辑
// eslint-disable-next-line ts/explicit-function-return-type
function createTypographyComponent<Props extends typeof textProps>(
  name: string,
  propsDef: Props,
  tag: (props: TextProps) => string,
  extraClass?: (props: TextProps) => Record<string, boolean>,
) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: propsDef,
    emits: ['update:editable-text'],
    setup(rawProps, { slots, emit }) {
      const props = rawProps as unknown as TextProps
      // 显式 h 渲染不会自动继承 attrs；统一合并到根节点，保证 class、ARIA 和 data-* 可透传。
      const attrs = useAttrs()
      // copyable
      const copyConfig = computed<CopyableConfig | null>(() => resolveConfig(props.copyable, {} as CopyableConfig))
      const copied = ref(false)
      let copyResetTimer: number | null = null
      const triggerCopy = async () => {
        const cfg = copyConfig.value
        if (!cfg) return
        const text = cfg.text ?? getSlotText(slots)
        try {
          if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text)
          }
          copied.value = true
          cfg.onCopy?.(text)
          const delay = cfg.copyableDelay ?? 3000
          if (copyResetTimer !== null) clearTimeout(copyResetTimer)
          copyResetTimer = window.setTimeout(() => {
            copied.value = false
            copyResetTimer = null
          }, delay)
        } catch {}
      }

      // editable
      const editConfig = computed<EditableConfig | null>(() => resolveConfig(props.editable, {} as EditableConfig))
      const editing = ref(false)
      const editValue = ref('')
      const textareaRef = ref<HTMLTextAreaElement | null>(null)

      watch(
        () => editConfig.value?.editing,
        (v) => {
          if (typeof v === 'boolean') editing.value = v
        },
      )

      const startEdit = () => {
        const cfg = editConfig.value
        if (!cfg) return
        editValue.value = cfg.text ?? getSlotText(slots)
        editing.value = true
        cfg.onStart?.()
        nextTick(() => {
          textareaRef.value?.focus()
        })
      }
      const finishEdit = () => {
        const cfg = editConfig.value
        // 幂等守卫：Enter 已结束编辑后，textarea 卸载触发的 blur 会再次调用本函数，
        // 此时 editing 已为 false，直接 return 避免 onChange/onEnd/emit 重复触发
        if (!cfg || !editing.value) return
        editing.value = false
        cfg.onChange?.(editValue.value)
        cfg.onEnd?.()
        emit('update:editable-text', editValue.value)
      }
      const cancelEdit = () => {
        editing.value = false
        editConfig.value?.onCancel?.()
      }
      const onTextareaInput = (e: Event) => {
        editValue.value = (e.target as HTMLTextAreaElement).value
      }
      const onTextareaKeydown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          cancelEdit()
          return
        }
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault()
          finishEdit()
        }
      }

      // ellipsis
      const ellipsisConfig = computed<EllipsisConfig | null>(() => resolveConfig(props.ellipsis, {} as EllipsisConfig))
      const internalExpanded = ref(false)
      const expanded = computed(() => {
        const cfg = ellipsisConfig.value
        if (cfg && typeof cfg.expanded === 'boolean') return cfg.expanded
        return internalExpanded.value
      })
      const ellipsisRows = computed(() => ellipsisConfig.value?.rows ?? 1)
      const ellipsisExpandable = computed(() => {
        const cfg = ellipsisConfig.value
        if (!cfg) return false
        return cfg.expandable === true || cfg.expandable === 'collapsible'
      })
      const toggleExpand = () => {
        const cfg = ellipsisConfig.value
        if (!cfg) return
        const next = !expanded.value
        if (typeof cfg.expanded !== 'boolean') {
          internalExpanded.value = next
        }
        cfg.onExpand?.(next)
      }

      onBeforeUnmount(() => {
        if (copyResetTimer !== null) clearTimeout(copyResetTimer)
      })

      const cls = computed(() => ({
        ...buildModifierClasses(props as TextProps),
        ...(extraClass ? extraClass(props) : {}),
        [ns.m('ellipsis')]: !!ellipsisConfig.value && !expanded.value,
        [ns.m(`ellipsis-${Math.min(ellipsisRows.value, 6)}`)]:
          !!ellipsisConfig.value && !expanded.value && ellipsisRows.value > 1,
      }))

      // 让 role="button" 的 span 键盘可达：Enter / Space 触发与 onClick 相同的逻辑
      const onActivate = (handler: () => void) => (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handler()
        }
      }

      const renderCopyBtn = (): VNode | null => {
        const cfg = copyConfig.value
        if (!cfg) return null
        const tooltips = cfg.tooltips === false ? null : (cfg.tooltips ?? ['复制', '已复制'])
        const titleAttr = tooltips ? (copied.value ? tooltips[1] : tooltips[0]) : undefined
        if (slots['copy-icon']) {
          return (
            <span
              class={[ns.e('copy'), props.ui?.copy, copied.value && ns.is('copied')]}
              role="button"
              tabindex={0}
              title={titleAttr}
              aria-label={titleAttr || '复制'}
              onClick={triggerCopy}
              onKeydown={onActivate(triggerCopy)}
            >
              {slots['copy-icon']({ copied: copied.value })}
            </span>
          )
        }
        return (
          <span
            class={[ns.e('copy'), props.ui?.copy, copied.value && ns.is('copied')]}
            role="button"
            tabindex={0}
            title={titleAttr}
            aria-label={titleAttr || '复制'}
            onClick={triggerCopy}
            onKeydown={onActivate(triggerCopy)}
          >
            {copied.value ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          </span>
        )
      }

      const renderEditBtn = (): VNode | null => {
        const cfg = editConfig.value
        if (!cfg) return null
        const triggerTypes = cfg.triggerType ?? ['icon']
        if (!triggerTypes.includes('icon')) return null
        if (slots['edit-icon']) {
          return (
            <span
              class={[ns.e('edit'), props.ui?.edit]}
              role="button"
              tabindex={0}
              title={cfg.tooltip || undefined}
              aria-label={cfg.tooltip || '编辑'}
              onClick={startEdit}
              onKeydown={onActivate(startEdit)}
            >
              {slots['edit-icon']()}
            </span>
          )
        }
        return (
          <span
            class={[ns.e('edit'), props.ui?.edit]}
            role="button"
            tabindex={0}
            title={cfg.tooltip || undefined}
            aria-label={cfg.tooltip || '编辑'}
            onClick={startEdit}
            onKeydown={onActivate(startEdit)}
          >
            <Edit aria-hidden="true" />
          </span>
        )
      }

      const renderExpandBtn = (): VNode | null => {
        if (!ellipsisExpandable.value) return null
        if (expanded.value) {
          return (
            <span
              class={[ns.e('collapse'), props.ui?.collapse]}
              role="button"
              tabindex={0}
              onClick={toggleExpand}
              onKeydown={onActivate(toggleExpand)}
            >
              {slots['collapse-text'] ? slots['collapse-text']() : '收起'}
            </span>
          )
        }
        return (
          <span
            class={[ns.e('expand'), props.ui?.expand]}
            role="button"
            tabindex={0}
            onClick={toggleExpand}
            onKeydown={onActivate(toggleExpand)}
          >
            {slots['expand-text'] ? slots['expand-text']() : '展开'}
          </span>
        )
      }

      const renderEditingInput = (): VNode => {
        const cfg = editConfig.value!
        return (
          <textarea
            ref={textareaRef}
            class={[ns.e('edit-input'), props.ui?.editor]}
            value={editValue.value}
            maxlength={cfg.maxLength}
            onInput={onTextareaInput}
            onKeydown={onTextareaKeydown}
            onBlur={finishEdit}
          />
        )
      }

      const onTextClick = () => {
        const cfg = editConfig.value
        if (!cfg) return
        if ((cfg.triggerType ?? ['icon']).includes('text')) startEdit()
      }

      return () => {
        const tagName = tag(props)
        const ellipsisTitle = (() => {
          const cfg = ellipsisConfig.value
          if (!cfg || !cfg.tooltip || expanded.value) return undefined
          return typeof cfg.tooltip === 'string' ? cfg.tooltip : getSlotText(slots)
        })()

        if (editing.value && !props.disabled) {
          return h(
            tagName,
            mergeProps(attrs, { class: [cls.value, props.ui?.root], 'data-unstyled': props.unstyled || undefined }),
            [renderEditingInput()],
          )
        }

        const tagAttrs: Record<string, unknown> = {
          class: [cls.value, props.ui?.root],
          'data-unstyled': props.unstyled || undefined,
          'data-ellipsis-rows': ellipsisConfig.value ? ellipsisRows.value : undefined,
        }
        // 只有启用省略提示时才覆盖 title，避免 undefined 抹掉调用方的原生提示。
        if (ellipsisTitle !== undefined) tagAttrs.title = ellipsisTitle
        if (!props.disabled && editConfig.value && (editConfig.value.triggerType ?? ['icon']).includes('text')) {
          tagAttrs.onClick = onTextClick
        }
        if (props.disabled) tagAttrs['aria-disabled'] = 'true'
        if (!props.disabled && tagName === 'a') {
          const { href, target } = props as unknown as LinkProps
          // 未传组件 prop 时保留 attrs 中的值；显式 prop 仍由 Vue props 优先提供。
          if (href !== undefined) tagAttrs.href = href
          if (target !== undefined) tagAttrs.target = target
        }

        const children: (VNode | string)[] = []
        const inner = renderInner(slots, props as TextProps)
        if (ellipsisConfig.value && !expanded.value) children.push(h('span', { class: ns.e('clipped') }, [inner]))
        else if (Array.isArray(inner)) children.push(...inner)
        else children.push(inner)

        const editBtn = !props.disabled && renderEditBtn()
        const copyBtn = !props.disabled && renderCopyBtn()
        const expandBtn = !props.disabled && renderExpandBtn()
        if (expandBtn) children.push(expandBtn)
        if (editBtn) children.push(editBtn)
        if (copyBtn) children.push(copyBtn)

        return h(tagName, mergeProps(attrs, tagAttrs), children)
      }
    },
  })
}

export const Text = createTypographyComponent(
  'CTypographyText',
  textProps,
  () => 'span',
  () => ({ [ns.m('text')]: true }),
)

export const Paragraph = createTypographyComponent(
  'CTypographyParagraph',
  paragraphProps,
  () => 'div',
  () => ({ [ns.m('paragraph')]: true }),
)

export const Title = createTypographyComponent(
  'CTypographyTitle',
  titleProps,
  (props) => `h${(props as unknown as TitleProps).level}`,
  (props) => ({
    [ns.m('title')]: true,
    [ns.m(`title-${(props as unknown as TitleProps).level}`)]: true,
  }),
)

export const Link = createTypographyComponent(
  'CTypographyLink',
  linkProps,
  () => 'a',
  () => ({ [ns.m('link')]: true }),
)

export const Typography = defineComponent({
  name: 'CTypography',
  props: uiProps(),
  inheritAttrs: false,
  setup(props, { slots }) {
    const attrs = useAttrs()
    return () =>
      h(
        'article',
        mergeProps(attrs, { class: [ns.b(), props.ui?.root], 'data-unstyled': props.unstyled || undefined }),
        slots.default?.(),
      )
  },
})
