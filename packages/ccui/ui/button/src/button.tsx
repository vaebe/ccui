import type { CSSProperties } from 'vue'
import type { ButtonLoadingObject, ButtonProps } from './button-types'
import { Loading } from '@vaebe/ccui-icons'
import { renderIconNode } from '../../shared/hooks/use-icon'
import { useButton } from './use-button'
import { computed, defineComponent, h, Text, onBeforeUnmount, ref, watch } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { buttonProps } from './button-types'
import './button.scss'

// 实心型 type：注入 background-color + border-color
const SOLID_TYPES = new Set(['primary', 'success', 'warning', 'danger', 'info'])
// 仅注入文字色（无边框/无背景）
const TEXT_LIKE_TYPES = new Set(['text', 'link'])

const CJK_RE = /^[一-鿿]{2}$/

// 解析 loading：boolean | { delay, icon }
function isLoadingObject(value: unknown): value is ButtonLoadingObject {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export default defineComponent({
  name: 'CcButton',
  props: buttonProps,
  emits: ['click'],
  setup(props: ButtonProps, { slots, emit }) {
    const ns = useNamespace('button')

    const { size: resolvedSize, disabled: resolvedDisabled, unstyled } = useButton(props)

    // ── loading 解析（含 delay） ──────────────────────────
    const delayLoading = ref(false)
    let delayTimer: ReturnType<typeof setTimeout> | undefined

    const loadingObj = computed<ButtonLoadingObject | null>(() =>
      isLoadingObject(props.loading) ? (props.loading as ButtonLoadingObject) : null,
    )
    const loadingDelay = computed(() => loadingObj.value?.delay ?? 0)
    const loadingIconNode = computed(() => loadingObj.value?.icon)
    // delay 只控制 spinner 出现时机；请求一开始就必须阻止重复点击与表单提交。
    const isLoadingPending = computed(() => isLoadingObject(props.loading) || !!props.loading)

    /** 重置唯一延迟计时器，并按最新 loading/delay 配置更新 spinner 可见状态。 */
    function applyLoading(target: boolean) {
      if (delayTimer) {
        clearTimeout(delayTimer)
        delayTimer = undefined
      }
      if (target && loadingDelay.value > 0) {
        // delay 动态增大时先隐藏旧 spinner，否则旧 true 会绕过新的等待窗口。
        delayLoading.value = false
        // SSR setup 只输出逻辑 pending 状态；客户端 setup/hydration 再启动视觉延迟，避免服务端遗留 timer。
        if (typeof window === 'undefined') return
        delayTimer = setTimeout(() => {
          delayLoading.value = true
          delayTimer = undefined
        }, loadingDelay.value)
      } else {
        delayLoading.value = target
      }
    }

    watch(
      [() => props.loading, loadingDelay],
      ([val]) => {
        const target = isLoadingObject(val) ? true : !!val
        applyLoading(target)
      },
      { immediate: true },
    )

    onBeforeUnmount(() => {
      if (delayTimer) {
        clearTimeout(delayTimer)
        delayTimer = undefined
      }
    })

    const isLoading = computed(() => {
      // 对象形 + delay：等 delayLoading 翻 true
      if (loadingObj.value && loadingDelay.value > 0) return delayLoading.value
      // 对象形 + 无 delay：立即 loading
      if (loadingObj.value) return true
      // boolean
      return !!props.loading
    })

    // ── autoInsertSpace：2 个 CJK 字符之间插空格 ──────────
    function renderContent() {
      const children = slots.default?.()
      if (!children) return null
      const node = children.length === 1 ? children[0] : undefined
      const text = node?.type === Text ? node.children : null
      const spaced = props.autoInsertSpace && typeof text === 'string' && CJK_RE.test(text)
      return <span class={[ns.e('content'), props.ui?.content]}>{spaced ? text[0] + ' ' + text[1] : children}</span>
    }

    // ── class 计算 ───────────────────────────────────────
    const butCls = computed(() => {
      return {
        [ns.b()]: true,
        [ns.m(props.type)]: !!props.type,
        [ns.m(`plain-${props.type}`)]: !!props.plain && !!props.type,
        [ns.m(resolvedSize.value)]: !!resolvedSize.value,
        [ns.m('round')]: props.round,
        [ns.m('circle')]: props.circle,
        [ns.m('loading')]: isLoading.value,
        [ns.m('disabled')]: resolvedDisabled.value || isLoadingPending.value,
        // 用 `--dangerous` 避免与 type='danger' 共用同名类
        [ns.m('dangerous')]: props.danger,
        [ns.m('ghost')]: props.ghost,
        [ns.m('block')]: props.block,
        [ns.m('icon-end')]: props.iconPosition === 'end',
      }
    })

    // ── 自定义颜色 inline style（支持任意 CSS color） ────
    const customColorStyle = computed<CSSProperties | undefined>(() => {
      if (!props.color) return undefined
      if (TEXT_LIKE_TYPES.has(props.type)) {
        return { color: props.color }
      }
      if (SOLID_TYPES.has(props.type)) {
        return { backgroundColor: props.color, borderColor: props.color }
      }
      // 描边型（'' / 'default' / 'dashed'）
      return { color: props.color, borderColor: props.color }
    })

    // ── 事件 ─────────────────────────────────────────────
    const onClick = (e: MouseEvent) => {
      if (resolvedDisabled.value || isLoadingPending.value) {
        e.preventDefault()
        // href 模式没有原生 disabled，阻止父级委托点击把禁用操作误认为已触发。
        e.stopPropagation()
        return
      }
      emit('click', e)
    }

    // ── 渲染：href 时为 <a>，否则 <button> ──────────────
    return () => {
      const icon = isLoading.value
        ? (slots.loadingIcon?.() ?? renderIconNode(loadingIconNode.value) ?? <Loading />)
        : (slots.icon?.() ?? renderIconNode(props.icon))
      const iconNode = icon && (
        <span
          aria-hidden="true"
          class={isLoading.value ? [ns.e('loading-icon'), props.ui?.loadingIcon] : [ns.e('icon'), props.ui?.icon]}
        >
          {icon}
        </span>
      )
      const children = [iconNode, renderContent()]
      const root = {
        class: [butCls.value, props.ui?.root],
        'data-unstyled': unstyled.value || undefined,
        style: customColorStyle.value,
        'aria-busy': isLoadingPending.value ? 'true' : undefined,
        onClick,
      }

      // 链接按钮：href 设置时渲染 <a>
      if (props.href !== undefined) {
        return h(
          'a',
          {
            ...root,
            href: resolvedDisabled.value || isLoadingPending.value ? undefined : props.href,
            target: props.target,
            autofocus: !resolvedDisabled.value && !isLoadingPending.value && props.autofocus ? true : undefined,
            // 保留原生链接语义与 Enter 行为；禁用时移除导航能力并退出 Tab 顺序。
            'aria-disabled': resolvedDisabled.value || isLoadingPending.value ? 'true' : undefined,
            tabindex: resolvedDisabled.value || isLoadingPending.value ? -1 : undefined,
          },
          children,
        )
      }

      return h(
        'button',
        {
          ...root,
          type: props.nativeType,
          autofocus: props.autofocus || undefined,
          disabled: resolvedDisabled.value || isLoadingPending.value,
        },
        children,
      )
    }
  },
})
