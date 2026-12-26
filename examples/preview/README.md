# CCUI 交互预览

用支持原生 Popover 和 Dialog 的浏览器直接打开 [index.html](./index.html)。页面使用 [3.0 设计参数](../tokens/README.md)，无需启动服务或构建组件库。

输入对话名称，在「常用设置」选择「资料研究」会同时选中「详细」和「标注来源」。也可以手动调整。切换页面配色和模式后，按「保存设置」核对内容，用 Esc 取消或确认保存。保存结果仅保留在当前页面，刷新即清空。

在仓库根目录运行 `node packages/e2e/scripts/check-preview.mjs`，用已安装的 Playwright Chromium 验证四种主题、表单状态、菜单与弹窗。

## 局部主题与动效

在「局部主题」选择与页面相反的亮暗模式，打开弹窗、菜单或气泡，点击浮层内的「切换模式」。只有局部区域和浮层会变化。按 Esc 回到触发按钮。菜单也可以切换局部配色。

「正在生成摘要」是模拟任务。取消勾选「开启动效」或在系统中选择减少动态效果，状态点停止闪动，仍可停止和重新生成。上述交互也由 `check-preview.mjs` 验证。

## 同页扩展

- `#local-theme` 与挂在 `body` 下的 `.local-layer` 共用局部主题。全页动效受根元素的 `data-motion="off"` 和系统减少动效设置控制。页面主题由根元素的 `data-palette` 和 `data-mode` 控制。
- 05 在 `#assistant` 挂载助手交互，继承页面主题。
- 各区可在容器后引入各自的普通脚本，用闭包隔离变量，保持本地文件可打开。样式按区域限定，可共用 `.ccui-row`、`.ccui-primary` 和 `.ccui-overlay`。基础控件、焦点与弹窗样式见 [preview.css](./preview.css)。
