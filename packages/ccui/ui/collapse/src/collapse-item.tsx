import { ChevronRight } from '@vaebe/ccui-icons/icons/chevron-right'
import type { CollapseItemProps } from './collapse-types'
import { computed, defineComponent, inject, Transition, useId } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { collapseContextKey, collapseItemProps } from './collapse-types'

export default defineComponent({
  name: 'CcCollapseItem',
  props: collapseItemProps,
  setup(props: CollapseItemProps, { slots }) {
    const ns = useNamespace('collapse')
    const ctx = inject(collapseContextKey)

    const id = useId()
    const headerId = `cc-collapse-header-${id}`
    const panelId = `cc-collapse-panel-${id}`

    const isActive = computed(() => {
      if (!ctx) {
        return false
      }
      return ctx.activeNames.value.includes(props.name)
    })

    const handleClick = () => {
      if (props.disabled) {
        return
      }
      ctx?.toggle(props.name)
    }

    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        handleClick()
      }
    }

    const onBeforeEnter = (el: Element) => {
      ;(el as HTMLElement).style.height = '0'
    }
    const onEnter = (el: Element) => {
      const target = el as HTMLElement
      target.style.height = `${target.scrollHeight}px`
    }
    const onAfterEnter = (el: Element) => {
      ;(el as HTMLElement).style.height = ''
    }
    const onBeforeLeave = (el: Element) => {
      const target = el as HTMLElement
      target.style.height = `${target.scrollHeight}px`
    }
    const onLeave = (el: Element) => {
      ;(el as HTMLElement).style.height = '0'
    }
    const onAfterLeave = (el: Element) => {
      ;(el as HTMLElement).style.height = ''
    }

    return () => {
      const itemCls = [
        ns.e('item'),
        props.ui?.root,
        isActive.value && ns.em('item', 'active'),
        props.disabled && ns.em('item', 'disabled'),
      ]

      const arrow = props.showArrow ? (
        <span class={[ns.e('arrow'), props.ui?.arrow, isActive.value && ns.em('arrow', 'active')]} aria-hidden="true">
          <ChevronRight />
        </span>
      ) : null

      const headerChildren =
        ctx?.expandIconPosition.value === 'end' ? (
          <>
            <div class={[ns.e('header-text'), props.ui?.title]}>{slots.title ? slots.title() : props.title}</div>
            {arrow}
          </>
        ) : (
          <>
            {arrow}
            <div class={[ns.e('header-text'), props.ui?.title]}>{slots.title ? slots.title() : props.title}</div>
          </>
        )

      return (
        <div class={itemCls} data-unstyled={props.unstyled || undefined}>
          <div
            class={[ns.e('header'), props.ui?.header]}
            role="button"
            id={headerId}
            aria-expanded={isActive.value}
            aria-controls={panelId}
            aria-disabled={props.disabled || undefined}
            tabindex={props.disabled ? -1 : 0}
            onClick={handleClick}
            onKeydown={handleKeydown}
          >
            {headerChildren}
          </div>
          <Transition
            name={ns.b()}
            onBeforeEnter={onBeforeEnter}
            onEnter={onEnter}
            onAfterEnter={onAfterEnter}
            onBeforeLeave={onBeforeLeave}
            onLeave={onLeave}
            onAfterLeave={onAfterLeave}
          >
            {isActive.value && (
              <div class={[ns.e('wrapper'), props.ui?.wrapper]} role="region" id={panelId} aria-labelledby={headerId}>
                <div class={[ns.e('content'), props.ui?.content]}>{slots.default?.()}</div>
              </div>
            )}
          </Transition>
        </div>
      )
    }
  },
})
