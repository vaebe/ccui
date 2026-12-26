<script setup lang="ts">
import { defineComponent, h, ref, Teleport } from 'vue'
import { Button3d } from '@ccui/button-3d'
import { Icon } from '@ccui/icon'
import { Button, ButtonGroup } from '@ccui/button'
import { ConfigProvider, useConfig } from '@ccui/config-provider'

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
  <Button type="primary">Default</Button>
  <ConfigProvider :theme="{ mode: inverse ? 'light' : 'dark' }">
    <Button type="primary">Outer</Button>
    <ConfigProvider :theme="{ palette: 'clay', mode: inverse ? 'dark' : mode }">
      <Button type="primary">Inner</Button>
      <Portal />
    </ConfigProvider>
  </ConfigProvider>
  <button @click="mode = 'system'">System</button>
  <button @click="inverse = true">Reverse</button>
  <Button type="primary" :disabled="disabled" @click="clicks++">Styled</Button>
  <Button type="primary" unstyled class="personal" :ui="{ content: 'caption' }" :disabled="disabled" @click="clicks++"
    >Custom</Button
  >
  <button @click="disabled = !disabled">Toggle disabled</button>
  <output>{{ clicks }}</output>
  <ButtonGroup v-for="size in sizes" :key="size" :size="size" :aria-label="size">
    <Button style="--ccui-button-radius: 3px">Flat {{ size }}</Button>
    <Button3d :ui="{ front: 'face' }">Raised {{ size }}</Button3d>
  </ButtonGroup>
  <ButtonGroup unstyled :ui="{ root: 'minimal' }">
    <Button loading :ui="{ loadingIcon: 'busy' }">Waiting</Button>
    <Button3d :ui="{ front: 'bare' }">Simple</Button3d>
    <Icon unstyled spin :ui="{ content: 'symbol' }" aria-label="Custom artwork">
      <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" /></svg>
    </Icon>
  </ButtonGroup>
</template>
<style>
.personal {
  color: rgb(42, 87, 111);
}
.caption {
  letter-spacing: 2px;
}
</style>
