import type { FloatButtonProps } from './float-button-types'
import { computed, defineComponent } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { floatButtonProps } from './float-button-types'
import './float-button.scss'

export default defineComponent({
  name: 'CcFloatButton',
  props: floatButtonProps,
  emits: ['click'],
  setup(props: FloatButtonProps, { emit, slots }) {
    const ns = useNamespace('float-button')

    const cls = computed(() => ({
      [ns.b()]: true,
      [ns.m(props.shape)]: true,
      [ns.m(props.type)]: true,
      [ns.m('with-description')]: !!(props.description || slots.description),
    }))

    const onClick = (e: MouseEvent) => {
      emit('click', e)
    }

    /** 每次 render 读取最新 props/slots，避免 setup 时缓存 VNode 导致描述、图标和徽标失去响应性。 */
    const renderInner = () => (
      <span class={[ns.e('body'), props.ui?.body]}>
        <span class={[ns.e('content'), props.ui?.content]}>
          {(slots.icon || props.icon) && (
            <span class={[ns.e('icon'), props.ui?.icon]}>{slots.icon ? slots.icon() : <i class={props.icon} />}</span>
          )}
          {(slots.description || props.description) && (
            <span class={[ns.e('description'), props.ui?.description]}>
              {slots.description ? slots.description() : props.description}
            </span>
          )}
        </span>
        {props.badge !== undefined && props.badge !== '' && (
          <sup class={[ns.e('badge'), props.ui?.badge]} aria-hidden="true">
            {props.badge}
          </sup>
        )}
      </span>
    )

    return () => {
      if (props.href) {
        return (
          <a
            class={[cls.value, props.ui?.root]}
            data-unstyled={props.unstyled || undefined}
            href={props.href}
            target={props.target || undefined}
            title={props.tooltip || undefined}
            onClick={onClick}
          >
            {renderInner()}
          </a>
        )
      }
      return (
        <button
          class={[cls.value, props.ui?.root]}
          data-unstyled={props.unstyled || undefined}
          type="button"
          title={props.tooltip || undefined}
          onClick={onClick}
        >
          {renderInner()}
        </button>
      )
    }
  },
})
