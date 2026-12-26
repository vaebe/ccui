import { Loading } from '@vaebe/ccui-icons/icons/loading'
import { Check } from '@vaebe/ccui-icons/icons/check'
import { ChevronRight } from '@vaebe/ccui-icons/icons/chevron-right'
import { ChevronDown } from '@vaebe/ccui-icons/icons/chevron-down'
import { Close } from '@vaebe/ccui-icons/icons/close'
import type { Placement } from '@floating-ui/vue'
import type { FormItemInjectedContext } from '../../form/src/form-types'
import type {
  CascaderColumnItem,
  CascaderFieldNames,
  CascaderOption,
  CascaderPlacement,
  CascaderProps,
  CascaderRawValue,
  CascaderValuePath,
} from './cascader-types'
import { autoUpdate, flip, offset, shift, size, useFloating } from '@floating-ui/vue'
import {
  computed,
  defineComponent,
  mergeProps,
  getCurrentInstance,
  h,
  inject,
  nextTick,
  onMounted,
  onUnmounted,
  ref,
  shallowRef,
  Teleport,
  Transition,
  watch,
} from 'vue'
import { useConfig } from '../../config-provider/src/config-provider'
import { formItemInjectionKey } from '../../form/src/form-types'
import { renderIconNode } from '../../shared/hooks/use-icon'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { cascaderProps } from './cascader-types'
import './cascader.scss'

const PLACEMENT_TO_FLOATING: Record<CascaderPlacement, Placement> = {
  bottomLeft: 'bottom-start',
  bottomRight: 'bottom-end',
  topLeft: 'top-start',
  topRight: 'top-end',
}

interface ResolvedFieldNames {
  label: string
  value: string
  children: string
  disabled: string
}

function resolveFieldNames(input: CascaderFieldNames | undefined): ResolvedFieldNames {
  return {
    label: input?.label ?? 'label',
    value: input?.value ?? 'value',
    children: input?.children ?? 'children',
    disabled: input?.disabled ?? 'disabled',
  }
}

function getOptionValue(opt: CascaderOption, fn: ResolvedFieldNames): CascaderRawValue {
  return opt[fn.value] as CascaderRawValue
}

function getOptionLabel(opt: CascaderOption, fn: ResolvedFieldNames): string {
  const v = opt[fn.label]
  if (v === null || v === undefined) return ''
  if (typeof v === 'string') return v
  if (typeof v === 'number' || typeof v === 'boolean') return String(v)
  return ''
}

function getOptionChildren(opt: CascaderOption, fn: ResolvedFieldNames): CascaderOption[] | undefined {
  const v = opt[fn.children]
  return Array.isArray(v) ? (v as CascaderOption[]) : undefined
}

function isOptionDisabled(opt: CascaderOption, fn: ResolvedFieldNames): boolean {
  return Boolean(opt[fn.disabled])
}

function findOptionPath(
  options: CascaderOption[],
  value: CascaderValuePath,
  fn: ResolvedFieldNames,
): CascaderOption[] | null {
  const path: CascaderOption[] = []
  let currentList: CascaderOption[] = options
  for (const v of value) {
    const found = currentList.find((opt) => getOptionValue(opt, fn) === v)
    if (!found) return null
    path.push(found)
    currentList = getOptionChildren(found, fn) ?? []
  }
  return path
}

function toColumnItem(opt: CascaderOption, fn: ResolvedFieldNames): CascaderColumnItem {
  const children = getOptionChildren(opt, fn)
  // 显式 isLeaf=false 把节点标为非叶子（即使无 children，配合 loadData）
  const isLeaf = opt.isLeaf === false ? false : !children || children.length === 0
  return {
    raw: opt,
    value: getOptionValue(opt, fn),
    label: getOptionLabel(opt, fn),
    disabled: isOptionDisabled(opt, fn),
    isLeaf,
    children: children ?? [],
  }
}

/** @internal 统一消费 loadData Promise，并只在组件仍存活时提交状态。 */
export function settleCascaderLoadData(
  result: Promise<void> | void,
  isActive: () => boolean,
  onSettled: () => void,
): void {
  const commit = () => {
    if (isActive()) onSettled()
  }
  void Promise.resolve(result).then(commit, commit)
}

export default defineComponent({
  name: 'CcCascader',
  props: cascaderProps,
  emits: ['update:modelValue', 'change', 'popup-visible-change', 'focus', 'blur'],
  setup(props: CascaderProps, { emit, slots }) {
    const ns = useNamespace('cascader')
    const cfg = useConfig()
    const uid = getCurrentInstance()?.uid ?? 0
    const popupId = `ccui-cascader-popup-${uid}`
    const notFoundLocal = computed(() => props.notFoundContent || cfg.locale?.Cascader?.notFoundContent || '暂无数据')
    const rootRef = ref<HTMLElement | null>(null)
    const popupRef = ref<HTMLElement | null>(null)
    const inputRef = ref<HTMLInputElement | null>(null)
    const open = shallowRef(false)
    let unmounted = false
    const formItem = inject<FormItemInjectedContext | null>(formItemInjectionKey, null)

    const fn = computed(() => resolveFieldNames(props.fieldNames))

    // 受控选中路径（单选模式）
    const selectedPath = computed<CascaderOption[]>(() => {
      if (props.multiple) return []
      const v = props.modelValue as CascaderValuePath | null | undefined
      if (!v || !Array.isArray(v) || v.length === 0 || Array.isArray(v[0])) return []
      return findOptionPath(props.options, v as CascaderValuePath, fn.value) ?? []
    })

    // 多选模式：modelValue 是 CascaderValuePath[]
    const selectedPaths = computed<CascaderOption[][]>(() => {
      if (!props.multiple) return []
      const v = props.modelValue as CascaderValuePath[] | null | undefined
      if (!v || !Array.isArray(v) || v.length === 0) return []
      // 必须是嵌套数组
      if (!Array.isArray(v[0])) return []
      const out: CascaderOption[][] = []
      for (const p of v) {
        const r = findOptionPath(props.options, p, fn.value)
        if (r) out.push(r)
      }
      return out
    })

    function pathKey(path: CascaderOption[]): string {
      return JSON.stringify(path.map((n) => getOptionValue(n, fn.value)))
    }

    const checkedKeys = computed<Set<string>>(() => {
      const set = new Set<string>()
      for (const p of selectedPaths.value) set.add(pathKey(p))
      return set
    })

    // loadData 进行中的 option 集合
    const loadingSet = shallowRef<Set<CascaderOption>>(new Set())
    function setLoading(opt: CascaderOption, on: boolean) {
      const next = new Set(loadingSet.value)
      if (on) next.add(opt)
      else next.delete(opt)
      loadingSet.value = next
    }
    function maybeLoadData(item: CascaderColumnItem, pathUpTo: CascaderOption[]) {
      if (!props.loadData) return
      if (item.isLeaf) return
      if (item.children.length > 0) return
      if (loadingSet.value.has(item.raw)) return
      setLoading(item.raw, true)
      try {
        const ret = props.loadData([...pathUpTo, item.raw])
        // loadData 是用户回调：拒绝应当只结束 loading，不能制造未处理的
        // Promise rejection；组件卸载后也不再回写响应式状态。
        settleCascaderLoadData(
          ret,
          () => !unmounted,
          () => setLoading(item.raw, false),
        )
      } catch {
        setLoading(item.raw, false)
      }
    }

    // showSearch 状态
    const searchValue = ref('')
    const showSearchActive = computed(() => !!props.showSearch)
    const isSearching = computed(() => showSearchActive.value && searchValue.value.length > 0)

    // 默认过滤：path 上任一节点 label 包含 input（忽略大小写）
    function defaultSearchFilter(input: string, path: CascaderOption[]): boolean {
      const lower = input.toLowerCase()
      return path.some((n) => getOptionLabel(n, fn.value).toLowerCase().includes(lower))
    }

    const customSearchFilter = computed(() => {
      const ss = props.showSearch
      if (typeof ss === 'object' && ss && typeof ss.filter === 'function') return ss.filter
      return null
    })

    const customSearchSort = computed(() => {
      const ss = props.showSearch
      if (typeof ss === 'object' && ss && typeof ss.sort === 'function') return ss.sort
      return null
    })

    // showSearch.limit：命中数上限，默认 50
    const searchLimit = computed(() => {
      const ss = props.showSearch
      if (typeof ss === 'object' && ss && typeof ss.limit === 'number' && ss.limit > 0) return ss.limit
      return 50
    })

    // 把 options 展平为所有叶子路径（含 changeOnSelect 时的中间路径）
    function flattenPaths(opts: CascaderOption[], parents: CascaderOption[] = []): CascaderOption[][] {
      const out: CascaderOption[][] = []
      for (const opt of opts) {
        const path = [...parents, opt]
        const children = getOptionChildren(opt, fn.value)
        const isLeaf = !children || children.length === 0
        if (isLeaf) {
          out.push(path)
        } else {
          if (props.changeOnSelect) out.push(path)
          out.push(...flattenPaths(children, path))
        }
      }
      return out
    }

    const searchResults = computed<CascaderOption[][]>(() => {
      if (!isSearching.value) return []
      const all = flattenPaths(props.options)
      const filter = customSearchFilter.value || defaultSearchFilter
      let hits = all.filter((path) => filter(searchValue.value, path))
      const sort = customSearchSort.value
      if (sort) {
        hits = [...hits].sort((a, b) => sort(a, b, searchValue.value))
      }
      const limit = searchLimit.value
      if (hits.length > limit) hits = hits.slice(0, limit)
      return hits
    })

    // 面板上 active 的路径，决定哪几列展开
    const activePath = shallowRef<CascaderOption[]>(selectedPath.value)

    watch(selectedPath, (next) => {
      activePath.value = next
    })

    // 键盘导航：focusedColumn / focusedIndex 指向当前 focus 的 cell
    // null 表示当前未走键盘导航；focusedColumn === -1 表示搜索面板（一维）
    const focusedColumn = shallowRef<number>(-2)
    const focusedIndex = shallowRef<number>(-1)

    const placement = computed(() => PLACEMENT_TO_FLOATING[props.placement])
    const popupContainer = computed<HTMLElement | null>(() => {
      if (typeof document === 'undefined') return null
      if (props.getPopupContainer) return props.getPopupContainer(rootRef.value)
      if (props.popupAppendToBody) return document.body
      return null
    })
    const teleported = computed(() => popupContainer.value !== null)

    const { floatingStyles } = useFloating(rootRef, popupRef, {
      placement: placement as never,
      open,
      whileElementsMounted: autoUpdate,
      middleware: [
        offset(4),
        flip(),
        size({
          padding: 8,
          apply({ availableWidth, elements }) {
            elements.floating.style.maxWidth = `${Math.max(0, availableWidth)}px`
          },
        }),
        shift({ padding: 8 }),
      ],
      strategy: computed(() => (teleported.value ? 'fixed' : 'absolute')) as never,
    })

    const validationStatus = computed(() => formItem?.validateStatus.value ?? '')
    const mergedStatus = computed(() => props.status || validationStatus.value)

    const inputDisplay = computed(() => {
      const path = selectedPath.value
      if (path.length === 0) return ''
      const labels = path.map((opt) => getOptionLabel(opt, fn.value))
      if (props.displayRender) {
        return props.displayRender(labels, path)
      }
      return labels.join(props.separator)
    })

    // 渲染列：第 0 列 = options；第 i 列 = activePath[i-1].children
    const columns = computed<CascaderColumnItem[][]>(() => {
      const cols: CascaderColumnItem[][] = []
      cols.push(props.options.map((o) => toColumnItem(o, fn.value)))
      for (let i = 0; i < activePath.value.length; i += 1) {
        const node = activePath.value[i]
        const children = getOptionChildren(node, fn.value)
        if (children && children.length > 0) {
          cols.push(children.map((o) => toColumnItem(o, fn.value)))
        }
      }
      return cols
    })

    function openPopup() {
      if (props.disabled || open.value) return
      activePath.value = selectedPath.value
      open.value = true
      focusedColumn.value = -2
      focusedIndex.value = -1
      emit('popup-visible-change', true)
    }

    function closePopup() {
      if (!open.value) return
      open.value = false
      searchValue.value = ''
      focusedColumn.value = -2
      focusedIndex.value = -1
      emit('popup-visible-change', false)
    }

    function togglePopup() {
      if (open.value) {
        closePopup()
      } else {
        openPopup()
      }
    }

    watch(
      () => props.disabled,
      (disabled) => {
        if (disabled) closePopup()
      },
    )

    function emitChange(path: CascaderOption[]) {
      const value: CascaderValuePath = path.map((opt) => getOptionValue(opt, fn.value))
      emit('update:modelValue', value)
      emit('change', value, path)
      formItem?.validate('change')
    }

    function emitChangeMultiple(paths: CascaderOption[][]) {
      const value: CascaderValuePath[] = paths.map((p) => p.map((n) => getOptionValue(n, fn.value)))
      emit('update:modelValue', value)
      emit('change', value, paths)
      formItem?.validate('change')
    }

    function togglePath(path: CascaderOption[]) {
      const key = pathKey(path)
      const current = selectedPaths.value
      const next = checkedKeys.value.has(key) ? current.filter((p) => pathKey(p) !== key) : [...current, path]
      emitChangeMultiple(next)
    }

    function pickOption(columnIndex: number, item: CascaderColumnItem) {
      if (item.disabled) return
      const nextActive = activePath.value.slice(0, columnIndex)
      nextActive.push(item.raw)
      activePath.value = nextActive

      if (props.multiple) {
        // 多选：叶子节点（或 changeOnSelect 的中间节点）触发 toggle，面板不关
        if (item.isLeaf || props.changeOnSelect) {
          togglePath(nextActive)
        } else {
          maybeLoadData(item, activePath.value.slice(0, columnIndex))
        }
        return
      }

      if (item.isLeaf) {
        emitChange(nextActive)
        closePopup()
        return
      }
      // 非叶子 + 空 children + loadData → 触发异步加载
      maybeLoadData(item, activePath.value.slice(0, columnIndex))
      if (props.changeOnSelect) {
        emitChange(nextActive)
        // changeOnSelect 不关闭面板，让用户继续展开下一级
      }
    }

    // hover trigger：仅展开 activePath，不 emit / 不关闭。叶子节点忽略（hover 不该选中）。
    function hoverOption(columnIndex: number, item: CascaderColumnItem) {
      if (props.expandTrigger !== 'hover') return
      if (item.disabled || item.isLeaf) return
      const nextActive = activePath.value.slice(0, columnIndex)
      nextActive.push(item.raw)
      activePath.value = nextActive
      maybeLoadData(item, activePath.value.slice(0, columnIndex))
    }

    function pickSearchResult(path: CascaderOption[]) {
      if (path.some((n) => isOptionDisabled(n, fn.value))) return
      activePath.value = path
      if (props.multiple) {
        togglePath(path)
        searchValue.value = ''
        return
      }
      emitChange(path)
      closePopup()
    }

    function onInputInput(e: Event) {
      if (!showSearchActive.value) return
      const v = (e.target as HTMLInputElement).value
      searchValue.value = v
      // 查询变化后旧结果/列索引可能已不存在，等待下一次方向键重新定位。
      focusedColumn.value = -2
      focusedIndex.value = -1
      if (v && !open.value) openPopup()
    }

    function clear(e: MouseEvent) {
      e.stopPropagation()
      if (props.multiple) {
        if (selectedPaths.value.length === 0) return
        emit('update:modelValue', [])
        emit('change', [], [])
        formItem?.validate('change')
        return
      }
      if (selectedPath.value.length === 0) return
      emit('update:modelValue', null)
      emit('change', null, [])
      formItem?.validate('change')
    }

    function removeTag(e: MouseEvent, path: CascaderOption[]) {
      e.stopPropagation()
      togglePath(path)
    }

    function onClickOutside(e: MouseEvent) {
      if (!open.value) return
      const target = e.target as Node | null
      if (!target) return
      if (rootRef.value?.contains(target)) return
      if (popupRef.value?.contains(target)) return
      closePopup()
    }

    // ===== M-B4 键盘导航 =====
    // 找下一个非 disabled cell 的 index（沿 step 方向），找不到返回原 index
    function nextEnabledIndex(items: CascaderColumnItem[], start: number, step: number): number {
      if (items.length === 0) return -1
      let i = start
      for (let n = 0; n < items.length; n += 1) {
        i = (i + step + items.length) % items.length
        if (!items[i].disabled) return i
      }
      return start
    }

    function onInputKeydown(e: KeyboardEvent) {
      if (props.disabled) return
      const k = e.key
      if (!open.value) {
        if (k === 'Enter' || k === ' ' || k === 'ArrowDown') {
          e.preventDefault()
          openPopup()
        }
        return
      }
      // 面板已打开
      if (k === 'Escape') {
        e.preventDefault()
        closePopup()
        return
      }
      if (k === 'Tab') {
        closePopup()
        return
      }
      // 搜索模式：一维列表
      if (isSearching.value) {
        const results = searchResults.value
        if (results.length === 0) return
        if (k === 'ArrowDown' || k === 'ArrowUp') {
          e.preventDefault()
          const step = k === 'ArrowDown' ? 1 : -1
          const cur = focusedColumn.value === -1 ? focusedIndex.value : -1
          let next = (cur + step + results.length) % results.length
          // 跳过 disabled 路径
          for (let n = 0; n < results.length; n += 1) {
            if (!results[next].some((node) => isOptionDisabled(node, fn.value))) break
            next = (next + step + results.length) % results.length
          }
          focusedColumn.value = -1
          focusedIndex.value = next
          return
        }
        if (k === 'Enter') {
          e.preventDefault()
          if (focusedColumn.value === -1 && focusedIndex.value >= 0 && focusedIndex.value < results.length) {
            pickSearchResult(results[focusedIndex.value])
          }
        }
        return
      }
      // 列模式：方向键在列间移动
      const cols = columns.value
      if (cols.length === 0) return
      // 初次按方向键时把 focus 设到 activePath 对应位置，并直接消费本次按键
      if (focusedColumn.value < 0) {
        if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'ArrowRight' || k === 'ArrowLeft' || k === 'Enter') {
          e.preventDefault()
          focusedColumn.value = 0
          const node = activePath.value[0]
          const idx = node ? cols[0].findIndex((it) => it.value === getOptionValue(node, fn.value)) : -1
          focusedIndex.value = idx >= 0 ? idx : nextEnabledIndex(cols[0], -1, 1)
          return
        }
      }
      const col = focusedColumn.value
      const items = cols[col] ?? []
      if (k === 'ArrowDown' || k === 'ArrowUp') {
        e.preventDefault()
        if (items.length === 0) return
        const step = k === 'ArrowDown' ? 1 : -1
        focusedIndex.value = nextEnabledIndex(items, focusedIndex.value, step)
        return
      }
      if (k === 'ArrowRight') {
        e.preventDefault()
        const item = items[focusedIndex.value]
        if (!item || item.disabled) return
        // 非叶子：展开下一列（同 click 但不 emit / 不关闭）
        if (!item.isLeaf) {
          const nextActive = activePath.value.slice(0, col)
          nextActive.push(item.raw)
          activePath.value = nextActive
          maybeLoadData(item, activePath.value.slice(0, col))
          nextTick(() => {
            const newCols = columns.value
            if (newCols[col + 1] && newCols[col + 1].length > 0) {
              focusedColumn.value = col + 1
              focusedIndex.value = nextEnabledIndex(newCols[col + 1], -1, 1)
            }
          })
        }
        return
      }
      if (k === 'ArrowLeft') {
        e.preventDefault()
        if (col > 0) {
          focusedColumn.value = col - 1
          // focusedIndex 落到 activePath 对应位置
          const node = activePath.value[col - 1]
          const colItems = cols[col - 1]
          const idx = node ? colItems.findIndex((it) => it.value === getOptionValue(node, fn.value)) : -1
          focusedIndex.value = idx >= 0 ? idx : 0
        }
        return
      }
      if (k === 'Enter') {
        e.preventDefault()
        const item = items[focusedIndex.value]
        if (!item) return
        pickOption(col, item)
      }
    }

    onMounted(() => {
      document.addEventListener('mousedown', onClickOutside, true)
      if (props.autoFocus) {
        nextTick(() => inputRef.value?.focus())
      }
    })

    onUnmounted(() => {
      unmounted = true
      loadingSet.value = new Set()
      document.removeEventListener('mousedown', onClickOutside, true)
    })

    const showClear = computed(() => {
      if (props.disabled || !props.clearable) return false
      return props.multiple ? selectedPaths.value.length > 0 : selectedPath.value.length > 0
    })

    function isItemActive(columnIndex: number, item: CascaderColumnItem): boolean {
      const node = activePath.value[columnIndex]
      if (!node) return false
      return getOptionValue(node, fn.value) === item.value
    }

    // 多选模式下，item 的 checkbox：判定当前 path 是否已选
    function isItemChecked(columnIndex: number, item: CascaderColumnItem): boolean {
      const path = [...activePath.value.slice(0, columnIndex), item.raw]
      return checkedKeys.value.has(pathKey(path))
    }

    function itemId(columnIndex: number, itemIndex: number): string {
      return `${popupId}-column-${columnIndex}-option-${itemIndex}`
    }

    function searchItemId(itemIndex: number): string {
      return `${popupId}-search-option-${itemIndex}`
    }

    const activeDescendant = computed(() => {
      if (!open.value || focusedIndex.value < 0) return undefined
      if (focusedColumn.value === -1) {
        return searchResults.value[focusedIndex.value] ? searchItemId(focusedIndex.value) : undefined
      }
      if (focusedColumn.value >= 0) {
        return columns.value[focusedColumn.value]?.[focusedIndex.value]
          ? itemId(focusedColumn.value, focusedIndex.value)
          : undefined
      }
      return undefined
    })

    function renderItemCheckbox(columnIndex: number, item: CascaderColumnItem) {
      const checked = isItemChecked(columnIndex, item)
      return (
        <span
          class={[ns.e('item-checkbox'), checked && ns.em('item-checkbox', 'checked')]}
          role="checkbox"
          aria-checked={checked}
          aria-disabled={item.disabled}
        >
          {checked ? <Check /> : null}
        </span>
      )
    }

    // maxTagTextLength：单 tag 文本超出截断
    function truncateTag(text: string): string {
      const limit = props.maxTagTextLength
      if (!limit || limit <= 0) return text
      if (text.length <= limit) return text
      return `${text.slice(0, limit)}…`
    }

    function renderTags() {
      const all = selectedPaths.value
      const max = props.maxTagCount
      const truncate = max > 0 && all.length > max
      const visible = truncate ? all.slice(0, max) : all
      const omitted = truncate ? all.slice(max) : []
      return (
        <div class={ns.e('tags')}>
          {visible.map((path) => {
            const labels = path.map((n) => getOptionLabel(n, fn.value))
            const raw = props.displayRender ? props.displayRender(labels, path) : labels[labels.length - 1] || ''
            const tagText = truncateTag(raw)
            return (
              <span class={ns.e('tag')}>
                <span class={ns.e('tag-label')}>{tagText}</span>
                {!props.disabled && (
                  <button
                    type="button"
                    class={ns.e('tag-close')}
                    aria-label="移除"
                    onClick={(e: MouseEvent) => removeTag(e, path)}
                  >
                    {slots.removeIcon ? slots.removeIcon() : (renderIconNode(props.removeIcon) ?? h(Close))}
                  </button>
                )}
              </span>
            )
          })}
          {truncate && (
            <span class={[ns.e('tag'), ns.em('tag', 'rest')]}>
              <span class={ns.e('tag-label')}>
                {slots['max-tag-placeholder']
                  ? slots['max-tag-placeholder']({ omittedValues: omitted })
                  : `+ ${omitted.length} ...`}
              </span>
            </span>
          )}
        </div>
      )
    }

    function renderColumn(items: CascaderColumnItem[], columnIndex: number) {
      if (items.length === 0) {
        return (
          <ul class={[ns.e('column'), ns.em('column', 'empty')]}>
            <li class={ns.e('empty')}>{notFoundLocal.value}</li>
          </ul>
        )
      }
      return (
        <ul class={ns.e('column')} role="group" aria-label={`第 ${columnIndex + 1} 级`}>
          {items.map((item, idx) => {
            const active = isItemActive(columnIndex, item)
            const focused = focusedColumn.value === columnIndex && focusedIndex.value === idx
            return (
              <li
                id={itemId(columnIndex, idx)}
                class={[
                  ns.e('item'),
                  props.ui?.option,
                  active && ns.em('item', 'active'),
                  focused && ns.em('item', 'focused'),
                  item.disabled && ns.em('item', 'disabled'),
                  loadingSet.value.has(item.raw) && ns.em('item', 'loading'),
                ]}
                role="option"
                aria-selected={props.multiple ? isItemChecked(columnIndex, item) : active && item.isLeaf}
                aria-disabled={item.disabled}
                aria-expanded={!item.isLeaf ? active : undefined}
                onClick={() => pickOption(columnIndex, item)}
                onMouseenter={() => hoverOption(columnIndex, item)}
              >
                {props.multiple && (item.isLeaf || props.changeOnSelect) && renderItemCheckbox(columnIndex, item)}
                {slots.option ? (
                  <span class={ns.e('item-label')}>
                    {slots.option({
                      option: item.raw,
                      path: [...activePath.value.slice(0, columnIndex), item.raw],
                      index: idx,
                    })}
                  </span>
                ) : (
                  <span class={ns.e('item-label')}>{item.label}</span>
                )}
                {loadingSet.value.has(item.raw) ? (
                  <span class={ns.e('expand-icon')} aria-label="loading">
                    <Loading />
                  </span>
                ) : (
                  !item.isLeaf && (
                    <span class={ns.e('expand-icon')}>
                      {slots.expandIcon
                        ? slots.expandIcon({ item, level: columnIndex })
                        : (renderIconNode(props.expandIcon) ?? h(ChevronRight))}
                    </span>
                  )
                )}
              </li>
            )
          })}
        </ul>
      )
    }

    function renderSearchPanel() {
      const results = searchResults.value
      if (results.length === 0) {
        return (
          <ul class={[ns.e('column'), ns.em('column', 'search')]}>
            <li class={ns.e('empty')}>{notFoundLocal.value}</li>
          </ul>
        )
      }
      return (
        <ul class={[ns.e('column'), ns.em('column', 'search')]} role="presentation">
          {results.map((path, idx) => {
            const labels = path.map((n) => getOptionLabel(n, fn.value))
            const disabled = path.some((n) => isOptionDisabled(n, fn.value))
            const focused = focusedColumn.value === -1 && focusedIndex.value === idx
            const leaf = path[path.length - 1]
            return (
              <li
                id={searchItemId(idx)}
                class={[
                  ns.e('search-item'),
                  props.ui?.option,
                  disabled && ns.em('search-item', 'disabled'),
                  focused && ns.em('search-item', 'focused'),
                ]}
                role="option"
                aria-selected={
                  props.multiple ? checkedKeys.value.has(pathKey(path)) : pathKey(path) === pathKey(selectedPath.value)
                }
                aria-disabled={disabled}
                onClick={() => pickSearchResult(path)}
              >
                {slots.searchOption
                  ? slots.searchOption({ option: leaf, path, query: searchValue.value })
                  : labels.join(props.separator)}
              </li>
            )
          })}
        </ul>
      )
    }

    function buildPopup() {
      const popupCls = [ns.e('panel'), isSearching.value && ns.em('panel', 'searching'), props.popupClassName].filter(
        Boolean,
      ) as string[]
      const body = isSearching.value ? (
        renderSearchPanel()
      ) : (
        <div class={ns.e('columns')}>{columns.value.map((col, i) => renderColumn(col, i))}</div>
      )
      const content = slots.popup ? slots.popup({ default: () => body }) : body
      return h(
        'div',
        mergeProps(teleported.value ? cfg.scopeAttrs : {}, {
          'data-unstyled': props.unstyled || undefined,
          ref: popupRef,
          id: popupId,
          class: [popupCls, props.ui?.popup, props.classNames?.popup],
          style: [floatingStyles.value, props.styles?.popup] as any,
          role: 'listbox',
          'aria-label': props.placeholder || '请选择',
          'aria-multiselectable': props.multiple || undefined,
        }),
        [content],
      )
    }

    function renderPopup() {
      const popup = open.value ? buildPopup() : null
      const transitioned = h(
        Transition as never,
        { name: props.transitionName, appear: true },
        { default: () => popup },
      )
      if (teleported.value && popupContainer.value) {
        return h(Teleport, { to: popupContainer.value }, [transitioned])
      }
      return transitioned
    }

    const rootCls = computed(() => [
      ns.b(),
      props.disabled && ns.is('disabled'),
      open.value && ns.is('open'),
      ns.m(props.size),
      mergedStatus.value && ns.m(`status-${mergedStatus.value}`),
      props.variant && ns.m(`variant-${props.variant}`),
    ])

    // showSearch 时 input 可写；面板打开 + 正在搜索时 input 显示 searchValue 而非已选 label
    const inputReadonly = computed(() => (showSearchActive.value ? false : props.inputReadOnly))
    const inputValueShown = computed(() =>
      showSearchActive.value && (open.value || isSearching.value) ? searchValue.value : inputDisplay.value,
    )

    // 多选时 placeholder 仅在没选任何 + 没搜索值时显示；input 自身的 value 显示 searchValue
    const inputPlaceholder = computed(() => {
      if (props.multiple) {
        return selectedPaths.value.length === 0 ? props.placeholder : ''
      }
      return props.placeholder
    })

    return () => (
      <div
        ref={rootRef}
        class={
          [...rootCls.value, props.ui?.root, props.multiple && ns.m('multiple'), props.classNames?.root].filter(
            Boolean,
          ) as string[]
        }
        data-unstyled={props.unstyled || undefined}
        style={props.styles?.root}
      >
        <div
          class={[ns.e('input-wrap'), props.classNames?.inputWrap]}
          style={props.styles?.inputWrap}
          onClick={togglePopup}
        >
          {props.multiple && renderTags()}
          <input
            ref={inputRef}
            class={[ns.e('input'), props.ui?.input]}
            type="text"
            readonly={inputReadonly.value}
            disabled={props.disabled}
            placeholder={inputPlaceholder.value}
            value={props.multiple ? searchValue.value : inputValueShown.value}
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open.value}
            aria-controls={popupId}
            aria-activedescendant={activeDescendant.value}
            onFocus={() => emit('focus')}
            onBlur={() => {
              emit('blur')
              formItem?.validate('blur')
            }}
            onInput={onInputInput}
            onKeydown={onInputKeydown}
          />
          {showClear.value ? (
            <button class={ns.e('clear')} type="button" aria-label="清除" onClick={clear}>
              {slots.clearIcon ? slots.clearIcon() : (renderIconNode(props.clearIcon) ?? h(Close))}
            </button>
          ) : (
            <span class={ns.e('suffix')} aria-hidden="true">
              {slots.suffixIcon ? slots.suffixIcon() : (renderIconNode(props.suffixIcon) ?? h(ChevronDown))}
            </span>
          )}
        </div>
        {renderPopup()}
      </div>
    )
  },
})
