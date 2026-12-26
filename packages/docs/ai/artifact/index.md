# Artifact 生成内容

点击标题查看完整周报，再收起预览。正文支持换行，应用可以通过默认插槽自定义展示方式。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcArtifact, type ArtifactItem } from '@vaebe/ccui-ai'
const artifact: ArtifactItem = {
  id: 'report',
  title: '项目周报',
  content: '新版计划周五上线。\n测试团队将在周四完成回归测试。',
}
const selected = ref<ArtifactItem>()
</script>
<template>
  <cc-artifact :artifact="artifact" @open="selected = $event" />
  <section v-if="selected" aria-label="周报预览">
    <strong>{{ selected.title }} · 本周安排</strong>
    <p>周三完成开发，周四回归测试，周五发布。发布后由值班同事跟进用户反馈。</p>
    <cc-button size="sm" @click="selected = undefined">收起预览</cc-button>
  </section>
</template>
```

:::

## API

### 按需引入

```ts
import { CcArtifact, type ArtifactProps } from '@vaebe/ccui-ai/artifact'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型           | 默认值  | 说明                                      |
| -------- | -------------- | ------- | ----------------------------------------- |
| artifact | `ArtifactItem` | 必填    | 生成的内容。更新 content 时正文同步刷新。 |
| ui       | `object`       | —       | 为 `root`、`title`、`content` 指定类名。  |
| unstyled | `boolean`      | `false` | 关闭组件的默认外观。                      |

### Events

| 事件 | 回调参数                 | 触发时机                 |
| ---- | ------------------------ | ------------------------ |
| open | `artifact: ArtifactItem` | 点击标题时返回完整记录。 |

### Slots

| 插槽    | 作用域参数                 | 说明                         |
| ------- | -------------------------- | ---------------------------- |
| default | `{artifact: ArtifactItem}` | 替换正文，默认以纯文本展示。 |

### 相关类型

```ts
type ArtifactItem = { id: string | number; title: string; content?: string }
```
