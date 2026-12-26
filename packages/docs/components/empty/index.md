# Empty 空状态

数据缺失或还没创建时的占位提示。

## 基本使用

完全无参时显示默认插画 + 中文 "暂无数据"。

:::demo

```vue
<template>
  <c-empty />
</template>
```

:::

## 自定义文案

通过 `description` 改文案，让空态更贴合业务语义。

:::demo

```vue
<template>
  <c-flex vertical :gap="16">
    <c-empty description="还没有任何订单" />
    <c-empty description="未匹配到搜索结果" />
  </c-flex>
</template>
```

:::

## 配合操作按钮

默认插槽放在描述下方，常用于"立即创建 / 重新搜索"等引导操作。

:::demo

```vue
<template>
  <c-empty description="还没有创建任何应用">
    <c-button type="primary">
      <template #icon><c-icon name="Add" /></template>
      立即创建
    </c-button>
  </c-empty>
</template>
```

:::

## 使用图片 URL

`image` 接受图片地址，替换默认插画。

:::demo

```vue
<template>
  <c-empty
    description="搜索没有命中任何条目"
    image="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI0MSIgdmlld0JveD0iMCAwIDY0IDQxIj48ZyBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMCwwLDAsMC4yNSkiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNOCAxNiBMMjAgMTYgTDI0IDIyIEw0MCAyMiBMNDQgMTYgTDU2IDE2IEw1MiAzNCBMMTIgMzQgWiIgZmlsbD0icmdiYSgwLDAsMCwwLjA0KSIvPjxwYXRoIGQ9Ik04IDE2IEwxNCA2IEw1MCA2IEw1NiAxNiIvPjwvZz48ZWxsaXBzZSBjeD0iMzIiIGN5PSIzOCIgcng9IjIyIiByeT0iMi41IiBmaWxsPSJyZ2JhKDAsMCwwLDAuMDYpIi8+PC9zdmc+"
  />
</template>
```

:::

## 调整图片尺寸

`image-style` 接受任意 CSSProperties 对象，常用来缩放或限高。

:::demo

```vue
<template>
  <c-flex vertical :gap="16">
    <c-empty description="迷你空态" :image-style="{ height: '32px' }" />
    <c-empty description="大插图空态" :image-style="{ height: '120px' }" />
  </c-flex>
</template>
```

:::

## 自定义插画

`#image` slot 可塞入任意 VNode（SVG / 图标组件）实现完全自定义。

:::demo

```vue
<template>
  <c-empty description="自定义插图">
    <template #image>
      <div
        style="
          width: 80px;
          height: 80px;
          margin: 0 auto;
          border-radius: 50%;
          background: var(--ccui-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--ccui-on-primary);
          font-size: 32px;
        "
      >
        ?
      </div>
    </template>
    <c-button type="primary">了解更多</c-button>
  </c-empty>
</template>
```

:::

## 搜索无结果

搜索 / 筛选场景下空态附带「清除筛选」按钮，是一键重置的常用范式。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const keyword = ref('asdfqwer')
const results = ref([])
function reset() {
  keyword.value = ''
}
</script>

<template>
  <c-flex vertical :gap="16">
    <c-input v-model="keyword" placeholder="试着搜点什么" />
    <c-empty v-if="results.length === 0" description="未匹配到任何结果" :image-style="{ height: '48px' }">
      <c-button @click="reset">清除筛选条件</c-button>
    </c-empty>
  </c-flex>
</template>
```

:::

## 自定义描述

需要在描述里放链接 / 多行 / 富文本时改用 `#description` slot，`description` prop 主要面向单行短文案。

:::demo

```vue
<template>
  <c-empty>
    <template #description>
      <div style="color: var(--ccui-color-text-secondary); line-height: 1.6">
        当前账户尚未开通任何应用 <br />
        <a href="#" style="color: var(--ccui-color-primary)">查看接入指引 <c-icon name="ArrowRight" :size="14" /></a>
      </div>
    </template>
    <c-button type="primary">立即开通</c-button>
  </c-empty>
</template>
```

:::

## 不同尺寸

`imageStyle.height` 控制插图尺寸：32 适合表格内嵌、80 默认、120 用于专门的空页面。

:::demo

```vue
<template>
  <div style="display: flex; gap: 24px; align-items: flex-end; flex-wrap: wrap">
    <div>
      <p style="color: var(--ccui-color-text-secondary); margin: 0 0 8px">迷你（嵌入式）</p>
      <c-empty description="无数据" :image-style="{ height: '32px' }" />
    </div>
    <div>
      <p style="color: var(--ccui-color-text-secondary); margin: 0 0 8px">默认</p>
      <c-empty description="暂无数据" />
    </div>
    <div>
      <p style="color: var(--ccui-color-text-secondary); margin: 0 0 8px">大插图（专题页）</p>
      <c-empty description="还没有任何项目" :image-style="{ height: '120px' }" />
    </div>
  </div>
</template>
```

:::

## API

### Props

| 属性名      | 说明                                                                    | 类型                              | 默认值       |
| ----------- | ----------------------------------------------------------------------- | --------------------------------- | ------------ |
| description | 描述文案                                                                | `string`                          | `'暂无数据'` |
| image       | 自定义图片 URL                                                          | `string`                          | `''`         |
| imageStyle  | 图片元素样式                                                            | `CSSProperties`                   | `{}`         |
| ui          | 为指定区域添加类名，可用区域为 `root`、`image`、`description`、`footer` | `Partial<Record<区域名, string>>` | —            |
| unstyled    | 是否移除默认外观                                                        | `boolean`                         | `false`      |

### Slots

| 插槽名      | 说明                                  | 作用域参数 |
| ----------- | ------------------------------------- | ---------- |
| default     | 描述下方的额外内容                    | —          |
| description | 自定义描述（覆盖 `description` 属性） | —          |
| image       | 自定义插画                            | —          |
