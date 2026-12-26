# CcConfigProvider 全局配置

为内部所有 ccui 组件提供统一的全局配置：尺寸、方向、品牌色、语言、类名前缀。

## 何时使用

- 应用根部统一覆盖：默认尺寸、文字方向、品牌色 token。
- 多语言场景下注入语言包。
- 与外部库共存时需要换 `prefixCls` 避免类名冲突。

## 自定义品牌色

`theme.token` 接收 camelCase 形式的 token（如 `colorPrimary`），CcConfigProvider 会把它映射为对应 CSS 变量并下传到子组件。

:::demo

```vue
<template>
  <cc-config-provider :theme="{ token: { colorPrimary: '#52c41a' } }">
    <cc-button type="primary">绿色主题主按钮</cc-button>
  </cc-config-provider>
</template>
```

:::

## 同时调多个 token

`colorPrimary` / `borderRadius` / `colorError` 等都可以一起传。

:::demo

```vue
<template>
  <cc-config-provider
    :theme="{
      token: {
        colorPrimary: '#722ed1',
        borderRadius: '16px',
        colorError: '#ff7875',
      },
    }"
  >
    <cc-button type="primary">紫色 + 大圆角</cc-button>
    <cc-button type="danger" style="margin-inline-start: 8px">浅红 danger</cc-button>
  </cc-config-provider>
</template>
```

:::

## 全局组件尺寸

`component-size` 让作用域内的 `cc-button` / `cc-input` 等组件默认走对应尺寸（仍可被组件自身的 `size` 覆盖）。

:::demo

```vue
<template>
  <cc-config-provider component-size="small">
    <cc-button>小尺寸默认</cc-button>
    <cc-button type="primary" style="margin-inline-start: 8px">小尺寸 primary</cc-button>
  </cc-config-provider>
  <div style="margin-top: 12px">
    <cc-config-provider component-size="large">
      <cc-button>大尺寸默认</cc-button>
      <cc-button type="primary" style="margin-inline-start: 8px">大尺寸 primary</cc-button>
    </cc-config-provider>
  </div>
</template>
```

:::

## 文字方向

`direction="rtl"` 让内部组件在阿拉伯语 / 希伯来语等场景下从右向左排布。

:::demo

```vue
<template>
  <cc-config-provider direction="rtl">
    <cc-button>زر</cc-button>
    <cc-button type="primary" style="margin-inline-start: 8px">زر رئيسي</cc-button>
  </cc-config-provider>
</template>
```

:::

## 多个 CcConfigProvider 嵌套

未指定的配置继承外层值，内层只覆盖传入的字段。主题变量按键合并。参见[预设配色与跟随系统示例](../theme/)。

:::demo

```vue
<template>
  <cc-config-provider :theme="{ token: { colorPrimary: '#1677ff' } }">
    <cc-button type="primary">外层蓝</cc-button>
    <cc-config-provider :theme="{ token: { colorPrimary: '#fa541c' } }">
      <cc-button type="primary" style="margin-inline-start: 8px">局部橙</cc-button>
    </cc-config-provider>
    <cc-button type="primary" style="margin-inline-start: 8px">外层蓝</cc-button>
  </cc-config-provider>
</template>
```

:::

## 切换语言

传入 `locale` 把内部组件的默认文案换成对应语言。ccui 内置 `zhCN` / `enUS` / `jaJP` / `koKR` 四个语言包，可从 `@vaebe/ccui` 直接导出；未覆盖的 namespace 会自动回退到 `zhCN`。显式指定的文字优先，缺少的字段回退简体中文。切换语言不会改写插槽和输入内容。根配置同步全局 `dayjs.locale()`。

下面用 CcPagination 演示四语言切换：

:::demo

```vue
<template>
  <cc-config-provider :locale="locale">
    <cc-pagination :current="2" :total="55" :page-size="10" show-total show-quick-jumper />
  </cc-config-provider>
  <div style="margin-top: 12px; display: flex; gap: 8px;">
    <cc-button
      v-for="opt in locales"
      :key="opt.locale"
      :type="locale.locale === opt.locale ? 'primary' : 'default'"
      @click="locale = opt"
    >
      {{ opt.locale }}
    </cc-button>
  </div>
</template>

<script setup>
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
  <cc-config-provider :locale="enUS">
    <cc-date-picker />
    <cc-time-picker style="margin-inline-start: 8px" />
  </cc-config-provider>
</template>

<script setup>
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

## API

### Props

| 参数          | 类型                             | 默认值        | 说明                                                                                                               |
| ------------- | -------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------ |
| prefixCls     | string                           | `'ccui'`      | 类名前缀                                                                                                           |
| componentSize | `'small' \| 'middle' \| 'large'` | `'middle'`    | 默认组件尺寸                                                                                                       |
| direction     | `'ltr' \| 'rtl'`                 | `'ltr'`       | 文字方向                                                                                                           |
| locale        | `Locale`                         | —             | 语言包                                                                                                             |
| theme         | `ThemeConfig`                    | 石墨亮色      | `palette` 选 graphite 或 clay，`mode` 选 light、dark 或 system。用 `token` 覆盖变量，`mode` 优先于旧版 `algorithm` |
| motion        | boolean                          | true          | 设为 false 关闭子树动效，系统减少动效时也会停用                                                                    |
| ui            | `{ root?: string }`              | —             | 给根节点附加类名，可与 class 同时使用                                                                              |
| unstyled      | boolean                          | false         | 移除提供者根节点的组件类，保留主题和用户样式                                                                       |
| iconPrefixCls | string                           | `'ccui-icon'` | 图标类名前缀                                                                                                       |

### 跨层浮窗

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
