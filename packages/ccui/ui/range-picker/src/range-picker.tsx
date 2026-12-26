import { LastPage } from '@vaebe/ccui-icons/icons/last-page'
import { ChevronRight } from '@vaebe/ccui-icons/icons/chevron-right'
import { ChevronLeft } from '@vaebe/ccui-icons/icons/chevron-left'
import { FirstPage } from '@vaebe/ccui-icons/icons/first-page'
import { Calendar } from '@vaebe/ccui-icons/icons/calendar'
import { CloseCircle } from '@vaebe/ccui-icons/icons/close-circle'
import type { Placement } from '@floating-ui/vue'
import type { Dayjs } from 'dayjs'
import type { FormItemInjectedContext } from '../../form/src/form-types'
import type {
  DateOutputFormat,
  RangePickerPlacement,
  RangePickerProps,
  RangePresetItem,
  RangeTimeShowConfig,
  RangeValue,
} from './range-picker-types'
import { autoUpdate, flip, offset, shift, size, useFloating } from '@floating-ui/vue'
import dayjs from 'dayjs'
import {
  mergeProps,
  computed,
  defineComponent,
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
import { buildTimeColumnValues, emitValue, generateMonthGrid, isSameDay, toDayjs } from '../../shared/utils/date'
import { RANGE_DEFAULT_TIME_FORMAT, rangePickerProps } from './range-picker-types'
import './range-picker.scss'

const PLACEMENT_TO_FLOATING: Record<RangePickerPlacement, Placement> = {
  bottomLeft: 'bottom-start',
  bottomRight: 'bottom-end',
  topLeft: 'top-start',
  topRight: 'top-end',
}

const FALLBACK_WEEK_LABELS_SUN = ['日', '一', '二', '三', '四', '五', '六']
const FALLBACK_PANEL_LABEL_FORMAT = 'YYYY 年 M 月'
const FALLBACK_RANGE_PLACEHOLDER: [string, string] = ['开始日期', '结束日期']

type Phase = 'start' | 'end'

function emitRangeValue(start: Dayjs | null, end: Dayjs | null, output: DateOutputFormat, format: string): RangeValue {
  if (!start && !end) return null
  return [emitValue(start, output, format), emitValue(end, output, format)] as RangeValue
}

function normalizeTimeConfig(raw: boolean | RangeTimeShowConfig | undefined): RangeTimeShowConfig {
  if (raw === true || raw === false || raw == null) return {}
  return raw
}

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

function combineDayWithTime(day: Dayjs, time: Dayjs | null): Dayjs {
  if (!time) return day.hour(0).minute(0).second(0).millisecond(0)
  return day.hour(time.hour()).minute(time.minute()).second(time.second()).millisecond(0)
}

export default defineComponent({
  name: 'CRangePicker',
  props: rangePickerProps,
  emits: ['update:modelValue', 'change', 'open-change', 'focus', 'blur'],
  setup(props: RangePickerProps, { emit, slots }) {
    const ns = useNamespace('range-picker')
    const cfg = useConfig()
    const locale = computed(() => cfg.locale?.DatePicker ?? {})
    const uid = getCurrentInstance()?.uid ?? 0
    const popupId = `ccui-range-picker-popup-${uid}`
    const rootRef = ref<HTMLElement | null>(null)
    const popupRef = ref<HTMLElement | null>(null)
    const startInputRef = ref<HTMLInputElement | null>(null)
    const endInputRef = ref<HTMLInputElement | null>(null)
    const open = shallowRef(false)
    const phase = shallowRef<Phase>('start')
    const openedFrom = shallowRef<Phase>('start')
    const startInputDraft = shallowRef<string | null>(null)
    const endInputDraft = shallowRef<string | null>(null)
    const startInputRejected = shallowRef(false)
    const endInputRejected = shallowRef(false)
    const formItem = inject<FormItemInjectedContext | null>(formItemInjectionKey, null)

    const showTimeActive = computed(() => !!props.showTime)
    const timeCfg = computed<RangeTimeShowConfig>(() => normalizeTimeConfig(props.showTime))
    const effectiveTimeFormat = computed(() =>
      showTimeActive.value ? timeCfg.value.format || RANGE_DEFAULT_TIME_FORMAT : '',
    )
    const hasMinutes = computed(() => /m/.test(effectiveTimeFormat.value))
    const hasSeconds = computed(() => /s/.test(effectiveTimeFormat.value))

    // showTime 启用且用户未显式给 format 加时间 token 时，自动追加；显式 format 优先
    const effectiveFormat = computed(() => {
      if (showTimeActive.value) {
        if (/[HhmsAa]/.test(props.format)) return props.format
        return `YYYY-MM-DD ${effectiveTimeFormat.value}`
      }
      return props.format
    })

    const selectedStart = computed<Dayjs | null>(() => {
      const v = props.modelValue
      if (!v || !Array.isArray(v)) return null
      return toDayjs(v[0], effectiveFormat.value)
    })
    const selectedEnd = computed<Dayjs | null>(() => {
      const v = props.modelValue
      if (!v || !Array.isArray(v)) return null
      return toDayjs(v[1], effectiveFormat.value)
    })

    const pendingStart = shallowRef<Dayjs | null>(selectedStart.value)
    const pendingEnd = shallowRef<Dayjs | null>(selectedEnd.value)
    const hoverDate = shallowRef<Dayjs | null>(null)

    function syncPendingFromSelected() {
      pendingStart.value = selectedStart.value
      pendingEnd.value = selectedEnd.value
    }

    watch([selectedStart, selectedEnd], () => {
      syncPendingFromSelected()
    })

    watch([() => props.modelValue, effectiveFormat], () => {
      startInputDraft.value = null
      endInputDraft.value = null
      startInputRejected.value = false
      endInputRejected.value = false
    })

    watch(
      () => props.inputReadOnly,
      (readOnly) => {
        if (!readOnly) return
        startInputDraft.value = null
        endInputDraft.value = null
        startInputRejected.value = false
        endInputRejected.value = false
      },
    )

    const viewMonth = shallowRef<Dayjs>(selectedStart.value ?? dayjs())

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

    const startInputDisplay = computed(() => {
      if (startInputDraft.value !== null) return startInputDraft.value
      const d = open.value ? pendingStart.value : selectedStart.value
      return d ? d.format(effectiveFormat.value) : ''
    })
    const endInputDisplay = computed(() => {
      if (endInputDraft.value !== null) return endInputDraft.value
      const d = open.value ? pendingEnd.value : selectedEnd.value
      return d ? d.format(effectiveFormat.value) : ''
    })

    const leftMonth = computed(() => viewMonth.value)
    const rightMonth = computed(() => viewMonth.value.add(1, 'month'))
    const leftGrid = computed(() => generateMonthGrid(leftMonth.value, props.weekStart))
    const rightGrid = computed(() => generateMonthGrid(rightMonth.value, props.weekStart))
    const weekLabels = computed(() => {
      const base = locale.value.weekdaysShort ?? FALLBACK_WEEK_LABELS_SUN
      return props.weekStart === 1 ? [...base.slice(1), base[0]] : base
    })
    const panelLabelFormat = computed(() => locale.value.panelLabelFormat || FALLBACK_PANEL_LABEL_FORMAT)
    const placeholderTexts = computed<[string, string]>(() => {
      const base = locale.value.rangePlaceholder ?? FALLBACK_RANGE_PLACEHOLDER
      return [props.placeholder[0] || base[0], props.placeholder[1] || base[1]]
    })

    // disabled / allowEmpty 元组化：[startDisabled, endDisabled] / [startAllowEmpty, endAllowEmpty]
    const disabledTuple = computed<[boolean, boolean]>(() => {
      const d = props.disabled
      if (Array.isArray(d) && d.length === 2) return [Boolean(d[0]), Boolean(d[1])]
      return [Boolean(d), Boolean(d)]
    })
    const allowEmptyTuple = computed<[boolean, boolean]>(() => {
      const a = props.allowEmpty
      if (Array.isArray(a) && a.length === 2) return [Boolean(a[0]), Boolean(a[1])]
      return [Boolean(a), Boolean(a)]
    })
    const allDisabled = computed(() => disabledTuple.value[0] && disabledTuple.value[1])
    const anyDisabled = computed(() => disabledTuple.value[0] || disabledTuple.value[1])

    function openPopup(focus: Phase = 'start') {
      // 全禁用（boolean=true 或 [true, true]）则不打开；按 focus 端被禁用同样不打开
      if (allDisabled.value) return
      if (disabledTuple.value[focus === 'start' ? 0 : 1]) return
      if (open.value) {
        phase.value = focus
        return
      }
      syncPendingFromSelected()
      hoverDate.value = null
      phase.value = focus
      openedFrom.value = focus
      // 把面板对齐到现有的 start（或当前月）
      if (selectedStart.value || selectedEnd.value) viewMonth.value = selectedStart.value ?? selectedEnd.value!
      open.value = true
      emit('open-change', true)
    }

    function closePopup(restoreFocus: Phase | null = null) {
      if (!open.value) return
      open.value = false
      hoverDate.value = null
      emit('open-change', false)
      if (restoreFocus) {
        nextTick(() => (restoreFocus === 'start' ? startInputRef.value : endInputRef.value)?.focus())
      }
    }

    function emitRange(start: Dayjs | null, end: Dayjs | null) {
      const value = emitRangeValue(start, end, props.valueFormat, effectiveFormat.value)
      emit('update:modelValue', value)
      const dateStrings: [string, string] = [
        start ? start.format(effectiveFormat.value) : '',
        end ? end.format(effectiveFormat.value) : '',
      ]
      emit('change', value, dateStrings)
      formItem?.validate('change')
    }

    // 拿到当前 phase（start/end）的合并禁用判定：side-specific 优先于通用 disabledDate
    function isDisabledFor(cell: Dayjs, side: 'start' | 'end'): boolean {
      const sideFn = side === 'start' ? props.disabledStartDate : props.disabledEndDate
      if (sideFn) return sideFn(cell)
      return !!props.disabledDate?.(cell)
    }

    function normalizeAndValidateRange(
      start: Dayjs | null,
      end: Dayjs | null,
      unit: 'day' | 'minute' = 'day',
    ): [Dayjs | null, Dayjs | null] | null {
      let normalizedStart = start
      let normalizedEnd = end
      if (normalizedStart && normalizedEnd && normalizedEnd.isBefore(normalizedStart, unit)) {
        ;[normalizedStart, normalizedEnd] = [normalizedEnd, normalizedStart]
      }
      if (normalizedStart && isDisabledFor(normalizedStart, 'start')) return null
      if (normalizedEnd && isDisabledFor(normalizedEnd, 'end')) return null
      return [normalizedStart, normalizedEnd]
    }

    function getInitialStartTime(): Dayjs {
      const dv = toDayjs(timeCfg.value.defaultStartTime)
      if (dv) return dv
      return dayjs().hour(0).minute(0).second(0).millisecond(0)
    }
    function getInitialEndTime(): Dayjs {
      const dv = toDayjs(timeCfg.value.defaultEndTime)
      if (dv) return dv
      return dayjs().hour(23).minute(59).second(59).millisecond(0)
    }

    function selectDate(cell: Dayjs) {
      if (isDisabledFor(cell, phase.value)) return
      if (phase.value === 'start') {
        const merged = showTimeActive.value
          ? combineDayWithTime(cell, pendingStart.value ?? getInitialStartTime())
          : cell
        pendingStart.value = merged
        // showTime 启用时保留 pendingEnd 以便用户回头微调；常规模式清空 end 进入二次选择
        if (!showTimeActive.value) pendingEnd.value = null
        phase.value = 'end'
        return
      }
      // phase === 'end'
      const endMerged = showTimeActive.value ? combineDayWithTime(cell, pendingEnd.value ?? getInitialEndTime()) : cell
      const normalized = normalizeAndValidateRange(pendingStart.value, endMerged)
      if (!normalized) return
      const [s, e] = normalized
      pendingStart.value = s
      pendingEnd.value = e
      // showTime 启用时等待 ok 确认；常规模式立即提交
      if (showTimeActive.value) return
      emitRange(s, e)
      closePopup(openedFrom.value)
    }

    function onCellMouseEnter(cell: Dayjs) {
      if (phase.value === 'end' && pendingStart.value) {
        hoverDate.value = cell
      }
    }

    function onCellMouseLeave() {
      // 留到鼠标移到下一个 cell；不立即清空，避免抖动
    }

    function prevMonth() {
      viewMonth.value = viewMonth.value.subtract(1, 'month')
    }
    function nextMonth() {
      viewMonth.value = viewMonth.value.add(1, 'month')
    }
    function prevYear() {
      viewMonth.value = viewMonth.value.subtract(1, 'year')
    }
    function nextYear() {
      viewMonth.value = viewMonth.value.add(1, 'year')
    }

    function clear(e: MouseEvent) {
      e.stopPropagation()
      if (!selectedStart.value && !selectedEnd.value) return
      pendingStart.value = null
      pendingEnd.value = null
      // 复位选择阶段与 hover，保证清空后从 start 端重新选起
      phase.value = 'start'
      hoverDate.value = null
      emitRange(null, null)
    }

    function clickPreset(p: RangePresetItem) {
      const rawTuple = typeof p.value === 'function' ? (p.value as () => [unknown, unknown])() : p.value
      const [s, e] = rawTuple
      // 非严格解析（值常用 ISO 串 / Date / Dayjs / number）
      const ds = toDayjs(s as never)
      const de = toDayjs(e as never)
      if (!ds || !de) return
      const normalized = normalizeAndValidateRange(ds, de)
      if (!normalized) return
      const [normStart, normEnd] = normalized
      pendingStart.value = normStart
      pendingEnd.value = normEnd
      // showTime 共存：仅更新 pending，由 ok 提交；非 showTime 立即提交 + 关
      if (showTimeActive.value) return
      emitRange(normStart, normEnd)
      closePopup(openedFrom.value)
    }

    function pickTime(side: Phase, unit: 'hour' | 'minute' | 'second', value: number) {
      if (side === 'start') {
        const base = pendingStart.value ?? combineDayWithTime(dayjs(), getInitialStartTime())
        pendingStart.value =
          unit === 'hour' ? base.hour(value) : unit === 'minute' ? base.minute(value) : base.second(value)
      } else {
        const base = pendingEnd.value ?? combineDayWithTime(dayjs(), getInitialEndTime())
        pendingEnd.value =
          unit === 'hour' ? base.hour(value) : unit === 'minute' ? base.minute(value) : base.second(value)
      }
    }

    function clickOk() {
      // allowEmptyTuple[i]=true 时该端可空；两端都不允许且任一为空 → 阻止 emit
      const sNull = !pendingStart.value
      const eNull = !pendingEnd.value
      if (sNull && !allowEmptyTuple.value[0]) return
      if (eNull && !allowEmptyTuple.value[1]) return
      const normalized = normalizeAndValidateRange(pendingStart.value, pendingEnd.value, 'minute')
      if (!normalized) return
      const [s, e] = normalized
      emitRange(s, e)
      closePopup(openedFrom.value)
    }

    function commitInput(side: Phase) {
      if (props.inputReadOnly) return
      const draft = side === 'start' ? startInputDraft : endInputDraft
      const rejected = side === 'start' ? startInputRejected : endInputRejected
      if (draft.value === null) return
      if (rejected.value) return
      const restoreControlledDisplay = () => {
        const selected = side === 'start' ? selectedStart.value : selectedEnd.value
        const display = selected ? selected.format(effectiveFormat.value) : ''
        draft.value = display
        const input = side === 'start' ? startInputRef.value : endInputRef.value
        if (input) input.value = display
        rejected.value = true
      }
      const raw = draft.value.trim()
      if (!raw) {
        if (!allowEmptyTuple.value[side === 'start' ? 0 : 1]) {
          restoreControlledDisplay()
          return
        }
        const normalized = normalizeAndValidateRange(
          side === 'start' ? null : selectedStart.value,
          side === 'end' ? null : selectedEnd.value,
          showTimeActive.value ? 'minute' : 'day',
        )
        draft.value = null
        if (normalized) emitRange(...normalized)
        return
      }
      const parsed = toDayjs(raw, effectiveFormat.value)
      if (!parsed || isDisabledFor(parsed, side)) {
        restoreControlledDisplay()
        return
      }
      const normalized = normalizeAndValidateRange(
        side === 'start' ? parsed : selectedStart.value,
        side === 'end' ? parsed : selectedEnd.value,
        showTimeActive.value ? 'minute' : 'day',
      )
      draft.value = null
      if (normalized) emitRange(...normalized)
    }

    function onInputKeydown(e: KeyboardEvent, side: Phase) {
      if (disabledTuple.value[side === 'start' ? 0 : 1]) return
      if (!open.value && (e.key === 'Enter' || e.key === 'ArrowDown' || (props.inputReadOnly && e.key === ' '))) {
        e.preventDefault()
        openPopup(side)
        return
      }
      if (!open.value) return
      if (e.key === 'Escape') {
        e.preventDefault()
        closePopup(side)
      } else if (e.key === 'Tab') {
        closePopup()
      }
    }

    function onClickOutside(e: MouseEvent) {
      if (!open.value) return
      const target = e.target as Node | null
      if (!target) return
      if (rootRef.value?.contains(target)) return
      if (popupRef.value?.contains(target)) return
      closePopup()
    }

    onMounted(() => {
      document.addEventListener('mousedown', onClickOutside, true)
      if (props.autoFocus) {
        nextTick(() => startInputRef.value?.focus())
      }
    })

    onUnmounted(() => {
      document.removeEventListener('mousedown', onClickOutside, true)
    })

    watch(disabledTuple, (disabled) => {
      if (open.value && disabled[phase.value === 'start' ? 0 : 1]) closePopup()
    })

    const showClear = computed(
      () => props.clearable && !allDisabled.value && (!!selectedStart.value || !!selectedEnd.value),
    )

    function isCellInRange(date: Dayjs): boolean {
      // 已确认范围（pending start + end 都有，或受控值都有）
      if (pendingStart.value && pendingEnd.value) {
        return date.isAfter(pendingStart.value, 'day') && date.isBefore(pendingEnd.value, 'day')
      }
      return false
    }

    function isCellInHoverRange(date: Dayjs): boolean {
      if (phase.value !== 'end' || !pendingStart.value || !hoverDate.value) return false
      const start = pendingStart.value
      const hover = hoverDate.value
      const min = hover.isBefore(start, 'day') ? hover : start
      const max = hover.isBefore(start, 'day') ? start : hover
      return date.isAfter(min, 'day') && date.isBefore(max, 'day')
    }

    function isCellRangeStart(date: Dayjs): boolean {
      return !!pendingStart.value && isSameDay(date, pendingStart.value)
    }

    function isCellRangeEnd(date: Dayjs): boolean {
      return !!pendingEnd.value && isSameDay(date, pendingEnd.value)
    }

    function renderPanelHeader(side: 'left' | 'right') {
      const month = side === 'left' ? leftMonth.value : rightMonth.value
      const showLeftArrows = side === 'left'
      const showRightArrows = side === 'right'
      return (
        <div class={ns.e('panel-header')}>
          {showLeftArrows ? (
            <>
              <button
                type="button"
                class={[ns.e('arrow'), ns.em('arrow', 'prev-year')]}
                aria-label={locale.value.prevYearLabel || '前一年'}
                onClick={prevYear}
              >
                <FirstPage size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                class={[ns.e('arrow'), ns.em('arrow', 'prev-month')]}
                aria-label={locale.value.prevMonthLabel || '上个月'}
                onClick={prevMonth}
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
            </>
          ) : (
            <span class={ns.e('arrow-placeholder')} aria-hidden="true" />
          )}
          <span class={ns.e('panel-label')}>{month.format(panelLabelFormat.value)}</span>
          {showRightArrows ? (
            <>
              <button
                type="button"
                class={[ns.e('arrow'), ns.em('arrow', 'next-month')]}
                aria-label={locale.value.nextMonthLabel || '下个月'}
                onClick={nextMonth}
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                class={[ns.e('arrow'), ns.em('arrow', 'next-year')]}
                aria-label={locale.value.nextYearLabel || '后一年'}
                onClick={nextYear}
              >
                <LastPage size={16} aria-hidden="true" />
              </button>
            </>
          ) : (
            <span class={ns.e('arrow-placeholder')} aria-hidden="true" />
          )}
        </div>
      )
    }

    function renderWeekRow() {
      return (
        <div class={ns.e('week-row')}>
          {weekLabels.value.map((w) => (
            <div class={ns.e('week-cell')}>{w}</div>
          ))}
        </div>
      )
    }

    function renderGrid(cells: ReturnType<typeof generateMonthGrid>) {
      const rows: ReturnType<typeof generateMonthGrid>[] = []
      for (let i = 0; i < 6; i += 1) rows.push(cells.slice(i * 7, i * 7 + 7))
      return (
        <div
          class={ns.e('grid')}
          role="grid"
          onMouseleave={() => {
            // 指针移出整个网格时清除 hover 预览，避免残留高亮
            hoverDate.value = null
          }}
        >
          {rows.map((row) => (
            <div class={ns.e('grid-row')} role="row">
              {row.map((cell) => {
                // 显示禁用以当前 phase 为准（用户先填 start 再填 end，对应该侧的限制）
                const disabled = isDisabledFor(cell.date, phase.value)
                const isStart = isCellRangeStart(cell.date)
                const isEnd = isCellRangeEnd(cell.date)
                const inRange = isCellInRange(cell.date)
                const inHover = isCellInHoverRange(cell.date)
                const cellCls = [
                  ns.e('cell'),
                  !cell.isCurrentMonth && ns.em('cell', 'outside'),
                  cell.isToday && ns.em('cell', 'today'),
                  isStart && ns.em('cell', 'range-start'),
                  isEnd && ns.em('cell', 'range-end'),
                  inRange && ns.em('cell', 'in-range'),
                  inHover && ns.em('cell', 'in-hover-range'),
                  disabled && ns.em('cell', 'disabled'),
                ]
                return (
                  <div
                    class={cellCls}
                    role="gridcell"
                    aria-selected={isStart || isEnd}
                    aria-disabled={disabled}
                    onClick={() => !disabled && selectDate(cell.date)}
                    onMouseenter={() => onCellMouseEnter(cell.date)}
                    onMouseleave={onCellMouseLeave}
                  >
                    <span class={ns.e('cell-inner')}>{cell.day}</span>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      )
    }

    function renderPresets() {
      return (
        <ul class={ns.e('presets')}>
          {props.presets.map((p) => {
            const label = typeof p.label === 'function' ? (p.label as () => string)() : p.label
            return (
              <li
                class={ns.e('preset-item')}
                role="button"
                tabindex={0}
                onClick={() => clickPreset(p)}
                onKeydown={(e: KeyboardEvent) => {
                  if (e.key !== 'Enter' && e.key !== ' ') return
                  e.preventDefault()
                  clickPreset(p)
                }}
              >
                {label}
              </li>
            )
          })}
        </ul>
      )
    }

    function renderTimeColumn(side: Phase, unit: 'hour' | 'minute' | 'second') {
      const cfg = timeCfg.value
      const range = unit === 'hour' ? 24 : 60
      const step =
        unit === 'hour' ? (cfg.hourStep ?? 1) : unit === 'minute' ? (cfg.minuteStep ?? 1) : (cfg.secondStep ?? 1)
      const disabled =
        unit === 'hour' ? cfg.disabledHours?.() : unit === 'minute' ? cfg.disabledMinutes?.() : cfg.disabledSeconds?.()
      let cells = buildTimeColumnValues(range, step, disabled)
      if (cfg.hideDisabledOptions) cells = cells.filter((c) => !c.disabled)
      const cur = side === 'start' ? pendingStart.value : pendingEnd.value
      const curValue = !cur ? -1 : unit === 'hour' ? cur.hour() : unit === 'minute' ? cur.minute() : cur.second()
      return (
        <div class={[ns.e('time-column'), ns.em('time-column', unit)]} role="listbox">
          {cells.map((c) => {
            const isSel = c.value === curValue
            const cellCls = [
              ns.e('time-cell'),
              isSel && ns.em('time-cell', 'selected'),
              c.disabled && ns.em('time-cell', 'disabled'),
            ]
            return (
              <div
                class={cellCls}
                role="option"
                aria-selected={isSel}
                aria-disabled={c.disabled}
                onClick={() => !c.disabled && pickTime(side, unit, c.value)}
              >
                {pad2(c.value)}
              </div>
            )
          })}
        </div>
      )
    }

    function renderTimeColumns(side: Phase) {
      return (
        <div class={[ns.e('time-columns'), ns.em('time-columns', side)]}>
          {renderTimeColumn(side, 'hour')}
          {hasMinutes.value && renderTimeColumn(side, 'minute')}
          {hasSeconds.value && renderTimeColumn(side, 'second')}
        </div>
      )
    }

    function renderFooter() {
      const okDisabled =
        (!pendingStart.value && !allowEmptyTuple.value[0]) || (!pendingEnd.value && !allowEmptyTuple.value[1])
      return (
        <div class={ns.e('footer')}>
          <button
            type="button"
            class={[ns.e('footer-btn'), ns.em('footer-btn', 'ok')]}
            disabled={okDisabled}
            onClick={clickOk}
          >
            {locale.value.ok || '确定'}
          </button>
        </div>
      )
    }

    function buildPopup() {
      const hasPresets = props.presets.length > 0
      const popupCls = [
        ns.e('panel'),
        hasPresets && ns.em('panel', 'with-presets'),
        showTimeActive.value && ns.em('panel', 'with-time'),
        props.popupClassName,
      ].filter(Boolean) as string[]
      const panels = (
        <div class={ns.e('panels')}>
          <div class={[ns.e('panel-side'), ns.em('panel-side', 'left')]}>
            {renderPanelHeader('left')}
            {renderWeekRow()}
            {renderGrid(leftGrid.value)}
            {showTimeActive.value && renderTimeColumns('start')}
          </div>
          <div class={[ns.e('panel-side'), ns.em('panel-side', 'right')]}>
            {renderPanelHeader('right')}
            {renderWeekRow()}
            {renderGrid(rightGrid.value)}
            {showTimeActive.value && renderTimeColumns('end')}
          </div>
        </div>
      )
      const body = hasPresets ? h('div', { class: ns.e('main-row') }, [renderPresets(), panels]) : panels
      const children = showTimeActive.value ? [body, renderFooter()] : [body]
      return h(
        'div',
        mergeProps(cfg.scopeAttrs, {
          'data-unstyled': props.unstyled || undefined,
          ref: popupRef,
          class: ['ccui-picker-panel', popupCls, props.classNames?.popup, props.ui?.popup],
          style: [floatingStyles.value, props.styles?.popup] as any,
          role: 'dialog',
          id: popupId,
          'aria-label': locale.value.rangePlaceholder?.join(' - ') || '选择日期范围',
        }),
        children,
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
      anyDisabled.value && ns.is('disabled'),
      open.value && ns.is('open'),
      ns.m(props.size),
      mergedStatus.value && ns.m(`status-${mergedStatus.value}`),
      props.variant && ns.m(`variant-${props.variant}`),
    ])

    return () => (
      <div
        ref={rootRef}
        class={[rootCls.value, props.classNames?.root, props.ui?.root]}
        data-unstyled={props.unstyled || undefined}
        style={props.styles?.root}
      >
        <div class={[ns.e('input-wrap'), props.classNames?.input, props.ui?.input]} style={props.styles?.input}>
          <input
            ref={startInputRef}
            class={[ns.e('input'), ns.em('input', 'start')]}
            type="text"
            readonly={props.inputReadOnly}
            disabled={disabledTuple.value[0]}
            placeholder={placeholderTexts.value[0]}
            value={startInputDisplay.value}
            aria-haspopup="dialog"
            aria-expanded={open.value && phase.value === 'start'}
            aria-controls={popupId}
            onClick={() => openPopup('start')}
            onInput={(e: Event) => {
              if (!props.inputReadOnly) {
                startInputRejected.value = false
                startInputDraft.value = (e.target as HTMLInputElement).value
              }
            }}
            onChange={() => commitInput('start')}
            onKeydown={(e: KeyboardEvent) => onInputKeydown(e, 'start')}
            onFocus={() => emit('focus')}
            onBlur={() => {
              commitInput('start')
              emit('blur')
              formItem?.validate('blur')
            }}
          />
          <span class={ns.e('separator')} aria-hidden="true">
            {props.separator}
          </span>
          <input
            ref={endInputRef}
            class={[ns.e('input'), ns.em('input', 'end')]}
            type="text"
            readonly={props.inputReadOnly}
            disabled={disabledTuple.value[1]}
            placeholder={placeholderTexts.value[1]}
            value={endInputDisplay.value}
            aria-haspopup="dialog"
            aria-expanded={open.value && phase.value === 'end'}
            aria-controls={popupId}
            onClick={() => openPopup('end')}
            onInput={(e: Event) => {
              if (!props.inputReadOnly) {
                endInputRejected.value = false
                endInputDraft.value = (e.target as HTMLInputElement).value
              }
            }}
            onChange={() => commitInput('end')}
            onKeydown={(e: KeyboardEvent) => onInputKeydown(e, 'end')}
            onFocus={() => emit('focus')}
            onBlur={() => {
              commitInput('end')
              emit('blur')
              formItem?.validate('blur')
            }}
          />
          {showClear.value ? (
            <button
              type="button"
              class={[ns.e('clear'), props.ui?.clear]}
              aria-label={locale.value.clearLabel || '清除'}
              onClick={clear}
            >
              {slots.clearIcon ? slots.clearIcon() : (renderIconNode(props.clearIcon) ?? <CloseCircle />)}
            </button>
          ) : (
            <span class={[ns.e('suffix'), props.ui?.suffix]} aria-hidden="true">
              {slots.suffixIcon ? slots.suffixIcon() : (renderIconNode(props.suffixIcon) ?? <Calendar />)}
            </span>
          )}
        </div>
        {renderPopup()}
      </div>
    )
  },
})
