---
layout: false
sidebar: false
outline: false
search: false
---

<script setup>
import { onMounted, ref } from 'vue'

// Dialog focus and scroll locking must stay inside this document.
const kind = ref('')
onMounted(() => {
  if (window.parent === window) return
  const params = new URLSearchParams(location.search)
  kind.value = params.get('kind')
  document.documentElement.dataset.mode = params.get('mode')
  document.documentElement.dataset.palette = params.get('palette')
  document.documentElement.classList.toggle('dark', params.get('mode') === 'dark')
})
</script>

<c-modal v-if="kind === 'modal'" visible title="保存更改" :width="360" centered>确认保存当前设置？</c-modal>
<c-drawer v-else-if="kind === 'drawer'" visible title="项目设置" :width="280">
<c-input model-value="设计团队" />
</c-drawer>
