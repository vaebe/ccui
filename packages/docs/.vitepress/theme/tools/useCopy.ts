import { ref } from 'vue'

export function useCopy() {
  const status = ref('')
  const manual = ref('')

  async function copy(source: string, label: string) {
    status.value = ''
    manual.value = ''
    try {
      await navigator.clipboard.writeText(source)
      status.value = '已复制' + label
    } catch {
      status.value = '浏览器无法访问剪贴板，请手动复制'
      manual.value = source
    }
  }

  return { copy, status, manual }
}
