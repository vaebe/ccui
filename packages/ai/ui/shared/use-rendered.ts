import { onMounted, ref, watchEffect } from 'vue'

// Keep source visible during SSR, loading, invalid input and failed chunk requests.
export function useRendered(render: () => Promise<string | undefined>) {
  const result = ref<string>()
  const pending = ref(false)
  onMounted(() =>
    watchEffect(async (cleanup) => {
      let current = true
      cleanup(() => {
        current = false
      })
      result.value = undefined
      pending.value = true
      try {
        const value = await render()
        if (current) result.value = value
      } catch {
        // Failed extensions leave the plain-text fallback in place.
      } finally {
        if (current) pending.value = false
      }
    }),
  )
  return { result, pending }
}
