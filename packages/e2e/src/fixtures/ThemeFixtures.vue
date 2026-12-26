<script setup lang="ts">
import { defineComponent, h, ref, Teleport } from 'vue'
import { CcButton } from '@ccui/button'
import { CcConfigProvider, useConfig } from '@ccui/config-provider'

const Portal = defineComponent({
  setup() {
    const config = useConfig()
    return () => h(Teleport, { to: 'body' }, [h('aside', config.scopeAttrs, 'Portal')])
  },
})
const inverse = ref(false)
const mode = ref<'light' | 'dark' | 'system'>('light')
</script>
<template>
  <cc-button type="primary">Default</cc-button>
  <cc-config-provider :theme="{ mode: inverse ? 'light' : 'dark' }">
    <cc-button type="primary">Outer</cc-button>
    <cc-config-provider :theme="{ palette: 'clay', mode: inverse ? 'dark' : mode }">
      <cc-button type="primary">Inner</cc-button>
      <Portal />
    </cc-config-provider>
  </cc-config-provider>
  <button @click="mode = 'system'">System</button>
  <button @click="inverse = true">Reverse</button>
</template>
