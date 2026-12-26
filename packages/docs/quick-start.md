# 快速开始

## 安装

```shell
# NPM
$ npm install @vaebe/ccui --save

# Yarn
$ yarn add @vaebe/ccui

# pnpm
$ pnpm add @vaebe/ccui
```

## 完整引入

```ts
import { createApp } from 'vue'
import ccui from '@vaebe/ccui'
import App from './App.vue'

import './style.css'
import '@vaebe/ccui/style.css'

createApp(App).use(ccui).mount('#app')
```

## 按需引入

搭配 [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components) 与官方 resolver 包 `@vaebe/unplugin-vue-components-ccui`，模板里直接写 `<cc-button>` 即可，组件代码与样式由插件按需注入，未使用的组件会被 tree-shake。

```bash
pnpm add @vaebe/ccui
pnpm add -D @vaebe/unplugin-vue-components-ccui unplugin-vue-components
```

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { Vue3CCUIResolver } from '@vaebe/unplugin-vue-components-ccui'

export default defineConfig({
  plugins: [
    vue(),
    Components({
      resolvers: [Vue3CCUIResolver()],
    }),
  ],
})
```

```vue
<template>
  <cc-form :model="form">
    <cc-form-item label="用户名">
      <cc-input v-model="form.username" />
    </cc-form-item>
    <cc-form-item>
      <cc-button type="primary" @click="submit">提交</cc-button>
    </cc-form-item>
  </cc-form>
</template>
```

Webpack / Rspack / Rollup / esbuild 把 `Vue3CCUIResolver()` 注册到对应构建工具的 `Components` 插件 `resolvers` 数组即可，配置方式一致。完整 Options（`importStyle` / `prefix` / `exclude` / `importFrom` / `cssBundlePath`）见 [resolver 包 README](https://github.com/vaebe/ccui/tree/main/packages/resolver#readme)。

## 浏览器直接引入

```html
<head>
  <!-- 导入样式 -->
  <link rel="stylesheet" href="https://unpkg.com/@vaebe/ccui/style.css" />
  <!-- 导入 Vue 3 -->
  <script src="https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.prod.js"></script>
  <!-- 导入组件库 -->
  <script src="https://unpkg.com/@vaebe/ccui"></script>
</head>

<script>
  const App = {
    data() {
      return {
        message: 'Hello vue3-ccui',
      }
    },
  }
  const app = Vue.createApp(App)
  app.use(VueCcui.default)
  app.mount('#app')
</script>
```

## 从 2.x 升级

全量注册、按名导入和自动导入都使用同一个名称。例如注册名 `CButton` 和按名导出 `Button` 统一改为 `CcButton`，模板里的 `<c-button>` 改为 `<cc-button>`。组件子路径和样式路径保持不变，自动导入项目需同步升级解析器并重新生成类型声明。

| 旧注册名或导出                                                           | 3.0                                                                            |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| CLayoutHeader、CLayoutContent、CLayoutFooter、CLayoutSider               | CcHeader、CcContent、CcFooter、CcSider                                         |
| CTypographyTitle、CTypographyText、CTypographyLink、CTypographyParagraph | CcTitle、CcText、CcLink、CcParagraph                                           |
| CSplitterPanel                                                           | CcPanel                                                                        |
| CCheckBoxGroup                                                           | CcCheckBoxGroup，随 CcCheckBox 全局注册                                        |
| Message、message 和 Notification、notification                           | CcMessage 和 CcNotification，保留插件的 `$message`、`$notification` 和组合函数 |

```ts
import { CcButton, CcMessage } from '@vaebe/ccui'
import { CcCard } from '@vaebe/ccui/card'
import '@vaebe/ccui/button/style.css'
import '@vaebe/ccui/card/style.css'
import '@vaebe/ccui/message/style.css'

app.use(CcButton)
app.use(CcCard)
CcMessage.success('保存成功')
```

### 调整主题、局部样式与图标

1. 将旧的 `theme.token.colorPrimary` 迁移到 `theme.token.primary`，自定义 CSS 使用 `var(--ccui-primary)` 和 `var(--ccui-on-primary)`。通过 `mode` 选择 light、dark 或 system，通过 `palette` 选择 graphite 或 clay。嵌套的 CcConfigProvider 只需指定要覆盖的值。
2. 用组件文档列出的 `ui` 区域名设置 class，替换依赖内部 DOM 结构的选择器。需要自行编写外观时传入 `unstyled`。
3. 直接使用图标的项目显式安装同版 `@vaebe/ccui-icons`，从图标子路径按名引入。以下示例把搜索图标放在按钮的 icon 插槽里。

```vue
<script setup lang="ts">
import { CcButton, CcConfigProvider } from '@vaebe/ccui'
import { Search } from '@vaebe/ccui-icons/icons/search'
import '@vaebe/ccui/style.css'
</script>

<template>
  <cc-config-provider :theme="{ palette: 'clay', mode: 'light', token: { primary: '#185538' } }">
    <cc-button type="primary" :ui="{ content: 'search-label' }">
      <template #icon><Search /></template>
      搜索
    </cc-button>
  </cc-config-provider>
</template>
```
