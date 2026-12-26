# 主题与明暗模式

应用入口引入一次 `@vaebe/ccui/style.css`。使用按需样式时，加载各组件对应的 CSS 即可。内置石墨和陶土两套配色，默认使用石墨亮色。

## 全局与局部切换

在应用根部用 `cc-config-provider` 包住页面。下例的外层使用石墨暗色。内层可以独立切换陶土亮色、暗色或跟随系统。系统设置改变时，跟随系统的区域会自动更新。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const mode = ref<'light' | 'dark' | 'system'>('system')
</script>

<template>
  <cc-config-provider :theme="{ mode: 'dark' }">
    <div style="padding: 16px; background: var(--ccui-bg); color: var(--ccui-text)">
      <cc-button type="primary">石墨暗色</cc-button>
      <cc-config-provider :theme="{ palette: 'clay', mode }">
        <div style="margin-top: 12px; padding: 16px; background: var(--ccui-bg); color: var(--ccui-text)">
          <cc-select
            v-model="mode"
            aria-label="陶土明暗模式"
            style="width: 136px; margin-inline-end: 8px"
            :options="[
              { value: 'light', label: '亮色' },
              { value: 'dark', label: '暗色' },
              { value: 'system', label: '跟随系统' },
            ]"
          />
          <cc-button type="primary">陶土</cc-button>
        </div>
      </cc-config-provider>
    </div>
  </cc-config-provider>
</template>
```

:::

## 常用变量

| 变量                | 石墨亮  | 石墨暗  | 陶土亮  | 陶土暗  |
| ------------------- | ------- | ------- | ------- | ------- |
| `--ccui-primary`    | #212225 | #e7e8ea | #954628 | #e6a17c |
| `--ccui-on-primary` | #ffffff | #19191c | #ffffff | #291b15 |
| `--ccui-text`       | #202124 | #eceef0 | #312b27 | #f1ede6 |
| `--ccui-bg`         | #fcfcfc | #18191b | #fcfaf6 | #201e1c |
| `--ccui-input`      | #ffffff | #212225 | #fffefa | #292623 |

通过 `theme.token` 调整主色时也可指定 `onPrimary`，保证按钮文字清晰。兼容旧的 `colorPrimary`、`algorithm: 'dark'`、`algorithm: 'compact'` 和根元素的 `.dark` 类。推荐在 [CcConfigProvider](../config-provider/) 中设置模式，让传送到页面主体的自定义浮层也能读取生效的配置。

### 自定义 token 覆盖品牌色

最常见的需求是换一套品牌主色。把 camelCase 的 token 传给 `theme.token`，作用域内组件就会跟着走新主色。下面的示例可以在几个预设主色之间实时切换：

:::demo

```vue
<template>
  <cc-config-provider :theme="{ token: { primary: color, radiusControl: radius + 'px' } }">
    <cc-space>
      <cc-button type="primary">主按钮</cc-button>
      <cc-button type="primary" danger>危险按钮</cc-button>
      <cc-switch :default-checked="true" />
    </cc-space>
  </cc-config-provider>

  <div style="margin-top: 16px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap">
    <cc-button
      v-for="c in colors"
      :key="c"
      :style="{ background: c, color: 'var(--ccui-color-text-light-solid)', border: 'none' }"
      @click="color = c"
    >
      {{ c }}
    </cc-button>
    <label style="display: inline-flex; align-items:center; gap:8px">主色<input type="color" v-model="color" /></label>
    <span style="margin-inline-start: 8px">圆角</span>
    <cc-input-number v-model="radius" :min="0" :max="20" style="width: 96px" />
    <cc-button @click="resetTheme">重置主题</cc-button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const colors = ['#1677ff', '#52c41a', '#722ed1', '#fa541c']
const color = ref('#1677ff')
const radius = ref(6)
function resetTheme() {
  color.value = colors[0]
  radius.value = 6
}
</script>
```

:::

`theme.token` 接收的字段使用 camelCase，`primary` / `radiusControl` / `colorError` 等都可以一起传。需要更细的派生色（hover / active / 边框 / 浅底）时，直接覆盖对应的 `--ccui-color-primary-hover` 等 CSS 变量即可。
