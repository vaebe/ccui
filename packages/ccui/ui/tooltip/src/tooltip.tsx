import { useConfig } from '../../config-provider/src/config-provider'
import { useFloatingLayer } from '../../shared/hooks/use-floating-layer'
import type { TooltipProps } from './tooltip-types'
import { arrow, flip, offset, shift, useFloating } from '@floating-ui/vue'
import { computed, defineComponent, nextTick, cloneVNode, Teleport, onUnmounted, ref, toRef, watch } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { tooltipProps } from './tooltip-types'
import './tooltip.scss'

let tooltipIdCounter = 0

export default defineComponent({
  name: 'CcTooltip',
  props: tooltipProps,
  emits: ['before-show', 'show', 'before-hide', 'hide', 'update:visible'],
  setup(props: TooltipProps, { emit, slots }) {
    const cfg = useConfig()
    const ns = useNamespace('tooltip')
    const popperId = `${ns.e('popper')}-${++tooltipIdCounter}`

    // visible 受控
    const externalOpen = computed(() => props.visible)
    const isControlled = computed(() => externalOpen.value !== undefined)

    // 状态管理
    const visible = ref(false)
    const triggerRef = ref<HTMLElement>()
    const popperRef = ref<HTMLElement>()
    const arrowRef = ref<HTMLElement>()
    const showTimer = ref<number>()
    const hideTimer = ref<number>()

    const actualVisible = computed(() => (isControlled.value ? externalOpen.value : visible.value))

    // color：覆盖 effect 的内置背景
    const inlineColorStyle = computed(() => {
      if (!props.color) return {}
      return { backgroundColor: props.color }
    })

    // 使用 floating-ui 进行位置计算
    // autoAdjustOverflow=true 时启用 flip middleware；否则不翻转
    const { floatingStyles, middlewareData, placement, update } = useFloating(triggerRef, popperRef, {
      // 传响应式 placement，保证 placement prop 变化与 flip 翻转都能被 floating-ui 跟踪
      placement: toRef(props, 'placement'),
      // middleware 用 computed 包裹，让 floating-ui 通过 toValue 重新求值，
      // 保证运行时切换 offset / autoAdjustOverflow / showArrow 能重建中间件链
      middleware: computed(() => [
        props.align?.offset
          ? offset({ mainAxis: props.align.offset[0], crossAxis: props.align.offset[1] })
          : offset(props.offset),
        ...(props.autoAdjustOverflow ? [flip()] : []),
        shift({ padding: 8 }),
        ...(props.showArrow ? [arrow({ element: arrowRef })] : []),
      ]),
    })

    // 实际生效的方位（flip 翻转后可能与 props.placement 不同），箭头/样式都以此为准
    const actualSide = computed(() => placement.value.split('-')[0])

    const popperClass = computed(() => {
      return [
        ns.e('popper'),
        ns.em('popper', props.effect),
        ns.em('popper', props.placement.split('-')[0]),
        props.popperClass,
      ]
        .filter(Boolean)
        .join(' ')
    })

    // 箭头位置计算
    const arrowStyles = computed(() => {
      if (!props.showArrow || !middlewareData.value.arrow) {
        return {}
      }

      const { x, y } = middlewareData.value.arrow
      const staticSide = {
        top: 'bottom',
        right: 'left',
        bottom: 'top',
        left: 'right',
      }[actualSide.value]

      return {
        left: x != null ? `${x}px` : '',
        top: y != null ? `${y}px` : '',
        right: '',
        bottom: '',
        [staticSide!]: '-4px',
      }
    })

    // 显示/隐藏逻辑
    const clearTimers = () => {
      if (showTimer.value) {
        clearTimeout(showTimer.value)
        showTimer.value = undefined
      }
      if (hideTimer.value) {
        clearTimeout(hideTimer.value)
        hideTimer.value = undefined
      }
    }

    watch(
      () => props.disabled,
      (disabled) => {
        if (!disabled) return
        if (actualVisible.value) doHide(true)
        else clearTimers()
      },
    )

    const doShow = () => {
      if (props.disabled) return

      clearTimers()

      const showTooltip = () => {
        emit('before-show')
        if (!isControlled.value) {
          visible.value = true
        }
        emit('update:visible', true)
        void nextTick(() => {
          update()
          emit('show')
        })
      }

      if (props.showAfter > 0) {
        showTimer.value = window.setTimeout(showTooltip, props.showAfter)
      } else {
        showTooltip()
      }
    }

    const doHide = (immediate = false) => {
      clearTimers()

      const hideTooltip = () => {
        emit('before-hide')
        if (!isControlled.value) {
          visible.value = false
        }
        emit('update:visible', false)
        emit('hide')
      }

      if (!immediate && props.hideAfter > 0 && props.trigger !== 'click') {
        hideTimer.value = window.setTimeout(hideTooltip, props.hideAfter)
      } else {
        hideTooltip()
      }
    }

    // 事件处理
    const handleMouseEnter = () => {
      if (props.trigger === 'hover') {
        doShow()
      }
    }

    const handleMouseLeave = () => {
      if (props.trigger === 'hover') {
        doHide()
      }
    }

    const handleClick = () => {
      if (props.trigger === 'click') {
        if (actualVisible.value) {
          doHide()
        } else {
          doShow()
        }
      }
    }

    const handleFocus = (event: FocusEvent) => {
      if (isRestoring()) return
      if (props.trigger === 'hover' && event.target instanceof HTMLElement && event.target.matches(':focus-visible'))
        doShow()
      if (props.trigger === 'focus') {
        doShow()
      }
    }

    const handleBlur = () => {
      if (props.trigger === 'focus' || props.trigger === 'hover') {
        doHide()
      }
    }

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key !== 'Escape' || !actualVisible.value) return
      event.preventDefault()
      doHide(true)
    }

    const handlePopperMouseEnter = () => {
      if (props.trigger === 'hover' && props.enterable) {
        clearTimers()
      }
    }

    const handlePopperMouseLeave = () => {
      if (props.trigger === 'hover' && props.enterable) {
        doHide()
      }
    }

    const { isRestoring } = useFloatingLayer({
      open: actualVisible,
      trigger: triggerRef,
      panel: popperRef,
      update,
      onOutside: () => {
        if (props.trigger === 'click') doHide(true)
      },
      onEscape: handleKeydown,
    })
    onUnmounted(clearTimers)
    watch(actualVisible, (open) => {
      if (!open) clearTimers()
    })
    const container = computed(() =>
      props.getPopupContainer ? props.getPopupContainer(triggerRef.value ?? null) : 'body',
    )

    // 渲染箭头
    const renderArrow = () => {
      if (!props.showArrow) return null

      const arrowClass = [ns.e('arrow'), ns.em('arrow', actualSide.value)].join(' ')

      return <div ref={arrowRef} class={[arrowClass, props.ui?.arrow]} style={arrowStyles.value}></div>
    }

    // 渲染弹出层内容：content slot > content prop（rawContent 时按 HTML 渲染）
    const renderContent = () => {
      if (slots.content) return slots.content()
      if (props.rawContent) {
        return <div innerHTML={props.content}></div>
      }
      return props.content
    }

    return () => {
      const triggerEvents: Record<string, unknown> = {}

      if (props.trigger === 'hover') {
        triggerEvents.onMouseenter = handleMouseEnter
        triggerEvents.onMouseleave = handleMouseLeave
      } else if (props.trigger === 'click') {
        triggerEvents.onClick = handleClick
      } else if (props.trigger === 'focus') {
        triggerEvents.onFocus = handleFocus
        triggerEvents.onBlur = handleBlur
      }

      const nodes = slots.default?.() ?? []
      const trigger =
        nodes.length === 1 && actualVisible.value
          ? [
              cloneVNode(nodes[0], {
                'aria-describedby': [nodes[0].props?.['aria-describedby'], popperId].filter(Boolean).join(' '),
              }),
            ]
          : nodes
      return (
        <div
          class={[ns.b(), props.ui?.root, props.disabled && ns.m('disabled')]}
          data-unstyled={props.unstyled || undefined}
        >
          {/* 触发器 */}
          <div
            ref={triggerRef}
            class={[ns.e('trigger'), props.ui?.trigger]}
            aria-describedby={actualVisible.value ? popperId : undefined}
            aria-label={props.ariaLabel}
            aria-disabled={props.disabled || undefined}
            tabindex={props.disabled ? -1 : undefined}
            onFocusin={handleFocus}
            onFocusout={handleBlur}
            onKeydown={handleKeydown}
            {...triggerEvents}
          >
            {trigger}
          </div>

          {/* 弹出层 */}
          {actualVisible.value && (
            <Teleport to={container.value ?? 'body'} disabled={!props.teleported || !container.value}>
              <div
                ref={popperRef}
                data-placement={placement.value}
                {...cfg.scopeAttrs}
                data-unstyled={props.unstyled || undefined}
                class={[popperClass.value, props.ui?.popper]}
                role="tooltip"
                id={popperId}
                style={{
                  ...floatingStyles.value,
                  ...inlineColorStyle.value,
                  zIndex: 2000,
                  pointerEvents: props.enterable ? 'auto' : 'none',
                }}
                onMouseenter={handlePopperMouseEnter}
                onMouseleave={handlePopperMouseLeave}
              >
                {renderArrow()}
                <div class={[ns.e('content'), props.ui?.content]}>{renderContent()}</div>
              </div>
            </Teleport>
          )}
        </div>
      )
    }
  },
})
