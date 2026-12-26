import type { VNode } from 'vue'
import type { DescriptionsItemProps, DescriptionsItem, DescriptionsProps } from './descriptions-types'
import { computed, defineComponent, Fragment } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { descriptionsProps } from './descriptions-types'
import './descriptions.scss'

interface ResolvedItem extends Partial<Pick<DescriptionsItemProps, 'ui' | 'unstyled'>> {
  className?: unknown
  label: VNode | string
  content: VNode | string | number
  span: number
  labelStyle?: Record<string, string | number>
  contentStyle?: Record<string, string | number>
}

function resolveFromSlots(children: VNode[] | undefined): ResolvedItem[] {
  if (!children) {
    return []
  }
  const flat: VNode[] = []
  children.forEach((child) => {
    if (child.type === Fragment && Array.isArray(child.children)) {
      ;(child.children as VNode[]).forEach((c) => flat.push(c))
    } else {
      flat.push(child)
    }
  })
  return flat
    .filter((c) => {
      const type = c.type as { name?: string } | undefined
      return type?.name === 'CcDescriptionsItem'
    })
    .map((c) => {
      const props = (c.props ?? {}) as Record<string, unknown>
      const itemSlots = (c.children ?? {}) as Record<string, () => VNode>
      const labelNode = typeof itemSlots.label === 'function' ? itemSlots.label() : ((props.label as string) ?? '')
      const defaultNode = typeof itemSlots.default === 'function' ? itemSlots.default() : ''
      return {
        className: props.class,
        ui: props.ui as DescriptionsItemProps['ui'],
        unstyled: props.unstyled === '' || !!props.unstyled,
        label: labelNode,
        content: defaultNode,
        span: Number(props.span ?? 1),
        labelStyle: (props.labelStyle ?? props['label-style']) as Record<string, string | number> | undefined,
        contentStyle: (props.contentStyle ?? props['content-style']) as Record<string, string | number> | undefined,
      }
    })
}

function resolveFromItems(items: DescriptionsItem[]): ResolvedItem[] {
  return items.map((it) => ({
    label: it.label ?? '',
    content: it.value ?? '',
    span: it.span ?? 1,
    labelStyle: it.labelStyle,
    contentStyle: it.contentStyle,
  }))
}

function normalizeSpan(value: number, fallback = 1): number {
  // Table colspan must be a finite positive integer; invalid public input falls back safely.
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : fallback
}

function chunkRows(items: ResolvedItem[], column: number): ResolvedItem[][] {
  // Keep the table grid valid for dynamic/invalid input instead of emitting zero-width cells.
  const safeColumn = normalizeSpan(column)
  const rows: ResolvedItem[][] = []
  let cur: ResolvedItem[] = []
  let used = 0
  items.forEach((item) => {
    const span = Math.min(normalizeSpan(item.span), safeColumn)
    if (used + span > safeColumn) {
      if (cur.length) {
        rows.push(cur)
      }
      cur = []
      used = 0
    }
    cur.push({ ...item, span })
    used += span
    if (used === safeColumn) {
      rows.push(cur)
      cur = []
      used = 0
    }
  })
  if (cur.length) {
    // 最后一行如果未填满，最后一项跨满剩余列
    cur[cur.length - 1] = { ...cur[cur.length - 1], span: cur[cur.length - 1].span + (safeColumn - used) }
    rows.push(cur)
  }
  return rows
}

export default defineComponent({
  name: 'CcDescriptions',
  props: descriptionsProps,
  setup(props: DescriptionsProps, { slots, attrs }) {
    const ns = useNamespace('descriptions')

    const items = (): ResolvedItem[] => {
      if (props.items && props.items.length) {
        return resolveFromItems(props.items)
      }
      const raw = slots.default?.() as VNode[] | undefined
      return resolveFromSlots(raw)
    }

    const cls = computed(() => ({
      [ns.b()]: true,
      [ns.m('bordered')]: props.bordered,
      [ns.m(props.size)]: props.size !== 'default',
      [ns.m(props.layout)]: true,
    }))

    const renderHeader = () => {
      if (!props.title && !props.extra && !slots.title && !slots.extra) {
        return null
      }
      return (
        <div class={[ns.e('header'), props.ui?.header]}>
          <div class={[ns.e('title'), props.ui?.title]}>{slots.title ? slots.title() : props.title}</div>
          {(props.extra || slots.extra) && (
            <div class={[ns.e('extra'), props.ui?.extra]}>{slots.extra ? slots.extra() : props.extra}</div>
          )}
        </div>
      )
    }

    return () => (
      <div {...attrs} data-unstyled={props.unstyled || undefined} class={[cls.value, props.ui?.root]}>
        {renderHeader()}
        <div class={[ns.e('view'), props.ui?.view]}>
          <table>
            <tbody>
              {chunkRows(items(), props.column).map((row, rIdx) => {
                if (props.layout === 'vertical') {
                  return (
                    <Fragment key={`r-${rIdx}`}>
                      <tr class={[ns.e('row'), props.ui?.row]}>
                        {row.map((it, idx) => (
                          <th
                            key={`l-${idx}`}
                            class={[ns.e('label'), props.ui?.label, it.className, it.ui?.root, it.ui?.label]}
                            data-unstyled={it.unstyled || undefined}
                            scope="col"
                            colspan={it.span}
                            style={it.labelStyle}
                          >
                            {it.label}
                            {props.colon && !props.bordered ? ':' : ''}
                          </th>
                        ))}
                      </tr>
                      <tr class={[ns.e('row'), props.ui?.row]}>
                        {row.map((it, idx) => (
                          <td
                            key={`c-${idx}`}
                            class={[ns.e('content'), props.ui?.content, it.className, it.ui?.root, it.ui?.content]}
                            data-unstyled={it.unstyled || undefined}
                            colspan={it.span}
                            style={it.contentStyle}
                          >
                            {it.content}
                          </td>
                        ))}
                      </tr>
                    </Fragment>
                  )
                }
                return (
                  <tr class={[ns.e('row'), props.ui?.row]} key={`r-${rIdx}`}>
                    {row.map((it, idx) => {
                      if (props.bordered) {
                        return (
                          <Fragment key={`p-${idx}`}>
                            <th
                              class={[ns.e('label'), props.ui?.label, it.className, it.ui?.root, it.ui?.label]}
                              data-unstyled={it.unstyled || undefined}
                              scope="row"
                              style={it.labelStyle}
                            >
                              {it.label}
                            </th>
                            <td
                              class={[ns.e('content'), props.ui?.content, it.className, it.ui?.root, it.ui?.content]}
                              data-unstyled={it.unstyled || undefined}
                              colspan={it.span * 2 - 1}
                              style={it.contentStyle}
                            >
                              {it.content}
                            </td>
                          </Fragment>
                        )
                      }
                      return (
                        <td
                          key={`c-${idx}`}
                          class={[ns.e('cell'), props.ui?.cell, it.className, it.ui?.root]}
                          data-unstyled={it.unstyled || undefined}
                          colspan={it.span}
                          style={it.contentStyle}
                        >
                          <span
                            class={[ns.e('label'), props.ui?.label, it.ui?.label]}
                            data-unstyled={it.unstyled || undefined}
                            style={it.labelStyle}
                          >
                            {it.label}
                            {props.colon ? ':' : ''}
                          </span>
                          <span
                            class={[ns.e('content'), props.ui?.content, it.ui?.content]}
                            data-unstyled={it.unstyled || undefined}
                          >
                            {it.content}
                          </span>
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    )
  },
})
