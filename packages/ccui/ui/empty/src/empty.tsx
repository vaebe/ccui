import type { EmptyProps } from './empty-types'
import { computed, defineComponent, useAttrs } from 'vue'
import { useConfig } from '../../config-provider/src/config-provider'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { emptyProps } from './empty-types'
import './empty.scss'

const DEFAULT_IMG = (
  <svg aria-hidden="true" width="64" height="41" viewBox="0 0 64 41" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(0 1)" fill="none" fill-rule="evenodd">
      <ellipse fill="var(--ccui-color-fill-quaternary, #f5f5f5)" cx="32" cy="33" rx="32" ry="7" />
      <g fill-rule="nonzero" stroke="var(--ccui-line, #d9d9d9)">
        <path d="M55 12.76L44.854 1.258C44.367.474 43.656 0 42.907 0H21.093c-.749 0-1.46.474-1.947 1.257L9 12.761V22h46v-9.24z" />
        <path
          d="M41.613 15.931c0-1.605.994-2.93 2.227-2.931H55v18.137C55 33.26 53.68 35 52.05 35h-40.1C10.32 35 9 33.259 9 31.137V13h11.16c1.233 0 2.227 1.323 2.227 2.928v.022c0 1.605 1.005 2.901 2.237 2.901h14.752c1.232 0 2.237-1.308 2.237-2.913v-.007z"
          fill="var(--ccui-color-fill-quaternary, #fafafa)"
        />
      </g>
    </g>
  </svg>
)

export default defineComponent({
  name: 'CcEmpty',
  inheritAttrs: false,
  props: emptyProps,
  setup(props: EmptyProps, { slots }) {
    const ns = useNamespace('empty')
    const cfg = useConfig()
    const attrs = useAttrs()
    const descLocal = computed(() => props.description || cfg.locale?.Empty?.description || '暂无数据')

    return () => (
      <div {...attrs} class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
        <div class={[ns.e('image'), props.ui?.image]} style={props.imageStyle}>
          {slots.image ? slots.image() : props.image ? <img src={props.image} alt="" /> : DEFAULT_IMG}
        </div>
        <div class={[ns.e('description'), props.ui?.description]}>
          {slots.description ? slots.description() : descLocal.value}
        </div>
        {slots.default && <div class={[ns.e('footer'), props.ui?.footer]}>{slots.default()}</div>}
      </div>
    )
  },
})
