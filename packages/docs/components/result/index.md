# Result 结果

为重要操作给出明确的最终反馈页（成功 / 失败 / 警告 / 找不到）。

## 基本使用

最简形式：`status` + `title` + `sub-title`。`#extra` slot 放主操作按钮。

:::demo

```vue
<template>
  <c-result status="success" title="操作成功！" sub-title="订单 #2025-04-001 已提交，结果将于三天内反馈。">
    <template #extra>
      <c-button type="primary">查看订单</c-button>
      <c-button style="margin-inline-start: 8px">返回首页</c-button>
    </template>
  </c-result>
</template>
```

:::

## 不同状态

`status` 决定图标与色彩：`success` / `error` / `warning` / `info`。

:::demo

```vue
<template>
  <c-result status="error" title="提交失败" sub-title="请核对并修改下面的信息后重试。" />
  <c-result status="warning" title="磁盘容量已超 90%" sub-title="请在系统繁忙之前清理或扩容。" />
  <c-result status="info" title="操作已执行" sub-title="可能需要 1-2 分钟才能在控制台看到结果。" />
</template>
```

:::

## HTTP 错误页

`status="404"` / `'403'` / `'500'` 自带专门的 HTTP 错误插画。

:::demo

```vue
<template>
  <c-result status="404" title="404" sub-title="抱歉，您访问的页面不存在。">
    <template #extra>
      <c-button type="primary">返回首页</c-button>
    </template>
  </c-result>
</template>
```

:::

:::demo

```vue
<template>
  <c-result status="403" title="403" sub-title="抱歉，您无权访问该页面。" />
</template>
```

:::

:::demo

```vue
<template>
  <c-result status="500" title="500" sub-title="抱歉，服务器出错了。">
    <template #extra>
      <c-button type="primary">刷新页面</c-button>
    </template>
  </c-result>
</template>
```

:::

## 自定义图标

用 `#icon` slot 覆盖默认插画，常用于业务自定义视觉。

:::demo

```vue
<script setup lang="ts">
import { Check } from '@vaebe/ccui-icons/icons/check'
</script>

<template>
  <c-result title="审核通过" sub-title="资质审核已完成，可以开始发布。">
    <template #icon>
      <div
        style="
          width: 80px;
          height: 80px;
          margin: 0 auto;
          border-radius: 50%;
          background: var(--ccui-success);
          color: var(--ccui-on-primary);
          font-size: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
        "
      >
        <Check />
      </div>
    </template>
    <template #extra>
      <c-button type="primary">前往发布</c-button>
    </template>
  </c-result>
</template>
```

:::

## 携带详细内容

默认插槽展示在副标题下方，常用于"成功后展示订单详情 / 失败后列出错误项"。

:::demo

```vue
<template>
  <c-result status="error" title="提交失败" sub-title="请处理以下问题后重新提交。">
    <ul style="margin: 0; padding-left: 20px; color: var(--ccui-color-text-secondary)">
      <li>用户名不能为空</li>
      <li>身份证号格式错误</li>
      <li>地址必须填写省 / 市 / 区</li>
    </ul>
    <template #extra>
      <c-button type="primary">返回修改</c-button>
    </template>
  </c-result>
</template>
```

:::

## 极简版（仅标题）

不传 `sub-title` / `#extra` 时，只展示状态图标 + 标题，适合卡片内嵌空状态。

:::demo

```vue
<template>
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px">
    <div style="border: 1px solid var(--ccui-color-border-secondary); border-radius: 8px; padding: 16px">
      <c-result status="success" title="已激活" />
    </div>
    <div style="border: 1px solid var(--ccui-color-border-secondary); border-radius: 8px; padding: 16px">
      <c-result status="info" title="等待审核" />
    </div>
  </div>
</template>
```

:::

## 自定义 SVG 图标

`#icon` slot 支持任意 VNode 内容（内置图标、SVG 或图片）。

:::demo

```vue
<template>
  <c-result title="云端同步完成" sub-title="所有文件已上传至云端，可在任意设备访问。">
    <template #icon>
      <svg width="80" height="80" viewBox="0 0 80 80" style="display: block; margin: 0 auto">
        <circle cx="40" cy="40" r="36" fill="#e6f4ff" stroke="#1677ff" stroke-width="2" />
        <path
          d="M 26 40 L 35 50 L 56 28"
          stroke="#1677ff"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
        />
      </svg>
    </template>
    <template #extra>
      <c-button type="primary">打开文件夹</c-button>
    </template>
  </c-result>
</template>
```

:::

## API

### Props

| 属性名   | 说明                                                                                   | 类型                                                                     | 默认值   |
| -------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | -------- |
| status   | 状态                                                                                   | `'success' \| 'error' \| 'info' \| 'warning' \| '404' \| '403' \| '500'` | `'info'` |
| title    | 主标题                                                                                 | `string`                                                                 | —        |
| subTitle | 副标题                                                                                 | `string`                                                                 | —        |
| icon     | 自定义图标类名                                                                         | `string`                                                                 | —        |
| ui       | 为指定区域添加类名，可用区域为 `root`、`title`、`subtitle`、`icon`、`extra`、`content` | `Partial<Record<区域名, string>>`                                        | —        |
| unstyled | 是否移除默认外观                                                                       | `boolean`                                                                | `false`  |

### Slots

| 插槽名  | 说明               | 作用域参数 |
| ------- | ------------------ | ---------- |
| icon    | 自定义图标         | —          |
| extra   | 自定义底部按钮区域 | —          |
| default | 副标题下方的内容   | —          |
