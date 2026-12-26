import { Warning } from '@vaebe/ccui-icons/icons/warning'
import type { PopconfirmProps } from './popconfirm-types'
import { computed, defineComponent, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useConfig } from '../../config-provider/src/config-provider'
import CcPopover from '../../popover/src/popover'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { activateOverlay } from '../../shared/utils/overlay'
import { popconfirmProps } from './popconfirm-types'
import './popconfirm.scss'

export default defineComponent({
  name: 'CcPopconfirm',
  props: popconfirmProps,
  emits: ['confirm', 'cancel', 'update:visible'],
  setup(props: PopconfirmProps, { emit, slots }) {
    const ns = useNamespace('popconfirm')
    const cfg = useConfig()

    const confirmTextLocal = computed(() => props.confirmText || cfg.locale?.Popconfirm?.confirmText || '确 定')
    const cancelTextLocal = computed(() => props.cancelText || cfg.locale?.Popconfirm?.cancelText || '取 消')

    const externalOpen = computed(() => props.visible)

    const popoverRef = ref<{ hide?: () => void } | null>(null)
    const contentRef = ref<HTMLElement | null>(null)
    const innerVisible = ref(false)
    let releaseOverlay: (() => void) | null = null

    const isControlled = computed(() => externalOpen.value !== undefined)
    const popoverVisible = computed(() => (isControlled.value ? externalOpen.value : innerVisible.value))

    watch(externalOpen, (val) => {
      if (val !== undefined) {
        innerVisible.value = !!val
      }
    })

    const close = () => {
      if (isControlled.value) {
        // 受控：直接通知父，由父改 visible 收口关闭，不再调用 popover.hide() 触发二次 emit
        emit('update:visible', false)
      } else {
        // 非受控：仅调 popover.hide()，由其 emit 经 onUpdate:visible 同步 innerVisible 并向上转发一次
        popoverRef.value?.hide?.()
      }
    }

    watch(
      popoverVisible,
      (visible) => {
        if (visible) {
          void nextTick(() => {
            if (!popoverVisible.value || !contentRef.value) return
            releaseOverlay?.()
            releaseOverlay = activateOverlay({ container: contentRef.value, closeOnEsc: true, onEscape: close })
          })
        } else {
          releaseOverlay?.()
          releaseOverlay = null
        }
      },
      { immediate: true },
    )

    onBeforeUnmount(() => {
      releaseOverlay?.()
      releaseOverlay = null
    })

    const onConfirm = (e: MouseEvent) => {
      emit('confirm', e)
      close()
    }
    const onCancel = (e: MouseEvent) => {
      emit('cancel', e)
      close()
    }

    return () => (
      <CcPopover
        ref={popoverRef}
        trigger={props.trigger}
        placement={props.placement}
        disabled={props.disabled}
        visible={popoverVisible.value}
        width={props.width}
        popperClass={ns.b()}
        ui={{ root: props.ui?.root, trigger: props.ui?.trigger, popper: props.ui?.popper }}
        unstyled={props.unstyled}
        teleported={props.teleported}
        showArrow={true}
        closeOnEsc={false}
        ariaLabel={slots.title ? '确认操作' : props.title || '确认操作'}
        onUpdate:visible={(val: boolean) => {
          if (!isControlled.value) {
            innerVisible.value = val
          }
          emit('update:visible', val)
        }}
        v-slots={{
          default: () => slots.default?.(),
          content: () => (
            <div ref={contentRef} class={[ns.e('inner'), props.ui?.inner]}>
              <div class={[ns.e('header'), props.ui?.header]}>
                {!props.hideIcon && (
                  <span
                    class={[ns.e('icon'), props.ui?.icon]}
                    style={props.iconColor ? { color: props.iconColor } : undefined}
                  >
                    {props.icon ? <i class={props.icon} /> : <Warning size={16} aria-hidden="true" />}
                  </span>
                )}
                <div class={[ns.e('text'), props.ui?.text]}>
                  <div class={[ns.e('title'), props.ui?.title]}>{slots.title ? slots.title() : props.title}</div>
                  {(props.description || slots.description) && (
                    <div class={[ns.e('description'), props.ui?.description]}>
                      {slots.description ? slots.description() : props.description}
                    </div>
                  )}
                </div>
              </div>
              <div class={[ns.e('actions'), props.ui?.actions]}>
                {slots.actions ? (
                  slots.actions({ confirm: onConfirm, cancel: onCancel })
                ) : (
                  <>
                    <button
                      type="button"
                      class={[ns.e('btn'), ns.em('btn', 'cancel'), props.ui?.cancel]}
                      onClick={onCancel}
                    >
                      {cancelTextLocal.value}
                    </button>
                    <button
                      type="button"
                      class={[ns.e('btn'), ns.em('btn', props.confirmType), props.ui?.confirm]}
                      onClick={onConfirm}
                    >
                      {confirmTextLocal.value}
                    </button>
                  </>
                )}
              </div>
            </div>
          ),
        }}
      />
    )
  },
})
