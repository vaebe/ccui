import { feedbackIcons } from '../../shared/utils/feedback-icons'
import type { ResultProps } from './result-types'
import { computed, defineComponent } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { resultProps } from './result-types'
import './result.scss'

const STATUS_TEXT: Record<string, { title: string; subTitle: string }> = {
  404: { title: '404', subTitle: 'Sorry, the page you visited does not exist.' },
  403: { title: '403', subTitle: 'Sorry, you are not authorized to access this page.' },
  500: { title: '500', subTitle: 'Sorry, something went wrong.' },
}

export default defineComponent({
  name: 'CcResult',
  props: resultProps,
  setup(props: ResultProps, { slots }) {
    const ns = useNamespace('result')

    const isHttp = computed(() => props.status === '404' || props.status === '403' || props.status === '500')

    const cls = computed(() => ({
      [ns.b()]: true,
      [ns.m(props.status)]: true,
    }))

    const renderIcon = () => {
      if (slots.icon) {
        return slots.icon()
      }
      const Icon = feedbackIcons[props.status as keyof typeof feedbackIcons] ?? feedbackIcons.info
      return <Icon aria-hidden="true" size={72} />
    }

    const titleText = computed(() => {
      if (props.title) {
        return props.title
      }
      if (isHttp.value) {
        return STATUS_TEXT[props.status]?.title
      }
      return ''
    })

    const subTitleText = computed(() => {
      if (props.subTitle) {
        return props.subTitle
      }
      if (isHttp.value) {
        return STATUS_TEXT[props.status]?.subTitle
      }
      return ''
    })

    return () => (
      <div class={[cls.value, props.ui?.root]} data-unstyled={props.unstyled || undefined}>
        <div class={[ns.e('icon'), props.ui?.icon]}>{renderIcon()}</div>
        {titleText.value && <div class={[ns.e('title'), props.ui?.title]}>{titleText.value}</div>}
        {subTitleText.value && <div class={[ns.e('subtitle'), props.ui?.subtitle]}>{subTitleText.value}</div>}
        {slots.extra && <div class={[ns.e('extra'), props.ui?.extra]}>{slots.extra()}</div>}
        {slots.default && <div class={[ns.e('content'), props.ui?.content]}>{slots.default()}</div>}
      </div>
    )
  },
})
