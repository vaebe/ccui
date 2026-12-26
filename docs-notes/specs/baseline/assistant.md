# 完整对话与渲染组合

沿用[长对话](./long-chat.md)的环境、生产构建、输入、双帧计时、10 次预热、50 次正式采样和统计预算。候选复测中位数和 P95 各不超过本次基线的 120% 加 16.67 ms。首次记录体积，只作参照。运行以下命令时保持工作树干净。

```sh
node packages/e2e/scripts/long-chat.mjs /tmp/assistant.json --markdown
```

唯一场景差异是用 CcBubbleList 内容插槽把助手回复交给 CcMarkdown 和 CcCodeBlock，用户消息仍为纯文本。检查 100 个实际代码块和末条消息的可见文本。关闭高亮，不启用公式和图表。逐个记录内存构建的 JS 和 CSS 字节与 gzip 9 字节，包含 Vue 与构建器内联的延迟模块，仅代表这个测试包。应用不请求模型，不上传文件。

生产文档另用 `vp run docs:build`、`pnpm --filter docs docs:preview` 和 `node packages/e2e/scripts/assistant-demo.mjs http://127.0.0.1:4173/ccui/` 验证会议助手交互。

## 2026-12-26 首次测量

候选提交 `ab139a6b397ff1ed6341ab8a64ae1c522f74f7e2`，pnpm-lock.yaml SHA-256 为 `37560e16285e391be5b08be34031bdcfc3c5a80661d36f773341323b2ee7b62f`。Apple M1 Pro、Node 26.15.1、Chromium 149.0.7827.55。[原始数据](./assistant.json)包含每次追加的耗时和文件大小。

中位数 10.80 ms，P95 12.50 ms。测试包合计 4,684,124 字节，分别压缩后合计 1,245,197 字节。本次建立首次参照，阶段 7 复测时的耗时上限分别为 29.63 ms 和 31.67 ms。
