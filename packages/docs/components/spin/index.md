# Spin 加载中

加载状态的占位指示器。

## 基本使用

不带任何参数即可显示一个旋转指示。

:::demo

```vue
<template>
  <c-spin />
</template>
```

:::

## 不同尺寸

`size` 接受 `small` / `default` / `large`。

:::demo

```vue
<template>
  <div style="display: flex; gap: 24px; align-items: center">
    <c-spin size="small" />
    <c-spin />
    <c-spin size="large" />
  </div>
</template>
```

:::

## 加上提示文字

`tip` 在指示器下方加一行说明，让等待原因更明确。

:::demo

```vue
<template>
  <c-space wrap>
    <c-spin tip="加载中…" />
    <c-spin size="large" tip="正在打包，请稍候" />
  </c-space>
</template>
```

:::

## 容器内嵌

包裹任意子元素后，`spinning=true` 时在子元素上方覆盖一层加载蒙板。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <c-spin :spinning="loading">
    <div style="padding: 30px; background: var(--ccui-surface); border-radius: 4px">
      <h4 style="margin-top: 0">面板标题</h4>
      <p style="margin: 0">这块内容会被遮罩盖住，加载结束后浮现。</p>
    </div>
  </c-spin>
  <c-button style="margin-top: 12px" @click="loading = !loading"> {{ loading ? '关闭' : '打开' }} loading </c-button>
</template>
```

:::

## 延迟显示

`delay` 让 loading 在异步任务很快完成时根本不闪一下，避免"闪屏"。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)

function fast() {
  loading.value = true
  setTimeout(() => (loading.value = false), 200)
}
function slow() {
  loading.value = true
  setTimeout(() => (loading.value = false), 1500)
}
</script>

<template>
  <c-spin :spinning="loading" :delay="500">
    <div style="padding: 30px; background: var(--ccui-surface); border-radius: 4px">
      <p style="margin: 0">delay=500ms：仅当请求 ≥ 500ms 才出现 loading</p>
    </div>
  </c-spin>
  <div style="display: flex; gap: 8px; margin-top: 12px">
    <c-button @click="fast">短任务（200ms，不出 loading）</c-button>
    <c-button type="primary" @click="slow"> 长任务（1.5s，出 loading） </c-button>
  </div>
</template>
```

:::

## 全屏模式

`fullscreen` 把 Spin 提到 body 顶层、覆盖整屏，常用于路由切换或重要异步操作。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(false)

function trigger() {
  visible.value = true
  setTimeout(() => (visible.value = false), 1500)
}
</script>

<template>
  <c-button type="primary" @click="trigger">触发 1.5 秒全屏 loading</c-button>
  <c-spin v-if="visible" fullscreen tip="处理中…" />
</template>
```

:::

## 自定义指示器

用 `#indicator` 插槽替换加载图标。给图标添加 `spin` 即可开启旋转动画。

:::demo

```vue
<template>
  <div style="display: flex; gap: 32px; align-items: center">
    <c-spin tip="加载中">
      <template #indicator>
        <c-icon name="Refresh" :size="28" spin />
      </template>
    </c-spin>
    <c-spin tip="计算中">
      <template #indicator>
        <c-icon name="Brain" :size="24" />
      </template>
    </c-spin>
  </div>
</template>
```

:::

## 关闭后展示内容

`spinning=false` 时遮罩消失，内容完整可见；切换按钮观察过渡。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
</script>

<template>
  <c-spin :spinning="loading">
    <div
      style="padding: 16px; background: var(--ccui-color-bg-container); border: 1px solid var(--ccui-color-border-secondary); border-radius: 6px"
    >
      <h4 style="margin: 0 0 8px">订单 #20260515-001</h4>
      <p style="margin: 0; color: var(--ccui-color-text-secondary)">已发货 · 顺丰速运 · SF1234567890</p>
    </div>
  </c-spin>
  <c-button style="margin-top: 12px" type="primary" @click="loading = !loading">
    {{ loading ? '关闭' : '打开' }} loading
  </c-button>
</template>
```

:::

## 异步加载

实际请求里用 `try/finally` 把 loading 复位，保证异常路径也能解开。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
const list = ref([
  { id: 1, name: '初始记录 A' },
  { id: 2, name: '初始记录 B' },
])

async function reload() {
  loading.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    list.value = [
      { id: Date.now(), name: '远程数据 1' },
      { id: Date.now() + 1, name: '远程数据 2' },
      { id: Date.now() + 2, name: '远程数据 3' },
    ]
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <c-button type="primary" style="margin-bottom: 12px" @click="reload">重新加载</c-button>
  <c-spin :spinning="loading" tip="正在拉取最新数据…">
    <ul
      style="margin: 0; padding: 0 0 0 20px; background: var(--ccui-color-bg-container); border: 1px solid var(--ccui-color-border-secondary); border-radius: 6px"
    >
      <li v-for="item in list" :key="item.id" style="padding: 6px 0">{{ item.name }}</li>
    </ul>
  </c-spin>
</template>
```

:::

## API

### Props

| 属性名     | 说明                                                                               | 类型                                                                      | 默认值      |
| ---------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------- |
| spinning   | 是否显示                                                                           | `boolean`                                                                 | `true`      |
| size       | 尺寸                                                                               | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'small' \| 'default' \| 'large'` | `'default'` |
| tip        | 指示器下方的说明                                                                   | `string`                                                                  | —           |
| delay      | 延迟显示（毫秒），避免快任务闪屏                                                   | `number`                                                                  | `0`         |
| fullscreen | 全屏覆盖                                                                           | `boolean`                                                                 | `false`     |
| ui         | 为指定区域添加类名，可用区域为 `root`、`indicator`、`text`、`container`、`overlay` | `Partial<Record<区域名, string>>`                                         | —           |
| unstyled   | 是否移除默认外观                                                                   | `boolean`                                                                 | `false`     |

### Slots

| 插槽名    | 说明                               | 作用域参数 |
| --------- | ---------------------------------- | ---------- |
| default   | 被包裹的内容（容器内嵌模式）       | —          |
| indicator | 自定义旋转图形（替代内置四点动画） | —          |
