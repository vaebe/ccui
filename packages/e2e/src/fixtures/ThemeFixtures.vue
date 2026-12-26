<script setup lang="ts">
import { defineComponent, h, ref, Teleport } from 'vue'
import { CcButton3d } from '@ccui/button-3d'
import { CcIcon } from '@ccui/icon'
import { CcButton, CcButtonGroup } from '@ccui/button'
import { CcConfigProvider, useConfig } from '@ccui/config-provider'

const Portal = defineComponent({
  setup() {
    const config = useConfig()
    return () => h(Teleport, { to: 'body' }, [h('aside', config.scopeAttrs, 'Portal')])
  },
})
const inverse = ref(false)
const mode = ref<'light' | 'dark' | 'system'>('light')
const clicks = ref(0)
const disabled = ref(false)
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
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
  <cc-button type="primary" :disabled="disabled" @click="clicks++">Styled</cc-button>
  <cc-button
    type="primary"
    unstyled
    class="personal"
    :ui="{ content: 'caption' }"
    :disabled="disabled"
    @click="clicks++"
    >Custom</cc-button
  >
  <button @click="disabled = !disabled">Toggle disabled</button>
  <output>{{ clicks }}</output>
  <cc-button-group v-for="size in sizes" :key="size" :size="size" :aria-label="size">
    <cc-button style="--ccui-button-radius: 3px">Flat {{ size }}</cc-button>
    <cc-button-3d :ui="{ front: 'face' }">Raised {{ size }}</cc-button-3d>
  </cc-button-group>
  <cc-button-group unstyled :ui="{ root: 'minimal' }">
    <cc-button loading :ui="{ loadingIcon: 'busy' }">Waiting</cc-button>
    <cc-button-3d :ui="{ front: 'bare' }">Simple</cc-button-3d>
    <cc-icon unstyled spin :ui="{ content: 'symbol' }" aria-label="Custom artwork">
      <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" /></svg>
    </cc-icon>
  </cc-button-group>
</template>
<style>
.personal {
  color: rgb(42, 87, 111);
}
.caption {
  letter-spacing: 2px;
}
</style>
