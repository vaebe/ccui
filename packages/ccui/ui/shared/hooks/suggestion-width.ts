import { size } from '@floating-ui/vue'

// Percentages would resolve against the viewport when the popup is moved to body.
export function suggestionWidth() {
  return size({
    padding: 8,
    apply({ elements, rects, availableWidth }) {
      elements.floating.style.minWidth = `${Math.max(0, Math.min(rects.reference.width, availableWidth))}px`
    },
  })
}
