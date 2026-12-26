# 5.3 · 长对话追加

## 冻结口径

在仓库根目录完成 `vp install --offline --frozen-lockfile` 后，运行 `node packages/e2e/scripts/long-chat.mjs /tmp/long-chat.json`。使用干净的候选提交，记录源码 SHA、CPU、Node 和 Chromium 版本。macOS 15.7.7 arm64，pnpm 11.11.0、vp 1.9.0、vite-plus 0.1.20、Vite 8.0.10、Vue 3.5.33、Playwright 1.61.1。Vite 生产构建直接打入 Vue 与本地组件源码和样式，无外置依赖。

Chromium headless，1280×720、DPR 1、列表宽 960px，关闭动画和过渡。500 条历史消息，每条 512 字符，用户与助手交替，20% 含围栏代码块。用 CcBubbleList 默认纯文本渲染，排除 Markdown 解析、网络和模型。第 501 条为正在追加的助手回复，每 100 ms 追加 32 字符，共 60 段。计时从更新 Vue 状态开始，包含滚动到末尾和双 requestAnimationFrame，最后核对实际可见文本与末端位置，近似一次绘制机会。

预热 10 段，统计后 50 段。复用 1.1 的统计方式及预算，中位数为升序第 25、26 项均值，P95 为第 48 项。7.2 两项均不得超过本次基线的 120% 加 16.67 ms，预留帧对齐误差。本次只建基线，不判断回归。

## 2026-12-26 首次测量

候选提交 `b1686271256914c6c656ebb4516fd904416bb418`，pnpm-lock.yaml SHA-256 为 `2b7715f57437afaf8f3307cb4e0e271d988744d63947a008b35faa2e95832c33`。Apple M1 Pro、Node 26.15.1、Chromium 149.0.7827.55。[逐次耗时与汇总](long-chat.json)单位均为毫秒。中位数 3.65 ms，P95 7.80 ms。双帧回调在无头浏览器中的间隔可能短于实际显示器刷新周期，结果仅用于同环境复测。
