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

搭配 [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components) 与官方 resolver 包 `@vaebe/unplugin-vue-components-ccui`，模板里直接写 `<c-button>` 即可，组件代码与样式由插件按需注入，未使用的组件会被 tree-shake。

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
  <c-form :model="form">
    <c-form-item label="用户名">
      <c-input v-model="form.username" />
    </c-form-item>
    <c-form-item>
      <c-button type="primary" @click="submit">提交</c-button>
    </c-form-item>
  </c-form>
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

组件名沿用 2.x 约定。全量注册和自动导入使用 `<c-affix>`（注册名 `CAffix`）。主入口和子路径的具名导入均使用 `Affix`。布局、排版和分栏的子组件保留原注册名，例如 `CLayoutHeader`、`CTypographyText` 和 `CSplitterPanel`。

```ts
import { Button, Message } from '@vaebe/ccui'
import { Card } from '@vaebe/ccui/card'
import '@vaebe/ccui/button/style.css'
import '@vaebe/ccui/card/style.css'
import '@vaebe/ccui/message/style.css'

app.use(Button)
app.use(Card)
Message.success('保存成功')
```

### 调整主题、局部样式与图标

1. 将旧的 `theme.token.colorPrimary` 迁移到 `theme.token.primary`，自定义 CSS 使用 `var(--ccui-primary)` 和 `var(--ccui-on-primary)`。通过 `mode` 选择 light、dark 或 system，通过 `palette` 选择 graphite 或 clay。嵌套的 ConfigProvider 只需指定要覆盖的值。
2. 用组件文档列出的 `ui` 区域名设置 class，替换依赖内部 DOM 结构的选择器。需要自行编写外观时传入 `unstyled`。
3. 直接使用图标的项目显式安装同版 `@vaebe/ccui-icons`，从图标子路径按名引入。以下示例把搜索图标放在按钮的 icon 插槽里。

```vue
<script setup lang="ts">
import { Button, ConfigProvider } from '@vaebe/ccui'
import { Search } from '@vaebe/ccui-icons/icons/search'
import '@vaebe/ccui/style.css'
</script>

<template>
  <ConfigProvider :theme="{ palette: 'clay', mode: 'light', token: { primary: '#185538' } }">
    <Button type="primary" :ui="{ content: 'search-label' }">
      <template #icon><Search /></template>
      搜索
    </Button>
  </ConfigProvider>
</template>
```
