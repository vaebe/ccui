# Mentions 提及

在多行文本中输入 `@` 等触发字符，从候选列表中选择要提及的对象。

## 基本使用

`v-model` 绑定输入值，`options` 提供候选项。输入 `@` 后浮层打开。

编辑区以纯文本显示提及内容，不能替换为单行输入框。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
const users = ['anna', 'alice', 'bob', 'charlie', 'dora']
</script>

<template>
  <c-mentions
    size="md"
    :ui="{ popup: 'suggestions' }"
    v-model="value"
    :options="users"
    placeholder="输入 @ 提及别人"
    :rows="4"
  />
</template>
```

:::

## 自定义选项格式

提供 `{ value, label, disabled }` 形态可独立控制 value 与显示文本。`label` 用于浮层显示，`value` 是真正插入到 textarea 的字符串。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
const team = [
  { value: 'alice', label: 'Alice (PM)' },
  { value: 'bob', label: 'Bob (Frontend)' },
  { value: 'charlie', label: 'Charlie (Backend)' },
  { value: 'guest', label: 'Guest', disabled: true },
]
</script>

<template>
  <c-mentions v-model="value" :options="team" :rows="3" />
</template>
```

:::

## 多触发字符

`prefix` 传数组支持同时识别多个触发字符。

:::demo

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

const value = ref('')
const allOpts = ['anna', 'todo', 'bug', 'feature']
</script>

<template>
  <c-mentions v-model="value" :options="allOpts" :prefix="['@', '#']" placeholder="@ 提及人 / # 关联标签" :rows="3" />
</template>
```

:::

## 自定义分隔符

`split` 控制选中后追加的字符（默认空格）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <c-mentions v-model="value" :options="['anna', 'bob']" split=", " :rows="2" />
</template>
```

:::

## 自定义过滤

`filter-option` 控制候选项过滤：`true`（默认 includes）/ `false`（不过滤）/ 函数 `(input, option) => boolean`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
const opts = ['Apple', 'apple', 'banana']

function startsWith(input: string, opt: { value: string }) {
  return opt.value.startsWith(input)
}
</script>

<template>
  <c-mentions v-model="value" :options="opts" :filter-option="startsWith" :rows="2" />
</template>
```

:::

## 区分大小写

默认 `caseSensitive=false`（输入 `An` 也能匹配 `anna`）；开启后，必须严格匹配大小写。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const v1 = ref('')
const v2 = ref('')
const opts = ['Anna', 'ALICE', 'bob']
</script>

<template>
  <p style="margin: 0 0 4px; color: var(--ccui-color-text-secondary)">caseSensitive=false（默认，An 也能匹配 Anna）</p>
  <c-mentions v-model="v1" :options="opts" :rows="2" />
  <p style="margin: 12px 0 4px; color: var(--ccui-color-text-secondary)">caseSensitive=true（必须严格大小写）</p>
  <c-mentions v-model="v2" :options="opts" case-sensitive :rows="2" />
</template>
```

:::

## 自适应高度

`autoSize` 让 textarea 跟随内容自动伸缩。可以传 `true`（无限制）或 `{ minRows, maxRows }`（限制范围）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const v1 = ref('')
const v2 = ref('')
</script>

<template>
  <p style="margin: 0 0 4px; color: var(--ccui-color-text-secondary)">autoSize=true（无限制）</p>
  <c-mentions v-model="v1" :options="['anna', 'bob']" auto-size placeholder="多输几行回车试试" />
  <p style="margin: 12px 0 4px; color: var(--ccui-color-text-secondary)">
    autoSize=&#123; minRows: 2, maxRows: 6 &#125;
  </p>
  <c-mentions
    v-model="v2"
    :options="['anna', 'bob']"
    :auto-size="{ minRows: 2, maxRows: 6 }"
    placeholder="最少 2 行，最多 6 行"
  />
</template>
```

:::

## 弹出位置

`placement="top"` 把候选浮层放到 textarea 上方，适合输入区位于页面底部（如评论框）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <div style="height: 80px"></div>
  <c-mentions
    v-model="value"
    :options="['anna', 'bob', 'charlie']"
    placement="top"
    :rows="3"
    placeholder="评论框：浮层向上弹出"
  />
</template>
```

:::

## 空数据提示

候选过滤后无匹配项时显示 `notFoundContent`；不传则取 ConfigProvider locale（默认中文「暂无数据」）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <c-mentions
    v-model="value"
    :options="['anna', 'bob']"
    not-found-content="未找到匹配的成员"
    :rows="2"
    placeholder="输入 @ 后乱打几个字符触发空态"
  />
</template>
```

:::

## 自定义选项

`#option` slot 接收 `{ option, index }` scope，常用于做「头像 + 姓名 + 角色」的双行选项。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
const team = [
  { value: 'alice', label: 'Alice', role: 'PM', color: 'var(--ccui-primary)' },
  { value: 'bob', label: 'Bob', role: 'Frontend', color: 'var(--ccui-success)' },
  { value: 'charlie', label: 'Charlie', role: 'Backend', color: 'var(--ccui-warning)' },
  { value: 'dora', label: 'Dora', role: 'Design', color: 'var(--ccui-info)' },
]
</script>

<template>
  <c-mentions v-model="value" :options="team" :rows="3" placeholder="输入 @ 看自定义选项">
    <template #option="{ option }">
      <div style="display: flex; align-items: center; gap: 8px; padding: 2px 0">
        <span
          :style="{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: option.color,
            color: 'var(--ccui-color-text-light-solid)',
            fontSize: '12px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }"
        >
          {{ option.label.charAt(0) }}
        </span>
        <span>
          <strong>{{ option.label }}</strong>
          <span style="margin-left: 6px; color: var(--ccui-color-text-tertiary); font-size: 12px">{{
            option.role
          }}</span>
        </span>
      </div>
    </template>
  </c-mentions>
</template>
```

:::

## 外观变体

录入组件统一 `variant` 形态。四档：`outlined`（默认）/ `filled` / `borderless` / `underlined`。

:::demo

```vue
<template>
  <div style="margin-bottom: 12px">
    <c-segmented v-model="variant" :options="['outlined', 'filled', 'borderless', 'underlined']" />
  </div>
  <c-mentions v-model="value" :variant="variant" :options="opts" placeholder="@ 触发提示" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
const variant = ref('outlined')
const value = ref('')
const opts = ['alice', 'bob', 'charlie']
</script>
```

:::

## 校验状态

`status='error' | 'warning'` 控制边框 / focus 阴影色（视觉边框层在 `__textarea`，与 variant 一致）。Form 联动会自动透传 —— 放进 `<c-form-item>` 内校验失败时自动加 `--status-error` 类。

:::demo

```vue
<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <c-mentions v-model="v1" status="error" :options="opts" placeholder="error" />
    <c-mentions v-model="v2" status="warning" :options="opts" placeholder="warning" />
    <c-mentions v-model="v3" :options="opts" placeholder="normal" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const v1 = ref('')
const v2 = ref('')
const v3 = ref('')
const opts = ['alice', 'bob', 'charlie']
</script>
```

:::

## API

### Props

| 属性名          | 说明                                                              | 类型                                                     | 默认值       |
| --------------- | ----------------------------------------------------------------- | -------------------------------------------------------- | ------------ |
| modelValue      | 当前输入值，支持 `v-model`                                        | `string \| null`                                         | —            |
| defaultValue    | 非受控初始值                                                      | `string`                                                 | `''`         |
| options         | 候选项                                                            | `(string \| { value, label?, disabled? })[]`             | `[]`         |
| prefix          | 触发字符；数组形态可同时识别多个                                  | `string \| string[]`                                     | `'@'`        |
| split           | 选中后追加的分隔符                                                | `string`                                                 | `' '`        |
| placeholder     | 占位文案                                                          | `string`                                                 | —            |
| disabled        | 是否禁用                                                          | `boolean`                                                | `false`      |
| readonly        | 是否只读；只读时不打开候选浮层                                    | `boolean`                                                | `false`      |
| rows            | textarea 行数                                                     | `number`                                                 | `3`          |
| filterOption    | 过滤逻辑                                                          | `boolean \| (input, option) => boolean`                  | `true`       |
| caseSensitive   | 默认过滤是否区分大小写                                            | `boolean`                                                | `false`      |
| notFoundContent | 空数据占位                                                        | `string`                                                 | `暂无数据`   |
| placement       | 浮层方位（基于 textarea）                                         | `'top' \| 'bottom'`                                      | `'bottom'`   |
| popupMaxHeight  | 浮层最大高度（px）                                                | `number`                                                 | `256`        |
| autoSize        | 自适应 textarea 高度；`true` 无限制，对象指定范围                 | `boolean \| { minRows?: number, maxRows?: number }`      | `false`      |
| searchDebounce  | 搜索防抖延迟（毫秒），`0` 不防抖                                  | `number`                                                 | `0`          |
| variant         | 录入组件统一形态                                                  | `'outlined' \| 'filled' \| 'borderless' \| 'underlined'` | `'outlined'` |
| status          | 校验状态，Form 联动会自动透传                                     | `'' \| 'error' \| 'warning'`                             | `''`         |
| classNames      | 语义化 DOM 类名                                                   | `Record<'root' \| 'textarea' \| 'popup', string>`        | —            |
| styles          | 语义化 DOM 样式                                                   | `Record<'root' \| 'textarea' \| 'popup', CSSProperties>` | —            |
| ui              | 为指定区域添加类名，可用区域为 `root`、`input`、`popup`、`option` | `Partial<Record<区域名, string>>`                        | —            |
| unstyled        | 是否移除默认外观                                                  | `boolean`                                                | `false`      |

### Events

| 事件名            | 说明                    | 回调参数                                  |
| ----------------- | ----------------------- | ----------------------------------------- |
| update:modelValue | 输入或选中时            | `(value: string)`                         |
| change            | 同 update:modelValue    | `(value: string)`                         |
| select            | 选中候选项时            | `(option: MentionOption, prefix: string)` |
| search            | 浮层打开 / 搜索词变化时 | `(text: string, prefix: string)`          |
| focus             | textarea 聚焦           | `(e: FocusEvent)`                         |
| blur              | textarea 失焦           | `(e: FocusEvent)`                         |

### Slots

| 插槽名 | 说明           | 作用域参数                                 |
| ------ | -------------- | ------------------------------------------ |
| option | 自定义单项渲染 | `{ option: MentionOption, index: number }` |
