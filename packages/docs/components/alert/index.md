# Alert 警告提示

在页面内提示用户需要留意的信息，例如表单错误或系统公告。

## 基本使用

使用 `message` 设置提示内容，通过 `type` 区分提示级别。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-alert type="success" message="保存成功" />
    <c-alert type="info" message="有新的版本可用" />
    <c-alert type="warning" message="存储空间不足" />
    <c-alert type="error" message="文件上传失败" />
  </c-flex>
</template>
```

:::

## 辅助说明

通过 `description` 补充提示的原因或处理方式。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-alert type="success" message="保存成功" description="所有修改已同步到云端。" />
    <c-alert type="info" message="有新的版本可用" description="刷新页面即可使用新功能。" />
  </c-flex>
</template>
```

:::

## 显示图标

设置 `show-icon`，让图标随提示类型变化。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-alert show-icon type="success" message="保存成功" />
    <c-alert show-icon type="info" message="有新的版本可用" />
    <c-alert show-icon type="warning" message="存储空间不足" />
    <c-alert show-icon type="error" message="文件上传失败" />
  </c-flex>
</template>
```

:::

## 可关闭

设置 `closable` 显示关闭按钮，通过 `close` 监听关闭操作。

:::demo

```vue
<script setup lang="ts">
function onClose(event: MouseEvent) {
  console.log('关闭提示', event)
}
</script>

<template>
  <c-alert closable type="warning" message="当前处于预览模式" @close="onClose" />
</template>
```

:::

## 顶部公告

`banner` 模式去边框、改背景，常用于页面顶部的全局提示。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-alert banner type="info" message="系统将于本周日 02:00 - 04:00 进行升级维护，请合理安排时间。" />
    <c-alert banner show-icon type="warning" message="您的浏览器版本过低，可能影响部分功能体验。建议升级到最新版。" />
    <c-alert banner show-icon type="error" message="账号余额不足，请尽快充值以避免服务中断。" closable />
  </c-flex>
</template>
```

:::

## 自定义关闭文字

`close-text` 替换默认的关闭图标，常用于"知道了" / "我已了解"等业务文案。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-alert
      type="info"
      message="新功能上线：支持批量导出 Excel"
      description="您可以在「订单中心 → 批量操作」中找到该功能。"
      show-icon
      closable
      close-text="知道了"
    />
    <c-alert type="warning" message="您正在测试环境" closable close-text="切换到生产" />
  </c-flex>
</template>
```

:::

## 长内容自动换行

`message` 与 `description` 都会随容器宽度自动换行。

:::demo

```vue
<template>
  <div style="max-width: 480px">
    <c-alert
      show-icon
      type="info"
      message="本月统计周期变更通知"
      description="自 2026 年 5 月起，月度数据统计周期由「自然月 1 日 - 月末」调整为「每月 5 日 - 次月 4 日」。此变更不影响您的历史数据，但会影响下月起的统计报表生成时间。如有疑问请联系您的客户经理或在工单系统中提交问题。"
    />
  </div>
</template>
```

:::

## API

### Props

| 属性名      | 说明                                                                                        | 类型                                       | 默认值   |
| ----------- | ------------------------------------------------------------------------------------------- | ------------------------------------------ | -------- |
| type        | 类型                                                                                        | `'success' / 'info' / 'warning' / 'error'` | `'info'` |
| message     | 警告主标题                                                                                  | `string`                                   | —        |
| description | 辅助性文字描述                                                                              | `string`                                   | —        |
| showIcon    | 是否显示图标                                                                                | `boolean`                                  | `false`  |
| closable    | 是否显示关闭按钮                                                                            | `boolean`                                  | `false`  |
| closeText   | 自定义关闭按钮文本                                                                          | `string`                                   | —        |
| banner      | 是否用作顶部公告                                                                            | `boolean`                                  | `false`  |
| ui          | 为指定区域添加类名，可用区域为 `root`、`message`、`description`、`icon`、`close`、`content` | `Partial<Record<区域名, string>>`          | —        |
| unstyled    | 是否移除默认外观                                                                            | `boolean`                                  | `false`  |
| classNames  | 为指定区域添加类名，可用区域为 `root`、`icon`、`message`、`description`                     | `Partial<Record<区域名, string>>`          | —        |
| styles      | 设置与 `classNames` 相同区域的内联样式                                                      | `Partial<Record<区域名, CSSProperties>>`   | —        |

除 `message` 和 `description` 外，默认插槽可放置错误明细等补充内容。关闭后组件会在内部移除；如需由外部重新展示，请配合 `v-if` 或 `@close` 管理状态。关闭按钮可通过 Tab 聚焦，并可用 Enter 或 Space 触发。

### Events

| 事件名 | 说明           | 回调参数     |
| ------ | -------------- | ------------ |
| close  | 关闭按钮被点击 | `MouseEvent` |
