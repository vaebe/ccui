interface FeedbackItem<T = { onClose?: () => void }> {
  id: string
  options: T
  closed?: boolean
}

// An item may still be leaving when the caller closes the handle or destroys the host.
export function notifyClose(item?: FeedbackItem) {
  if (!item || item.closed) return
  item.closed = true
  item.options.onClose?.()
}

export function feedbackHandle<T extends { onClose?: () => void }>(items: FeedbackItem<T>[], id: string) {
  return {
    update(patch: Partial<Omit<T, 'placement'>>) {
      const item = items.find((item) => item.id === id)
      if (item && !item.closed) item.options = { ...item.options, ...patch }
    },
    close() {
      const index = items.findIndex((item) => item.id === id)
      if (index !== -1) notifyClose(items.splice(index, 1)[0])
    },
  }
}
