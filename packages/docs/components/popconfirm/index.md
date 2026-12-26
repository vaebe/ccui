# Popconfirm 气泡确认

在触发元素旁显示确认提示，方便用户在删除或重置前核对操作。

## 基本使用

`title` 是主问句；用 `description` 补充后果说明。点确定 / 取消都会自动收起。

:::demo

```vue
<script setup lang="ts">
import { Message } from '@vaebe/ccui'

function onConfirm() {
  Message.success('已删除')
}
function onCancel() {
  Message.info('已取消')
}
</script>

<template>
  <c-popconfirm title="确认删除？" description="此操作不可恢复" @confirm="onConfirm" @cancel="onCancel">
    <c-button type="danger">删除</c-button>
  </c-popconfirm>
</template>
```

:::

## 自定义按钮文案

`confirm-text` / `cancel-text` 调整按钮文字，业务话术更顺。

:::demo

```vue
<template>
  <c-popconfirm title="保存修改？" confirm-text="保存" cancel-text="放弃">
    <c-button type="primary">保存</c-button>
  </c-popconfirm>
</template>
```

:::

## 不同确定按钮风格

`confirm-type` 切换确定按钮风格：`primary`（默认蓝）/ `danger`（红）/ `default`（次按钮）。

:::demo

```vue
<template>
  <c-space wrap>
    <c-popconfirm title="确定执行？" confirm-type="primary">
      <c-button type="primary">primary</c-button>
    </c-popconfirm>
    <c-popconfirm title="确定删除？" confirm-type="danger">
      <c-button type="danger">danger</c-button>
    </c-popconfirm>
    <c-popconfirm title="保留旧数据？" confirm-type="default">
      <c-button>default</c-button>
    </c-popconfirm>
  </c-space>
</template>
```

:::

## 改变弹出方位

`placement` 与 Popover 一致，支持 12 个方位。

:::demo

```vue
<template>
  <c-space wrap>
    <c-popconfirm title="弹向上方？" placement="top">
      <c-button>top</c-button>
    </c-popconfirm>
    <c-popconfirm title="弹向右侧？" placement="right">
      <c-button>right</c-button>
    </c-popconfirm>
    <c-popconfirm title="弹向左下？" placement="bottom-end">
      <c-button>bottom-end</c-button>
    </c-popconfirm>
  </c-space>
</template>
```

:::

## 图标显示与颜色

`hide-icon` 完全去掉前置感叹号；保留时可用 `icon-color` 调整颜色（默认是警告黄）。

:::demo

```vue
<template>
  <c-space wrap>
    <c-popconfirm title="主色感叹号" icon-color="var(--ccui-primary)">
      <c-button>蓝色图标</c-button>
    </c-popconfirm>
    <c-popconfirm title="无图标" hide-icon>
      <c-button>无图标</c-button>
    </c-popconfirm>
  </c-space>
</template>
```

:::

## 受控模式

通过 `v-model:visible` 自己掌控开合，常用于"先做异步校验再决定要不要弹"。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Message } from '@vaebe/ccui'

const visible = ref(false)

async function tryDelete() {
  // 异步校验：模拟 500ms
  await new Promise((r) => setTimeout(r, 300))
  visible.value = true
}

function confirm() {
  Message.success('已删除')
  visible.value = false
}
</script>

<template>
  <c-popconfirm v-model:visible="visible" title="后端校验通过，确认删除？" trigger="manual" @confirm="confirm">
    <c-button type="danger" @click="tryDelete">校验后再删</c-button>
  </c-popconfirm>
</template>
```

:::

## API

### Props

| 属性名                   | 说明                                                                                                                                                  | 类型                                        | 默认值      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ----------- |
| title                    | 主问句                                                                                                                                                | `string`                                    | `''`        |
| description              | 补充说明（可选）                                                                                                                                      | `string`                                    | `''`        |
| placement                | 12 方位之一                                                                                                                                           | `PopoverPlacement`                          | `'top'`     |
| confirmText              | 确定按钮文案（未传时走 ConfigProvider locale）                                                                                                        | `string`                                    | `'确 定'`   |
| cancelText               | 取消按钮文案                                                                                                                                          | `string`                                    | `'取 消'`   |
| confirmType              | 确定按钮类型                                                                                                                                          | `'primary' \| 'danger' \| 'default'`        | `'primary'` |
| icon                     | 自定义 icon 类名（覆盖默认感叹号）                                                                                                                    | `string`                                    | `''`        |
| iconColor                | 图标颜色                                                                                                                                              | `string`                                    | `'#faad14'` |
| hideIcon                 | 隐藏前置图标                                                                                                                                          | `boolean`                                   | `false`     |
| width                    | 弹出层宽度                                                                                                                                            | `number \| string`                          | `''`        |
| disabled                 | 禁用整个弹出（点击不响应）                                                                                                                            | `boolean`                                   | `false`     |
| visible / vModel:visible | 受控显示状态                                                                                                                                          | `boolean`                                   | `undefined` |
| trigger                  | 触发方式                                                                                                                                              | `'click' \| 'hover' \| 'focus' \| 'manual'` | `'click'`   |
| teleported               | 是否将浮层挂载到 `body`。浮层继承触发器所在区域的主题、方向和动效设置                                                                                 | `boolean`                                   | `true`      |
| ui                       | 为指定区域添加类名，可用区域为 `root`、`trigger`、`popper`、`inner`、`header`、`icon`、`text`、`title`、`description`、`actions`、`cancel`、`confirm` | `Partial<Record<区域名, string>>`           | —           |
| unstyled                 | 是否移除默认外观                                                                                                                                      | `boolean`                                   | `false`     |

### Events

| 事件名         | 说明                 | 回调参数             |
| -------------- | -------------------- | -------------------- |
| confirm        | 点击"确定"按钮       | `(e: MouseEvent)`    |
| cancel         | 点击"取消"按钮       | `(e: MouseEvent)`    |
| update:visible | v-model:visible 同步 | `(visible: boolean)` |

### Slots

| 插槽名      | 说明           | 作用域参数            |
| ----------- | -------------- | --------------------- |
| default     | 触发气泡的元素 | —                     |
| title       | 自定义标题     | —                     |
| description | 自定义描述     | —                     |
| actions     | 自定义底部按钮 | `{ confirm, cancel }` |
