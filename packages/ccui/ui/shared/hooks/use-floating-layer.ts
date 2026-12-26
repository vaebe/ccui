import { autoUpdate } from '@floating-ui/vue'
import { watch, type Ref } from 'vue'

interface LayerOptions {
  open: Readonly<Ref<boolean | undefined>>
  trigger: Readonly<Ref<HTMLElement | undefined>>
  panel: Ref<HTMLElement | undefined>
  update: () => void
  onOutside: () => void
  onEscape: (event: KeyboardEvent) => void
}

export function useFloatingLayer({ open, trigger, panel, update, onOutside, onEscape }: LayerOptions) {
  let restoring = false
  watch(open, (visible) => {
    const anchor = trigger.value
    const layer = panel.value
    if (visible || !anchor || !layer?.contains(document.activeElement)) return
    const target = anchor.matches('button, input, a[href], [tabindex]')
      ? anchor
      : anchor.querySelector<HTMLElement>('button, input, textarea, select, a[href], [tabindex]')
    if (!target?.isConnected) return
    restoring = true
    target.focus({ preventScroll: true })
    restoring = false
  })

  // A persistent panel may stay mounted while closed. Observe only the current visible pair.
  watch(
    [open, trigger, panel],
    ([visible, anchor, layer], _, cleanup) => {
      if (!visible || !anchor || !layer) return
      const stop = autoUpdate(anchor, layer, update)
      const outside = (event: MouseEvent) => {
        const path = event.composedPath()
        if (!path.includes(anchor) && !path.includes(layer)) onOutside()
      }
      const escape = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && !event.defaultPrevented) onEscape(event)
      }
      window.addEventListener('mousedown', outside, true)
      window.addEventListener('keydown', escape, true)
      cleanup(() => {
        stop()
        window.removeEventListener('mousedown', outside, true)
        window.removeEventListener('keydown', escape, true)
      })
    },
    { flush: 'post' },
  )
  return { isRestoring: () => restoring }
}
