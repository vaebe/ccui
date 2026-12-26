# 1.1 · 旧版基线（#25）

冻结 `15b35f4a6b413e0c03606590c6b3635ee73e46ae`（@vaebe/ccui 2.2.0）。pnpm-lock.yaml 的 SHA-256 为 `4be541fd211ba0af8fba0a964c0e83ee5503ec6efb2de829e8e9af5ddb3540fa`。Apple M1 Pro、macOS 15.7.7 arm64、Node 26.15.1、pnpm 11.11.0、vp 1.9.0、vite-plus 0.1.20、Vite 8.0.10、Vue 3.5.33、Playwright 1.61.1、Chromium headless shell 149.0.7827.55。

## 预先约定的口径与预算

- 生产构建一次，取全量与 Button、Select 按需目录各自的 ESM 和 CSS，按文件读取字节和 gzip（level 9），按入口合计。外置 vue、vue-router、@vueuse/core、@floating-ui/dom。7.2 各入口两项合计均不得超过本次的 110%。单独列出 AI 增量。
- 1280×720、DPR 1，单页一个 ConfigProvider 内 100 个默认 Button，关闭过渡和动画。交替切换暗、亮，预热 10 次，记录 50 次。从更新 Vue 状态到双 requestAnimationFrame 后读取按钮实际背景变化，近似包含一次绘制机会。升序中间两数均值为中位数，第 48 项为 P95。7.2 两者各不得超过旧值的 120% 加 1 帧（16.67 ms），预留帧对齐误差。预算为本次选定，超出需排查。

## 2026-12-26 实测

| 生产产物   | 原始字节 | gzip 字节 |
| ---------- | -------: | --------: |
| 基础包全量 |   903243 |    197772 |
| Button     |    52380 |     14288 |
| Select     |    68653 |     20467 |

[原始数据](performance.json)包含各目录直属 ESM、共享与异步语言分块、style.css，排除 UMD、声明文件和另行注入的 darkTheme.css。按需体积是独立子路径发布文件之和，未测消费端摇树或网络传输。主题耗时中位数 16.70 ms，P95 17.00 ms。[亮色](light.png)与[暗色](dark.png)仅供对照。此次建立参照值，不判定升级回归。长对话和 AI 扩展留到 5.3。

- [103 个入口](entries.tsv)取自旧清单并用构建后的插件核对实际注册。source 以源码位置去重，min 为最低数，registered 与 passed 为浏览器登记数与通过数。逐行对照[矩阵](../ccui-3-matrix.md)旧数和门槛一致。默认 2 条，34 项单设，全库最低 280 条。
- [逐条行为、位置及结果](scenarios.tsv)按 `packages/e2e/tests/` 下的文件定位。425 个带标签源码场景中，overlays.spec.ts 的 Message 与 Notification 快捷方式分别展开成 5、4 条，因此共 432 条。一个场景可能有多个标签。Chromium 4 workers、无重试，432 通过，无跳过、失败或不稳定项。
- `vp check`、`vp run check:e2e-coverage`、`vp run test` 通过，组件 2482、解析器 26、发布脚本 5 条均通过。直接在根目录 `vp test run --maxWorkers=4` 则 95 个文件失败、7 个通过，488 条失败、82 条通过。根配置缺少组件包的 Vue 插件和 jsdom，且混入 Playwright 与 node:test，不能替代各包测试。
- `vp run build:lib` 已完成 build:components 和 82/82 份组件类型，随后 CLI 无 changelog 命令而退出，未执行 prepare-release。上述数据取自已完成的组件构建，不作为发布验收。

## 旧调用

全量 `app.use(ccui)` 注册 101 个组件与两个全局属性，配合 `@vaebe/ccui/style.css`。注意 `Panel` 对应 `CSplitterPanel`，布局和排版子组件带 `CLayout`、`CTypography` 前缀。旧[消费示例](../../../examples/consumer/src/App.vue)包含从 `@vaebe/ccui` 导入 Button、从 `@vaebe/ccui/button` 导入 Button 并引入同目录 style.css、通过 Vue3CCUIResolver 解析 `<c-button>`。本次未单独安装发布包。

| 命令式入口                                  | 旧调用与需保留行为                                                                                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Message / message / $message                | `message.info('Saved', 0).close()`。支持 open、info、success、warning、error、loading、config、destroy                                             |
| Notification / notification / $notification | `notification.info({ title: 'Saved' }).close()`。方法同 message，除 loading                                                                        |
| Modal                                       | `Modal.confirm({ title: 'Save?' })` 返回 update、destroy，另有 info、success、error、warning、destroyAll。异步确认等待完成，拒绝时保留弹窗         |
| useMessage / useNotification / useModal     | 返回对应的 message、notification、modal 和 holder。挂载 `<component :is="holder" />` 继承调用处上下文。静态调用使用独立应用                        |
| Icon                                        | registerIcon、resolveIcon、unregisterIcon、clearIconRegistry 维护本地注册。另有 addAPIProvider、addCollection、addIcon、loadIcon、loadIcons 转导出 |

命令式别名沿用对应入口，未另加登记数。调用可查 [OverlayFixtures](../../../packages/e2e/src/fixtures/OverlayFixtures.vue)、[Modal 测试](../../../packages/ccui/ui/modal/test/) 和 [Icon 入口](../../../packages/ccui/ui/icon/index.ts)。方法清单来自源码，逐条浏览器覆盖以场景表为准。

## 复跑

使用本报告所在提交的三份 `packages/e2e/scripts/baseline*` 脚本，复制到上述冻结源码的同一目录。使用相同环境、已安装的 Playwright Chromium，在仓库根目录执行。7.2 保持输入，按新 API 调整页面导入与主题参数，另存结果。场景提取脚本只用于旧版的单项目、无重试报告。

```sh
vp install --offline --frozen-lockfile
vp run check:e2e-coverage
vp run test
out=$(mktemp -d)
(cd packages/e2e && pnpm exec playwright test --workers=4 --reporter=json > "$out/report.json")
pnpm --filter ccui-cli run build:components
node packages/e2e/scripts/baseline-scenarios.mjs "$out/report.json" "$out"
node packages/e2e/scripts/baseline.mjs "$out"
```
