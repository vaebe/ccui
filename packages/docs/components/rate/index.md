# Rate 评分

等级评估。

## 基本使用

`v-model` 双向绑定数值（0 ~ `count`）；默认 5 颗星。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref(3)
</script>

<template>
  <c-flex wrap align="center" :gap="12">
    <c-rate v-model="value" />
    <span style="color: var(--ccui-color-text-secondary)">当前：{{ value }} 星</span>
  </c-flex>
</template>
```

:::

## 只读模式

`read-only` 用于「展示」场景，无法交互。常见于商品列表、评论汇总。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref(3.5)
</script>

<template>
  <c-flex wrap align="center" :gap="12">
    <c-rate v-model="value" :read-only="true" :allow-half="true" />
    <span style="color: var(--ccui-color-text-secondary)">{{ value }} 分</span>
  </c-flex>
</template>
```

:::

## 半选

`allow-half` 允许半颗星选中（0.5 步长），常用于精确评分。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref(2.5)
</script>

<template>
  <c-flex wrap align="center" :gap="12">
    <c-rate v-model="value" :allow-half="true" />
    <span style="color: var(--ccui-color-text-secondary)">{{ value }}</span>
  </c-flex>
</template>
```

:::

## 自定义星数

`count` 改变总等级数，常见于「10 分制」打分。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v5 = ref(3)
const v7 = ref(5)
const v10 = ref(8)
</script>

<template>
  <c-flex vertical :gap="12">
    <c-flex wrap align="center" :gap="12">
      <c-rate v-model="v5" :count="5" />
      <span style="color: var(--ccui-color-text-secondary)">5 分制：{{ v5 }}</span>
    </c-flex>
    <c-flex wrap align="center" :gap="12">
      <c-rate v-model="v7" :count="7" />
      <span style="color: var(--ccui-color-text-secondary)">7 分制：{{ v7 }}</span>
    </c-flex>
    <c-flex wrap align="center" :gap="12">
      <c-rate v-model="v10" :count="10" />
      <span style="color: var(--ccui-color-text-secondary)">10 分制：{{ v10 }}</span>
    </c-flex>
  </c-flex>
</template>
```

:::

## 自定义颜色

`color` 字符串接 CSS 颜色值；可用主题预设关键字（blue / red / orange）或自定义十六进制。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v1 = ref(4)
const v2 = ref(3)
const v3 = ref(5)
const v4 = ref(2)
</script>

<template>
  <c-flex vertical :gap="12">
    <c-flex wrap align="center" :gap="12">
      <c-rate v-model="v1" color="#fadb14" />
      <span style="color: var(--ccui-color-text-secondary)">金色（默认风）</span>
    </c-flex>
    <c-flex wrap align="center" :gap="12">
      <c-rate v-model="v2" color="#fa541c" />
      <span style="color: var(--ccui-color-text-secondary)">橙红</span>
    </c-flex>
    <c-flex wrap align="center" :gap="12">
      <c-rate v-model="v3" color="#52c41a" />
      <span style="color: var(--ccui-color-text-secondary)">绿（好评向）</span>
    </c-flex>
    <c-flex wrap align="center" :gap="12">
      <c-rate v-model="v4" color="#722ed1" />
      <span style="color: var(--ccui-color-text-secondary)">紫（品牌向）</span>
    </c-flex>
  </c-flex>
</template>
```

:::

## 自定义图标

`default` slot 接一个字符或 SVG 元素替换星星。常见用于「心形」「点赞」「字母评分」。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const heart = ref(3)
const letter = ref(2)
</script>

<template>
  <c-flex vertical :gap="12">
    <c-flex wrap align="center" :gap="12">
      <c-rate v-model="heart" color="#eb2f96"><c-icon name="Heart" :size="20" /></c-rate>
      <span style="color: var(--ccui-color-text-secondary)">心形评分</span>
    </c-flex>
    <c-flex wrap align="center" :gap="12">
      <c-rate v-model="letter" color="#1677ff" :count="5">A</c-rate>
      <span style="color: var(--ccui-color-text-secondary)">字母分级</span>
    </c-flex>
  </c-flex>
</template>
```

:::

## 评分描述

`info` slot 接收作用域 `info`（当前选中值），可显示「差 / 一般 / 好 / 很好 / 极好」文案。

:::demo

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'
const value = ref(3)
const desc = ['极差', '差', '一般', '好', '极好']
const text = computed(() => (value.value > 0 ? desc[value.value - 1] : '请评分'))
</script>

<template>
  <c-rate v-model="value">
    <template #info="info">
      <span style="color: var(--ccui-color-text-tertiary)">{{ info }} / 5</span>
    </template>
  </c-rate>
  <div style="margin-top: 8px; font-size: 13px; color: var(--ccui-color-text-secondary)">{{ text }}</div>
</template>
```

:::

## 监听评分变化

`@change` 在评分改变时触发，回调参数为新值；用于联动日志、表单校验等。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref(0)
const log = ref([])

function onChange(v) {
  log.value.unshift(`${new Date().toLocaleTimeString()}  改为 ${v} 星`)
  if (log.value.length > 5) log.value.length = 5
}
</script>

<template>
  <c-rate v-model="value" @change="onChange" />
  <ul style="margin-top: 8px; color: var(--ccui-color-text-secondary); font-size: 12px">
    <li v-for="l in log" :key="l">{{ l }}</li>
  </ul>
</template>
```

:::

## 清零按钮

配合外部按钮把绑定值重置为 0；典型「重新评分」交互。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref(4)
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-rate v-model="value" :allow-half="true" />
    <c-button @click="value = 0">清零</c-button>
    <c-button type="primary" @click="value = 5">满分</c-button>
  </c-flex>
</template>
```

:::

## 在表单中使用

评分通常作为表单字段；与 `<c-form>` 协议无差异。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const form = ref({ score: 0, comment: '' })

function submit() {
  alert(`评分：${form.value.score}，评论：${form.value.comment}`)
}
</script>

<template>
  <c-form :model="form" label-width="80px" style="max-width: 480px">
    <c-form-item label="评分" name="score">
      <c-rate v-model="form.score" :allow-half="true" />
    </c-form-item>
    <c-form-item label="评论" name="comment">
      <c-input v-model="form.comment" placeholder="说点什么吧（可选）" />
    </c-form-item>
    <c-flex justify="flex-end">
      <c-button type="primary" :disabled="form.score === 0" @click="submit">提交</c-button>
    </c-flex>
  </c-form>
</template>
```

:::

## API

### Props

| 属性名     | 说明                                                  | 类型                              | 默认值  |
| ---------- | ----------------------------------------------------- | --------------------------------- | ------- |
| modelValue | 评分绑定的值                                          | `number`                          | `0`     |
| readOnly   | 只读模式，无法交互                                    | `boolean`                         | `false` |
| count      | 总等级数                                              | `number`                          | `5`     |
| color      | 选中颜色（CSS 颜色字符串）                            | `string`                          | —       |
| allowHalf  | 是否允许半选（0.5 步长）                              | `boolean`                         | `false` |
| ui         | 为指定区域添加类名，可用区域为 `root`、`icon`、`info` | `Partial<Record<区域名, string>>` | —       |
| unstyled   | 是否移除默认外观                                      | `boolean`                         | `false` |

### Events

| 事件名 | 说明           | 回调参数          |
| ------ | -------------- | ----------------- |
| change | 分值改变时触发 | `(value: number)` |

### Slots

| 插槽名  | 说明                                             | 作用域参数 |
| ------- | ------------------------------------------------ | ---------- |
| default | 替代默认星形 icon（接受字符串 / SVG / 单字符等） | —          |
| info    | 评分右侧自定义描述区域，作用域为当前选中值       | `value`    |
