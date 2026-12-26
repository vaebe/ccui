import type { AppContext, VNode } from 'vue'
import type { ModalFuncOptions, ModalFuncReturn, ModalFuncType } from './confirm-types'
import { createApp, defineComponent, h, reactive, ref } from 'vue'
import { useConfig } from '../../config-provider/src/config-provider'
import { HelpCircle } from '@vaebe/ccui-icons/icons/help-circle'
import { AlertCircle } from '@vaebe/ccui-icons/icons/alert-circle'
import { CheckCircle } from '@vaebe/ccui-icons/icons/check-circle'
import { CloseCircle } from '@vaebe/ccui-icons/icons/close-circle'
import { InfoCircle } from '@vaebe/ccui-icons/icons/info-circle'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { canUseDom } from '../../shared/utils/overlay'
import CcModal from './modal'

interface ParentContext {
  provides?: Record<string | symbol, unknown>
  appContext?: AppContext
  owned?: Set<() => void>
}

const ICON_MAP = {
  confirm: HelpCircle,
  info: InfoCircle,
  success: CheckCircle,
  error: CloseCircle,
  warning: AlertCircle,
}

const TYPE_OK_TYPE: Record<ModalFuncType, 'primary' | 'danger'> = {
  confirm: 'primary',
  info: 'primary',
  success: 'primary',
  error: 'danger',
  warning: 'primary',
}

// 模块级活跃实例集合，destroyAll 时统一收掉
const activeInstances = new Set<{ destroy: () => void }>()

/**
 * 渲染单个命令式 Modal。返回 destroy / update 句柄。
 *
 * - 默认 `type='confirm'` 显示 OK + Cancel；其他 type 单 OK 按钮
 * - `onOk` 返回 Promise 时按钮进入 loading，resolve 后关闭；reject 不关闭（错误传递给调用方）
 */
export function modalFunc(options: ModalFuncOptions = {}, parentCtx?: ParentContext): ModalFuncReturn {
  if (!canUseDom()) {
    return {
      destroy() {},
      update() {},
    }
  }
  const state = reactive<ModalFuncOptions>({ type: 'confirm', ...options })
  const open = ref(true)
  const loading = ref(false)
  let appInstance: ReturnType<typeof createApp> | null = null
  let containerEl: HTMLElement | null = null

  const ns = useNamespace('modal-confirm')
  // footer 按钮复用 Modal 组件的 BEM 命名空间（样式定义在 modal.scss 的 .ccui-modal 下）
  const nsModal = useNamespace('modal')

  const handle: ModalFuncReturn = {
    destroy() {
      // 标记关闭；afterClose 钩子 + 卸载逻辑由 modal closed 事件触发
      open.value = false
    },
    update(updater) {
      const patch = typeof updater === 'function' ? updater({ ...state }) : updater
      Object.assign(state, patch)
    },
  }
  activeInstances.add(handle)

  const Inner = defineComponent({
    name: 'CcModalConfirmInner',
    setup() {
      const cfg = useConfig()
      const onClosed = () => {
        // animation done → unmount + remove container
        try {
          state.afterClose?.()
        } catch {}
        if (appInstance) {
          appInstance.unmount()
          appInstance = null
        }
        if (containerEl && containerEl.parentNode) {
          containerEl.parentNode.removeChild(containerEl)
          containerEl = null
        }
        activeInstances.delete(handle)
        parentCtx?.owned?.delete(onClosed)
      }

      parentCtx?.owned?.add(onClosed)

      const close = () => {
        open.value = false
      }

      const onOkClick = async () => {
        if (loading.value) return
        const result = state.onOk?.()
        if (result && typeof (result as Promise<unknown>).then === 'function') {
          loading.value = true
          try {
            await result
            close()
          } catch {
            // reject 不关闭，错误吞掉（由调用方自己处理）
          } finally {
            loading.value = false
          }
          return
        }
        close()
      }

      const onCancelClick = async () => {
        const result = state.onCancel?.()
        if (result && typeof (result as Promise<unknown>).then === 'function') {
          try {
            await result
            close()
          } catch {}
          return
        }
        close()
      }

      return () => {
        const type = state.type ?? 'confirm'
        const okType = state.okType ?? TYPE_OK_TYPE[type]
        const okText = state.okText ?? cfg.locale?.Modal?.okText ?? '确 定'
        const cancelText = state.cancelText ?? cfg.locale?.Modal?.cancelText ?? '取 消'

        const renderIcon = (): VNode => {
          if (state.icon === undefined) {
            return <span class={[ns.e('icon'), ns.em('icon', type)]}>{h(ICON_MAP[type], { 'aria-hidden': true })}</span>
          }
          if (typeof state.icon === 'string') {
            return state.icon ? (
              <span class={[ns.e('icon'), ns.em('icon', type)]}>
                <i class={state.icon} />
              </span>
            ) : (
              <></>
            )
          }
          return <span class={[ns.e('icon'), ns.em('icon', type)]}>{state.icon as VNode}</span>
        }

        const body = (
          <div class={ns.b()}>
            {renderIcon()}
            <div class={ns.e('body')}>
              {state.title !== undefined && <div class={ns.e('title')}>{state.title as VNode | string}</div>}
              {state.content !== undefined && <div class={ns.e('content')}>{state.content as VNode | string}</div>}
            </div>
          </div>
        )

        const footer = (
          <div class={ns.e('footer')}>
            {type === 'confirm' && (
              <button type="button" class={[nsModal.e('btn'), nsModal.em('btn', 'cancel')]} onClick={onCancelClick}>
                {cancelText}
              </button>
            )}
            <button
              type="button"
              class={[nsModal.e('btn'), nsModal.em('btn', okType), loading.value && nsModal.is('loading')]}
              disabled={loading.value}
              onClick={onOkClick}
            >
              {loading.value && <span class={nsModal.e('spinner')} />}
              {okText}
            </button>
          </div>
        )

        return h(
          CcModal,
          {
            visible: open.value,
            'aria-label': typeof state.title === 'string' ? state.title : undefined,
            ui: state.ui,
            unstyled: state.unstyled,
            'onUpdate:visible': (v: boolean) => {
              open.value = v
            },
            width: state.width ?? 416,
            centered: state.centered ?? false,
            mask: state.mask ?? true,
            maskClosable: state.maskClosable ?? false,
            closeOnEsc: state.closeOnEsc ?? true,
            closable: state.closable ?? false,
            zIndex: state.zIndex,
            wrapClassName: state.wrapClassName,
            confirmLoading: loading.value,
            onClosed,
          },
          {
            default: () => body,
            footer: () => footer,
          },
        )
      }
    },
  })

  // 挂载到 body 上一个独立容器；继承 parentApp 的 context（如有）
  containerEl = document.createElement('div')
  containerEl.className = 'ccui-modal-confirm-host'
  document.body.appendChild(containerEl)
  appInstance = createApp(Inner)
  // Vue 通过原型链继承 provide，展开对象会丢失祖先配置。
  const provides = parentCtx?.provides ?? parentCtx?.appContext?.provides
  if (provides) appInstance._context.provides = Object.create(provides)
  if (parentCtx?.appContext) {
    appInstance._context.components = {
      ...parentCtx.appContext.components,
      ...appInstance._context.components,
    }
    appInstance._context.directives = {
      ...parentCtx.appContext.directives,
      ...appInstance._context.directives,
    }
  }
  appInstance.mount(containerEl)

  return handle
}

/** 销毁所有当前活跃的命令式 modal */
export function modalDestroyAll(): void {
  Array.from(activeInstances).forEach((it) => it.destroy())
}

export function createTypedFunc(type: ModalFuncType) {
  return (options: ModalFuncOptions = {}, parentCtx?: ParentContext): ModalFuncReturn =>
    modalFunc({ ...options, type }, parentCtx)
}
