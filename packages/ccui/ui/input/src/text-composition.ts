// 部分浏览器在 compositionend 后还会再发一次相同的 input。
export function textComposition(locked: () => boolean, commit: (value: string) => void) {
  let composing = false
  let finalValue: string | undefined
  const onCompositionstart = () => {
    composing = !locked()
    finalValue = undefined
  }
  const onCompositionend = (event: CompositionEvent) => {
    if (!composing) return
    composing = false
    if (locked()) return
    finalValue = (event.target as HTMLInputElement).value
    commit(finalValue)
  }
  const onInput = (event: Event) => {
    if (locked() || composing || (event as InputEvent).isComposing) return
    const value = (event.target as HTMLInputElement).value
    const duplicate = value === finalValue
    finalValue = undefined
    if (!duplicate) commit(value)
  }
  const isComposing = (event: KeyboardEvent) => composing || event.isComposing || event.keyCode === 229
  return { events: { onCompositionstart, onCompositionend, onInput }, isComposing }
}
