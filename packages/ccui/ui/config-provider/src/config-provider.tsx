import type { EffectiveConfig, ThemeConfig, ConfigProviderProps, Locale } from './config-provider-types'
import { computed, defineComponent, inject, provide, ref, watch, onMounted } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { setDayjsLocale } from '../../shared/utils/dayjs-locale'
import defaultLocale from '../../locale/zh-CN'
import { CONFIG_INJECT_KEY, configProviderProps } from './config-provider-types'

/**
 * compact 算法的尺寸 token 覆盖：
 * controlHeight 从 32 → 24，padding/margin 系列按比例缩小，font 不动。
 * 仅作用于 ConfigProvider 包裹的子树（通过 CSS 变量级联）。
 */
const COMPACT_TOKENS: Record<string, string> = {
  '--ccui-control-height': '24px',
  '--ccui-control-height-lg': '32px',
  '--ccui-control-height-sm': '16px',
  '--ccui-control-height-xs': '12px',
  '--ccui-padding': '12px',
  '--ccui-padding-lg': '16px',
  '--ccui-padding-md': '8px',
  '--ccui-padding-sm': '8px',
  '--ccui-padding-xs': '4px',
  '--ccui-padding-xxs': '0px',
  '--ccui-margin': '12px',
  '--ccui-margin-lg': '16px',
  '--ccui-margin-md': '8px',
  '--ccui-margin-sm': '8px',
  '--ccui-margin-xs': '4px',
  '--ccui-margin-xxs': '0px',
}

/**
 * 合并 user locale 与 zhCN 默认 locale；按 namespace 浅合并，
 * 用户没覆盖的子 key 自动回退到 zhCN，避免 cfg.locale.Modal?.okText 这种深取值时变 undefined。
 */
function mergeLocale(user?: Locale): Locale {
  if (!user) {
    return defaultLocale
  }
  const merged: Locale = { ...defaultLocale, ...user }
  for (const ns of Object.keys(defaultLocale) as (keyof Locale)[]) {
    if (typeof defaultLocale[ns] === 'object' && defaultLocale[ns] !== null) {
      const values = Object.entries(user[ns] ?? {}).filter(([, value]) => value != null)
      merged[ns] = { ...defaultLocale[ns], ...Object.fromEntries(values) }
    }
  }
  return merged
}

export function useConfig(): EffectiveConfig {
  return inject<EffectiveConfig>(CONFIG_INJECT_KEY, {
    prefixCls: 'ccui',
    componentSize: 'middle',
    locale: defaultLocale,
    direction: 'ltr',
    theme: undefined,
    iconPrefixCls: 'ccui-icon',
    scopeAttrs: {},
  })
}

// Normalize both spellings before merging scopes so a child can override either.
function normalizeTokens(tokens: ThemeConfig['token']) {
  const result: NonNullable<ThemeConfig['token']> = {}
  for (const [key, value] of Object.entries(tokens ?? {})) {
    if (/^color(Primary|Success|Warning|Error|Info|Text|Border)$/.test(key)) {
      result[key[5].toLowerCase() + key.slice(6)] = value
    } else {
      result[key] = value
    }
  }
  return result
}

function tokenStyle(theme: ThemeConfig, prefix: string) {
  const style: Record<string, string> = theme.algorithm === 'compact' ? { ...COMPACT_TOKENS } : {}
  for (const [key, value] of Object.entries(theme.token ?? {})) {
    const name = key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)
    style[`--${prefix}-${name}`] = String(value)
    if (/^(primary|success|warning|error|info|text|border)$/.test(name)) {
      style[`--${prefix}-color-${name}`] = String(value)
    }
  }
  return style
}

export const ConfigProvider = defineComponent({
  name: 'CcConfigProvider',
  props: configProviderProps,
  setup(props: ConfigProviderProps, { slots }) {
    const ns = useNamespace('config-provider')
    const parent = useConfig()
    const locale = computed(() => (props.locale ? mergeLocale(props.locale) : parent.locale))
    const theme = computed<ThemeConfig>(() => {
      const local = props.theme
      const mode =
        local?.mode ??
        (local?.algorithm === 'dark' ? 'dark' : local?.algorithm === 'default' ? 'light' : parent.theme?.mode)
      return {
        ...parent.theme,
        ...local,
        mode: mode ?? 'light',
        palette: local?.palette ?? parent.theme?.palette ?? 'graphite',
        token: { ...parent.theme?.token, ...normalizeTokens(local?.token) },
      }
    })
    const systemDark = ref(false)
    onMounted(() => {
      watch(
        () => props.theme?.mode,
        (mode, _, cleanup) => {
          if (mode !== 'system' || !window.matchMedia) return
          const media = window.matchMedia('(prefers-color-scheme: dark)')
          const sync = () => {
            systemDark.value = media.matches
          }
          sync()
          media.addEventListener('change', sync)
          cleanup(() => media.removeEventListener('change', sync))
        },
        { immediate: true },
      )
    })

    const scope = computed<EffectiveConfig['scopeAttrs']>(() => {
      const mode =
        theme.value.mode === 'system'
          ? props.theme?.mode === 'system'
            ? systemDark.value
              ? 'dark'
              : 'light'
            : parent.scopeAttrs['data-mode']
          : theme.value.mode
      return {
        class: mode === 'dark' ? 'ccui-theme dark' : 'ccui-theme',
        'data-mode': mode,
        'data-motion': props.motion ? parent.scopeAttrs['data-motion'] : 'off',
        'data-palette': theme.value.palette,
        style: tokenStyle(theme.value, ctx.prefixCls),
        dir: ctx.direction,
        lang: locale.value?.locale,
      }
    })
    const ctx: EffectiveConfig = {
      get prefixCls() {
        return props.prefixCls ?? parent.prefixCls
      },
      get componentSize() {
        return props.componentSize ?? parent.componentSize
      },
      get locale() {
        return locale.value
      },
      get direction() {
        return props.direction ?? parent.direction
      },
      get theme() {
        return theme.value
      },
      get iconPrefixCls() {
        return props.iconPrefixCls ?? parent.iconPrefixCls
      },
      get scopeAttrs() {
        return scope.value
      },
    }
    provide(CONFIG_INJECT_KEY, ctx)
    if (!parent.theme) {
      watch(
        () => locale.value?.locale,
        (name) => {
          if (name) void setDayjsLocale(name)
        },
        { immediate: true },
      )
    }
    return () => (
      <div {...ctx.scopeAttrs} class={[!props.unstyled && ns.b(), props.ui?.root]}>
        {slots.default?.()}
      </div>
    )
  },
})
