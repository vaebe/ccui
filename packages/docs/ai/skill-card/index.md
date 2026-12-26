# CcSkillCard 技能卡片

说明技能的用途。选中技能后，应用决定是否执行。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcSkillCard, type SkillCardItem } from '@vaebe/ccui-ai'

const item: SkillCardItem = { id: 1, title: '检索', description: '查阅项目资料' }
const selected = ref<string | number>()
</script>

<template>
  <cc-skill-card
    :item="item"
    :selected="selected === item.id"
    @select="selected = selected === $event ? undefined : $event"
  />
  <p>{{ selected === item.id ? '已选择' : '未选择' }}</p>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/skill-card` 或主入口导入 `CcSkillCard`、`SkillCardProps` 和 `SkillCardItem`。

| 属性     | 类型                                     | 说明                                                                                                                        |
| -------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| item     | `SkillCardItem \| null`                  | 提供唯一 id（字符串或数字）、标题 title、可选说明 description 和禁用标记 disabled。缺少条目或标题为空白时展示占位，禁止选择 |
| selected | `boolean`                                | 由应用控制是否选中，默认为 false                                                                                            |
| ui       | `Ui<'kind' \| 'title' \| 'description'>` | 自定义 root、类型、标题和说明的类名                                                                                         |
| unstyled | `boolean`                                | 关闭默认外观，保留布局和键盘焦点                                                                                            |

点击或按 Enter、空格会触发 `select(id: string | number)`。标题和说明按原文显示，内置类型和状态跟随 CcConfigProvider 的语言设置。
