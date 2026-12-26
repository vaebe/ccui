<script setup lang="ts">
import { ref } from 'vue'
import { CcBubbleList, type BubbleListItem } from '@vaebe/ccui-ai'
const items = ref<BubbleListItem[]>([{ id: 7, role: 'user', content: '进度如何？' }])
</script>
<template>
  <cc-bubble-list :items="items"
    ><template #footer="{ item }">编号 {{ item.id }}</template></cc-bubble-list
  >
  <button @click="items.push({ id: 2, content: '已完成' })">追加</button>
  <button @click="items[0].content += '更新'">更新</button>
</template>
