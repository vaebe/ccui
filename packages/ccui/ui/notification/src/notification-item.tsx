import type { NotificationItemProps } from './notification-types'
import { defineComponent, onBeforeUnmount, onMounted, ref, Transition, watch } from 'vue'
import { feedbackIcons as icons } from '../../shared/utils/feedback-icons'
import { Close } from '@vaebe/ccui-icons/icons/close'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { notificationItemProps } from './notification-types'

export default defineComponent({
  name: 'CcNotificationItem',
  props: notificationItemProps,
  emits: ['close', 'destroy'],
  setup(props: NotificationItemProps, { emit, slots }) {
    const ns = useNamespace('notification')
    const visible = ref(false)
    let timer: number | null = null
    let remaining = props.duration
    let startedAt = 0
    let hovered = false

    const startTimer = () => {
      clearTimer()
      if (!props.duration || (hovered && props.pauseOnHover)) return
      if (remaining <= 0) {
        close()
        return
      }
      startedAt = Date.now()
      timer = window.setTimeout(close, remaining)
    }
    const clearTimer = () => {
      if (timer !== null) {
        clearTimeout(timer)
        timer = null
      }
    }

    const close = () => {
      if (!visible.value) return
      clearTimer()
      visible.value = false
      emit('close')
    }

    const onMouseenter = () => {
      hovered = true
      if (props.pauseOnHover && timer !== null) {
        remaining = Math.max(0, remaining - (Date.now() - startedAt))
        clearTimer()
      }
    }
    const onMouseleave = () => {
      hovered = false
      if (props.pauseOnHover) startTimer()
    }

    onMounted(() => {
      visible.value = true
      remaining = props.duration
      startTimer()
    })
    watch(
      () => props.duration,
      (duration) => {
        remaining = duration
        startTimer()
      },
    )
    onBeforeUnmount(clearTimer)

    return () => {
      const Icon = icons[props.type]
      return (
        <Transition name={`${ns.b()}-fade`} onAfterLeave={() => emit('destroy')}>
          {visible.value && (
            <div
              class={[
                ns.e('item'),
                ns.em('item', props.type),
                props.customClass,
                props.classNames?.root,
                props.ui?.root,
              ]}
              data-unstyled={props.unstyled || undefined}
              style={props.styles?.root}
              role={props.role}
              aria-live={props.role === 'alert' ? 'assertive' : 'polite'}
              aria-atomic={true}
              onMouseenter={onMouseenter}
              onMouseleave={onMouseleave}
            >
              <div class={ns.e('inner')}>
                <span
                  class={[ns.e('icon'), ns.em('icon', props.type), props.classNames?.icon, props.ui?.icon]}
                  style={props.styles?.icon}
                >
                  {props.icon ? <i class={props.icon} /> : <Icon aria-hidden="true" />}
                </span>
                <div class={[ns.e('main'), props.classNames?.content, props.ui?.content]} style={props.styles?.content}>
                  {props.title && <div class={[ns.e('title'), props.ui?.title]}>{props.title}</div>}
                  <div class={[ns.e('desc'), props.ui?.description]}>
                    {slots.default ? slots.default() : props.description}
                  </div>
                </div>
                {props.showClose && (
                  <button
                    type="button"
                    class={[ns.e('close'), props.classNames?.close, props.ui?.close]}
                    style={props.styles?.close}
                    onClick={close}
                    aria-label="Close"
                  >
                    <Close aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}
        </Transition>
      )
    }
  },
})
