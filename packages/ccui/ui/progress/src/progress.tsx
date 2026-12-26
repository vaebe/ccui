import { Check } from '@vaebe/ccui-icons/icons/check'
import { CloseCircle } from '@vaebe/ccui-icons/icons/close-circle'
import type { CSSProperties } from 'vue'
import type { ProgressProps, ProgressStatus } from './progress-types'
import { computed, defineComponent, mergeProps } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { clampPercent, progressProps } from './progress-types'
import './progress.scss'

export default defineComponent({
  name: 'CcProgress',
  inheritAttrs: false,
  props: progressProps,
  setup(props: ProgressProps, { attrs, slots }) {
    const ns = useNamespace('progress')

    const percent = computed(() => clampPercent(props.percent))

    const finalStatus = computed<ProgressStatus>(() => {
      if (props.status && props.status !== 'normal') {
        return props.status
      }
      return percent.value === 100 ? 'success' : 'normal'
    })

    const trackColor = computed(() => {
      if (props.strokeColor) {
        return props.strokeColor
      }
      if (finalStatus.value === 'exception') {
        return 'var(--ccui-color-error)'
      }
      if (finalStatus.value === 'success') {
        return 'var(--ccui-color-success)'
      }
      return 'var(--ccui-color-primary)'
    })

    const renderInfo = () => {
      if (!props.showInfo) {
        return null
      }
      if (slots.format) {
        return slots.format({ percent: percent.value })
      }
      if (props.format) {
        return props.format(percent.value)
      }
      if (finalStatus.value === 'success') {
        return <Check aria-hidden="true" class={ns.e('status-icon')} />
      }
      if (finalStatus.value === 'exception') {
        return <CloseCircle aria-hidden="true" class={ns.e('status-icon')} />
      }
      return `${percent.value}%`
    }

    const renderLine = () => {
      const sizeIsSmall = props.size === 'small' || props.size === 'sm'
      const tupleSize = Array.isArray(props.size) ? props.size : undefined
      // 非法尺寸回退默认值，避免向 CSS 输出 NaN、Infinity 或非正尺寸。
      const sizeHeight = typeof props.size === 'number' ? props.size : tupleSize?.[1]
      const normalizedSizeHeight =
        Number.isFinite(sizeHeight) && Number(sizeHeight) > 0 ? Number(sizeHeight) : undefined
      const normalizedWidth =
        Number.isFinite(tupleSize?.[0]) && Number(tupleSize?.[0]) > 0 ? Number(tupleSize?.[0]) : undefined
      const height =
        props.strokeWidth ??
        normalizedSizeHeight ??
        (typeof props.size === 'string' ? { xs: 4, sm: 6, small: 6, default: 8, md: 8, lg: 10, xl: 12 }[props.size] : 8)
      const lineStyle: CSSProperties = {
        width: `${percent.value}%`,
        backgroundColor: props.unstyled ? props.strokeColor || undefined : trackColor.value,
        height: `${height}px`,
      }
      const trailStyle: CSSProperties = {
        height: `${height}px`,
        backgroundColor: props.trailColor || undefined,
      }

      return (
        <div
          {...mergeProps(attrs, {
            role: 'progressbar',
            'aria-valuemin': '0',
            'aria-valuemax': '100',
            'aria-valuenow': percent.value,
            'data-unstyled': props.unstyled || undefined,
            class: [
              ns.b(),
              props.ui?.root,
              ns.m('line'),
              ns.m(`status-${finalStatus.value}`),
              sizeIsSmall && ns.m('small'),
            ],
            style: normalizedWidth ? { width: `${normalizedWidth}px` } : undefined,
          })}
        >
          <div class={ns.e('outer')}>
            <div class={[ns.e('inner'), props.ui?.trail]} style={trailStyle}>
              <div class={[ns.e('bg'), props.ui?.track]} style={lineStyle} />
            </div>
          </div>
          {props.showInfo && (
            <span class={[ns.e('text'), props.ui?.text, ns.em('text', `status-${finalStatus.value}`)]}>
              {renderInfo()}
            </span>
          )}
        </div>
      )
    }

    const renderCircle = () => {
      const isDashboard = props.type === 'dashboard'
      const size = props.width
      const radius = 50 - (props.strokeWidth ?? 6) / 2
      const strokeWidth = props.strokeWidth ?? 6
      const circumference = 2 * Math.PI * radius
      const dashOffset = circumference * (1 - percent.value / 100)
      // 仪表盘：底部缺口 75%
      const gapDegree = isDashboard ? 75 : 0
      const dashRatio = (360 - gapDegree) / 360
      const adjustedDashArray = circumference * dashRatio
      const adjustedDashOffset = circumference * dashRatio * (1 - percent.value / 100)
      const transform = isDashboard ? `rotate(${gapDegree / 2 + 90}deg)` : 'rotate(-90deg)'

      return (
        <div
          {...mergeProps(attrs, {
            role: 'progressbar',
            'aria-valuemin': '0',
            'aria-valuemax': '100',
            'aria-valuenow': percent.value,
            'data-unstyled': props.unstyled || undefined,
            class: [ns.b(), props.ui?.root, ns.m(props.type), ns.m(`status-${finalStatus.value}`)],
          })}
          style={{ width: `${size}px`, height: `${size}px` }}
        >
          <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100" class={ns.e('svg')} style={{ transform }}>
            <circle
              class={[ns.e('trail'), props.ui?.trail]}
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={props.trailColor || (props.unstyled ? undefined : 'var(--ccui-color-fill-secondary)')}
              stroke-width={strokeWidth}
              stroke-dasharray={isDashboard ? `${adjustedDashArray} ${circumference}` : `${circumference}`}
              stroke-linecap="round"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={props.unstyled ? props.strokeColor || undefined : trackColor.value}
              stroke-width={strokeWidth}
              stroke-dasharray={
                isDashboard ? `${adjustedDashArray} ${circumference}` : `${circumference} ${circumference}`
              }
              stroke-dashoffset={isDashboard ? adjustedDashOffset : dashOffset}
              stroke-linecap="round"
              class={[ns.e('track'), props.ui?.track]}
            />
          </svg>
          {props.showInfo && <span class={[ns.e('inner-text'), props.ui?.text]}>{renderInfo()}</span>}
        </div>
      )
    }

    return () => (props.type === 'line' ? renderLine() : renderCircle())
  },
})
