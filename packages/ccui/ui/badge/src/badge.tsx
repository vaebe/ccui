import type { CSSProperties } from 'vue'
import type { BadgeProps } from './badge-types'
import { computed, defineComponent } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { badgeProps } from './badge-types'
import './badge.scss'

export default defineComponent({
  name: 'CcBadge',
  props: badgeProps,
  setup(props: BadgeProps, { slots }) {
    const ns = useNamespace('badge')

    // 是否显示数字 / dot
    const hasCount = computed(() => {
      if (props.dot) {
        return true
      }
      const count = props.count
      if (count === null || count === undefined || count === '') {
        return false
      }
      if (typeof count === 'number' && count === 0 && !props.showZero) {
        return false
      }
      return true
    })

    const displayCount = computed(() => {
      if (props.dot) {
        return ''
      }
      const count = props.count
      if (typeof count === 'number') {
        return count > props.overflowCount ? `${props.overflowCount}+` : String(count)
      }
      return String(count ?? '')
    })

    const countStyle = (): CSSProperties | undefined => {
      const style: CSSProperties = {}
      if (props.color) {
        style.backgroundColor = props.color
      }
      if (props.offset && Array.isArray(props.offset)) {
        const [x, y] = props.offset
        // 独立模式以 scss 基线 transform: none 为锚做纯平移；
        // 包裹模式以 scss 基线 translate(50%, -50%)（角标推到右上角外侧）为锚做微调
        style.transform = !slots.default
          ? `translate(${x}px, ${y}px)`
          : `translate(calc(50% + ${x}px), calc(-50% + ${y}px))`
      }
      return Object.keys(style).length ? style : undefined
    }

    return () => {
      // 状态点 + 文本
      if (props.status || (props.color && !slots.default && !hasCount.value)) {
        return (
          <span
            data-unstyled={props.unstyled || undefined}
            class={[ns.b(), props.ui?.root, props.classNames?.root]}
            style={props.styles?.root}
          >
            <span
              data-unstyled={props.unstyled || undefined}
              class={[
                ns.e('status-dot'),
                props.status && ns.em('status-dot', props.status),
                props.ui?.dot,
                props.classNames?.dot,
              ]}
              style={[props.color ? { backgroundColor: props.color } : undefined, props.styles?.dot] as any}
              aria-hidden="true"
            />
            {props.text && <span class={[ns.e('status-text'), props.ui?.text]}>{props.text}</span>}
          </span>
        )
      }

      // 独立模式 - count 或 dot
      if (!slots.default) {
        if (!hasCount.value) {
          return null
        }
        if (props.dot) {
          return (
            <span
              data-unstyled={props.unstyled || undefined}
              class={[
                ns.b(),
                ns.m('dot-standalone'),
                props.ui?.root,
                props.classNames?.root,
                props.ui?.dot,
                props.classNames?.dot,
              ]}
              style={[countStyle(), props.styles?.root, props.styles?.dot] as any}
            />
          )
        }
        return (
          <span
            data-unstyled={props.unstyled || undefined}
            class={[
              ns.b(),
              ns.m('count-standalone'),
              props.ui?.root,
              props.classNames?.root,
              props.ui?.count,
              props.classNames?.count,
            ]}
            style={[countStyle(), props.styles?.root, props.styles?.count] as any}
            // 溢出时 displayCount 会截断成 99+，用 title 暴露真实数值给读屏/悬停
            title={props.dot ? undefined : typeof props.count === 'number' ? String(props.count) : displayCount.value}
          >
            {displayCount.value}
          </span>
        )
      }

      // 包裹模式
      const sup = hasCount.value ? (
        <sup
          class={[
            ns.e('sup'),
            props.dot && ns.em('sup', 'dot'),
            props.dot ? props.ui?.dot : props.ui?.count,
            props.dot ? props.classNames?.dot : props.classNames?.count,
          ]}
          style={[countStyle(), props.dot ? props.styles?.dot : props.styles?.count] as any}
          // 溢出时 displayCount 会截断成 99+，用 title 暴露真实数值给读屏/悬停（dot 模式无数值）
          title={props.dot ? undefined : typeof props.count === 'number' ? String(props.count) : displayCount.value}
        >
          {props.dot ? null : displayCount.value}
        </sup>
      ) : null

      return (
        <span
          data-unstyled={props.unstyled || undefined}
          class={[ns.b(), props.ui?.root, props.classNames?.root]}
          style={props.styles?.root}
        >
          {slots.default?.()}
          {sup}
        </span>
      )
    }
  },
})
