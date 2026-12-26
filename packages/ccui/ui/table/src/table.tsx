import { Remove } from '@vaebe/ccui-icons/icons/remove'
import { Add } from '@vaebe/ccui-icons/icons/add'
import type { CSSProperties, Slot, VNode, VNodeChild } from 'vue'
import type {
  TableCellRenderProps,
  TableColumn,
  TableColumnsCollector,
  TableFilterValue,
  TableFilters,
  TableProps,
  TableSelectionKey,
  TableSorter,
  TableSortOrder,
  TableSummaryFixed,
} from './table-types'
import {
  cloneVNode,
  Comment,
  computed,
  defineComponent,
  Fragment,
  h,
  isVNode,
  provide,
  ref,
  shallowRef,
  Text,
  triggerRef,
  watch,
} from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { tableColumnsCollectorKey, tableProps, tableSummaryCollectorKey } from './table-types'
import './table.scss'

interface OrderedColumn {
  column: TableColumn
  originalIndex: number
}

function getColumnKey(column: TableColumn, index: number): string {
  if (column.key) {
    return column.key
  }
  if (Array.isArray(column.dataIndex)) {
    return column.dataIndex.join('.')
  }
  return column.dataIndex || String(index)
}

function getValueByPath(record: any, path?: string | Array<string | number>): any {
  if (!path) {
    return undefined
  }
  const keys = Array.isArray(path) ? path : path.split('.')
  return keys.reduce((value, key) => value?.[key], record)
}

function getRowKey(record: any, index: number, rowKey: TableProps['rowKey']): string | number {
  if (typeof rowKey === 'function') {
    return rowKey(record, index)
  }
  const value = getValueByPath(record, rowKey)
  if (typeof value === 'string' || typeof value === 'number') {
    return value
  }
  return index
}

function compareValues(a: any, b: any): number {
  if (a === b) {
    return 0
  }
  if (a === undefined || a === null) {
    return -1
  }
  if (b === undefined || b === null) {
    return 1
  }
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b
  }
  return String(a).localeCompare(String(b))
}

function toPx(value: string | number | undefined): number {
  if (value === undefined) {
    return 0
  }
  if (typeof value === 'number') {
    return value
  }
  const match = String(value).match(/^([\d.]+)px$/)
  return match ? Number(match[1]) : 0
}

function widthStyle(value: string | number | undefined): string | undefined {
  if (value === undefined) {
    return undefined
  }
  return typeof value === 'number' ? `${value}px` : String(value)
}

export default defineComponent({
  name: 'CTable',
  props: tableProps,
  emits: ['change', 'update:filters', 'update:sorter', 'update:selectedRowKeys', 'update:expandedRowKeys', 'expand'],
  setup(props: TableProps, { emit, slots }) {
    const ns = useNamespace('table')
    const innerFilters = ref<TableFilters>({})
    const innerSorter = ref<TableSorter>({ order: null })
    const innerSelectedRowKeys = ref<TableSelectionKey[]>([])
    const innerExpandedRowKeys = ref<TableSelectionKey[]>([])

    // L-2.12 模板式列收集：`<c-table-column>` / `<c-table-column-group>` 在挂载时调用 register。
    // shallowRef + 手动 trigger 比 reactive Map 更稳，避免深层代理串扰 column 对象。
    const collectedEntries = new Map<symbol, { column: TableColumn; order: number; declarationOrder?: number }>()
    const collectedColumns = shallowRef<TableColumn[]>([])
    const recomputeCollected = () => {
      const entries = Array.from(collectedEntries.values()).sort((a, b) => a.order - b.order)
      const declarativeEntries = entries
        .filter((entry) => entry.declarationOrder !== undefined)
        .sort((a, b) => a.declarationOrder! - b.declarationOrder!)
      let declarativeIndex = 0
      // 只替换顶层 TableColumn 原本占据的位置，使其可重排，同时不改变 ColumnGroup 的既有位置。
      collectedColumns.value = entries.map((entry) =>
        entry.declarationOrder === undefined ? entry.column : declarativeEntries[declarativeIndex++].column,
      )
      triggerRef(collectedColumns)
    }
    const collector: TableColumnsCollector = {
      register(id, column, order) {
        collectedEntries.set(id, { column, order })
        recomputeCollected()
      },
      updateOrder(id, declarationOrder) {
        const entry = collectedEntries.get(id)
        // 相同顺序必须保持 no-op，否则子列更新会反复触发父 Table 重渲染。
        if (!entry || entry.declarationOrder === declarationOrder) return
        entry.declarationOrder = declarationOrder
        recomputeCollected()
      },
      refresh(id) {
        // 已卸载列的延迟刷新应保持 no-op，不能重新创建注册项。
        if (!collectedEntries.has(id)) return
        recomputeCollected()
      },
      unregister(id) {
        collectedEntries.delete(id)
        recomputeCollected()
      },
    }
    provide(tableColumnsCollectorKey, collector)

    interface SummaryEntry {
      id: symbol
      slot: Slot | null
      fixed: TableSummaryFixed
      attrs: Record<string, unknown>
      order: number
      registrationOrder: number
    }
    const summaryEntries = new Map<symbol, SummaryEntry>()
    const collectedSummaries = shallowRef<SummaryEntry[]>([])
    let summaryRegistrationOrder = 0
    /** 复制并排序实例快照，使 slot/attrs 原地更新也能通知 Table render 重新选择当前 Summary。 */
    const recomputeSummary = () => {
      collectedSummaries.value = Array.from(summaryEntries.values())
        .sort((a, b) => a.order - b.order || a.registrationOrder - b.registrationOrder)
        .map((entry) => ({ ...entry }))
    }
    provide(tableSummaryCollectorKey, {
      register(id, slot, fixed, attrs, order) {
        summaryEntries.set(id, {
          id,
          slot,
          fixed,
          attrs,
          order: order ?? Number.MAX_SAFE_INTEGER,
          registrationOrder: ++summaryRegistrationOrder,
        })
        recomputeSummary()
      },
      update(id, slot, fixed, attrs, order) {
        const entry = summaryEntries.get(id)
        if (!entry) return
        entry.slot = slot
        entry.fixed = fixed
        entry.attrs = attrs
        entry.order = order ?? Number.MAX_SAFE_INTEGER
        recomputeSummary()
      },
      unregister(id) {
        if (!summaryEntries.delete(id)) return
        recomputeSummary()
      },
    })

    // 与 `columns` prop 互斥：prop 非空时优先用 prop，否则用收集到的模板式列。
    const effectiveColumns = computed<TableColumn[]>(() =>
      props.columns && props.columns.length > 0 ? props.columns : collectedColumns.value,
    )

    // 把带 children 的列（来自 ColumnGroup）展平为叶子列，用于 tbody 渲染 + 数据计算。
    const flattenLeafColumns = (columns: TableColumn[]): TableColumn[] => {
      const leaves: TableColumn[] = []
      const walk = (list: TableColumn[]) => {
        list.forEach((column) => {
          if (column.children && column.children.length > 0) {
            walk(column.children)
          } else {
            leaves.push(column)
          }
        })
      }
      walk(columns)
      return leaves
    }

    const leafColumns = computed<TableColumn[]>(() => flattenLeafColumns(effectiveColumns.value))

    // 是否存在分组（任一顶层列带 children）—— 决定 thead 是否双行渲染。
    const hasColumnGroup = computed(() =>
      effectiveColumns.value.some((column) => column.children && column.children.length > 0),
    )

    watch(
      () => props.rowSelection,
      (rowSelection, previousRowSelection) => {
        if (rowSelection?.selectedRowKeys !== undefined) {
          innerSelectedRowKeys.value = [...rowSelection.selectedRowKeys]
          return
        }
        // defaultSelectedRowKeys 只在配置首次出现时生效；仅替换回调或 guard 不应抹掉用户选择。
        if (!previousRowSelection && rowSelection?.defaultSelectedRowKeys) {
          innerSelectedRowKeys.value = [...rowSelection.defaultSelectedRowKeys]
        }
      },
      { immediate: true, deep: true },
    )

    watch(
      () => props.expandable,
      (expandable, previousExpandable) => {
        if (expandable?.expandedRowKeys !== undefined) {
          innerExpandedRowKeys.value = [...expandable.expandedRowKeys]
          return
        }
        // 默认展开值只初始化一次；动态替换回调时保留当前非受控展开状态。
        if (!previousExpandable && expandable?.defaultExpandAllRows) {
          innerExpandedRowKeys.value = props.dataSource.map((record, index) => getRowKey(record, index, props.rowKey))
          return
        }
        if (!previousExpandable && expandable?.defaultExpandedRowKeys) {
          innerExpandedRowKeys.value = [...expandable.defaultExpandedRowKeys]
        }
      },
      { immediate: true, deep: true },
    )

    const orderedColumns = computed<OrderedColumn[]>(() => {
      const left: OrderedColumn[] = []
      const middle: OrderedColumn[] = []
      const right: OrderedColumn[] = []
      leafColumns.value.forEach((column, originalIndex) => {
        if (column.fixed === 'left') {
          left.push({ column, originalIndex })
        } else if (column.fixed === 'right') {
          right.push({ column, originalIndex })
        } else {
          middle.push({ column, originalIndex })
        }
      })
      return [...left, ...middle, ...right]
    })

    const hasLeftFixed = computed(() => leafColumns.value.some((column) => column.fixed === 'left'))
    const hasRightFixed = computed(() => leafColumns.value.some((column) => column.fixed === 'right'))

    const isSelectionEnabled = computed(() => Boolean(props.rowSelection))
    const isExpandableEnabled = computed(() => Boolean(props.expandable?.expandedRowRender))

    const selectionFixed = computed(() => isSelectionEnabled.value && (props.rowSelection?.fixed || hasLeftFixed.value))

    const expandColumnFixed = computed(
      () => isExpandableEnabled.value && (props.expandable?.fixed || hasLeftFixed.value),
    )

    const selectionWidthPx = computed(() => {
      if (!isSelectionEnabled.value) {
        return 0
      }
      const w = props.rowSelection?.columnWidth
      return toPx(w === undefined ? 48 : w)
    })

    const expandWidthPx = computed(() => {
      if (!isExpandableEnabled.value) {
        return 0
      }
      const w = props.expandable?.columnWidth
      return toPx(w === undefined ? 48 : w)
    })

    const fixedLeftOffsets = computed<number[]>(() => {
      const offsets: number[] = []
      let acc = 0
      acc += selectionFixed.value ? selectionWidthPx.value : 0
      acc += expandColumnFixed.value ? expandWidthPx.value : 0
      orderedColumns.value.forEach(({ column }) => {
        if (column.fixed === 'left') {
          offsets.push(acc)
          acc += toPx(column.width)
        } else {
          offsets.push(0)
        }
      })
      return offsets
    })

    const fixedRightOffsets = computed<number[]>(() => {
      const offsets: number[] = orderedColumns.value.map(() => 0)
      let acc = 0
      for (let i = orderedColumns.value.length - 1; i >= 0; i--) {
        const { column } = orderedColumns.value[i]
        if (column.fixed === 'right') {
          offsets[i] = acc
          acc += toPx(column.width)
        }
      }
      return offsets
    })

    const cls = computed(() => ({
      [ns.b()]: true,
      [ns.m(props.size)]: props.size !== 'default',
      [ns.m('bordered')]: props.bordered,
      [ns.m('loading')]: props.loading,
      [ns.m('has-fixed-left')]: hasLeftFixed.value || selectionFixed.value || expandColumnFixed.value,
      [ns.m('has-fixed-right')]: hasRightFixed.value,
    }))

    const containerStyle = computed<CSSProperties>(() => {
      const style: CSSProperties = {}
      if (props.scroll?.x) {
        style.overflowX = 'auto'
      }
      if (props.scroll?.y) {
        style.maxHeight = widthStyle(props.scroll.y)
        style.overflowY = 'auto'
      }
      return style
    })

    const tableStyle = computed<CSSProperties>(() => {
      const style: CSSProperties = {}
      if (props.scroll?.x) {
        style.minWidth = widthStyle(props.scroll.x)
      }
      return style
    })

    /** 返回当前列集合中的有效排序器，避免动态列继续引用已移除或已替换的列对象。 */
    const activeSorter = computed<TableSorter>(() => {
      const controlledIndex = leafColumns.value.findIndex((column) => column.sortOrder !== undefined)
      if (controlledIndex >= 0) {
        const column = leafColumns.value[controlledIndex]
        return {
          column,
          columnKey: getColumnKey(column, controlledIndex),
          order: column.sortOrder ?? null,
        }
      }
      if (!innerSorter.value.columnKey || !innerSorter.value.order) {
        return innerSorter.value
      }
      const currentIndex = leafColumns.value.findIndex(
        (column, index) => getColumnKey(column, index) === innerSorter.value.columnKey,
      )
      const column = leafColumns.value[currentIndex]
      return column?.sorter
        ? { column, columnKey: innerSorter.value.columnKey, order: innerSorter.value.order }
        : { order: null }
    })

    /** 只保留当前列的过滤状态，并让列上的受控值覆盖内部状态。 */
    const activeFilters = computed<TableFilters>(() => {
      const filters: TableFilters = {}
      leafColumns.value.forEach((column, index) => {
        const key = getColumnKey(column, index)
        if (column.filteredValue !== undefined) {
          filters[key] = column.filteredValue
        } else if (innerFilters.value[key] !== undefined) {
          filters[key] = innerFilters.value[key]
        }
      })
      return filters
    })

    /** 按给定过滤状态筛选当前数据源，供渲染和事件快照共用。 */
    const getFilteredData = (filters: TableFilters) => {
      return props.dataSource.filter((record) => {
        return leafColumns.value.every((column, index) => {
          const values = filters[getColumnKey(column, index)]
          if (!values?.length) {
            return true
          }
          return values.includes(getValueByPath(record, column.dataIndex))
        })
      })
    }

    const filteredData = computed(() => getFilteredData(activeFilters.value))

    /** 按给定排序器返回新数组，避免排序事件修改原始 dataSource。 */
    const getSortedData = (data: any[], sorter: TableSorter) => {
      const { column, order } = sorter
      if (!column || !order || !column.sorter) {
        return data
      }
      const factor = order === 'ascend' ? 1 : -1
      return [...data].sort((a, b) => {
        const result =
          typeof column.sorter === 'function'
            ? column.sorter(a, b)
            : compareValues(getValueByPath(a, column.dataIndex), getValueByPath(b, column.dataIndex))
        return result * factor
      })
    }

    const sortedData = computed(() => getSortedData(filteredData.value, activeSorter.value))

    const selectedRowKeySet = computed(() => new Set(props.rowSelection?.selectedRowKeys ?? innerSelectedRowKeys.value))

    const expandedRowKeySet = computed(() => new Set(props.expandable?.expandedRowKeys ?? innerExpandedRowKeys.value))

    /**
     * 字符串 rowKey 缺失时使用原数据位置作为稳定回退；函数式 rowKey 仍接收当前展示索引，
     * 保持其排序/过滤后的既有回调契约。
     */
    const getRecordKey = (record: any, displayIndex: number) => {
      if (typeof props.rowKey === 'function') {
        return getRowKey(record, displayIndex, props.rowKey)
      }
      const sourceIndex = props.dataSource.indexOf(record)
      return getRowKey(record, sourceIndex >= 0 ? sourceIndex : displayIndex, props.rowKey)
    }

    const getSelectionRows = (selectedKeys: TableSelectionKey[]) => {
      const keySet = new Set(selectedKeys)
      return sortedData.value.filter((record, index) => keySet.has(getRecordKey(record, index)))
    }

    const getRowSelectionProps = (record: any) => props.rowSelection?.getCheckboxProps?.(record) ?? {}

    const isRowSelectionDisabled = (record: any) => Boolean(getRowSelectionProps(record).disabled)

    const selectableDisplayRows = computed(() =>
      sortedData.value
        .map((record, index) => ({ record, index, key: getRecordKey(record, index) }))
        .filter(({ record }) => !isRowSelectionDisabled(record)),
    )

    const selectedDisplayRowKeys = computed(() =>
      selectableDisplayRows.value.map(({ key }) => key).filter((key) => selectedRowKeySet.value.has(key)),
    )

    const isAllDisplayRowsSelected = computed(
      () =>
        selectableDisplayRows.value.length > 0 &&
        selectedDisplayRowKeys.value.length === selectableDisplayRows.value.length,
    )

    const isSomeDisplayRowsSelected = computed(
      () => selectedDisplayRowKeys.value.length > 0 && !isAllDisplayRowsSelected.value,
    )

    const updateSelectedRowKeys = (nextKeys: TableSelectionKey[], selectedRows: any[], callback?: () => void) => {
      if (!props.rowSelection?.selectedRowKeys) {
        innerSelectedRowKeys.value = nextKeys
      }
      emit('update:selectedRowKeys', nextKeys)
      props.rowSelection?.onChange?.(nextKeys, selectedRows)
      callback?.()
    }

    const handleSelectRow = (record: any, rowIndex: number, checked: boolean) => {
      if (!props.rowSelection || isRowSelectionDisabled(record)) {
        return
      }
      const key = getRecordKey(record, rowIndex)
      const selectedKeys = selectedRowKeySet.value
      const nextKeys =
        props.rowSelection.type === 'radio'
          ? checked
            ? [key]
            : []
          : checked
            ? [...selectedKeys, key]
            : [...selectedKeys].filter((selectedKey) => selectedKey !== key)
      const selectedRows = getSelectionRows(nextKeys)
      updateSelectedRowKeys(nextKeys, selectedRows, () => {
        props.rowSelection?.onSelect?.(record, checked, selectedRows)
      })
    }

    const handleSelectAll = (checked: boolean) => {
      if (!props.rowSelection || props.rowSelection.type === 'radio') {
        return
      }
      const changeableKeys = selectableDisplayRows.value.map(({ key }) => key)
      const currentKeys = selectedRowKeySet.value
      const nextKeys = checked
        ? Array.from(new Set([...currentKeys, ...changeableKeys]))
        : [...currentKeys].filter((key) => !changeableKeys.includes(key))
      const selectedRows = getSelectionRows(nextKeys)
      updateSelectedRowKeys(nextKeys, selectedRows, () => {
        props.rowSelection?.onSelectAll?.(
          checked,
          selectedRows,
          selectableDisplayRows.value.map(({ record }) => record),
        )
      })
    }

    const setExpandedRowKeys = (nextKeys: TableSelectionKey[], record: any, expanded: boolean) => {
      if (!props.expandable?.expandedRowKeys) {
        innerExpandedRowKeys.value = nextKeys
      }
      emit('update:expandedRowKeys', nextKeys)
      emit('expand', expanded, record)
      props.expandable?.onChange?.(nextKeys)
      props.expandable?.onExpand?.(expanded, record)
    }

    const isRowExpandable = (record: any) =>
      props.expandable?.rowExpandable ? props.expandable.rowExpandable(record) : true

    const hasTreeChildren = (record: any) => {
      const children = record[props.childrenColumnName]
      return Array.isArray(children) && children.length > 0
    }

    const toggleExpand = (record: any, key: TableSelectionKey) => {
      // 支持 expandable row 和树形展开
      if (!isExpandableEnabled.value && !hasTreeChildren(record)) {
        return
      }
      if (isExpandableEnabled.value && !isRowExpandable(record)) {
        return
      }
      const expanded = expandedRowKeySet.value.has(key)
      const nextKeys = expanded
        ? [...expandedRowKeySet.value].filter((k) => k !== key)
        : [...expandedRowKeySet.value, key]
      setExpandedRowKeys(nextKeys, record, !expanded)
    }

    /** 发出一次与本次操作目标一致的快照，受控 props 尚未回写时也不会回退到旧状态。 */
    const emitChange = (filters: TableFilters, sorter: TableSorter) => {
      emit('change', filters, sorter, getSortedData(getFilteredData(filters), sorter))
    }

    /** 计算并提交下一排序状态；内部状态仍用于非受控列。 */
    const handleSort = (column: TableColumn, originalIndex: number) => {
      if (!column.sorter) {
        return
      }
      const columnKey = getColumnKey(column, originalIndex)
      const current = activeSorter.value.columnKey === columnKey ? activeSorter.value.order : null
      const nextOrder: TableSortOrder = current === 'ascend' ? 'descend' : current === 'descend' ? null : 'ascend'
      const sorter = { column: nextOrder ? column : undefined, columnKey, order: nextOrder }
      innerSorter.value = sorter
      emit('update:sorter', sorter)
      emitChange(activeFilters.value, sorter)
    }

    /** 计算并提交下一过滤状态，同时保留其他当前有效列的过滤值。 */
    const handleFilter = (column: TableColumn, originalIndex: number, values: TableFilterValue[]) => {
      const key = getColumnKey(column, originalIndex)
      innerFilters.value = { ...innerFilters.value, [key]: values }
      const filters = { ...activeFilters.value, [key]: values }
      emit('update:filters', filters)
      emitChange(filters, activeSorter.value)
    }

    const renderCell = (record: any, rowIndex: number, column: TableColumn) => {
      const text = getValueByPath(record, column.dataIndex)
      const scope = { text, record, index: rowIndex, column }
      if (slots.bodyCell) {
        return slots.bodyCell(scope)
      }
      if (column.customRender) {
        return column.customRender(scope)
      }
      return text
    }

    const fixedCellStyle = (orderedIndex: number, column: TableColumn, base?: CSSProperties): CSSProperties => {
      const style: CSSProperties = { ...base }
      if (column.width !== undefined) {
        style.width = widthStyle(column.width)
      }
      if (column.fixed === 'left') {
        style.position = 'sticky'
        style.left = `${fixedLeftOffsets.value[orderedIndex]}px`
        style.zIndex = 2
      } else if (column.fixed === 'right') {
        style.position = 'sticky'
        style.right = `${fixedRightOffsets.value[orderedIndex]}px`
        style.zIndex = 2
      }
      return style
    }

    const renderSelectionHeader = () => {
      if (!isSelectionEnabled.value) {
        return null
      }
      const { columnWidth, hideSelectAll, type } = props.rowSelection!
      const style: CSSProperties = { width: widthStyle(columnWidth) }
      if (selectionFixed.value) {
        style.position = 'sticky'
        style.left = '0px'
        style.zIndex = 3
      }
      return h(
        'th',
        {
          key: '__selection__',
          class: [ns.e('th'), ns.e('selection-cell'), selectionFixed.value && ns.em('cell', 'fixed-left')],
          style,
        },
        type === 'radio' || hideSelectAll
          ? undefined
          : h('input', {
              class: [ns.e('selection-input'), isSomeDisplayRowsSelected.value && ns.em('selection-input', 'mixed')],
              type: 'checkbox',
              checked: isAllDisplayRowsSelected.value,
              disabled: selectableDisplayRows.value.length === 0,
              'aria-label': 'Select all rows',
              onClick: (event: MouseEvent) => event.stopPropagation(),
              onChange: (event: Event) => handleSelectAll((event.target as HTMLInputElement).checked),
              // indeterminate 只能通过 JS property 设置（无法用 attribute），
              // 在挂载/更新时同步原生半选状态，让屏幕阅读器能播报“部分选中”
              onVnodeMounted: (vnode: VNode) => {
                ;(vnode.el as HTMLInputElement).indeterminate = isSomeDisplayRowsSelected.value
              },
              onVnodeUpdated: (vnode: VNode) => {
                ;(vnode.el as HTMLInputElement).indeterminate = isSomeDisplayRowsSelected.value
              },
            }),
      )
    }

    const renderSelectionCell = (record: any, rowIndex: number) => {
      if (!isSelectionEnabled.value) {
        return null
      }
      const rowSelection = props.rowSelection!
      const key = getRecordKey(record, rowIndex)
      const checkboxProps = getRowSelectionProps(record)
      const style: CSSProperties = {}
      if (selectionFixed.value) {
        style.position = 'sticky'
        style.left = '0px'
        style.zIndex = 1
      }
      return h(
        'td',
        {
          key: '__selection__',
          class: [ns.e('td'), ns.e('selection-cell'), selectionFixed.value && ns.em('cell', 'fixed-left')],
          style,
        },
        h('input', {
          ...checkboxProps,
          class: ns.e('selection-input'),
          type: rowSelection.type === 'radio' ? 'radio' : 'checkbox',
          checked: selectedRowKeySet.value.has(key),
          disabled: checkboxProps.disabled,
          'aria-label': 'Select row',
          onClick: (event: MouseEvent) => event.stopPropagation(),
          onChange: (event: Event) => handleSelectRow(record, rowIndex, (event.target as HTMLInputElement).checked),
        }),
      )
    }

    const renderExpandHeader = () => {
      if (!isExpandableEnabled.value) {
        return null
      }
      const style: CSSProperties = { width: widthStyle(props.expandable?.columnWidth ?? 48) }
      if (expandColumnFixed.value) {
        style.position = 'sticky'
        style.left = `${selectionFixed.value ? selectionWidthPx.value : 0}px`
        style.zIndex = 3
      }
      return h(
        'th',
        {
          key: '__expand__',
          class: [ns.e('th'), ns.e('expand-cell'), expandColumnFixed.value && ns.em('cell', 'fixed-left')],
          style,
        },
        '',
      )
    }

    const renderExpandCell = (record: any, rowIndex: number, key: TableSelectionKey) => {
      if (!isExpandableEnabled.value) {
        return null
      }
      const expandable = isRowExpandable(record)
      const expanded = expandedRowKeySet.value.has(key)
      const style: CSSProperties = {}
      if (expandColumnFixed.value) {
        style.position = 'sticky'
        style.left = `${selectionFixed.value ? selectionWidthPx.value : 0}px`
        style.zIndex = 1
      }
      return h(
        'td',
        {
          key: '__expand__',
          class: [ns.e('td'), ns.e('expand-cell'), expandColumnFixed.value && ns.em('cell', 'fixed-left')],
          style,
          onClick: (event: MouseEvent) => event.stopPropagation(),
        },
        [
          expandable
            ? h(
                'button',
                {
                  type: 'button',
                  class: [ns.e('expand-icon'), expanded && ns.em('expand-icon', 'expanded')],
                  'aria-label': expanded ? 'Collapse row' : 'Expand row',
                  'aria-expanded': expanded,
                  onClick: (event: MouseEvent) => {
                    event.stopPropagation()
                    toggleExpand(record, key)
                  },
                },
                h(expanded ? Remove : Add, { size: 12, 'aria-hidden': 'true' }),
              )
            : null,
        ],
      )
    }

    const renderFilter = (column: TableColumn, originalIndex: number) => {
      if (!column.filters?.length) {
        return null
      }
      const key = getColumnKey(column, originalIndex)
      const selected = activeFilters.value[key] ?? []
      const options = [
        ...(column.filterMultiple === false ? [h('option', { value: '' }, 'All')] : []),
        ...column.filters.map((item, filterIndex) =>
          h('option', { key: String(item.value), value: String(filterIndex) }, item.text),
        ),
      ]
      return h(
        'select',
        {
          class: ns.e('filter'),
          value:
            column.filterMultiple === false
              ? selected.length
                ? (() => {
                    // 防止 findIndex 返回 -1（受控旧值已不在 filters 中），回退到 'All' 选项（value=''）
                    const idx = column.filters.findIndex((item) => item.value === selected[0])
                    return idx >= 0 ? String(idx) : ''
                  })()
                : ''
              : selected
                  .map((value) => column.filters!.findIndex((item) => item.value === value))
                  .filter((idx) => idx >= 0)
                  .map(String),
          multiple: column.filterMultiple !== false,
          'aria-label': `Filter by ${column.title}`,
          onClick: (event: MouseEvent) => event.stopPropagation(),
          onKeydown: (event: KeyboardEvent) => event.stopPropagation(),
          onChange: (event: Event) => {
            const target = event.target as HTMLSelectElement
            const values =
              column.filterMultiple === false
                ? target.value === ''
                  ? []
                  : [column.filters![Number(target.value)].value]
                : Array.from(target.selectedOptions).map((option) => column.filters![Number(option.value)].value)
            handleFilter(column, originalIndex, values)
          },
        },
        options,
      )
    }

    const countLeaves = (column: TableColumn): number => {
      if (!column.children || column.children.length === 0) return 1
      return column.children.reduce((sum, child) => sum + countLeaves(child), 0)
    }

    // 渲染一个 leaf 列的 th（复用于单行 thead 和分组 thead 的子行 / 组外 leaf 列）。
    const renderLeafTh = (
      column: TableColumn,
      originalIndex: number,
      orderedIndex: number,
      extraAttrs?: Record<string, any>,
    ): VNodeChild => {
      const key = getColumnKey(column, originalIndex)
      const sortOrder = activeSorter.value.columnKey === key ? activeSorter.value.order : null
      const headerContent = slots.headerCell ? slots.headerCell({ column, index: originalIndex }) : column.title
      const headerCellProps: TableCellRenderProps = column.onHeaderCell ? column.onHeaderCell(column) : {}
      if (headerCellProps.colSpan === 0 || headerCellProps.rowSpan === 0) {
        return null
      }
      return h(
        'th',
        {
          key,
          ...extraAttrs,
          class: [
            ns.e('th'),
            column.align && ns.em('th', column.align),
            column.sorter && ns.em('th', 'sortable'),
            sortOrder && ns.em('th', sortOrder),
            column.fixed === 'left' && ns.em('cell', 'fixed-left'),
            column.fixed === 'right' && ns.em('cell', 'fixed-right'),
            props.ui?.headerCell,
            headerCellProps.class,
          ],
          style: fixedCellStyle(orderedIndex, column, headerCellProps.style),
          rowspan: headerCellProps.rowSpan ?? extraAttrs?.rowspan,
          colspan: headerCellProps.colSpan ?? extraAttrs?.colspan,
          tabindex: column.sorter ? 0 : undefined,
          'aria-sort': column.sorter
            ? sortOrder === 'ascend'
              ? 'ascending'
              : sortOrder === 'descend'
                ? 'descending'
                : 'none'
            : undefined,
          onClick: () => handleSort(column, originalIndex),
          onKeydown: (event: KeyboardEvent) => {
            if (!column.sorter || (event.key !== 'Enter' && event.key !== ' ')) return
            event.preventDefault()
            handleSort(column, originalIndex)
          },
        },
        [
          h('div', { class: ns.e('title') }, [
            h('span', null, headerContent),
            column.sorter ? h('span', { class: ns.e('sorter') }) : null,
          ]),
          renderFilter(column, originalIndex),
        ],
      )
    }

    const renderHeader = () => {
      if (!props.showHeader) {
        return null
      }
      // 单行 thead（无分组）—— 走原路径，与历史 DOM 完全一致。
      if (!hasColumnGroup.value) {
        return h(
          'thead',
          { class: [ns.e('thead'), props.ui?.header, props.classNames?.header], style: props.styles?.header },
          h('tr', null, [
            renderSelectionHeader(),
            renderExpandHeader(),
            ...orderedColumns.value.map(({ column, originalIndex }, orderedIndex) =>
              renderLeafTh(column, originalIndex, orderedIndex),
            ),
          ]),
        )
      }

      // 多行 thead（含分组）—— top row 渲染顶层列（group 用 colspan，leaf 用 rowspan=2）；
      // bottom row 渲染所有 group 的子叶子列。
      // leafColumns 与顶层列的对应关系：按 effectiveColumns 顺序，依次铺开每个顶层列的叶子。
      const topColumns = effectiveColumns.value

      // 计算每个 leaf 在 orderedColumns 中的位置（用于 fixedCellStyle）。
      const leafToOrderedIndex = new Map<TableColumn, number>()
      orderedColumns.value.forEach(({ column }, orderedIndex) => {
        leafToOrderedIndex.set(column, orderedIndex)
      })

      // 在 leafColumns 中查找原始 index。
      const leafToOriginalIndex = new Map<TableColumn, number>()
      leafColumns.value.forEach((column, index) => {
        leafToOriginalIndex.set(column, index)
      })

      const topRow: VNodeChild[] = [renderSelectionHeader(), renderExpandHeader()]
      const bottomRow: VNodeChild[] = []

      topColumns.forEach((column, topIndex) => {
        if (column.children && column.children.length > 0) {
          // 组标题：colspan = 子叶子数，自身不可排序 / 不带 filter。
          const headerCellProps: TableCellRenderProps = column.onHeaderCell ? column.onHeaderCell(column) : {}
          const leafCount = countLeaves(column)
          topRow.push(
            h(
              'th',
              {
                key: `__group_${topIndex}`,
                class: [
                  ns.e('th'),
                  ns.em('th', 'group'),
                  column.align && ns.em('th', column.align),
                  column.fixed === 'left' && ns.em('cell', 'fixed-left'),
                  column.fixed === 'right' && ns.em('cell', 'fixed-right'),
                  props.ui?.headerCell,
                  headerCellProps.class,
                ],
                scope: 'colgroup',
                style: headerCellProps.style,
                colspan: leafCount,
              },
              h('div', { class: ns.e('title') }, [h('span', null, column.title)]),
            ),
          )
          // 该 group 下所有叶子放到 bottom row。
          const collectLeaves = (col: TableColumn): TableColumn[] => {
            if (!col.children || col.children.length === 0) return [col]
            return col.children.flatMap(collectLeaves)
          }
          collectLeaves(column).forEach((leaf) => {
            const orderedIndex = leafToOrderedIndex.get(leaf) ?? 0
            const originalIndex = leafToOriginalIndex.get(leaf) ?? 0
            bottomRow.push(renderLeafTh(leaf, originalIndex, orderedIndex))
          })
        } else {
          // 顶层 leaf：rowspan=2 跨两行。
          const orderedIndex = leafToOrderedIndex.get(column) ?? 0
          const originalIndex = leafToOriginalIndex.get(column) ?? 0
          topRow.push(renderLeafTh(column, originalIndex, orderedIndex, { rowspan: 2 }))
        }
      })

      return h(
        'thead',
        { class: [ns.e('thead'), props.ui?.header, props.classNames?.header], style: props.styles?.header },
        [h('tr', null, topRow), h('tr', null, bottomRow)],
      )
    }

    const totalColumnCount = computed(
      () => orderedColumns.value.length + (isSelectionEnabled.value ? 1 : 0) + (isExpandableEnabled.value ? 1 : 0),
    )

    const renderEmpty = () =>
      h('tr', { class: ns.e('empty-row') }, [
        h(
          'td',
          {
            class: [ns.e('empty'), props.ui?.empty],
            colspan: Math.max(1, totalColumnCount.value),
          },
          slots.empty ? slots.empty() : 'No data',
        ),
      ])

    const renderExpandedRow = (record: any, rowIndex: number, key: TableSelectionKey): VNodeChild => {
      if (!isExpandableEnabled.value || !expandedRowKeySet.value.has(key)) {
        return null
      }
      return h(
        'tr',
        { key: `${key}__expanded`, class: ns.e('expanded-row') },
        h(
          'td',
          { class: [ns.e('td'), ns.e('expanded-cell')], colspan: totalColumnCount.value },
          props.expandable!.expandedRowRender!(record, rowIndex) as any,
        ),
      )
    }

    const renderRow = (record: any, rowIndex: number, depth = 0): VNodeChild[] => {
      const key = getRecordKey(record, rowIndex)
      const children = record[props.childrenColumnName] as any[] | undefined
      const hasChildren = Array.isArray(children) && children.length > 0
      const isTreeExpanded = hasChildren && expandedRowKeySet.value.has(key)

      const cells = orderedColumns.value
        .map(({ column, originalIndex }, orderedIndex) => {
          const cellProps: TableCellRenderProps = column.onCell ? column.onCell(record, rowIndex) : {}
          if (cellProps.rowSpan === 0 || cellProps.colSpan === 0) {
            return null
          }
          // 第一个非 fixed-left 的可见列（或第一列）加缩进
          const isFirstContentColumn = orderedIndex === 0
          const indentPx = depth * props.indentSize
          const cellContent = renderCell(record, rowIndex, column) as any
          const wrappedContent =
            isFirstContentColumn && (depth > 0 || hasChildren)
              ? h(
                  'span',
                  { style: { paddingLeft: `${indentPx}px`, display: 'inline-flex', alignItems: 'center', gap: '4px' } },
                  [
                    hasChildren
                      ? h(
                          'button',
                          {
                            type: 'button',
                            class: [ns.e('tree-expand-icon')],
                            'aria-label': isTreeExpanded ? 'Collapse row' : 'Expand row',
                            'aria-expanded': isTreeExpanded,
                            onClick: (e: MouseEvent) => {
                              e.stopPropagation()
                              toggleExpand(record, key)
                            },
                          },
                          h(isTreeExpanded ? Remove : Add, { size: 12, 'aria-hidden': 'true' }),
                        )
                      : h('span', { style: { width: '14px', display: 'inline-block' } }),
                    cellContent,
                  ],
                )
              : cellContent

          return h(
            'td',
            {
              key: getColumnKey(column, originalIndex),
              class: [
                ns.e('td'),
                column.align && ns.em('td', column.align),
                column.fixed === 'left' && ns.em('cell', 'fixed-left'),
                column.fixed === 'right' && ns.em('cell', 'fixed-right'),
                props.ui?.cell,
                cellProps.class,
              ],
              style: fixedCellStyle(orderedIndex, column, cellProps.style),
              rowspan: cellProps.rowSpan,
              colspan: cellProps.colSpan,
            },
            wrappedContent,
          )
        })
        .filter(Boolean)

      const trClickHandler = props.expandable?.expandRowByClick ? () => toggleExpand(record, key) : undefined

      const rows: VNodeChild[] = [
        h(
          'tr',
          {
            key,
            class: [
              ns.e('tr'),
              selectedRowKeySet.value.has(key) && ns.em('tr', 'selected'),
              props.ui?.row,
              props.classNames?.row,
            ],
            style: props.styles?.row,
            onClick: trClickHandler,
          },
          [renderSelectionCell(record, rowIndex), renderExpandCell(record, rowIndex, key), ...cells],
        ),
        renderExpandedRow(record, rowIndex, key),
      ]

      // 递归渲染子行
      if (hasChildren && isTreeExpanded) {
        children!.forEach((child, childIndex) => {
          rows.push(...(renderRow(child, childIndex, depth + 1) as VNodeChild[]))
        })
      }

      return rows
    }

    /**
     * Vue 会把空 slot 规范化为 Comment/Text/Fragment 等 VNode；递归忽略这些占位内容，
     * 才能让前一个“视觉为空”的 Summary 正确回退到后续真实汇总行。
     */
    const hasRenderableSummaryContent = (content: VNodeChild): boolean => {
      if (content === null || content === undefined || typeof content === 'boolean') return false
      if (Array.isArray(content)) return content.some(hasRenderableSummaryContent)
      if (typeof content === 'string') return content.trim().length > 0
      if (typeof content === 'number') return true
      if (!isVNode(content)) return false
      if (content.type === Comment) return false
      if (content.type === Text || content.type === Fragment) {
        return hasRenderableSummaryContent(content.children as VNodeChild)
      }
      return true
    }

    const renderSummary = () => {
      let selected: { summary: SummaryEntry; content: VNodeChild[] } | undefined
      for (const summary of collectedSummaries.value) {
        if (!summary.slot) continue
        const content = summary.slot()
        if (!hasRenderableSummaryContent(content)) continue
        selected = { summary, content }
        break
      }
      if (!selected) return null
      const { summary, content } = selected
      const fixedPosition = summary.fixed === true ? 'bottom' : summary.fixed || undefined
      const fixedStyle = fixedPosition
        ? {
            // top 模式必须先进入表头行组布局，才能从容器起点参与 sticky，而不是滚到原 tfoot 位置才出现。
            display: fixedPosition === 'top' ? 'table-header-group' : undefined,
            position: 'sticky',
            [fixedPosition]: '0px',
            zIndex: 3,
          }
        : undefined
      const tfootAttrs: Record<string, unknown> = {
        ...summary.attrs,
        class: [
          ns.e('summary'),
          fixedPosition && ns.em('summary', `fixed-${fixedPosition}`),
          props.ui?.summary,
          summary.attrs.class,
        ],
      }
      // 没有固定状态或用户样式时不生成空 style 属性，保持普通 tfoot 的原生输出。
      if (fixedStyle || summary.attrs.style !== undefined) {
        tfootAttrs.style = [fixedStyle, summary.attrs.style]
      }
      return { fixedPosition, vnode: h('tfoot', tfootAttrs, content) }
    }

    // L-2.12 渲染默认 slot：让 `<c-table-column>` / `<c-table-column-group>` / `<c-table-summary>` 走完 setup
    // 触发 register；这些组件自身 render() 返回 null，所以不会产生额外 DOM。
    // 用一层 display:none 包装保护：万一未来用户在 default slot 里混入了真实 DOM，也不会破坏表格布局。
    const renderHiddenChildren = () => {
      if (!slots.default) return null
      let declarationOrder = 0
      let summaryDeclarationOrder = 0
      /**
       * 显式把当前 slot 顺序传给顶层 TableColumn / TableColumnGroup，避免 keyed VNode 复用时沿用首次挂载顺序。
       * 这里只递归 Fragment，不查询 DOM，也不进入 ColumnGroup 或其他组件的私有 slot。
       */
      const attachDeclarationOrder = (vnode: VNode): VNode => {
        const componentName =
          typeof vnode.type === 'object' && vnode.type !== null ? (vnode.type as { name?: string }).name : undefined
        if (componentName === 'CTableColumn' || componentName === 'CTableColumnGroup') {
          return cloneVNode(vnode, { __ccuiDeclarationOrder: declarationOrder++ })
        }
        if (componentName === 'CTableSummary') {
          return cloneVNode(vnode, { __ccuiDeclarationOrder: summaryDeclarationOrder++ })
        }
        if (vnode.type === Fragment && Array.isArray(vnode.children)) {
          const cloned = cloneVNode(vnode)
          cloned.children = vnode.children.map((child) =>
            typeof child === 'object' && child !== null && '__v_isVNode' in child
              ? attachDeclarationOrder(child as VNode)
              : child,
          )
          return cloned
        }
        return vnode
      }
      return h(
        'div',
        { class: ns.e('children-collector'), style: { display: 'none' } },
        slots.default().map(attachDeclarationOrder),
      )
    }

    return () => {
      const renderedSummary = renderSummary()
      const summaryAtTop = renderedSummary?.fixedPosition === 'top'
      return h(
        'div',
        {
          'data-unstyled': props.unstyled || undefined,
          class: [cls.value, props.ui?.root, props.classNames?.root],
          style: props.styles?.root,
        },
        [
          renderHiddenChildren(),
          h('div', { class: [ns.e('container'), props.ui?.container], style: containerStyle.value }, [
            h(
              'table',
              { class: [ns.e('table'), props.ui?.table], style: tableStyle.value, 'aria-busy': props.loading },
              [
                renderHeader(),
                // top Summary 紧随列标题成为第二个 header-group；表头先读、先滚出后，汇总才贴到容器顶部。
                summaryAtTop ? renderedSummary.vnode : null,
                h(
                  'tbody',
                  { class: [ns.e('tbody'), props.ui?.body, props.classNames?.body], style: props.styles?.body },
                  sortedData.value.length
                    ? sortedData.value.flatMap((record, rowIndex) => renderRow(record, rowIndex))
                    : renderEmpty(),
                ),
                summaryAtTop ? null : renderedSummary?.vnode,
              ],
            ),
            props.loading
              ? h('div', { class: [ns.e('loading'), props.ui?.loading], role: 'status', 'aria-label': 'Loading' }, [
                  h('span', { class: ns.e('loading-dot') }),
                ])
              : null,
          ]),
        ],
      )
    }
  },
})
