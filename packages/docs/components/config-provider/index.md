# ConfigProvider 全局配置

为子组件统一设置主题、尺寸、文字方向和语言。

## 基本使用

`theme.token` 接收 camelCase 形式的 token（如 `primary`），ConfigProvider 会把它映射为对应 CSS 变量并下传到子组件。

:::demo

```vue
<template>
  <c-config-provider :theme="{ token: { primary: '#196641', onPrimary: '#fff' } }">
    <c-button type="primary">绿色主题主按钮</c-button>
  </c-config-provider>
</template>
```

:::

## 覆盖多个主题变量

`primary` / `radiusControl` / `error` 等都可以一起传。

:::demo

```vue
<template>
  <c-config-provider
    :theme="{
      token: {
        primary: '#6831b8',
        onPrimary: '#fff',
        radiusControl: '16px',
        error: '#b82e39',
      },
    }"
  >
    <c-button type="primary">紫色 + 大圆角</c-button>
    <c-button type="danger" style="margin-inline-start: 8px">危险操作</c-button>
  </c-config-provider>
</template>
```

:::

## 全局组件尺寸

`component-size` 让作用域内的 `c-button` / `c-input` 等组件默认走对应尺寸（仍可被组件自身的 `size` 覆盖）。

:::demo

```vue
<template>
  <c-config-provider component-size="small">
    <c-button>小尺寸默认</c-button>
    <c-button type="primary" style="margin-inline-start: 8px">小尺寸 primary</c-button>
  </c-config-provider>
  <div style="margin-top: 12px">
    <c-config-provider component-size="large">
      <c-button>大尺寸默认</c-button>
      <c-button type="primary" style="margin-inline-start: 8px">大尺寸 primary</c-button>
    </c-config-provider>
  </div>
</template>
```

:::

## 文字方向

`direction="rtl"` 让内部组件在阿拉伯语 / 希伯来语等场景下从右向左排布。

:::demo

```vue
<template>
  <c-config-provider direction="rtl">
    <c-button>زر</c-button>
    <c-button type="primary" style="margin-inline-start: 8px">زر رئيسي</c-button>
  </c-config-provider>
</template>
```

:::

## 嵌套配置

未指定的配置继承外层值，内层只覆盖传入的字段。主题变量按键合并。参见[预设配色与跟随系统示例](../theme/)。

:::demo

```vue
<template>
  <c-config-provider :theme="{ token: { primary: '#275da0', onPrimary: '#fff' } }">
    <c-button type="primary">外层蓝</c-button>
    <c-config-provider :theme="{ token: { primary: '#ac411a', onPrimary: '#fff' } }">
      <c-button type="primary" style="margin-inline-start: 8px">局部橙</c-button>
    </c-config-provider>
    <c-button type="primary" style="margin-inline-start: 8px">外层蓝</c-button>
  </c-config-provider>
</template>
```

:::

## 切换语言

传入 `locale` 把内部组件的默认文案换成对应语言。ccui 内置 `zhCN` / `enUS` / `jaJP` / `koKR` 四个语言包，可从 `@vaebe/ccui` 直接导出；未覆盖的 namespace 会自动回退到 `zhCN`。显式指定的文字优先，缺少的字段回退简体中文。切换语言不会改写插槽和输入内容。根配置同步全局 `dayjs.locale()`。

下面用 Pagination 演示四语言切换：

:::demo

```vue
<template>
  <c-config-provider :locale="locale">
    <c-pagination :current="2" :total="55" :page-size="10" show-total show-quick-jumper />
  </c-config-provider>
  <div style="margin-top: 12px; display: flex; gap: 8px;">
    <c-button
      v-for="opt in locales"
      :key="opt.locale"
      :type="locale.locale === opt.locale ? 'primary' : 'default'"
      @click="locale = opt"
    >
      {{ opt.locale }}
    </c-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { enUS, jaJP, koKR, zhCN } from '@vaebe/ccui'

const locales = [zhCN, enUS, jaJP, koKR]
const locale = ref(zhCN)
</script>
```

:::

DatePicker / TimePicker / RangePicker / Calendar 的 placeholder、周名、面板标题、按钮文案同样会跟着 `locale` 切换：

:::demo

```vue
<template>
  <c-config-provider :locale="enUS">
    <c-date-picker />
    <c-time-picker style="margin-inline-start: 8px" />
  </c-config-provider>
</template>

<script setup lang="ts">
import { enUS } from '@vaebe/ccui'
</script>
```

:::

## 在组件内读取配置

业务组件用组合 API `useConfig` 读当前生效的配置。

```ts
import { useConfig } from '@vaebe/ccui'

const cfg = useConfig()
// cfg.componentSize / cfg.direction / cfg.locale / cfg.theme / cfg.prefixCls
```

## 跨层浮窗

在提供者的子组件内调用 `useConfig()`。将 `scopeAttrs` 绑定到传送后的根节点，使其跟随配色、明暗模式、自定义变量、动效、语言和方向。渲染时读取该属性以跟随变化。

```vue
<script setup lang="ts">
import { useConfig } from '@vaebe/ccui'
const config = useConfig()
</script>

<template>
  <Teleport to="body">
    <aside v-bind="config.scopeAttrs">
      <slot />
    </aside>
  </Teleport>
</template>
```

## API

### Props

| 属性名        | 说明                                                                                                               | 类型                             | 默认值        |
| ------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------- | ------------- |
| prefixCls     | 类名前缀                                                                                                           | `string`                         | `'ccui'`      |
| componentSize | 默认组件尺寸                                                                                                       | `'small' \| 'middle' \| 'large'` | `'middle'`    |
| direction     | 文字方向                                                                                                           | `'ltr' \| 'rtl'`                 | `'ltr'`       |
| locale        | 语言包                                                                                                             | `Locale`                         | —             |
| theme         | `palette` 选 graphite 或 clay，`mode` 选 light、dark 或 system。用 `token` 覆盖变量，`mode` 优先于旧版 `algorithm` | `ThemeConfig`                    | 石墨亮色      |
| motion        | 设为 false 关闭子树动效，系统减少动效时也会停用                                                                    | `boolean`                        | `true`        |
| ui            | 给根节点附加类名，可与 class 同时使用                                                                              | `{ root?: string }`              | —             |
| unstyled      | 移除提供者根节点的组件类，保留主题和用户样式                                                                       | `boolean`                        | `false`       |
| iconPrefixCls | 图标类名前缀                                                                                                       | `string`                         | `'ccui-icon'` |
