# 基础包消费示例

从仓库根目录运行。首次使用 Playwright 时先执行 `pnpm e2e:install`。

```sh
vp install --frozen-lockfile
pnpm --filter ccui-cli build:lib
pnpm --filter @vaebe/unplugin-vue-components-ccui build
pnpm --filter consumer-fixture verify
```

`verify` 把基础包、图标包和解析器打成三个本地归档，在系统临时目录安装。其他公开依赖优先读取缓存，缺失时需要联网。脚本检查包的真实路径，确认依赖树不含 AI 包，再用独立 Vite 生产构建，核对自动导入的类型声明并运行 `vue-tsc --noEmit`。临时目录会自动清理。

每个入口都用独立的浏览器页面按需加载。只有 Auto.vue 启用解析器，确保全量注册必须依靠 `app.use(CCUI)`。

| 地址            | 示例源码                                    | 样式来源                         |
| --------------- | ------------------------------------------- | -------------------------------- |
| `?path=full`    | [全量注册](src/install.ts)                  | `@vaebe/ccui/style.css`          |
| `?path=named`   | [按名导入 CcButton、CcModal](src/Named.vue) | `@vaebe/ccui/style.css`          |
| `?path=subpath` | [组件子路径](src/Subpath.vue)               | button 和 modal 各自的 style.css |
| `?path=auto`    | [模板自动导入](src/Auto.vue)                | Vue3CCUIResolver 注入            |

本次验证使用 Vue 3.5.33、Vite 8.0.10 和 vue-tsc 3.4.4。生产构建和类型检查通过，Chromium 四个入口都测得按钮高度为 36px，点击打开弹窗，按 Escape 关闭。

本地查看可用 `pnpm --filter consumer-fixture dev`。该命令与发布流程中的 `pnpm --filter consumer-fixture build` 共用 vite.workspace.ts，直接读取构建目录。独立验证只复制不含别名的 vite.config.ts。
