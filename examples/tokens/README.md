# 双主题设计参数

直接在浏览器打开本目录的 `index.html`，无需启动开发服务器。页面只加载 [3.0 参数](../../packages/theme/v3/tokens.css)，旧版入口保持原样。

在预览页引入该 CSS，或用 Sass 加载同目录的 `tokens.scss`。在需要主题的容器上添加 `ccui-theme`。配色可选 `graphite`（默认）和 `clay`，模式可选 `light`（默认）和 `dark`。嵌套时在内层容器重新设置类和属性。

```html
<section class="ccui-theme" data-palette="clay" data-mode="dark">
  <p style="color: var(--ccui-text); background: var(--ccui-bg)">继续提问</p>
</section>
```

语义色名称见示例。控件默认用 `--ccui-height`、`--ccui-font`，指定尺寸时追加 `-xs`、`-sm`、`-md`、`-lg` 或 `-xl`。间距采用 4 px 基准，提供 `--ccui-space-4` 到 8、12、16、20、24、32。全圆 `--ccui-radius-round` 仅用于发送等特殊按钮。

修改 SCSS 后，在仓库根目录重新生成 CSS 并用已安装的 Playwright Chromium 验证。

```sh
pnpm --filter @vaebe/ccui-e2e exec sass --no-source-map ../theme/v3/tokens.scss ../theme/v3/tokens.css
vp fmt packages/theme/v3/tokens.css
node packages/e2e/scripts/check-tokens.mjs
```
