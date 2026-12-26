import { ChevronLeft } from '@vaebe/ccui-icons/icons/chevron-left'
import { ChevronRight } from '@vaebe/ccui-icons/icons/chevron-right'
import type { VNode } from 'vue'
import type { FormItemInjectedContext } from '../../form/src/form-types'
import type { TransferDirection, TransferItem, TransferLocale, TransferProps } from './transfer-types'
import { computed, defineComponent, h, inject, shallowRef } from 'vue'
import { formItemInjectionKey } from '../../form/src/form-types'
import { renderIconNode } from '../../shared/hooks/use-icon'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { useConfig } from '../../config-provider/src/config-provider'
import { transferProps } from './transfer-types'
import './transfer.scss'

interface PartitionResult {
  left: TransferItem[]
  right: TransferItem[]
}

function partition(data: TransferItem[], targetKeys: string[]): PartitionResult {
  const set = new Set(targetKeys)
  const left: TransferItem[] = []
  const right: TransferItem[] = []
  // right 顺序按 targetKeys 给定的顺序，便于业务排序
  const map = new Map<string, TransferItem>()
  for (const item of data) {
    if (set.has(item.key)) {
      map.set(item.key, item)
    } else {
      left.push(item)
    }
  }
  for (const key of targetKeys) {
    const found = map.get(key)
    if (found) right.push(found)
  }
  return { left, right }
}

export default defineComponent({
  name: 'CcTransfer',
  props: transferProps,
  emits: ['update:targetKeys', 'update:selectedKeys', 'change', 'select-change', 'search'],
  setup(props: TransferProps, { emit, slots }) {
    const ns = useNamespace('transfer')
    const formItem = inject<FormItemInjectedContext | null>(formItemInjectionKey, null)

    const leftSearch = shallowRef('')
    const rightSearch = shallowRef('')
    const leftPage = shallowRef(1)
    const rightPage = shallowRef(1)
    const dragKey = shallowRef<string | null>(null)
    const dragOverKey = shallowRef<string | null>(null)

    const pageSize = computed(() => {
      if (props.pagination === false) return 0
      if (props.pagination === true) return 10
      const value = props.pagination as number
      return Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 1
    })

    const partitioned = computed(() => partition(props.dataSource, props.targetKeys))

    const cfg = useConfig()
    function text(key: keyof TransferLocale) {
      return props.locale[key] || cfg.locale?.Transfer?.[key]
    }

    function applyFilter(items: TransferItem[], keyword: string): TransferItem[] {
      if (!keyword) return items
      const filter = props.filterOption
      if (filter) {
        return items.filter((item) => filter(keyword, item))
      }
      const needle = keyword.toLowerCase()
      return items.filter((item) => {
        const text = (item.title ?? item.key).toLowerCase()
        return text.includes(needle)
      })
    }

    const filteredLeft = computed(() => applyFilter(partitioned.value.left, leftSearch.value))
    const filteredRight = computed(() => applyFilter(partitioned.value.right, rightSearch.value))

    function paginateItems(items: TransferItem[], page: number): TransferItem[] {
      if (pageSize.value <= 0) return items
      const start = (page - 1) * pageSize.value
      return items.slice(start, start + pageSize.value)
    }

    // 钳制页码：列表项变少后页码可能越界，slice 会返回空数组导致整列空白，故按 totalPages 回钳
    const pagedLeft = computed(() =>
      paginateItems(filteredLeft.value, Math.min(leftPage.value, totalPages(filteredLeft.value))),
    )
    const pagedRight = computed(() =>
      paginateItems(filteredRight.value, Math.min(rightPage.value, totalPages(filteredRight.value))),
    )

    function totalPages(items: TransferItem[]): number {
      if (pageSize.value <= 0) return 1
      return Math.max(1, Math.ceil(items.length / pageSize.value))
    }

    const selectedSet = computed(() => new Set(props.selectedKeys))

    const leftSelected = computed(() => filteredLeft.value.filter((i) => selectedSet.value.has(i.key) && !i.disabled))
    const rightSelected = computed(() => filteredRight.value.filter((i) => selectedSet.value.has(i.key) && !i.disabled))

    const allLeftSelected = computed(() => {
      const enabled = filteredLeft.value.filter((i) => !i.disabled)
      return enabled.length > 0 && enabled.every((i) => selectedSet.value.has(i.key))
    })
    const allRightSelected = computed(() => {
      const enabled = filteredRight.value.filter((i) => !i.disabled)
      return enabled.length > 0 && enabled.every((i) => selectedSet.value.has(i.key))
    })

    const someLeftSelected = computed(() => leftSelected.value.length > 0 && !allLeftSelected.value)
    const someRightSelected = computed(() => rightSelected.value.length > 0 && !allRightSelected.value)

    function emitSelectedKeys(next: string[]): void {
      emit('update:selectedKeys', next)
      const left = next.filter((k) => !props.targetKeys.includes(k))
      const right = next.filter((k) => props.targetKeys.includes(k))
      emit('select-change', left, right)
    }

    function toggleItem(key: string, disabled: boolean): void {
      if (disabled || props.disabled) return
      const set = new Set(props.selectedKeys)
      if (set.has(key)) set.delete(key)
      else set.add(key)
      emitSelectedKeys(Array.from(set))
    }

    function toggleAll(direction: TransferDirection, checked: boolean): void {
      if (props.disabled) return
      const list = direction === 'left' ? filteredLeft.value : filteredRight.value
      const enabledKeys = list.filter((i) => !i.disabled).map((i) => i.key)
      const set = new Set(props.selectedKeys)
      if (checked) {
        for (const k of enabledKeys) set.add(k)
      } else {
        for (const k of enabledKeys) set.delete(k)
      }
      emitSelectedKeys(Array.from(set))
    }

    function move(direction: TransferDirection): void {
      if (props.disabled) return
      // 'right' 操作：从左侧选中的项移到右；'left' 操作：从右侧选中的项移到左
      const sourceSelected = direction === 'right' ? leftSelected.value : rightSelected.value
      const moveKeys = sourceSelected.map((i) => i.key)
      if (moveKeys.length === 0) return
      let nextTarget: string[]
      if (direction === 'right') {
        nextTarget = [...props.targetKeys, ...moveKeys.filter((k) => !props.targetKeys.includes(k))]
      } else {
        const moveSet = new Set(moveKeys)
        nextTarget = props.targetKeys.filter((k) => !moveSet.has(k))
      }
      // 清掉刚刚被移动的 key 在 selectedKeys 里的勾选
      const moveSet = new Set(moveKeys)
      const nextSelected = props.selectedKeys.filter((k) => !moveSet.has(k))
      emit('update:targetKeys', nextTarget)
      emit('change', nextTarget, direction, moveKeys)
      emit('update:selectedKeys', nextSelected)
      formItem?.validate('change')
    }

    function onSearch(direction: TransferDirection, value: string): void {
      if (direction === 'left') {
        leftSearch.value = value
        leftPage.value = 1
      } else {
        rightSearch.value = value
        rightPage.value = 1
      }
      emit('search', direction, value)
    }

    // ---- 右列拖拽排序 ----
    function onDragStart(key: string): void {
      dragKey.value = key
    }
    function onDragOver(key: string, e: DragEvent): void {
      e.preventDefault()
      dragOverKey.value = key
    }
    function onDragEnd(): void {
      if (dragKey.value && dragOverKey.value && dragKey.value !== dragOverKey.value) {
        const keys = [...props.targetKeys]
        const fromIdx = keys.indexOf(dragKey.value)
        const toIdx = keys.indexOf(dragOverKey.value)
        if (fromIdx >= 0 && toIdx >= 0) {
          keys.splice(fromIdx, 1)
          keys.splice(toIdx, 0, dragKey.value)
          emit('update:targetKeys', keys)
          emit('change', keys, 'right' as TransferDirection, [dragKey.value])
          // 与 move() 保持一致：实际发生重排序后触发 form 校验
          formItem?.validate('change')
        }
      }
      dragKey.value = null
      dragOverKey.value = null
    }

    function renderItem(item: TransferItem): unknown {
      if (slots.render) return slots.render({ item })
      if (props.render) return props.render(item)
      return item.title ?? String(item.key)
    }

    function renderListHeader(direction: TransferDirection, list: TransferItem[]): VNode {
      const total = list.length
      const checked = direction === 'left' ? allLeftSelected.value : allRightSelected.value
      const indeterminate = direction === 'left' ? someLeftSelected.value : someRightSelected.value
      const selectedCount = direction === 'left' ? leftSelected.value.length : rightSelected.value.length
      const title = direction === 'left' ? props.titles[0] : props.titles[1]
      const unit = total === 1 ? text('itemUnit') : text('itemsUnit')
      const countText = selectedCount > 0 ? `${selectedCount}/${total} ${unit}` : `${total} ${unit}`
      return (
        <div class={[ns.e('header'), props.ui?.header]}>
          <input
            type="checkbox"
            class={ns.e('header-checkbox')}
            checked={checked}
            disabled={props.disabled || !list.some((item) => !item.disabled)}
            aria-checked={indeterminate ? 'mixed' : checked ? 'true' : 'false'}
            ref={(el: any) => {
              if (el) (el as HTMLInputElement).indeterminate = indeterminate
            }}
            onChange={(e: Event) => toggleAll(direction, (e.target as HTMLInputElement).checked)}
          />
          {slots.selectAllLabels ? (
            slots.selectAllLabels({ direction, selectedCount, totalCount: total })
          ) : (
            <span class={ns.e('header-count')}>{countText}</span>
          )}
          {(() => {
            const iconNode = slots.selectionsIcon
              ? slots.selectionsIcon({ direction, selectedCount, totalCount: total })
              : renderIconNode(props.selectionsIcon)
            return iconNode ? <span class={ns.e('header-icon')}>{iconNode}</span> : null
          })()}
          {title && <span class={ns.e('header-title')}>{title}</span>}
        </div>
      )
    }

    function renderSearchBox(direction: TransferDirection): VNode | null {
      if (!props.showSearch) return null
      const value = direction === 'left' ? leftSearch.value : rightSearch.value
      return (
        <div class={[ns.e('search'), props.ui?.search]}>
          <input
            class={ns.e('search-input')}
            type="text"
            value={value}
            placeholder={text('searchPlaceholder')}
            disabled={props.disabled}
            onInput={(e: Event) => onSearch(direction, (e.target as HTMLInputElement).value)}
          />
        </div>
      )
    }

    function renderPagination(direction: TransferDirection, totalItems: TransferItem[]): VNode | null {
      if (pageSize.value <= 0) return null
      const pages = totalPages(totalItems)
      if (pages <= 1) return null
      // 钳制显示页码：列表回长后避免出现陈旧的越界页码（如 "3 / 2"）
      const rawCurrent = direction === 'left' ? leftPage.value : rightPage.value
      const current = Math.min(rawCurrent, pages)
      const setPage = (p: number) => {
        if (direction === 'left') leftPage.value = p
        else rightPage.value = p
      }
      return (
        <div class={ns.e('pagination')}>
          <button
            type="button"
            class={ns.e('page-btn')}
            aria-label={text('prevPage')}
            disabled={props.disabled || current <= 1}
            onClick={() => setPage(current - 1)}
          >
            {h(ChevronLeft)}
          </button>
          <span class={ns.e('page-info')}>
            {current} / {pages}
          </span>
          <button
            type="button"
            class={ns.e('page-btn')}
            aria-label={text('nextPage')}
            disabled={props.disabled || current >= pages}
            onClick={() => setPage(current + 1)}
          >
            {h(ChevronRight)}
          </button>
        </div>
      )
    }

    function renderList(direction: TransferDirection): VNode {
      const allItems = direction === 'left' ? filteredLeft.value : filteredRight.value
      const items = direction === 'left' ? pagedLeft.value : pagedRight.value
      const isDraggableColumn = direction === 'right' && props.draggable
      return (
        <div class={[ns.e('column'), props.ui?.column]}>
          {renderListHeader(direction, allItems)}
          {renderSearchBox(direction)}
          {allItems.length === 0 ? (
            <div class={ns.e('empty')}>{text('notFoundContent')}</div>
          ) : (
            <ul class={[ns.e('list'), props.ui?.list]} role="listbox" aria-multiselectable="true">
              {items.map((item) => {
                const checked = selectedSet.value.has(item.key)
                const isDisabled = !!item.disabled || props.disabled
                return (
                  <li
                    key={item.key}
                    class={[
                      ns.e('item'),
                      props.ui?.item,
                      checked ? ns.is('checked') : '',
                      isDisabled ? ns.is('disabled') : '',
                    ]}
                    role="option"
                    aria-selected={checked}
                    aria-disabled={isDisabled}
                    draggable={isDraggableColumn && !isDisabled}
                    onClick={() => toggleItem(item.key, isDisabled)}
                    onDragstart={() => isDraggableColumn && !isDisabled && onDragStart(item.key)}
                    onDragover={(e: DragEvent) => isDraggableColumn && !isDisabled && onDragOver(item.key, e)}
                    onDragend={() => isDraggableColumn && onDragEnd()}
                  >
                    <input
                      type="checkbox"
                      class={ns.e('item-checkbox')}
                      checked={checked}
                      disabled={isDisabled}
                      onClick={(e: MouseEvent) => e.stopPropagation()}
                      onChange={() => toggleItem(item.key, isDisabled)}
                    />
                    <span class={ns.e('item-content')}>{renderItem(item)}</span>
                  </li>
                )
              })}
            </ul>
          )}
          {renderPagination(direction, allItems)}
        </div>
      )
    }

    function renderOperations(): VNode {
      return (
        <div class={ns.e('operations')}>
          <button
            type="button"
            class={[ns.e('operation'), props.ui?.operation, ns.em('operation', 'right')]}
            aria-label={props.operations[0] || text('moveRight')}
            disabled={props.disabled || leftSelected.value.length === 0}
            onClick={() => move('right')}
          >
            {props.operations[0] ? props.operations[0] : h(ChevronRight)}
          </button>
          <button
            type="button"
            class={[ns.e('operation'), props.ui?.operation, ns.em('operation', 'left')]}
            aria-label={props.operations[1] || text('moveLeft')}
            disabled={props.disabled || rightSelected.value.length === 0}
            onClick={() => move('left')}
          >
            {props.operations[1] ? props.operations[1] : h(ChevronLeft)}
          </button>
        </div>
      )
    }

    return () => (
      <div
        data-unstyled={props.unstyled || undefined}
        class={[ns.b(), props.ui?.root, props.disabled ? ns.is('disabled') : '']}
      >
        {renderList('left')}
        {renderOperations()}
        {renderList('right')}
      </div>
    )
  },
})
