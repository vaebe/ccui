<script setup lang="ts">
import { ref } from 'vue'
import { CcMessageActions, CcBubbleList } from '@vaebe/ccui-ai'
import { CcConfigProvider, zhCN, enUS } from '@vaebe/ccui'
const english = ref(false)
const result = ref('')
const items = ref([
  { id: 0, content: '第一条' },
  { id: 7, content: '第二条' },
])
</script>
<template>
  <cc-config-provider :locale="english ? enUS : zhCN">
    <cc-bubble-list :items="items"
      ><template #footer="{ item }"
        ><cc-message-actions
          :message-id="item.id"
          :labels="{ like: '有帮助' }"
          @action="result = $event.action + '-' + $event.messageId" /></template
    ></cc-bubble-list>
    <button @click="items.reverse()">反转</button><button @click="english = true">English</button
    ><output>{{ result }}</output>
  </cc-config-provider>
</template>
