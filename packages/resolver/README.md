# @vaebe/unplugin-vue-components-ccui

`@vaebe/ccui` 组件按需自动导入解析器，搭配 [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components) 使用。

无需手写 `import`、无需在入口处全量引入样式 —— 直接在模板里写 `<cc-button>` / `<cc-form>` 等即可，组件代码与对应样式会被插件自动注入。

## 安装

```bash
# pnpm
pnpm add -D @vaebe/unplugin-vue-components-ccui unplugin-vue-components
pnpm add @vaebe/ccui

# npm
npm i -D @vaebe/unplugin-vue-components-ccui unplugin-vue-components
npm i @vaebe/ccui
```

## 使用

### Vite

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

### Webpack / Rspack / Rollup / esbuild

参考 [`unplugin-vue-components` 文档](https://github.com/unplugin/unplugin-vue-components#installation)，把
`Vue3CCUIResolver()` 注册到对应构建工具的 `Components` 插件 `resolvers` 数组里即可，配置方式与 Vite 完全一致。

### 模板里直接用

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

构建后产物中只会包含被实际使用的组件以及对应样式，未使用的组件会被打包工具 tree-shake 掉。

## Options

```ts
Vue3CCUIResolver({
  importStyle: 'css', // 'css' | 'scss' | false   默认 'css'
  prefix: 'C', //                         默认 'C'
  exclude: [/^CcIcon/], // string | RegExp | (string | RegExp)[]
})
```

### `importStyle`

| 值              | 行为                                                          | 适用场景                                                |
| --------------- | ------------------------------------------------------------- | ------------------------------------------------------- |
| `'css'`（默认） | 注入一次 `@vaebe/ccui/style.css`（被 unplugin 自动去重）      | 大多数项目，无需 Sass 构建链                            |
| `'scss'`        | 每个组件按需注入 `@vaebe/ccui/ui/<dir>/src/<dir>.scss` 源文件 | 需要在自己工程里覆盖主题变量、且构建链已支持 Sass       |
| `false`         | 不注入任何样式                                                | 你在入口手动 `import '@vaebe/ccui/style.css'`，自己掌控 |

> 当前主包产出一个整体 CSS bundle（`@vaebe/ccui/style.css`）以及与组件一一对应的单组件 CSS（`@vaebe/ccui/<comp>/style.css`）。
> `'css'` 模式默认走整体 bundle：任一组件被使用时整包样式会被一次性引入，JavaScript 部分仍按需 tree-shake。
> 若希望按组件粒度引入 CSS，可把 `importStyle` 切到 `'scss'`，或在自己的入口手动 `import '@vaebe/ccui/<comp>/style.css'`。

### `prefix`

仅筛选完整注册名。过渡期默认值 `'C'` 同时允许 `CcButton` 和 `CButton`，设置为 `'Cc'` 可只接受新名称。

### `exclude`

跳过特定组件的解析，避免与其它组件库重名时被误识别。可传字符串、正则或它们组成的数组。

```ts
Vue3CCUIResolver({
  // 让 <cc-icon> 不走本 resolver（例如让位给 unplugin-icons）
  exclude: ['CcIcon'],
})
```

### `importFrom` / `cssBundlePath`

monorepo 内做了 re-export、或者你自定义了 CSS bundle 文件名时使用。一般不需要改。

## 与 Volar / `<script setup>` 配合

`unplugin-vue-components` 默认会生成 `components.d.ts`，把按需解析的组件类型暴露给 Volar / `vue-tsc`，这样模板里的 `<cc-button>` 同样能享受类型推导和跳转。

如果你在新项目里第一次接入，记得让 `components.d.ts` 跟随 git 提交（或加进 `.gitignore` 也行，看团队偏好）。

## 支持的组件列表

通过包导出的 `componentNames` 获取模板名称列表，兼容别名不重复计数。`componentMap` 可以按完整注册名查询所属包、公开导出和样式目录。例子包括基础包的 `CcButton`、`CcHeader`、`CcPanel`。预留的 `CcSender` 指向 `@vaebe/ccui-ai`，需配套安装提供该组件的 AI 包。

命令式入口使用 `import { CcMessage, CcNotification } from '@vaebe/ccui'`。仅全局注册的 `CcCheckBoxGroup` 随 CheckBox 插件安装。

## License

[MIT](./LICENSE)
