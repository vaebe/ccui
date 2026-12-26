# Popover 弹出框

用于在不打断用户流程的情况下展示补充信息和操作内容。支持标题 / 富文本内容 / 不同触发方式与位置控制。

## 基本使用

最简单的用法，默认点击触发显示弹出框。

:::demo

```vue
<template>
  <c-popover title="标题" content="这是一段 Popover 内容">
    <c-button type="primary" plain>点击触发</c-button>
  </c-popover>
</template>
```

:::

## 悬停触发

`trigger="hover"` 鼠标悬停时显示弹出框。

:::demo

```vue
<template>
  <c-popover trigger="hover" content="鼠标悬停显示">
    <c-button type="primary" plain>Hover</c-button>
  </c-popover>
</template>
```

:::

## 自定义内容与标题插槽

`#title` / `#content` slot 可插入任意 VNode，常用于带操作按钮的富文本浮层。

:::demo

```vue
<template>
  <c-popover>
    <template #title>
      <span>自定义标题</span>
    </template>
    <template #content>
      <div style="max-width: 240px">
        <p style="margin: 0 0 8px">支持任意插槽内容</p>
        <c-button type="primary" plain size="small">操作</c-button>
      </div>
    </template>
    <c-button type="primary" plain>自定义内容</c-button>
  </c-popover>
</template>
```

:::

## 弹出位置

通过 `placement` 控制方位。

:::demo

```vue
<script setup lang="ts">
const tops = ['top-start', 'top', 'top-end']
const lefts = ['left-start', 'left', 'left-end']
const rights = ['right-start', 'right', 'right-end']
const bottoms = ['bottom-start', 'bottom', 'bottom-end']
</script>

<template>
  <div class="demo-popover-placement">
    <div class="row">
      <c-popover v-for="p in tops" :key="p" :placement="p" :content="`title ${p}`" trigger="hover">
        <c-button type="primary" plain>{{ p }}</c-button>
      </c-popover>
    </div>
    <div class="center">
      <div class="col">
        <c-popover v-for="p in lefts" :key="p" :placement="p" :content="`title ${p}`" trigger="hover">
          <c-button type="primary" plain>{{ p }}</c-button>
        </c-popover>
      </div>
      <div class="col">
        <c-popover v-for="p in rights" :key="p" :placement="p" :content="`title ${p}`" trigger="hover">
          <c-button type="primary" plain>{{ p }}</c-button>
        </c-popover>
      </div>
    </div>
    <div class="row">
      <c-popover v-for="p in bottoms" :key="p" :placement="p" :content="`title ${p}`" trigger="hover">
        <c-button type="primary" plain>{{ p }}</c-button>
      </c-popover>
    </div>
  </div>
</template>

<style scoped>
.demo-popover-placement {
  width: min(460px, 100%);
  margin: 0 auto;
}
.demo-popover-placement .row {
  display: flex;
  justify-content: center;
  gap: 8px;
}
.demo-popover-placement .center {
  display: flex;
  justify-content: space-between;
  margin: 10px 0;
}
.demo-popover-placement .col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-popover-placement .ccui-button {
  width: 110px;
  font-size: 12px;
}
</style>
```

:::

## 自定义背景色

`color` 优先于 `effect`，接受任意 CSS color 字符串，常用于品牌色 / 警告色 / 渐变。

:::demo

```vue
<template>
  <div style="display: flex; gap: 12px">
    <c-popover content="品牌蓝" color="#1677ff" trigger="hover">
      <c-button type="primary" plain>蓝</c-button>
    </c-popover>
    <c-popover content="成功绿" color="#52c41a" trigger="hover">
      <c-button type="primary" plain>绿</c-button>
    </c-popover>
    <c-popover content="警告红" color="#f5222d" trigger="hover">
      <c-button type="primary" plain>红</c-button>
    </c-popover>
  </div>
</template>
```

:::

## 显示箭头

通过 `show-arrow` 控制箭头显示/隐藏。

:::demo

```vue
<template>
  <div style="display: flex; gap: 12px">
    <c-popover content="默认带箭头" placement="top" trigger="hover">
      <c-button type="primary" plain>带箭头</c-button>
    </c-popover>
    <c-popover content="无箭头" placement="top" trigger="hover" :show-arrow="false">
      <c-button type="primary" plain>无箭头</c-button>
    </c-popover>
  </div>
</template>
```

:::

## 弹层宽度

`width` 控制弹层固定宽度，常用于复杂内容场景避免内容塌缩。

:::demo

```vue
<template>
  <div style="display: flex; gap: 12px">
    <c-popover title="说明" content="这段文字较短，无需固定宽度" trigger="hover">
      <c-button type="primary" plain>默认</c-button>
    </c-popover>
    <c-popover
      title="说明（固定 280px）"
      content="即便内容很短，弹层依然保持 280px 宽度；适合需要对齐的卡片样式场景"
      :width="280"
      trigger="hover"
    >
      <c-button type="primary" plain>width = 280</c-button>
    </c-popover>
  </div>
</template>
```

:::

## 触发方式

`hover` / `click` / `focus` / `manual` / `contextmenu` 五种。

:::demo

```vue
<template>
  <div style="display: flex; gap: 12px">
    <c-popover trigger="hover" content="鼠标悬停">
      <c-button type="primary" plain>Hover</c-button>
    </c-popover>
    <c-popover trigger="click" content="点击触发">
      <c-button type="primary" plain>Click</c-button>
    </c-popover>
    <c-popover trigger="focus" content="聚焦触发">
      <c-button type="primary" plain>Focus</c-button>
    </c-popover>
    <c-popover trigger="contextmenu" title="右键菜单" content="右键点击触发">
      <c-button type="primary" plain>右键点击</c-button>
    </c-popover>
  </div>
</template>
```

:::

## 延迟显示与隐藏

通过 `show-after` / `hide-after` 控制显隐延迟（ms）。

:::demo

```vue
<template>
  <div style="display: flex; gap: 12px">
    <c-popover content="延迟 800ms 显示" :show-after="800" trigger="hover">
      <c-button type="primary" plain>延迟显示</c-button>
    </c-popover>
    <c-popover content="延迟 800ms 隐藏" :hide-after="800" trigger="hover">
      <c-button type="primary" plain>延迟隐藏</c-button>
    </c-popover>
  </div>
</template>
```

:::

## 受控模式

`visible` 配合 `v-model:visible` 双向同步。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const visible = ref(false)
</script>

<template>
  <div style="display: flex; gap: 12px; align-items: center">
    <c-popover
      v-model:visible="visible"
      title="v-model:visible"
      content="通过 v-model:visible 接管显隐状态"
      trigger="manual"
    >
      <c-button type="primary" plain>受控触发器</c-button>
    </c-popover>
    <c-button type="primary" plain @click="visible = !visible">{{ visible ? '隐藏' : '显示' }}</c-button>
    <span style="color: var(--ccui-color-text-secondary)">visible = {{ visible }}</span>
  </div>
</template>
```

:::

## 手动关闭

通过 ref 拿到组件实例后调用 `hide()` 可以在事件回调内主动关闭浮层，常用于「点确认后关闭」流程。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Warning } from '@vaebe/ccui-icons'
const popRef = ref(null)
function confirm() {
  console.log('确认操作')
  popRef.value?.hide()
}
function cancel() {
  popRef.value?.hide()
}
</script>

<template>
  <c-popover ref="popRef" trigger="click" :width="280">
    <template #title>
      <span style="color: var(--ccui-error)"><Warning /> 确认删除</span>
    </template>
    <template #content>
      <p style="margin: 0 0 12px; color: var(--ccui-color-text-secondary)">此操作将永久删除该文件，是否继续？</p>
      <div style="display: flex; justify-content: flex-end; gap: 8px">
        <c-button size="small" @click="cancel">取消</c-button>
        <c-button type="primary" size="small" danger @click="confirm">确定</c-button>
      </div>
    </template>
    <c-button type="primary" plain danger>删除文件</c-button>
  </c-popover>
</template>
```

:::

## 自动关闭

`auto-close` 设置毫秒数，弹层在指定时间后自动隐藏；常用于 toast-like 提示场景。

:::demo

```vue
<template>
  <c-popover trigger="click" :auto-close="3000" title="自动关闭" content="3 秒后自动关闭">
    <c-button type="primary" plain>点击我（3 秒后自动关闭）</c-button>
  </c-popover>
</template>
```

:::

## 虚拟触发

`virtual-triggering` 配合 `virtual-ref`，让浮层挂在外部任意元素上，常用于「触发节点和声明位置分离」的场景。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const triggerRef = ref()
const visible = ref(false)
</script>

<template>
  <div class="demo-popover-virtual">
    <div class="virtual-trigger-area">
      <div ref="triggerRef" class="virtual-trigger" @mouseenter="visible = true" @mouseleave="visible = false">
        虚拟触发区域（hover 我）
      </div>
    </div>
    <c-popover
      v-model:visible="visible"
      :virtual-triggering="true"
      :virtual-ref="triggerRef"
      trigger="manual"
      content="这是通过虚拟触发显示的内容"
    />
  </div>
</template>

<style scoped>
.virtual-trigger-area {
  border: 2px dashed var(--ccui-color-border);
  padding: 18px;
  text-align: center;
  border-radius: 4px;
}
.virtual-trigger {
  background: var(--ccui-surface);
  padding: 10px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s;
}
.virtual-trigger:hover {
  background: var(--ccui-color-primary-bg);
}
</style>
```

:::

## API

### Props

| 属性名                   | 说明                                                                                     | 类型                                                         | 默认值              |
| ------------------------ | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------- |
| title                    | 标题文本，也可以通过 `slot#title` 传入                                                   | `string`                                                     | —                   |
| content                  | 显示的内容，也可以通过 `slot#content` 传入                                               | `string`                                                     | —                   |
| placement                | Popover 的出现位置                                                                       | 12 种方位字符串                                              | `bottom`            |
| effect                   | 默认提供的主题                                                                           | `'dark' \| 'light'`                                          | `light`             |
| visible / vModel:visible | 受控显示状态                                                                             | `boolean`                                                    | `false`             |
| disabled                 | Popover 是否可用                                                                         | `boolean`                                                    | `false`             |
| color                    | 自定义背景色（覆盖 `effect`）                                                            | `string`                                                     | —                   |
| showArrow                | 是否显示箭头                                                                             | `boolean`                                                    | `true`              |
| trigger                  | 触发方式                                                                                 | `'hover' \| 'focus' \| 'click' \| 'manual' \| 'contextmenu'` | `click`             |
| showAfter                | 鼠标进入显示延迟（ms）                                                                   | `number`                                                     | `0`                 |
| hideAfter                | 鼠标离开隐藏延迟（ms）                                                                   | `number`                                                     | `200`               |
| popperClass              | 浮层根节点 class                                                                         | `string`                                                     | —                   |
| fresh                    | 关闭后是否销毁内部内容                                                                   | `boolean`                                                    | `false`             |
| destroyTooltipOnHide     | 隐藏时销毁弹层节点                                                                       | `boolean`                                                    | `false`             |
| autoAdjustOverflow       | 自动调整方向避免溢出                                                                     | `boolean`                                                    | `true`              |
| align                    | floating-ui 微调对象                                                                     | `object`                                                     | —                   |
| offset                   | 出现位置的偏移量                                                                         | `number`                                                     | `4`                 |
| rawContent               | 是否将 content 作为 HTML 字符串处理                                                      | `boolean`                                                    | `false`             |
| enterable                | 鼠标是否可进入到 popover 中                                                              | `boolean`                                                    | `true`              |
| hideOnClickOutside       | 是否在点击外部时隐藏                                                                     | `boolean`                                                    | `true`              |
| closeOnEsc               | 是否支持 ESC 键关闭                                                                      | `boolean`                                                    | `true`              |
| ariaLabel                | 屏幕阅读器标签                                                                           | `string`                                                     | —                   |
| width                    | 弹层宽度                                                                                 | `number \| string`                                           | —                   |
| transition               | 定义渐变动画                                                                             | `string`                                                     | `ccui-popover-fade` |
| autoClose                | 自动关闭时间，单位毫秒                                                                   | `number`                                                     | `0`                 |
| tabindex                 | Popover 组件的 tabindex                                                                  | `number \| string`                                           | `0`                 |
| persistent               | 是否持久化                                                                               | `boolean`                                                    | `false`             |
| virtualTriggering        | 是否启用虚拟触发器                                                                       | `boolean`                                                    | `false`             |
| virtualRef               | 虚拟触发器的参照元素                                                                     | `HTMLElement`                                                | —                   |
| triggerKeys              | 键盘触发按键                                                                             | `string[]`                                                   | `['Enter', ' ']`    |
| role                     | 浮层的 ARIA role                                                                         | `string`                                                     | `dialog`            |
| ariaHasPopup             | 触发器的 `aria-haspopup` 值                                                              | `string`                                                     | `dialog`            |
| teleported               | 是否将浮层挂载到 `body`。浮层继承触发器所在区域的主题、方向和动效设置                    | `boolean`                                                    | `true`              |
| ui                       | 为指定区域添加类名，可用区域为 `root`、`trigger`、`popper`、`arrow`、`header`、`content` | `Partial<Record<区域名, string>>`                            | —                   |
| unstyled                 | 是否移除默认外观                                                                         | `boolean`                                                    | `false`             |

### Events

| 事件名         | 说明                 | 回调参数  |
| -------------- | -------------------- | --------- |
| before-show    | 显示前触发           | —         |
| show           | 显示时触发           | —         |
| before-hide    | 隐藏前触发           | —         |
| hide           | 隐藏时触发           | —         |
| update:visible | v-model:visible 同步 | `visible` |
| before-enter   | 显示动画播放前触发   | —         |
| after-enter    | 显示动画播放后触发   | —         |
| before-leave   | 隐藏动画播放前触发   | —         |
| after-leave    | 隐藏动画播放后触发   | —         |

### Slots

| 插槽名  | 说明                      | 作用域参数 |
| ------- | ------------------------- | ---------- |
| default | Popover 触发 & 引用的元素 | —          |
| title   | 自定义标题                | —          |
| content | 自定义内容                | —          |

### Methods

| 方法名 | 说明       | 类型         |
| ------ | ---------- | ------------ |
| hide   | 隐藏弹出框 | `() => void` |
