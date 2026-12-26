# Calendar 日历

按月展示日期，适合查看日程、任务和排班。

## 基本使用

`v-model` 默认绑定 `YYYY-MM-DD` 字符串，点击单元格切换选中日。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const date = ref(new Date().toISOString().slice(0, 10))
</script>

<template>
  <c-calendar v-model="date" />
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">已选：{{ date }}</p>
</template>
```

:::

## 监听变化

`change` 事件返回新选中的日期，类型随 `valueFormat`（默认 `'string'`）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const date = ref(new Date().toISOString().slice(0, 10))
const log = ref('（无）')

function onChange(val) {
  log.value = String(val)
}
</script>

<template>
  <c-calendar v-model="date" @change="onChange" />
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">最近 change：{{ log }}</p>
</template>
```

:::

## 只读模式

设置 `read-only` 后，默认表头只显示年月。用户可以查看排期，无法切换月份或选中其他日期。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const date = ref(new Date().toISOString().slice(0, 10))
</script>

<template>
  <c-calendar v-model="date" read-only />
</template>
```

:::

## 自定义头部

`#header` 插槽接收作用域对象 `{ value, currentMonth, setDate, changeMonth }`，slot 内可直接调用月份切换 API，无需从外部维护状态。

| 字段         | 类型                                              | 说明                         |
| ------------ | ------------------------------------------------- | ---------------------------- |
| value        | `string`                                          | 当前选中日期（`YYYY-MM-DD`） |
| currentMonth | `string`                                          | 当前展示月份（`YYYY-MM`）    |
| setDate      | `(date: string) => void`                          | 跳转到任意 `YYYY-MM-DD`      |
| changeMonth  | `(direction: 'lastMonth' \| 'nextMonth') => void` | 上下月切换                   |

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const date = ref(new Date().toISOString().slice(0, 10))
</script>

<template>
  <c-calendar v-model="date">
    <template #header="{ value, currentMonth, setDate, changeMonth }">
      <div
        style="padding: 8px 12px; display: flex; align-items: center; gap: 8px; border-bottom: 1px solid var(--ccui-color-border-secondary)"
      >
        <c-button size="sm" @click="changeMonth('lastMonth')"
          ><template #icon><c-icon name="ChevronLeft" /></template>上月</c-button
        >
        <c-button size="sm" icon-position="end" @click="changeMonth('nextMonth')"
          >下月<template #icon><c-icon name="ChevronRight" /></template
        ></c-button>
        <c-button size="sm" type="primary" @click="setDate(new Date().toISOString().slice(0, 10))">今天</c-button>
        <span style="margin-inline-start: auto; color: var(--ccui-color-text-secondary)"
          >当前月：{{ currentMonth }}</span
        >
        <span style="color: var(--ccui-color-text-secondary)">选中：{{ value }}</span>
      </div>
    </template>
  </c-calendar>
</template>
```

:::

## 自定义日期单元格

`#dateCell` 插槽接收 `{ isSelected, date, day }`，可在每一天上叠加业务标记。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const date = ref(new Date().toISOString().slice(0, 10))

const events = {
  5: '订货',
  12: '复盘',
  18: '上线',
  25: '排班',
}
</script>

<template>
  <c-calendar v-model="date">
    <template #dateCell="{ day }">
      <div :style="{ position: 'relative', height: '100%' }">
        <span>{{ day }}</span>
        <span
          v-if="events[day]"
          :style="{
            position: 'absolute',
            inset: 'auto 0 0 0',
            fontSize: '11px',
            color: 'var(--ccui-primary)',
          }"
        >
          • {{ events[day] }}
        </span>
      </div>
    </template>
  </c-calendar>
</template>
```

:::

## 选中信息回显

把 `dateCell` 的 `isSelected` 拿来显示"已选 / 未选"提示。

:::demo

```vue
<script setup lang="ts">
import { Check } from '@vaebe/ccui-icons/icons/check'
import { ref } from 'vue'

const date = ref('2026-03-15')
</script>

<template>
  <c-calendar v-model="date">
    <template #dateCell="{ isSelected, day }">
      <Check v-if="isSelected" />
      <template v-else>{{ day }}</template>
    </template>
  </c-calendar>
</template>
```

:::

## 日期字符串

字符串协议，便于 JSON 序列化和路由参数透传。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const date = ref('2026-03-15')
</script>

<template>
  <c-calendar v-model="date" />
  <p>当前值（string）：{{ date }}</p>
</template>
```

:::

## 日期对象

输出原生 `Date`，便于与既有日期 API 互操作。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const date = ref(new Date(2026, 2, 15))
</script>

<template>
  <c-calendar v-model="date" value-format="date" />
  <p>ISO：{{ date.toISOString() }}</p>
</template>
```

:::

## 毫秒时间戳

毫秒级 timestamp，便于直接落库。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const ts = ref(Date.now())
</script>

<template>
  <c-calendar v-model="ts" value-format="number" />
  <p>timestamp：{{ ts }}</p>
  <p>反解：{{ new Date(ts).toLocaleDateString() }}</p>
</template>
```

:::

## 自定义日期格式

`format` 同时控制输入解析与字符串输出。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const date = ref('2026/03/15')
</script>

<template>
  <c-calendar v-model="date" format="YYYY/MM/DD" />
  <p>当前值：{{ date }}</p>
</template>
```

:::

## 传入 Dayjs 实例

直接传 `dayjs()` 实例做初始化，组件内部统一转 dayjs 处理。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import dayjs from 'dayjs'

const date = ref(dayjs().add(7, 'day').format('YYYY-MM-DD'))
</script>

<template>
  <c-calendar v-model="date" />
  <p>七天后：{{ date }}</p>
</template>
```

:::

## 空值初始化

`null` 时回退到当天高亮。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const date = ref(null)
</script>

<template>
  <c-calendar v-model="date" />
  <p>当前值：{{ date ?? '（未选择）' }}</p>
</template>
```

:::

## 周末高亮

用 `dateCell` slot + dayjs 算出 `dayOfWeek`，给周六周日加视觉权重。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import dayjs from 'dayjs'

const date = ref('2026-03-15')
function isWeekend(d) {
  const w = dayjs(d).day()
  return w === 0 || w === 6
}
</script>

<template>
  <c-calendar v-model="date">
    <template #dateCell="{ date: d, day }">
      <span :style="{ color: isWeekend(d) ? 'var(--c-color-error)' : 'inherit', fontWeight: isWeekend(d) ? 600 : 400 }">
        {{ day }}
      </span>
    </template>
  </c-calendar>
</template>
```

:::

## API

### Props

| 属性名       | 说明                                                                           | 类型                                        | 默认值         |
| ------------ | ------------------------------------------------------------------------------ | ------------------------------------------- | -------------- |
| modelValue   | 选中日期（v-model）；`null` 回退到今天                                         | `string \| number \| Date \| Dayjs \| null` | —              |
| format       | 字符串输入解析模板 + `valueFormat='string'` 时的输出模板（dayjs format token） | `string`                                    | `'YYYY-MM-DD'` |
| valueFormat  | v-model 输出协议：字符串 / 原生 `Date` / 毫秒级 timestamp                      | `'string' \| 'date' \| 'number'`            | `'string'`     |
| readOnly     | 只读模式                                                                       | `boolean`                                   | `false`        |
| disabledDate | 返回 `true` 时该日期不可选择                                                   | `(current: Dayjs) => boolean`               | —              |
| classNames   | 为指定区域添加类名                                                             | `{ root?, header?, body?, cell? }`          | —              |
| styles       | 设置指定区域的内联样式                                                         | `{ root?, header?, body?, cell? }`          | —              |
| ui           | 为指定区域添加类名，可用区域为 `root`、`header`、`body`、`cell`                | `Partial<Record<区域名, string>>`           | —              |
| unstyled     | 是否移除默认外观                                                               | `boolean`                                   | `false`        |

### Events

| 事件名 | 说明                               | 回调参数                                    |
| ------ | ---------------------------------- | ------------------------------------------- |
| change | 选中日期变化；类型随 `valueFormat` | `(value: string \| Date \| number \| null)` |

### Slots

| 插槽名   | 说明             | 作用域参数                                      |
| -------- | ---------------- | ----------------------------------------------- |
| header   | 自定义日历头部   | `{ value, currentMonth, setDate, changeMonth }` |
| dateCell | 自定义日期单元格 | `{ isSelected, date, day }`                     |
