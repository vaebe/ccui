<script setup lang="ts">
import { useData, withBase } from 'vitepress'

const props = defineProps<{ section: '/ai/' | '/components/' }>()
type Group = { text: string; items: { text: string; link: string }[]; description?: string }
const { theme } = useData<{ sidebar: Record<string, Group[]> }>()
const guidance = {
  对话交互: '先显示会话记录。用户提交消息后，由应用追加消息并控制发送状态。',
  内容渲染: '按内容类型呈现回答，把引用放在对应段落旁，方便读者核对来源。',
  智能体: '写入文件前展示目标并请求确认。收到应用回传的结果，再更新任务进度。',
  'AI 辅助': '将模型选择、上下文用量和记忆管理放在输入区附近，保留对话的阅读空间。',
}
const entries = theme.value.sidebar[props.section].slice(1)
const groups: Group[] =
  props.section === '/ai/'
    ? Object.entries(guidance).map(([text, description]) => ({
        text,
        description,
        items: entries.find((group) => group.text === text)?.items ?? [],
      }))
    : entries
</script>

<template>
  <section v-for="group in groups" :key="group.text">
    <h2>{{ group.text }}</h2>
    <p v-if="group.description">{{ group.description }}</p>
    <div v-if="group.items.length" class="catalog">
      <a v-for="item in group.items" :key="item.link" :href="withBase(item.link)">{{ item.text }}</a>
    </div>
  </section>
</template>

<style scoped>
.catalog {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 184px), 1fr));
  gap: 8px;
  margin: 16px 0 32px;
}
.catalog a {
  padding: 12px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  text-decoration: none;
  overflow-wrap: anywhere;
}
.catalog a:hover {
  background: var(--vp-c-default-2);
}
</style>
