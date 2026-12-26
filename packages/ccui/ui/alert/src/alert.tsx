import { Close } from '@vaebe/ccui-icons/icons/close'
import { feedbackIcons } from '../../shared/utils/feedback-icons'
import type { AlertProps } from './alert-types'
import { computed, defineComponent, ref } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { alertProps } from './alert-types'
import './alert.scss'

export default defineComponent({
  name: 'CcAlert',
  inheritAttrs: false,
  props: alertProps,
  emits: ['close'],
  setup(props: AlertProps, { attrs, slots, emit }) {
    const ns = useNamespace('alert')
    const closed = ref(false)

    // 是否渲染图标：显式开启、提供 icon 插槽、或 banner 模式
    const showIcon = computed(() => props.showIcon || !!slots.icon || props.banner)

    const cls = computed(() => ({
      [ns.b()]: true,
      [ns.m(props.type)]: true,
      [ns.m('with-description')]: !!props.description || !!slots.description,
      [ns.m('show-icon')]: showIcon.value,
      [ns.m('banner')]: props.banner,
    }))

    const onClose = (e: MouseEvent) => {
      closed.value = true
      emit('close', e)
    }

    return () => {
      if (closed.value) {
        return null
      }
      const Icon = feedbackIcons[props.type]
      return (
        <div
          {...attrs}
          class={[cls.value, props.classNames?.root, props.ui?.root]}
          data-unstyled={props.unstyled || undefined}
          style={props.styles?.root}
          role="alert"
        >
          {showIcon.value && (
            <span class={[ns.e('icon'), props.classNames?.icon, props.ui?.icon]} style={props.styles?.icon}>
              {slots.icon ? slots.icon() : <Icon aria-hidden="true" />}
            </span>
          )}
          <div class={[ns.e('content'), props.ui?.content]}>
            <div class={[ns.e('message'), props.classNames?.message, props.ui?.message]} style={props.styles?.message}>
              {slots.message ? slots.message() : props.message}
            </div>
            {(props.description || slots.description) && (
              <div
                class={[ns.e('description'), props.classNames?.description, props.ui?.description]}
                style={props.styles?.description}
              >
                {slots.description ? slots.description() : props.description}
              </div>
            )}
            {slots.default && slots.default()}
          </div>
          {(props.closable || props.closeText) && (
            <button class={[ns.e('close'), props.ui?.close]} type="button" aria-label="关闭" onClick={onClose}>
              {props.closeText ? <span>{props.closeText}</span> : <Close aria-hidden="true" />}
            </button>
          )}
        </div>
      )
    }
  },
})
