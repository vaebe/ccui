# 基础包与 AI 组合消费示例

从仓库根目录运行。独立 verify 优先使用缓存，缺少第三方依赖时会联网下载。发布预演使用离线模式。首次使用 Playwright 时先执行 `pnpm e2e:install`。

```sh
vp install --frozen-lockfile
pnpm build:lib
pnpm --filter @vaebe/unplugin-vue-components-ccui build
pnpm --filter consumer-fixture verify
```

`verify` 将图标、基础包、AI 包和解析器各打包一次。两个独立的临时项目使用同一批归档，均禁用安装脚本，使用 hoisted 布局和独立 Vite 8.0.10。基础项目安装图标、基础包和解析器，锁文件中不能出现 AI 包、markdown-it、highlight.js、KaTeX 或 Mermaid。组合项目加装 AI 包。

从仓库根目录查看 `test-results/release/<提交前12位>-*/report.json` 及两个项目的锁文件。报告包含源码版本、未提交路径、包名与版本、归档文件名与 SHA-256、实际安装来源及路径、构建、类型和交互结果。组合项目的 entries 列出 36 个入口的公开名、子路径、示例与浏览器测试位置。构建与运行时核对两个入口的组件名，vue-tsc 检查两份声明的兼容性。完整组件用例另由 `pnpm test:e2e` 运行。

## 迁移已有项目

可用 `git show 8ac3cc06^:examples/consumer/src/App.vue` 对照升级前的同一示例。按[升级说明](../../packages/docs/quick-start.md#从-2x-升级)把主入口和子路径中的 Button、Modal 改为 CcButton、CcModal，模板从 `<c-button>` 改为 `<cc-button>`。保留原有 CSS 路径，升级解析器并重新生成 components.d.ts。迁移后拆成以下独立页面，避免一种导入方式掩盖另一种的缺失。

每个入口都用独立的浏览器页面按需加载。只有 Auto.vue 启用解析器，确保全量注册必须依靠 `app.use(CCUI)`。

| 地址            | 示例源码                                    | 样式来源                         |
| --------------- | ------------------------------------------- | -------------------------------- |
| `?path=full`    | [全量注册](src/install.ts)                  | `@vaebe/ccui/style.css`          |
| `?path=named`   | [按名导入 CcButton、CcModal](src/Named.vue) | `@vaebe/ccui/style.css`          |
| `?path=subpath` | [组件子路径](src/Subpath.vue)               | button 和 modal 各自的 style.css |
| `?path=auto`    | [模板自动导入](src/Auto.vue)                | Vue3CCUIResolver 注入            |

基础项目的四个页面都检查按钮高度、点击打开弹窗、按 Escape 关闭。组合项目使用 [Auto.vue](combined/Auto.vue) 自动导入 CcButton 和 CcSender。点击 Switch 切换外层主题与语言，内层保留 clay 配色。检查弹窗取消按钮与发送框的英文文案、按钮颜色和发送结果。

本地查看可用 `pnpm --filter consumer-fixture dev`。该命令与发布流程中的 `pnpm --filter consumer-fixture build` 共用 vite.workspace.ts，直接读取构建目录。独立验证只复制不含别名的 vite.config.ts。
