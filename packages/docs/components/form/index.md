# Form 表单

收集、校验并提交表单数据。

## 基本使用

通过 `model` 提供表单数据，在每个表单项中绑定对应字段。

:::demo

```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  name: '',
  city: '',
})

const cityOptions = [
  { label: 'Beijing', value: 'beijing' },
  { label: 'Shanghai', value: 'shanghai' },
]
</script>

<template>
  <c-form :model="model" label-width="88px">
    <c-form-item label="Name" name="name" required>
      <c-input v-model="model.name" placeholder="Enter name" />
    </c-form-item>
    <c-form-item label="City" name="city" extra="Choose the city used for delivery.">
      <c-select v-model="model.city" :options="cityOptions" placeholder="Select city" />
    </c-form-item>
  </c-form>
</template>
```

:::

## 表单校验

通过 `rules` 声明字段规则，提交时检查输入内容。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const formRef = ref()
const model = reactive({
  email: '',
})
const rules = {
  email: [
    { required: true, message: 'Email is required', trigger: 'blur' },
    { type: 'email', message: 'Email is invalid', trigger: 'change' },
  ],
}

function submit() {
  formRef.value?.validate()
}
</script>

<template>
  <c-form ref="formRef" :model="model" :rules="rules" label-width="88px" scroll-to-first-error>
    <c-form-item label="Email" name="email">
      <c-input v-model="model.email" placeholder="name@example.com" />
    </c-form-item>
    <c-flex justify="flex-end">
      <c-button type="primary" @click="submit">Submit</c-button>
    </c-flex>
  </c-form>
</template>
```

:::

## 初始值和依赖校验

为字段设置初始值，关联字段变化时重新校验。

:::demo

```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  user: { email: '' },
  password: '',
  confirm: '',
})

const initialValues = {
  user: { email: 'user@example.com' },
}

const confirmRule = {
  validator: (_rule, value) => value === model.password || 'Passwords differ',
}
</script>

<template>
  <c-form :model="model" :initial-values="initialValues" layout="vertical" required-mark="optional">
    <c-form-item label="Email" :name="['user', 'email']" :rules="{ type: 'email' }">
      <c-input v-model="model.user.email" />
    </c-form-item>
    <c-form-item label="Password" name="password" required>
      <c-input v-model="model.password" type="password" />
    </c-form-item>
    <c-form-item label="Confirm" name="confirm" :dependencies="['password']" :rules="confirmRule">
      <c-input v-model="model.confirm" type="password" />
    </c-form-item>
  </c-form>
</template>
```

:::

## 动态校验规则

`rules` 接受工厂函数 `(model) => Rule | Rule[]`，每次校验时执行，可基于当前 form model 派生动态规则。常见场景：confirm 字段对比 password、互斥字段（A 填了 B 必填）、长度跟随类型变化。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const formRef = ref()
const model = reactive({
  password: '',
  confirm: '',
  phone: '',
  email: '',
})

const confirmRules = (m) => [
  { required: true, message: '请再次输入密码', trigger: 'blur' },
  {
    validator: (_r, v) => v === m.password || '两次密码不一致',
    trigger: 'change',
  },
]

const phoneRules = (m) => [
  {
    required: !m.email,
    message: '邮箱为空时手机必填',
    trigger: 'blur',
  },
]

async function submit() {
  try {
    await formRef.value.validate()
    alert('校验通过')
  } catch {}
}
</script>

<template>
  <c-form ref="formRef" :model="model" label-width="100px">
    <c-form-item label="密码" name="password" required>
      <c-input v-model="model.password" type="password" />
    </c-form-item>
    <c-form-item label="确认密码" name="confirm" :rules="confirmRules" :dependencies="['password']">
      <c-input v-model="model.confirm" type="password" />
    </c-form-item>
    <c-form-item label="邮箱" name="email">
      <c-input v-model="model.email" placeholder="可选" />
    </c-form-item>
    <c-form-item label="手机" name="phone" :rules="phoneRules" :dependencies="['email']">
      <c-input v-model="model.phone" placeholder="邮箱为空时必填" />
    </c-form-item>
    <c-flex justify="flex-end">
      <c-button type="primary" @click="submit">提交</c-button>
    </c-flex>
  </c-form>
</template>
```

:::

## 警告级校验

规则上加 `warningOnly: true`，校验失败时 FormItem 状态降级为 `warning`，**不阻塞** form-level submit。适合「弱密码提醒」「价格异常但允许通过」等需要提示却不强制拦截的场景。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const formRef = ref()
const log = ref('')
const model = reactive({
  password: '',
  price: 100,
})

const rules = {
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    {
      validator: (_r, v) => v.length >= 8 || '建议至少 8 个字符（弱密码）',
      warningOnly: true,
      trigger: 'change',
    },
  ],
  price: [
    {
      validator: (_r, v) => Number(v) <= 1000 || `当前 ${v} 已超 1000，请确认是否合理`,
      warningOnly: true,
      trigger: 'change',
    },
  ],
}

async function submit() {
  const valid = await formRef.value.validate()
  log.value = valid ? '提交成功（warningOnly 不阻塞）' : '校验失败被阻塞'
}
</script>

<template>
  <c-form ref="formRef" :model="model" :rules="rules" label-width="80px">
    <c-form-item label="密码" name="password">
      <c-input v-model="model.password" type="password" placeholder="试输入短于 8 字符" />
    </c-form-item>
    <c-form-item label="价格" name="price">
      <c-input-number v-model="model.price" />
    </c-form-item>
    <c-flex justify="flex-end">
      <c-button type="primary" @click="submit">提交</c-button>
    </c-flex>
    <p style="color:var(--ccui-color-text-secondary);margin:0">
      {{ log || '弱密码 / 价格 > 1000 会显示 warning 但不阻塞提交' }}
    </p>
  </c-form>
</template>
```

:::

## 显示校验图标

`hasFeedback=true` 在控件右侧显示对应状态图标（成功、错误、警告或校验中）；可在 Form 级开关后所有 FormItem 默认显示，单 FormItem 可显式覆盖。

:::demo

```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  name: '',
  email: '',
  age: '',
  status: '',
})

const rules = {
  name: { required: true, message: '请输入姓名', trigger: 'blur' },
  email: { required: true, type: 'email', message: '邮箱格式不正确', trigger: 'change' },
}
</script>

<template>
  <c-form :model="model" :rules="rules" label-width="100px" has-feedback>
    <c-form-item label="姓名" name="name">
      <c-input v-model="model.name" placeholder="必填，校验后显示状态图标" />
    </c-form-item>
    <c-form-item label="邮箱" name="email">
      <c-input v-model="model.email" placeholder="格式校验，change 触发" />
    </c-form-item>
    <c-form-item label="年龄（不显示）" name="age" :has-feedback="false">
      <c-input v-model="model.age" placeholder="单字段关掉 feedback" />
    </c-form-item>
    <c-form-item label="状态（强制 warning）" name="status" validate-status="warning" help="单独指定 warning 演示图标">
      <c-input v-model="model.status" />
    </c-form-item>
  </c-form>
</template>
```

:::

## 必填和可选标记

`requiredMark` 控制必填提示策略：`true`（默认，必填字段左侧加 `*`）/ `false`（不显示任何标记）/ `'optional'`（非必填字段右侧加 `(optional)`，移动端常用）。

:::demo

```vue
<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

const mark = ref('true')
const value = computed(() => (mark.value === 'true' ? true : mark.value === 'false' ? false : mark.value))
const model = reactive({ name: '', desc: '' })
</script>

<template>
  <div style="margin-bottom:12px">
    <c-segmented v-model="mark" :options="['true', 'false', 'optional']" />
  </div>
  <c-form :model="model" :required-mark="value" label-width="80px">
    <c-form-item label="姓名" name="name" required>
      <c-input v-model="model.name" />
    </c-form-item>
    <c-form-item label="简介" name="desc">
      <c-input v-model="model.desc" placeholder="非必填字段" />
    </c-form-item>
  </c-form>
</template>
```

:::

## 动态字段

通过 `<c-form-list>` 管理一组同构字段。默认作用域插槽提供 `(fields, { add, remove, move })`，每个 `field` 包含 `key`（稳定 key，移动后保持）和 `name`（当前下标，参与 name path 拼接）。

:::demo

```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive<{ users: Array<{ name: string; email: string }> }>({
  users: [{ name: 'Alice', email: 'alice@example.com' }],
})
</script>

<template>
  <c-form :model="model" layout="vertical">
    <c-form-list name="users">
      <template #default="fields, { add, remove, move }">
        <div
          v-for="field in fields"
          :key="field.key"
          style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px"
        >
          <c-form-item
            style="flex: 1 1 160px; margin-bottom: 0"
            :name="[field.name, 'name']"
            :rules="{ required: true, message: 'Name required' }"
          >
            <c-input v-model="model.users[field.name].name" placeholder="name" />
          </c-form-item>
          <c-form-item
            style="flex: 1 1 160px; margin-bottom: 0"
            :name="[field.name, 'email']"
            :rules="{ type: 'email' }"
          >
            <c-input v-model="model.users[field.name].email" placeholder="email" />
          </c-form-item>
          <c-flex justify="flex-end" :gap="8" style="margin-inline-start: auto" align="flex-start">
            <c-button @click="move(field.name, Math.max(0, field.name - 1))">上移</c-button>
            <c-button @click="remove(field.name)">remove</c-button>
          </c-flex>
        </div>
        <c-flex justify="flex-end">
          <c-button @click="add({ name: '', email: '' })">add user</c-button>
        </c-flex>
      </template>
    </c-form-list>
  </c-form>
</template>
```

:::

## 不同布局

`layout` 切换 `horizontal`（默认）/ `vertical`（标签在上，输入在下，常用于移动端）/ `inline`（行内紧凑布局，filter / search 场景）。

:::demo

```vue
<script setup lang="ts">
import { reactive } from 'vue'

const m1 = reactive({ name: '' })
const m2 = reactive({ name: '', email: '' })
const m3 = reactive({ keyword: '', status: '' })
</script>

<template>
  <p style="margin: 0 0 6px; color: var(--ccui-color-text-secondary)">layout="horizontal"（默认）</p>
  <c-form :model="m1" label-width="80px">
    <c-form-item label="姓名" name="name"><c-input v-model="m1.name" /></c-form-item>
  </c-form>

  <p style="margin: 16px 0 6px; color: var(--ccui-color-text-secondary)">layout="vertical"</p>
  <c-form :model="m2" layout="vertical">
    <c-form-item label="姓名" name="name"><c-input v-model="m2.name" /></c-form-item>
    <c-form-item label="邮箱" name="email"><c-input v-model="m2.email" /></c-form-item>
  </c-form>

  <p style="margin: 16px 0 6px; color: var(--ccui-color-text-secondary)">layout="inline"</p>
  <c-form :model="m3" layout="inline">
    <c-form-item label="关键词" name="keyword"><c-input v-model="m3.keyword" /></c-form-item>
    <c-form-item label="状态" name="status">
      <c-select
        v-model="m3.status"
        :options="[
          { label: '在售', value: 'on' },
          { label: '下架', value: 'off' },
        ]"
        style="width: 120px"
      />
    </c-form-item>
    <c-flex justify="flex-end" flex="1">
      <c-button type="primary">查询</c-button>
    </c-flex>
  </c-form>
</template>
```

:::

## 标签和控件的栅格布局

`labelCol` / `wrapperCol` 接收 24 栅格对象 `{ span?, offset?, flex? }`，按 `(span/24)*100%` 换算为宽度，比 `labelWidth` 的单一像素方案更适合响应式表单。Form 级配置作为默认；FormItem 显式同名 prop 优先覆盖。

:::demo

```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({ name: '', email: '', desc: '' })
</script>

<template>
  <c-form :model="model" :label-col="{ span: 6 }" :wrapper-col="{ span: 16 }">
    <c-form-item label="姓名" name="name">
      <c-input v-model="model.name" />
    </c-form-item>
    <c-form-item label="邮箱" name="email">
      <c-input v-model="model.email" />
    </c-form-item>
    <c-form-item label="个人简介" name="desc" :label-col="{ span: 4 }" :wrapper-col="{ span: 20 }">
      <c-input v-model="model.desc" placeholder="本行覆盖 form 级：label 4 / wrapper 20" />
    </c-form-item>
    <c-flex justify="flex-end">
      <c-button type="primary">保存</c-button>
    </c-flex>
  </c-form>
</template>
```

:::

## 禁用表单与提交状态

`disabled` 在 Form 级开启会给整个 form 加上 disabled 样式标记，配合「保存中锁表」「待审核只读」业务非常常见。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const formRef = ref()
const submitting = ref(false)
const log = ref('')
const model = reactive({ name: '', email: '' })
const rules = {
  name: { required: true, message: '请输入姓名', trigger: 'blur' },
  email: { required: true, type: 'email', message: '邮箱格式不正确', trigger: 'change' },
}

async function submit() {
  const valid = await formRef.value.validate()
  if (!valid) return
  submitting.value = true
  log.value = '提交中...'
  setTimeout(() => {
    submitting.value = false
    log.value = '提交完成'
  }, 1500)
}
</script>

<template>
  <c-form ref="formRef" :model="model" :rules="rules" label-width="80px" :disabled="submitting">
    <c-form-item label="姓名" name="name"><c-input v-model="model.name" /></c-form-item>
    <c-form-item label="邮箱" name="email"><c-input v-model="model.email" /></c-form-item>
    <c-flex justify="flex-end">
      <c-button type="primary" :loading="submitting" @click="submit">{{ submitting ? '提交中' : '提交' }}</c-button>
    </c-flex>
  </c-form>
  <p style="color:var(--ccui-color-text-secondary)">{{ log || '提交后整个表单进入 disabled 状态，1.5s 后恢复' }}</p>
</template>
```

:::

## 实例方法

通过 `ref` 拿到 `FormInstance`，可调用 `validate` / `resetFields` / `clearValidate` / `scrollToField` 等方法。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const formRef = ref()
const model = reactive({ name: '', email: '' })
const rules = {
  name: { required: true, message: '请输入姓名', trigger: 'blur' },
  email: { required: true, type: 'email', message: '邮箱格式不正确', trigger: 'change' },
}
const log = ref('（未操作）')

async function validate() {
  try {
    await formRef.value.validate()
    log.value = '校验通过'
  } catch {
    log.value = '校验未通过'
  }
}
function reset() {
  formRef.value.resetFields()
  log.value = '已重置'
}
function clear() {
  formRef.value.clearValidate()
  log.value = '已清空校验状态'
}
</script>

<template>
  <c-form ref="formRef" :model="model" :rules="rules" label-width="80px">
    <c-form-item label="姓名" name="name"><c-input v-model="model.name" /></c-form-item>
    <c-form-item label="邮箱" name="email"><c-input v-model="model.email" /></c-form-item>
    <c-flex justify="flex-end" wrap :gap="8">
      <c-button type="primary" @click="validate">校验</c-button>
      <c-button @click="reset">重置</c-button>
      <c-button @click="clear">清空校验</c-button>
    </c-flex>
  </c-form>
  <p style="color: var(--ccui-color-text-secondary)">{{ log }}</p>
</template>
```

:::

## 跨表单联动

`<c-form-provider>` 包裹多个具名 `<c-form>`，在子表单提交成功后通过 `form-finish` 聚合 `forms` 注册表，常用于"同一页面里 A 表单提交后重置 B 表单"的场景。

先填写账单地址，再尝试保存。姓名为空时显示错误并保留地址，填写姓名后保存才会重置地址。字段触发 `form-change` 时可从第二个参数读取 `changedFields` 与 `forms`。

:::demo

```vue
<script setup lang="ts">
import { reactive } from 'vue'
import type { FormFinishInfo } from '@vaebe/ccui'

const profile = reactive({ name: '' })
const billing = reactive({ address: '' })

function onFinish(name: string, info: FormFinishInfo) {
  if (name === 'profile') {
    info.forms.billing.resetFields()
  }
}
</script>

<template>
  <c-form-provider @form-finish="onFinish">
    <c-form name="profile" :model="profile">
      <c-form-item name="name" label="姓名" :rules="{ required: true, message: '请输入姓名' }"
        ><c-input v-model="profile.name"
      /></c-form-item>
      <c-flex justify="flex-end">
        <c-button native-type="submit">Save</c-button>
      </c-flex>
    </c-form>
    <c-form name="billing" :model="billing">
      <c-form-item name="address" label="账单地址"><c-input v-model="billing.address" /></c-form-item>
    </c-form>
  </c-form-provider>
</template>
```

:::

## 保留字段值

Form 默认在字段卸载时保留 `model` 中的值（`preserve=true`）。把 `preserve=false` 配置在表单上则全表单字段卸载即清理，单个 `c-form-item` 上的 `preserve` 优先于表单级配置：

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const model = reactive({ apiKey: '' })
const advanced = ref(true)
</script>

<template>
  <c-flex vertical :gap="12">
    <c-switch v-model="advanced" aria-label="显示高级设置" />
    <c-form :model="model" :preserve="false">
      <c-form-item v-if="advanced" name="apiKey" :preserve="true">
        <c-input v-model="model.apiKey" />
      </c-form-item>
    </c-form>
  </c-flex>
</template>
```

## API

### Form Props

通过 `ui.root` 添加根类名。开启 `unstyled` 可关闭表单和表单项的默认外观，保留布局、校验和错误提示。输入框等子控件单独配置。

| 属性名               | 说明                                                         | 类型                                                          | 默认值       |
| -------------------- | ------------------------------------------------------------ | ------------------------------------------------------------- | ------------ |
| model                | 表单数据对象                                                 | `object`                                                      | `{}`         |
| rules                | 表单校验规则                                                 | `FormRules`                                                   | `{}`         |
| initialValues        | 表单初始值                                                   | `object`                                                      | `{}`         |
| labelWidth           | 标签宽度（简单场景）；`labelCol` 优先级更高                  | `string / number`                                             | —            |
| labelCol             | 24 栅格布局的 label 列配置，按 `(span/24)*100%` 换算为 width | `{ span?: number; offset?: number; flex?: string \| number }` | —            |
| wrapperCol           | 表单控件区列配置                                             | 同 labelCol                                                   | —            |
| labelPosition        | 标签位置                                                     | `left / right / top`                                          | `right`      |
| layout               | 表单布局                                                     | `horizontal / vertical / inline`                              | `horizontal` |
| disabled             | 禁用态样式标记                                               | `boolean`                                                     | `false`      |
| colon                | 是否显示标签冒号                                             | `boolean`                                                     | `true`       |
| requiredMark         | 必填/可选标记显示策略                                        | `boolean / 'optional'`                                        | `true`       |
| hasFeedback          | 校验状态图标（CFormItem 显式优先；图标随 currentStatus 切）  | `boolean`                                                     | `false`      |
| validateMessages     | 校验消息模板                                                 | `FormValidateMessages`                                        | `{}`         |
| validateOnRuleChange | 规则变化时清理校验状态                                       | `boolean`                                                     | `true`       |
| scrollToFirstError   | 校验失败时滚动到首个错误字段                                 | `boolean / ScrollIntoViewOptions`                             | `false`      |
| name                 | 表单名（接入 CFormProvider）                                 | `string`                                                      | —            |
| preserve             | 字段卸载时是否保留 model 值                                  | `boolean`                                                     | `true`       |
| ui                   | 为指定区域添加类名，可用区域为 `root`                        | `Partial<Record<区域名, string>>`                             | —            |
| unstyled             | 是否移除默认外观                                             | `boolean`                                                     | `false`      |

### Form Events

| 事件名          | 说明                                              | 回调参数                   |
| --------------- | ------------------------------------------------- | -------------------------- |
| submit          | 表单提交后触发                                    | `(valid, event)`           |
| validate        | 字段校验完成后触发                                | `(field, valid, message)`  |
| validate-failed | 表单校验失败后触发                                | `(errors)`                 |
| values-change   | 字段触发原生 change 时携带 `{ name, value }` 抛出 | `({ name, value }, model)` |

### Form Methods

| 方法名        | 说明             | 类型                                                                                          |
| ------------- | ---------------- | --------------------------------------------------------------------------------------------- |
| validate      | 校验全部字段     | `(callback?: (valid: boolean, errors: FormValidateError[]) => void) => Promise<boolean>`      |
| validateField | 校验指定字段     | `(fields: FormNamePath \| FormNamePath[], trigger?: FormValidateTrigger) => Promise<boolean>` |
| resetFields   | 重置字段值和状态 | `(fields?: FormNamePath \| FormNamePath[]) => void`                                           |
| clearValidate | 清理校验状态     | `(fields?: FormNamePath \| FormNamePath[]) => void`                                           |
| scrollToField | 滚动到指定字段   | `(name: FormNamePath, options?: ScrollIntoViewOptions) => void`                               |

### FormItem Props

`ui` 可设置 `root`、`label`、`optional`、`content`、`control`、`feedback`、`message` 和 `extra` 类名。可单独开启 `unstyled`。

| 属性名           | 说明                                                                                                             | 类型                                                            | 默认值    |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | --------- |
| name             | 字段路径，支持数组路径                                                                                           | `string / number / array`                                       | —         |
| label            | 标签文本                                                                                                         | `string`                                                        | —         |
| labelCol         | 当前项 label 列配置（显式优先于 CForm 级）                                                                       | 同 CForm 同名 prop                                              | —         |
| wrapperCol       | 当前项控件列配置                                                                                                 | 同 CForm 同名 prop                                              | —         |
| initialValue     | 字段初始值                                                                                                       | `any`                                                           | —         |
| required         | 是否必填                                                                                                         | `boolean`                                                       | `false`   |
| rules            | 字段校验规则（支持函数式动态生成）                                                                               | `FormRule \| FormRule[] \| ((model) => FormRule \| FormRule[])` | —         |
| help             | 帮助或外部错误文案                                                                                               | `string`                                                        | —         |
| extra            | 额外提示文案                                                                                                     | `string`                                                        | —         |
| validateStatus   | 外部校验状态（含 warning，配合 `warningOnly` rule）                                                              | `success / error / warning / validating`                        | —         |
| hasFeedback      | 校验状态图标（随 currentStatus 切换）                                                                            | `boolean`                                                       | 跟随 Form |
| dependencies     | 依赖字段变化后重新校验当前项                                                                                     | `FormNamePath[]`                                                | `[]`      |
| validateDebounce | 触发校验的 debounce ms（`0` 表示不防抖）                                                                         | `number`                                                        | `0`       |
| normalize        | 在校验/提交前 normalize 值                                                                                       | `(value, prevValue, allValues) => any`                          | —         |
| htmlFor          | label 的 for 属性                                                                                                | `string`                                                        | —         |
| colon            | 是否显示当前项冒号                                                                                               | `boolean`                                                       | 跟随 Form |
| hidden           | 隐藏字段但保留注册                                                                                               | `boolean`                                                       | `false`   |
| noStyle          | 不显示标准表单项样式                                                                                             | `boolean`                                                       | `false`   |
| preserve         | 字段卸载是否保留值，覆盖表单级配置                                                                               | `boolean`                                                       | 跟随 Form |
| ui               | 为指定区域添加类名，可用区域为 `root`、`label`、`optional`、`content`、`control`、`feedback`、`message`、`extra` | `Partial<Record<区域名, string>>`                               | —         |
| unstyled         | 是否移除默认外观                                                                                                 | `boolean`                                                       | `false`   |

> **未实现的 API**：`valuePropName` / `getValueFromEvent` / `getValueProps` —— Vue 的 `v-model` 已统一协议。Vue 响应式自动处理依赖收集，无需 `shouldUpdate`。
>
> `FormRule.warningOnly: boolean`：失败时降级为 `warning`，不阻塞 form-level submit。

### FormList Props

| 属性名       | 说明                             | 类型                      | 默认值 |
| ------------ | -------------------------------- | ------------------------- | ------ |
| name         | 列表字段路径                     | `string / number / array` | —      |
| initialValue | 列表初始值（model 中无值时使用） | `any[]`                   | —      |

默认作用域插槽签名：`(fields: { key, name }[], { add, remove, move })`。`add(value?, insertIndex?)` / `remove(index | indices)` / `move(from, to)` 直接修改 `model[name]` 数组并维持稳定 key。

### FormProvider Events

| 事件名      | 说明                       | 回调参数                           |
| ----------- | -------------------------- | ---------------------------------- |
| form-change | 任意字段变化触发           | `(name, { changedFields, forms })` |
| form-finish | 子表单 submit 校验通过触发 | `(name, { values, forms })`        |

`forms` 是 `Record<string, FormInstance>`，`FormInstance` 暴露 `validate / validateField / resetFields / clearValidate / scrollToField / getFieldsValue`。

### Types

#### FormRule

| 字段        | 说明                                                      | 类型                                                                     |
| ----------- | --------------------------------------------------------- | ------------------------------------------------------------------------ |
| required    | 是否必填                                                  | `boolean`                                                                |
| message     | 校验失败提示文案（不传时走 validateMessages 模板）        | `string`                                                                 |
| trigger     | 触发时机                                                  | 'change' / 'blur' / 'submit' 或其数组                                    |
| type        | 类型校验                                                  | `'string' / 'number' / 'boolean' / 'array' / 'object' / 'email' / 'url'` |
| min / max   | 长度（string / array）或数值上下限                        | `number`                                                                 |
| len         | 精确长度                                                  | `number`                                                                 |
| pattern     | 正则校验                                                  | `RegExp`                                                                 |
| enum        | 枚举校验                                                  | `any[]`                                                                  |
| whitespace  | 是否拒绝纯空白字符串                                      | `boolean`                                                                |
| warningOnly | 失败时降级为 warning 状态，不阻塞 form-level submit       | `boolean`                                                                |
| validator   | 自定义同步 / 异步校验函数（返回 false / string 视为失败） | `(rule, value, model) => boolean \| string \| Error \| Promise<...>`     |
