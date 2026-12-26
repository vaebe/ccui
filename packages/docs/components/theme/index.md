# 主题与明暗模式

应用入口引入一次 `@vaebe/ccui/style.css`。使用按需样式时，加载各组件对应的 CSS 即可。内置石墨和陶土两套配色，默认使用石墨亮色。

## 全局与局部切换

外层 `c-config-provider` 设置全局主题，内层只影响它包住的区域。试着把陶土切到「跟随全局」，再切换石墨的明暗模式。两处会同步变亮或变暗，各自的主色保持独立。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const globalMode = ref<'light' | 'dark' | 'system'>('dark')
const localMode = ref<'light' | 'dark' | 'inherit'>('light')
const modes = [
  { label: '亮色', value: 'light' },
  { label: '暗色', value: 'dark' },
]
const tokens = { primary: '主色', text: '文字', surface: '表面', border: '边框' }
</script>

<template>
  <c-config-provider :theme="{ palette: 'graphite', mode: globalMode }">
    <div class="theme-comparison">
      <section class="theme-sample">
        <strong>石墨 <small>全局</small></strong>
        <c-segmented
          v-model="globalMode"
          block
          aria-label="石墨明暗模式"
          :options="[...modes, { label: '跟随系统', value: 'system' }]"
        />
        <div class="swatches">
          <span v-for="(label, key) in tokens" :key="key">
            <i :style="{ background: 'var(--ccui-' + key + ')' }" />{{ label }}
          </span>
        </div>
      </section>
      <c-config-provider :theme="{ palette: 'clay', mode: localMode === 'inherit' ? undefined : localMode }">
        <section class="theme-sample">
          <strong>陶土 <small>局部</small></strong>
          <c-segmented
            v-model="localMode"
            block
            aria-label="陶土明暗模式"
            :options="[...modes, { label: '跟随全局', value: 'inherit' }]"
          />
          <div class="swatches">
            <span v-for="(label, key) in tokens" :key="key">
              <i :style="{ background: 'var(--ccui-' + key + ')' }" />{{ label }}
            </span>
          </div>
        </section>
      </c-config-provider>
    </div>
  </c-config-provider>
</template>

<style scoped>
.theme-comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 12px;
}
.theme-sample {
  display: grid;
  gap: 16px;
  padding: 16px;
  background: var(--ccui-bg);
  color: var(--ccui-text);
  border: 1px solid var(--ccui-border);
  border-radius: var(--ccui-radius-overlay);
}
.theme-sample small {
  margin-inline-start: 6px;
  font-weight: 400;
  color: var(--ccui-text-secondary);
}
.swatches {
  display: flex;
  gap: 8px;
  font-size: 12px;
  color: var(--ccui-text-secondary);
}
.swatches span {
  flex: 1;
}
.swatches i {
  display: block;
  height: 24px;
  margin-bottom: 4px;
  border-radius: var(--ccui-radius-small);
}
</style>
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

通过 `theme.token` 调整主色时也可指定 `onPrimary`，保证按钮文字清晰。兼容旧的 `colorPrimary`、`algorithm: 'dark'`、`algorithm: 'compact'` 和根元素的 `.dark` 类。推荐在 [CConfigProvider](../config-provider/) 中设置模式，让传送到页面主体的自定义浮层也能读取生效的配置。

### 自定义 token 覆盖品牌色

最常见的需求是换一套品牌主色。把 camelCase 的 token 传给 `theme.token`，作用域内组件就会跟着走新主色。下面的示例可以在几个预设主色之间实时切换：

:::demo

```vue
<template>
  <c-config-provider :theme="{ token: { primary: color, radiusControl: radius + 'px' } }">
    <c-space>
      <c-button type="primary">主按钮</c-button>
      <c-button type="primary" danger>危险按钮</c-button>
      <c-switch :default-checked="true" />
    </c-space>
  </c-config-provider>

  <div style="margin-top: 16px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap">
    <c-button v-for="c in colors" :key="c" type="primary" :color="c" :aria-pressed="color === c" @click="color = c">
      {{ c }}
    </c-button>
    <label style="display: inline-flex; align-items:center; gap:8px">主色<input type="color" v-model="color" /></label>
    <span style="margin-inline-start: 8px">圆角</span>
    <c-input-number v-model="radius" :min="0" :max="20" style="width: 96px" />
    <c-button @click="resetTheme">重置主题</c-button>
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
