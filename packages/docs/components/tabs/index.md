# Tabs 选项卡

选项卡切换组件。

## 何时使用

用户需要通过平级的区域将大块内容进行收纳和展现，保持界面整洁。

## 基本使用

用方向键切换标签并跳过禁用项。Home 和 End 分别跳到首尾可用项。没有初始选中项时，按 Tab 聚焦首个可用项，再按回车或空格选中。

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const activeTab = ref('1')
    return {
      activeTab,
    }
  },
})
</script>

<template>
  <cc-tabs v-model="activeTab" class="my-tabs">
    <cc-tab label="周一" name="1">
      我们终将远行，和过去稚嫩的自己告别。这是一个流行告别的时代，陪你颠沛流离的人越来越少，直至没有。我们也要习惯昔日好友的渐行渐远，因为我们终将长大，长大到可以独自一人抵挡风雨。
    </cc-tab>
    <cc-tab label="周二" name="2">
      人生就是一辆开往坟墓的列车，路途上会有很多站，很难有人可以自始至终地陪你走完。当陪你的人要下车时，即使不舍也该心存感激，然后挥手道别。人生就是如此，没有谁会一直陪伴谁，我们应该怀着感恩之心，和过去的好友告别。毕竟曾经在我们人生某一个艰难的时刻，她们的确给过我们温暖。
    </cc-tab>
    <cc-tab label="疯狂星期四" name="3"> V我50 </cc-tab>
  </cc-tabs>
</template>

<style lang="scss">
.my-tabs {
  .okUi-tab {
    padding: 20px;
    font-size: 30px;
    font-weight: bold;
  }
}
</style>
```

:::

## Tabs卡片风格的标签

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const activeTab = ref('1')
    return {
      activeTab,
    }
  },
})
</script>

<template>
  <cc-tabs v-model="activeTab" type="card" class="my-tabs">
    <cc-tab label="周一" name="1">
      我们终将远行，和过去稚嫩的自己告别。这是一个流行告别的时代，陪你颠沛流离的人越来越少，直至没有。我们也要习惯昔日好友的渐行渐远，因为我们终将长大，长大到可以独自一人抵挡风雨。
    </cc-tab>
    <cc-tab label="周二" name="2">
      人生就是一辆开往坟墓的列车，路途上会有很多站，很难有人可以自始至终地陪你走完。当陪你的人要下车时，即使不舍也该心存感激，然后挥手道别。人生就是如此，没有谁会一直陪伴谁，我们应该怀着感恩之心，和过去的好友告别。毕竟曾经在我们人生某一个艰难的时刻，她们的确给过我们温暖。
    </cc-tab>
    <cc-tab label="疯狂星期四" name="3"> V我100别问为什么，问就是有中间商 </cc-tab>
  </cc-tabs>
</template>

<style lang="scss">
.my-tabs {
  .okUi-tab {
    padding: 20px;
    font-size: 30px;
    font-weight: bold;
  }
}
</style>
```

:::

## Tabs带有边框的卡片风格

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const activeTab = ref('1')
    return {
      activeTab,
    }
  },
})
</script>

<template>
  <cc-tabs v-model="activeTab" type="border-card" class="my-tabs">
    <cc-tab label="周一" name="1">
      我们终将远行，和过去稚嫩的自己告别。这是一个流行告别的时代，陪你颠沛流离的人越来越少，直至没有。我们也要习惯昔日好友的渐行渐远，因为我们终将长大，长大到可以独自一人抵挡风雨。
    </cc-tab>
    <cc-tab label="周二" name="2">
      人生就是一辆开往坟墓的列车，路途上会有很多站，很难有人可以自始至终地陪你走完。当陪你的人要下车时，即使不舍也该心存感激，然后挥手道别。人生就是如此，没有谁会一直陪伴谁，我们应该怀着感恩之心，和过去的好友告别。毕竟曾经在我们人生某一个艰难的时刻，她们的确给过我们温暖。
    </cc-tab>
    <cc-tab label="疯狂星期四" name="3">
      工厂模式其实就是将创建对象的过程单独封装：比如说点一份西红柿炒蛋，我们不用关心西红柿怎么切、怎么打鸡蛋这些菜品制作过程中的问题，我们只关心摆上桌那道菜。在工厂模式里，我传参这个过程就是点菜，工厂函数里面运转的逻辑就相当于炒菜的厨师和上桌的服务员做掉的那部分工作——这部分工作我们同样不用关心，我们只要能拿到工厂交付给我们的实例结果就行了。
    </cc-tab>
  </cc-tabs>
</template>

<style lang="scss">
.my-tabs {
  .okUi-tab {
    padding: 20px;
    font-size: 30px;
    font-weight: bold;
  }
}
</style>
```

:::

## Tabs自定义标签页标题

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const activeTab = ref('1')
    return {
      activeTab,
    }
  },
})
</script>

<template>
  <cc-tabs v-model="activeTab" class="my-tabs">
    <cc-tab label="周一" name="1">
      <template #title> 周一 </template>
      我们终将远行，和过去稚嫩的自己告别。这是一个流行告别的时代，陪你颠沛流离的人越来越少，直至没有。我们也要习惯昔日好友的渐行渐远，因为我们终将长大，长大到可以独自一人抵挡风雨。
    </cc-tab>
    <cc-tab label="周二" name="2">
      人生就是一辆开往坟墓的列车，路途上会有很多站，很难有人可以自始至终地陪你走完。当陪你的人要下车时，即使不舍也该心存感激，然后挥手道别。人生就是如此，没有谁会一直陪伴谁，我们应该怀着感恩之心，和过去的好友告别。毕竟曾经在我们人生某一个艰难的时刻，她们的确给过我们温暖。
    </cc-tab>
    <cc-tab label="疯狂星期四" name="3">
      保证一个类仅有一个实例，并提供一个访问它的全局访问点，这样的模式就叫做单例模式。
    </cc-tab>
  </cc-tabs>
</template>

<style lang="scss">
.my-tabs {
  .okUi-tab {
    padding: 20px;
    font-size: 30px;
    font-weight: bold;
  }
}
</style>
```

:::

## Tabs标签位置的设置

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const activeTab = ref('1')

    const checkedRadio = ref('top')
    return {
      activeTab,
      checkedRadio,
    }
  },
})
</script>

<template>
  <cc-radio-group v-model="checkedRadio" direction="row">
    <cc-radio label="top"> top </cc-radio>
    <cc-radio label="right"> right </cc-radio>
    <cc-radio label="bottom"> bottom </cc-radio>
    <cc-radio label="left"> left </cc-radio>
  </cc-radio-group>

  <cc-tabs v-model="activeTab" class="my-tabs" :tab-position="checkedRadio">
    <cc-tab label="周一" name="1"> 疲惫的一天 </cc-tab>
    <cc-tab label="周二" name="2"> 开心 </cc-tab>
    <cc-tab label="疯狂星期四" name="3"> 狂吃 </cc-tab>
  </cc-tabs>
</template>

<style lang="scss">
.my-tabs {
  height: 200px;

  .okUi-tab {
    padding: 20px;
    font-size: 30px;
    font-weight: bold;
  }
}
</style>
```

:::

## Tabs参数

| 参数          | 类型                                  | 默认 | 说明                                |
| ------------- | ------------------------------------- | ---- | ----------------------------------- |
| v-model       | [ModelValueType](#modelvaluetype)     | null | 绑定值，选中选项卡的 name           |
| type          | [ITabsType](#itabstype)               | `''` | 风格类型                            |
| custom-width  | string                                | `''` | Tabs 根节点宽度，接受任意 CSS width |
| css-class     | string                                | `''` | Tabs 根节点附加 class               |
| before-change | [BeforeChangeType](#beforechangetype) | null | 切换前守卫；返回 `false` 时阻止切换 |
| tab-position  | [ITabPositionType](#itabpositiontype) | top  | 选项卡所在位置                      |

## Tabs事件

| 事件   | 类型                                     | 说明                  |
| ------ | ---------------------------------------- | --------------------- |
| change | `(activeName: string \| number) => void` | activeName 改变时触发 |

## tabs类型定义

### ModelValueType

```ts
export type ModelValueType = string | number | null
```

### ITabsType

```ts
export type ITabsType = '' | 'card' | 'border-card'
```

### ITabPositionType

```ts
export type ITabPositionType = 'top' | 'right' | 'bottom' | 'left'
```

### BeforeChangeType

```ts
export type Active = string | number | null
export type BeforeChangeType = (id: Active) => boolean
```

## Tabs插槽

默认插槽

## Tab参数

| 参数     | 类型                    | 默认  | 说明                                              |
| -------- | ----------------------- | ----- | ------------------------------------------------- |
| label    | [LabelType](#labeltype) | -     | 选项卡标题                                        |
| name     | [NameType](#nametype)   | -     | 与选项卡绑定值 value 对应的标识符，表示选项卡别名 |
| disabled | boolean                 | false | 是否禁用该选项卡                                  |

## tab类型定义

### LabelType

```ts
export type LabelType = string | number
```

### NameType

```ts
export type NameType = string | number
```

## Tab插槽

| 插槽名 | 说明       |
| ------ | ---------- |
| title  | 标签页标题 |
| -      | 默认插槽   |

## 样式定制

根节点支持 `class` 和 `ui.root`。设置 `unstyled` 可关闭默认外观，保留交互。

- `CcTabs` 支持 `ui.nav`、`ui.tab`。
- `CcTab` 支持 `ui.root`。
