# 操作与导航

[清单 07](../../../../packages/icons/scripts/plan.mjs) 包含 70 个语义。本目录提供 64 个线性图形，其余 6 个沿用上一级的 arrow-up、check、chevron-down、copy、retry、search。实心版 StarFilled、ThumbsUpFilled、BookmarkFilled 与对应的线性版共用语义。

## 旧入口映射

旧图标来自[内置集合](../../../../packages/icons/src/mdi-collection.ts)和旧版独立组件。下表供调用方迁移时使用，旧入口暂时保留。新图形统一使用 24 单位画布、1.8 可调描边和圆角。

| 旧入口             | 新组件       | 用途与差异                                     |
| ------------------ | ------------ | ---------------------------------------------- |
| mdi:arrow-up       | ArrowUp      | 回到顶部或发送，外圈由按钮提供                 |
| mdi:check          | Check        | 操作完成，保留无圆圈样式                       |
| mdi:chevron-down   | ChevronDown  | 展开下拉选项                                   |
| mdi:chevron-left   | ChevronLeft  | 向左移动项目                                   |
| mdi:chevron-right  | ChevronRight | 向右移动项目或进入子级                         |
| mdi:close          | Close        | 关闭、移除标签或清空输入                       |
| mdi:content-copy   | Copy         | 复制文字，复制成功后可切换到 Check             |
| mdi:magnify        | Search       | 搜索，放大内容用 ZoomIn                        |
| mdi:menu-down      | ChevronDown  | 实心三角改为向下折线                           |
| mdi:menu-right     | ChevronRight | 树节点的实心三角改为向右折线，展开时可旋转 90° |
| CaretRightOutlined | ChevronRight | 旧版 1024 画布填充三角改为向右折线             |

带圆圈的状态图标归 09。翻页用 FirstPage 和 LastPage，带尾线的方向箭头表示移动。Expand 和 Collapse 表示局部展开与收起，切换全屏用 Fullscreen 和 ExitFullscreen。

## 选中状态

用按钮提供固定名称和按下状态。点赞、书签同样使用 ThumbsUp / ThumbsUpFilled、Bookmark / BookmarkFilled。

```vue
<script setup>
import { ref } from 'vue'
import { Star } from '@vaebe/ccui-icons/icons/star'
import { StarFilled } from '@vaebe/ccui-icons/icons/star-filled'

const saved = ref(false)
</script>

<template>
  <button type="button" aria-label="收藏" :aria-pressed="saved" @click="saved = !saved">
    <StarFilled v-if="saved" />
    <Star v-else />
  </button>
</template>
```

[生成、测试与预览命令](../../icons.md#源图与批次)
