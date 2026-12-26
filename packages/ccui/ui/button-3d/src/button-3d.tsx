import { Loading } from '@vaebe/ccui-icons'
import { useButton } from '../../button/src/use-button'
import type { Button3dProps } from './button-3d-types'
import { defineComponent } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { button3dProps } from './button-3d-types'
import './button-3d.scss'

export default defineComponent({
  name: 'CcButton3d',
  props: button3dProps,
  emits: ['click'],
  setup(props: Button3dProps, { slots, emit }) {
    const ns = useNamespace('button-3d')

    const { size, disabled, unstyled } = useButton(props)
    const onClick = (e: MouseEvent) => {
      if (disabled.value || props.loading) {
        return
      }
      emit('click', e)
    }

    return () => (
      <button
        data-unstyled={unstyled.value || undefined}
        class={[
          props.ui?.root,
          {
            [ns.b()]: true,
            [ns.m(props.type)]: !!props.type,
            [ns.m(size.value)]: !!size.value,
            'is-disabled': disabled.value,
            'is-loading': props.loading,
          },
        ]}
        type={props.nativeType}
        // loading 时同步原生 disabled，避免键盘 Enter/Space 触发原生提交
        disabled={disabled.value || props.loading}
        // 向辅助技术暴露忙碌状态
        aria-busy={props.loading || undefined}
        onClick={onClick}
      >
        <span aria-hidden="true" class={[ns.e('shadow'), !unstyled.value && 'shadow', props.ui?.shadow]} />
        <span aria-hidden="true" class={[ns.e('edge'), !unstyled.value && 'edge', props.ui?.edge]} />
        <span class={[ns.e('front'), !unstyled.value && 'front', props.ui?.front]}>
          {/* loading 只增加状态指示，不替换调用方提供的可访问名称或本地化文本。 */}
          {props.loading && (
            <span class={[ns.e('loading'), 'loading-spinner', props.ui?.loadingIcon]} aria-hidden="true">
              {slots.loadingIcon?.() ?? <Loading />}
            </span>
          )}
          {slots.default?.()}
        </span>
      </button>
    )
  },
})
