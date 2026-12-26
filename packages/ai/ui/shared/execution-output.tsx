import type { VNodeChild } from 'vue'
import type { Ui, useNamespace } from './ui'

export function renderExecutionOutput(
  ns: ReturnType<typeof useNamespace>,
  props: { ui?: Ui<'content'>; unstyled: boolean; callId: string },
  title: string,
  content: VNodeChild,
) {
  const label = title + ' · ' + props.callId
  return (
    <section aria-label={label} class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
      <header>{label}</header>
      <pre tabindex="0" aria-label={label} class={[ns.e('content'), props.ui?.content]}>
        {content}
      </pre>
    </section>
  )
}
