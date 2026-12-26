import { Loading } from '@vaebe/ccui-icons'
import type { CSSProperties } from 'vue'
import type { ConfigContext } from '../../config-provider/src/config-provider-types'
import type { IconProps, IconSize } from './icon-types'
import { Icon as IconifyIcon } from '@iconify/vue'
import { computed, defineComponent, h, inject, useAttrs } from 'vue'
import { CONFIG_INJECT_KEY } from '../../config-provider/src/config-provider-types'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { resolveIcon } from './icon-registry'
import { iconProps } from './icon-types'
import './icon.scss'
// 副作用 import：覆盖只用 `<cc-icon>` 但没走 renderIconNode 的场景
// （use-icon.ts 也有相同 import，重复触发幂等无副作用）。
import '@vaebe/ccui-icons/install'

const DEFAULT_CONFIG: ConfigContext = {
  prefixCls: 'ccui',
  componentSize: 'middle',
  locale: undefined,
  direction: 'ltr',
  theme: undefined,
  iconPrefixCls: 'ccui-icon',
}

const SIZE_PRESETS: Record<string, number> = {
  xs: 16,
  sm: 18,
  md: 20,
  lg: 22,
  xl: 24,
  small: 14,
  large: 20,
}

function isIconifyName(name?: string) {
  return !!name && name.includes(':')
}

function resolveSize(size: IconSize | undefined, fallback: IconSize | undefined): string | undefined {
  const effective = size === undefined ? fallback : size
  if (effective === undefined || effective === null || effective === '' || effective === 'default') {
    return undefined
  }
  if (typeof effective === 'number') {
    return `${effective}px`
  }
  if (effective in SIZE_PRESETS) {
    return `${SIZE_PRESETS[effective]}px`
  }
  return effective
}

function mapConfigSize(size: 'small' | 'middle' | 'large' | undefined): IconSize | undefined {
  if (size === 'middle') return 'default'
  return size
}

export default defineComponent({
  name: 'CcIcon',
  inheritAttrs: false,
  props: iconProps,
  emits: ['click'],
  setup(props: IconProps, { slots, emit }) {
    const attrs = useAttrs()
    const ns = useNamespace('icon')
    const config = inject<ConfigContext>(CONFIG_INJECT_KEY, DEFAULT_CONFIG)

    const iconPrefixCls = computed(() => props.prefixCls || config.iconPrefixCls || 'ccui-icon')
    const themePrefix = computed(() => {
      if (!props.theme || !props.themePrefixMap) return undefined
      return props.themePrefixMap[props.theme]
    })
    const resolvedName = computed(() => {
      if (!props.name) return ''
      if (props.name.includes(':')) return props.name
      if (themePrefix.value) return `${themePrefix.value}:${props.name}`
      if (props.iconifyPrefix) return `${props.iconifyPrefix}:${props.name}`
      return props.name
    })
    const iconifyName = computed(() => (isIconifyName(resolvedName.value) ? resolvedName.value : undefined))
    const registryIcon = computed(() => {
      if (props.component) {
        return props.component
      }
      if (props.name && !iconifyName.value) {
        return resolveIcon(props.name)
      }
      return undefined
    })
    const hasNamedFontIcon = computed(
      () => !!props.name && !iconifyName.value && !registryIcon.value && !props.component,
    )

    const iconStyle = computed(() => {
      const style: CSSProperties & Record<string, string> = {}
      const fontSize = resolveSize(props.size, mapConfigSize(config.componentSize))
      if (fontSize) {
        style.fontSize = fontSize
      }
      if (props.color) {
        style.color = props.color
      }
      if (props.twoToneColor) {
        style['--ccui-icon-two-tone-color'] = props.twoToneColor
      }
      style['--ccui-icon-rotate'] = `${props.rotate}deg`
      return style
    })

    const iconCls = computed(() => ({
      [ns.b()]: true,
      [ns.m('spin')]: props.spin || props.loading,
      [ns.m('spin-ccw')]: (props.spin || props.loading) && props.spinDirection === 'ccw',
      [ns.m('font')]: hasNamedFontIcon.value,
      [ns.m('svg')]: !!registryIcon.value || !!iconifyName.value || !!slots.default,
      [ns.m('iconify')]: !!iconifyName.value,
      [ns.m(props.theme!)]: !!props.theme,
      [ns.m('clickable')]: props.clickable && !props.disabled,
      [ns.m('disabled')]: props.clickable && props.disabled,
      [ns.m('loading')]: props.loading,
    }))

    const onClick = (event: MouseEvent) => {
      if (props.clickable && props.disabled) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      emit('click', event)
    }

    const onKeydown = (event: KeyboardEvent) => {
      if (!props.clickable || props.disabled) return
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        ;(event.currentTarget as HTMLElement).click()
      }
    }

    return () => {
      const { class: attrClass, style: attrStyle, ...restAttrs } = attrs as Record<string, unknown>
      // 允许原生 aria-label/title 参与语义推导，避免 inheritAttrs=false 时被组件默认值覆盖。
      const accessibleLabel = props.ariaLabel || props.title || attrs['aria-label'] || attrs.title

      let content
      if (props.loading) {
        content = slots.loadingIcon?.() ?? h(Loading)
      } else if (registryIcon.value) {
        content = h(registryIcon.value as never)
      } else if (iconifyName.value) {
        content = h(IconifyIcon, { icon: iconifyName.value })
      } else if (hasNamedFontIcon.value) {
        content = h('i', { class: [iconPrefixCls.value, `${iconPrefixCls.value}-${props.name}`] })
      } else {
        content = slots.default?.()
      }

      const interactive = props.clickable
      const role = interactive ? 'button' : accessibleLabel ? 'img' : undefined
      const tabindex = interactive ? (props.disabled ? -1 : 0) : undefined

      return h(
        'span',
        {
          ...restAttrs,
          class: [attrClass, iconCls.value, props.ui?.root],
          'data-unstyled': props.unstyled || undefined,
          style: [iconStyle.value, attrStyle as CSSProperties],
          role,
          tabindex,
          'aria-hidden': interactive ? undefined : accessibleLabel ? undefined : 'true',
          'aria-label': props.ariaLabel || props.title || attrs['aria-label'] || undefined,
          'aria-disabled': interactive && props.disabled ? 'true' : undefined,
          'aria-busy': props.loading ? 'true' : undefined,
          title: props.title || (attrs.title as string | undefined) || undefined,
          onClick,
          onKeydown,
        },
        h(
          'span',
          {
            'aria-hidden': accessibleLabel || props.loading ? 'true' : undefined,
            class: props.loading
              ? [ns.e('loading-spinner'), props.ui?.loadingIcon]
              : [ns.e('content'), props.ui?.content],
          },
          content,
        ),
      )
    }
  },
})
