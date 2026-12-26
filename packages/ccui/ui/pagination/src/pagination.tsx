import { ChevronLeft } from '@vaebe/ccui-icons/icons/chevron-left'
import { ChevronRight } from '@vaebe/ccui-icons/icons/chevron-right'
import type { PaginationProps } from './pagination-types'
import { computed, defineComponent, ref, watch } from 'vue'
import { useConfig } from '../../config-provider/src/config-provider'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { paginationProps } from './pagination-types'
import './pagination.scss'

const ELLIPSIS = -1

function getTotalPages(total: number, pageSize: number): number {
  const safeTotal = Math.max(0, Number.isFinite(total) ? total : 0)
  const safePageSize = pageSize > 0 && Number.isFinite(pageSize) ? pageSize : 1
  return Math.max(1, Math.ceil(safeTotal / safePageSize))
}

function clampPage(page: number, totalPages: number): number {
  const normalized = Number.isFinite(page) ? Math.floor(page) : 1
  return Math.max(1, Math.min(totalPages, normalized))
}

function buildPageList(current: number, totalPages: number): number[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }
  const pages: number[] = [1]
  if (current <= 4) {
    pages.push(2, 3, 4, 5, ELLIPSIS, totalPages)
    return pages
  }
  if (current >= totalPages - 3) {
    pages.push(ELLIPSIS, totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
    return pages
  }
  pages.push(ELLIPSIS, current - 1, current, current + 1, ELLIPSIS, totalPages)
  return pages
}

export default defineComponent({
  name: 'CcPagination',
  props: paginationProps,
  emits: ['update:current', 'update:pageSize', 'change'],
  setup(props: PaginationProps, { emit, slots }) {
    const ns = useNamespace('pagination')
    const cfg = useConfig()
    const locale = computed(() => cfg.locale?.Pagination ?? {})

    const innerCurrent = ref(clampPage(props.current, getTotalPages(props.total, props.pageSize)))
    const innerPageSize = ref(props.pageSize)
    const jumperValue = ref(String(innerCurrent.value))

    watch(
      () => props.current,
      (val) => {
        innerCurrent.value = clampPage(val, getTotalPages(props.total, innerPageSize.value))
      },
    )
    watch(innerCurrent, (val) => {
      jumperValue.value = String(val)
    })
    watch(
      () => props.pageSize,
      (val) => {
        innerPageSize.value = val
      },
    )

    const totalPages = computed(() => {
      return getTotalPages(props.total, innerPageSize.value)
    })

    watch(totalPages, (pages) => {
      const next = clampPage(props.current, pages)
      if (next === innerCurrent.value) return
      innerCurrent.value = next
      if (next !== props.current) {
        emit('update:current', next)
        emit('change', next, innerPageSize.value)
      }
    })

    const pageList = computed(() => buildPageList(innerCurrent.value, totalPages.value))

    const range = computed<[number, number]>(() => {
      const start = (innerCurrent.value - 1) * innerPageSize.value + 1
      const end = Math.min(innerCurrent.value * innerPageSize.value, props.total)
      return [Math.min(start, end), end]
    })

    const cls = computed(() => ({
      [ns.b()]: true,
      [ns.m('disabled')]: props.disabled,
      [ns.m('simple')]: props.simple,
      [ns.m(props.size)]: props.size !== 'default',
    }))

    const goTo = (page: number) => {
      if (props.disabled) {
        return
      }
      const target = Math.max(1, Math.min(totalPages.value, page))
      if (target === innerCurrent.value) {
        return
      }
      innerCurrent.value = target
      emit('update:current', target)
      emit('change', target, innerPageSize.value)
    }

    const handlePrev = () => {
      if (innerCurrent.value > 1) {
        goTo(innerCurrent.value - 1)
      }
    }

    const handleNext = () => {
      if (innerCurrent.value < totalPages.value) {
        goTo(innerCurrent.value + 1)
      }
    }

    const handleSizeChange = (e: Event) => {
      const target = e.target as HTMLSelectElement
      const newSize = Number(target.value)
      if (Number.isNaN(newSize) || newSize === innerPageSize.value) {
        return
      }
      innerPageSize.value = newSize
      emit('update:pageSize', newSize)
      const newTotalPages = getTotalPages(props.total, newSize)
      if (innerCurrent.value > newTotalPages) {
        innerCurrent.value = newTotalPages
        emit('update:current', newTotalPages)
      }
      emit('change', innerCurrent.value, newSize)
    }

    const handleJumperKeydown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter') {
        return
      }
      const num = Number(jumperValue.value)
      if (!Number.isNaN(num) && num >= 1) {
        goTo(Math.floor(num))
      }
      // 若输入非法或被夹紧，回填到当前页
      jumperValue.value = String(innerCurrent.value)
    }

    const renderTotal = () => {
      if (!props.showTotal) {
        return null
      }
      let text: string
      if (typeof props.showTotal === 'function') {
        text = props.showTotal(props.total, range.value)
      } else {
        const tpl = locale.value.total || '共 {total} 条'
        text = tpl.replace('{total}', String(props.total))
      }
      return <li class={[ns.e('total-text'), props.ui?.total]}>{text}</li>
    }

    const renderItem = (page: number) => {
      if (page === ELLIPSIS) {
        return (
          <li class={[ns.e('item'), props.ui?.item, ns.em('item', 'ellipsis')]} aria-hidden>
            •••
          </li>
        )
      }
      const active = page === innerCurrent.value
      return (
        <li
          key={page}
          class={[ns.e('item'), props.ui?.item, active && ns.em('item', 'active')]}
          role="button"
          tabindex={props.disabled ? -1 : 0}
          aria-current={active ? 'page' : undefined}
          aria-disabled={props.disabled || undefined}
          onClick={() => goTo(page)}
          onKeydown={(e: KeyboardEvent) => {
            // 键盘可达：Enter / Space 触发与点击相同的跳页逻辑
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              goTo(page)
            }
          }}
        >
          {page}
        </li>
      )
    }

    const renderSizeChanger = () => {
      if (!props.showSizeChanger) {
        return null
      }
      return (
        <li class={ns.e('size-changer')}>
          <select
            class={[ns.e('size-select'), props.ui?.sizeSelect]}
            aria-label={locale.value.itemsPerPage || '条/页'}
            value={innerPageSize.value}
            disabled={props.disabled}
            onChange={handleSizeChange}
          >
            {props.pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>{`${opt} ${locale.value.itemsPerPage || '条/页'}`}</option>
            ))}
          </select>
        </li>
      )
    }

    const renderJumper = () => {
      if (!props.showQuickJumper) {
        return null
      }
      return (
        <li class={ns.e('jumper')}>
          {locale.value.jumpTo || '跳至'}
          <input
            class={[ns.e('jumper-input'), props.ui?.jumper]}
            aria-label={locale.value.jumpTo || '跳至'}
            type="text"
            value={jumperValue.value}
            disabled={props.disabled}
            onInput={(e: Event) => {
              jumperValue.value = (e.target as HTMLInputElement).value
            }}
            onKeydown={handleJumperKeydown}
          />
          {locale.value.page || '页'}
        </li>
      )
    }

    return () => {
      if (props.hideOnSinglePage && totalPages.value <= 1) {
        return null
      }

      const prevDisabled = innerCurrent.value <= 1 || props.disabled
      const nextDisabled = innerCurrent.value >= totalPages.value || props.disabled

      return (
        <ul
          class={[cls.value, props.ui?.root]}
          data-unstyled={props.unstyled || undefined}
          role="navigation"
          aria-label={locale.value.pagination || '分页'}
        >
          {renderTotal()}
          <li
            class={[ns.e('prev'), props.ui?.prev, prevDisabled && ns.is('disabled')]}
            role="button"
            tabindex={prevDisabled ? -1 : 0}
            onClick={handlePrev}
            onKeydown={(e: KeyboardEvent) => {
              // 键盘可达：禁用态忽略，Enter / Space 触发与点击相同的上一页逻辑
              if (prevDisabled) {
                return
              }
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handlePrev()
              }
            }}
            aria-disabled={prevDisabled}
            aria-label={locale.value.prevPage || '上一页'}
          >
            {slots.prev ? (
              slots.prev()
            ) : (
              <span class={ns.e('arrow')}>
                <ChevronLeft aria-hidden="true" />
              </span>
            )}
          </li>

          {props.simple ? (
            <li class={ns.e('simple-pager')}>
              <input
                class={[ns.e('simple-input'), props.ui?.simpleInput]}
                aria-label={locale.value.page || '页'}
                type="text"
                value={innerCurrent.value}
                disabled={props.disabled}
                onChange={(e: Event) => {
                  const num = Number((e.target as HTMLInputElement).value)
                  if (!Number.isNaN(num)) {
                    goTo(Math.floor(num))
                  }
                }}
              />
              <span class={ns.e('simple-slash')}>/</span>
              <span class={ns.e('simple-total')}>{totalPages.value}</span>
            </li>
          ) : (
            pageList.value.map(renderItem)
          )}

          <li
            class={[ns.e('next'), props.ui?.next, nextDisabled && ns.is('disabled')]}
            role="button"
            tabindex={nextDisabled ? -1 : 0}
            onClick={handleNext}
            onKeydown={(e: KeyboardEvent) => {
              // 键盘可达：禁用态忽略，Enter / Space 触发与点击相同的下一页逻辑
              if (nextDisabled) {
                return
              }
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleNext()
              }
            }}
            aria-disabled={nextDisabled}
            aria-label={locale.value.nextPage || '下一页'}
          >
            {slots.next ? (
              slots.next()
            ) : (
              <span class={ns.e('arrow')}>
                <ChevronRight aria-hidden="true" />
              </span>
            )}
          </li>
          {renderSizeChanger()}
          {renderJumper()}
        </ul>
      )
    }
  },
})
