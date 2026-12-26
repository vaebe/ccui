<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'
import MessageItem from '@vaebe/ccui/ui/message/src/message-item'
import NotificationItem from '@vaebe/ccui/ui/notification/src/notification-item'
import { useConfig } from '@vaebe/ccui/ui/config-provider'
import { clamp } from '@vaebe/ccui/ui/util'

defineProps<{ slug: string }>()
const frame = ref<HTMLElement>()
const sample = ref<HTMLElement>()
const scale = ref(1)
let observer: ResizeObserver | undefined
onMounted(() => {
  const container = frame.value!
  const content = sample.value!
  observer = new ResizeObserver(() => {
    scale.value = Math.min(
      1,
      (container.clientWidth - 24) / content.offsetWidth,
      (container.clientHeight - 20) / content.offsetHeight,
    )
  })
  observer.observe(container)
  observer.observe(content)
})
onUnmounted(() => observer?.disconnect())

const options = [
  { label: '设计', value: 'design' },
  { label: '开发', value: 'dev' },
]
const menu = [
  { key: 'home', label: '首页' },
  { key: 'docs', label: '文档' },
  { key: 'about', label: '关于' },
]
const files = [
  { key: 'a', title: '文档' },
  { key: 'b', title: '图标' },
]
const rows = [
  { key: 1, name: '设计', count: 3 },
  { key: 2, name: '开发', count: 5 },
]
const config = useConfig()
const logo = withBase('/logo.svg')
</script>

<template>
  <div ref="frame" inert aria-hidden="true" class="preview" :data-preview="slug">
    <div ref="sample" class="sample vp-raw" :style="{ transform: 'scale(' + scale + ')' }">
      <c-border-beam
        v-if="slug === 'border-beam'"
        class="tile"
        :size="38"
        :border-width="2"
        :border-radius="10"
        :duration="4"
      >
        CCUI
      </c-border-beam>
      <c-space v-else-if="slug === 'button'"><c-button type="primary">确认</c-button><c-button>取消</c-button></c-space>
      <c-button-3d v-else-if="slug === 'button-3d'" type="primary">开始使用</c-button-3d>
      <c-space v-else-if="slug === 'checkable-tag'"
        ><c-checkable-tag checked>设计</c-checkable-tag><c-checkable-tag>开发</c-checkable-tag></c-space
      >
      <c-dropdown v-else-if="slug === 'dropdown'" :items="menu" :teleported="false">
        <c-button icon-position="end">
          更多操作
          <template #icon><c-icon name="ChevronDown" :size="16" /></template>
        </c-button>
      </c-dropdown>
      <c-float-button v-else-if="slug === 'float-button'" style="position: relative; inset: auto"
        ><template #icon><c-icon name="HelpCircle" /></template
      ></c-float-button>
      <c-space v-else-if="slug === 'icon'" :size="18"
        ><c-icon v-for="name in ['Heart', 'Sparkles', 'Search']" :key="name" :name="name" :size="24"
      /></c-space>
      <c-space v-else-if="slug === 'tag'"
        ><c-tag color="green">Vue</c-tag><c-tag color="blue">CSS</c-tag><c-tag color="orange">TS</c-tag></c-space
      >
      <c-typography v-else-if="slug === 'typography'"
        ><c-typography-title :level="3">排版 Typography</c-typography-title
        ><c-typography-text>正文与强调文本</c-typography-text></c-typography
      >
      <c-divider v-else-if="slug === 'divider'" class="wide">分隔</c-divider>
      <c-flex v-else-if="slug === 'flex'" :gap="8" align="center"
        ><div v-for="n in 3" :key="n" class="block" :style="{ height: 24 * n + 'px' }">{{ n }}</div></c-flex
      >
      <c-row v-else-if="slug === 'grid'" :gutter="6" class="wide"
        ><c-col v-for="n in [6, 12, 6]" :span="n"
          ><div class="block">{{ n }}</div></c-col
        ></c-row
      >
      <c-layout v-else-if="slug === 'layout'" class="wide"
        ><c-layout-header class="block">Header</c-layout-header
        ><c-layout-content class="block">Content</c-layout-content></c-layout
      >
      <c-masonry v-else-if="slug === 'masonry'" :columns="3" :gutter="6" class="wide"
        ><div v-for="(height, i) in [30, 56, 40, 54, 28, 44]" :key="i" class="block" :style="{ height: height + 'px' }"
      /></c-masonry>
      <c-space v-else-if="slug === 'space'" :size="12"
        ><c-button v-for="n in 3" :key="n">{{ n }}</c-button></c-space
      >
      <c-space-compact v-else-if="slug === 'space-compact'"
        ><c-button v-for="n in 3" :key="n">{{ n }}</c-button></c-space-compact
      >
      <c-splitter v-else-if="slug === 'splitter'" class="wide" style="height: 72px"
        ><c-splitter-panel default-size="36%"><div class="block">左</div></c-splitter-panel
        ><c-splitter-panel><div class="block">右</div></c-splitter-panel></c-splitter
      >
      <c-affix v-else-if="slug === 'affix'" :target="() => frame"><c-button type="primary">固定按钮</c-button></c-affix>
      <c-anchor
        v-else-if="slug === 'anchor'"
        :items="[
          { href: '#start', title: '快速开始' },
          { href: '#api', title: 'API' },
        ]"
      />
      <c-breadcrumb v-else-if="slug === 'breadcrumb'"
        ><c-breadcrumb-item v-for="item in menu" :key="item.key">{{ item.label }}</c-breadcrumb-item></c-breadcrumb
      >
      <c-menu
        v-else-if="slug === 'menu'"
        mode="horizontal"
        :selected-keys="['home']"
        :items="menu"
        style="width: 270px"
      />
      <c-pagination v-else-if="slug === 'pagination'" :current="2" :total="30" />
      <c-steps
        v-else-if="slug === 'steps'"
        size="small"
        style="width: 310px"
        :current="1"
        :items="[{ title: '创建' }, { title: '审核' }, { title: '完成' }]"
      />
      <c-tabs v-else-if="slug === 'tabs'" model-value="home"
        ><c-tab v-for="item in menu" :key="item.key" :name="item.key" :label="item.label"
      /></c-tabs>
      <c-auto-complete v-else-if="slug === 'auto-complete'" class="wide" :options="options" placeholder="输入关键词" />
      <c-calendar v-else-if="slug === 'calendar'" style="width: 440px" model-value="2026-06-12" />
      <c-cascader
        :clearable="false"
        v-else-if="slug === 'cascader'"
        class="wide"
        :options="[{ label: '产品', value: 'product', children: options }]"
        :model-value="['product', 'design']"
      />
      <c-space v-else-if="slug === 'check-box'"
        ><c-check-box :model-value="true">设计</c-check-box><c-check-box>开发</c-check-box></c-space
      >
      <c-color-picker v-else-if="slug === 'color-picker'" show-text />
      <c-date-picker :clearable="false" v-else-if="slug === 'date-picker'" class="wide" model-value="2026-06-12" />
      <c-form v-else-if="slug === 'form'" :model="{ name: '小林' }" label-width="56px" style="width: 246px"
        ><c-form-item label="姓名"><c-input model-value="小林" /></c-form-item
        ><c-form-item label="通知"><c-switch :model-value="true" /></c-form-item
      ></c-form>
      <c-input v-else-if="slug === 'input'" class="wide" placeholder="请输入内容" />
      <c-input-number v-else-if="slug === 'input-number'" :model-value="12" />
      <c-input-otp v-else-if="slug === 'input-otp'" model-value="684" :length="4" />
      <c-input-search v-else-if="slug === 'input-search'" class="wide" placeholder="搜索文档" />
      <c-mentions v-else-if="slug === 'mentions'" class="wide" model-value="@小林 请查收" />
      <c-space v-else-if="slug === 'radio'"
        ><c-radio model-value="a" label="a">设计</c-radio><c-radio model-value="a" label="b">开发</c-radio></c-space
      >
      <c-range-picker
        :clearable="false"
        v-else-if="slug === 'range-picker'"
        :model-value="['2026-06-10', '2026-06-12']"
      />
      <c-rate v-else-if="slug === 'rate'" :model-value="4" />
      <c-segmented v-else-if="slug === 'segmented'" model-value="周" :options="['日', '周', '月']" />
      <c-select v-else-if="slug === 'select'" class="wide" model-value="design" :options="options" />
      <c-slider v-else-if="slug === 'slider'" class="wide" :model-value="62" />
      <c-space v-else-if="slug === 'switch'" :size="16"><c-switch :model-value="true" /><c-switch /></c-space>
      <c-textarea v-else-if="slug === 'textarea'" class="wide" placeholder="请输入描述" :rows="2" />
      <c-time-picker :clearable="false" v-else-if="slug === 'time-picker'" class="wide" model-value="09:30:00" />
      <c-time-range-picker
        :clearable="false"
        v-else-if="slug === 'time-range-picker'"
        :model-value="['09:30:00', '11:00:00']"
      />
      <c-transfer
        v-else-if="slug === 'transfer'"
        :data-source="files"
        :target-keys="['b']"
        :titles="['可选', '已选']"
      />
      <c-tree-select
        :clearable="false"
        v-else-if="slug === 'tree-select'"
        class="wide"
        :tree-data="options"
        model-value="design"
      />
      <c-upload v-else-if="slug === 'upload'"
        ><c-button><c-icon name="Upload" /> 上传文件</c-button></c-upload
      >
      <c-avatar v-else-if="slug === 'avatar'" name="林舟" :size="48" />
      <c-badge v-else-if="slug === 'badge'" :count="5"><c-avatar name="林舟" /></c-badge>
      <c-badge-ribbon v-else-if="slug === 'badge-ribbon'" text="推荐"
        ><c-card class="wide">入门指南</c-card></c-badge-ribbon
      >
      <c-card v-else-if="slug === 'card'" header="项目动态" class="wide">更新了 3 份文档</c-card>
      <c-card v-else-if="slug === 'card-meta'" style="width: 238px"
        ><c-card-meta title="设计团队" description="12 位成员"
          ><template #avatar><c-avatar name="林舟" /></template></c-card-meta
      ></c-card>
      <c-carousel v-else-if="slug === 'carousel'" class="wide" style="height: 90px" :autoplay="false"
        ><div v-for="n in 3" :key="n" class="block">{{ n }}</div></c-carousel
      >
      <c-collapse v-else-if="slug === 'collapse'" class="wide"
        ><c-collapse-item name="a" title="基础设置" /><c-collapse-item name="b" title="更多设置"
      /></c-collapse>
      <c-descriptions
        class="wide"
        v-else-if="slug === 'descriptions'"
        :column="1"
        :items="[
          { label: '姓名', value: '林舟' },
          { label: '团队', value: '设计' },
        ]"
      />
      <c-empty v-else-if="slug === 'empty'" description="暂无数据" />
      <c-image v-else-if="slug === 'image'" :src="logo" width="64" alt="CCUI" />
      <c-image-preview
        v-else-if="slug === 'image-preview'"
        :items="[
          { src: logo, alt: 'CCUI' },
          { src: logo, alt: 'CCUI' },
        ]"
      />
      <c-table
        v-else-if="slug === 'table'"
        :data-source="rows"
        :columns="[
          { title: '团队', dataIndex: 'name', key: 'name' },
          { title: '人数', dataIndex: 'count', key: 'count' },
        ]"
        :pagination="false"
        bordered
        style="width: 240px"
      />
      <c-table v-else-if="slug.startsWith('table-')" :data-source="rows" :pagination="false" style="width: 240px">
        <c-table-column-group v-if="slug === 'table-column-group'" title="团队信息">
          <c-table-column title="团队" data-index="name" column-key="name" />
          <c-table-column title="人数" data-index="count" column-key="count" />
        </c-table-column-group>
        <template v-else>
          <c-table-column title="团队" data-index="name" column-key="name" />
          <c-table-column title="人数" data-index="count" column-key="count" :sorter="true" />
        </template>
        <c-table-summary v-if="slug === 'table-summary'"
          ><tr>
            <td>合计</td>
            <td>8</td>
          </tr></c-table-summary
        >
      </c-table>
      <c-timeline v-else-if="slug === 'timeline'"
        ><c-timeline-item>创建项目</c-timeline-item><c-timeline-item>邀请成员</c-timeline-item></c-timeline
      >
      <c-tree
        v-else-if="slug === 'tree'"
        :data="[{ key: 'root', title: '项目', children: files }]"
        default-expand-all
      />
      <c-watermark v-else-if="slug === 'watermark'" content="CCUI" :gap="[24, 20]" style="width: 240px; height: 120px"
        ><div style="height: 120px"
      /></c-watermark>
      <c-alert v-else-if="slug === 'alert'" type="success" message="保存成功" show-icon class="wide" />
      <iframe
        v-else-if="slug === 'drawer' || slug === 'modal'"
        :src="
          withBase(`/overlay-preview.html?kind=${slug}&mode=${config.theme?.mode}&palette=${config.theme?.palette}`)
        "
        :title="slug"
        loading="lazy"
        tabindex="-1"
        width="480"
        height="280"
      />
      <MessageItem
        v-else-if="slug === 'message'"
        id="example-message"
        content="保存成功"
        type="success"
        :duration="0"
      />
      <NotificationItem
        v-else-if="slug === 'notification'"
        id="example-notification"
        title="更新完成"
        description="3 份文档已同步"
        type="success"
        :duration="0"
      />
      <c-popconfirm v-else-if="slug === 'popconfirm'" title="确认删除？" visible :teleported="false" trigger="manual"
        ><c-button>删除</c-button></c-popconfirm
      >
      <c-popover
        v-else-if="slug === 'popover'"
        title="详细信息"
        content="项目已更新"
        visible
        :teleported="false"
        trigger="manual"
        ><c-button>查看</c-button></c-popover
      >
      <c-progress v-else-if="slug === 'progress'" class="wide" :percent="65" />
      <c-result v-else-if="slug === 'result'" status="success" title="提交成功" />
      <c-skeleton v-else-if="slug === 'skeleton'" class="wide" avatar />
      <c-skeleton-node v-else-if="slug === 'skeleton-node'"><c-icon name="Image" :size="24" /></c-skeleton-node>
      <c-spin v-else-if="slug === 'spin'" />
      <c-tooltip v-else-if="slug === 'tooltip'" visible trigger="manual" :teleported="false" content="复制到剪贴板"
        ><c-button>复制</c-button></c-tooltip
      >
      <c-config-provider v-else-if="slug === 'config-provider'" :theme="{ palette: 'clay', mode: 'light' }"
        ><c-button type="primary">局部主题</c-button></c-config-provider
      >
      <c-typography-text v-else-if="slug === 'util'">clamp(12, 0, 10) = {{ clamp(12, 0, 10) }}</c-typography-text>
      <c-space v-else-if="slug === 'theme'"
        ><c-config-provider v-for="mode in ['light', 'dark'] as const" :key="mode" :theme="{ mode }"
          ><c-button type="primary">{{ mode === 'dark' ? '深色' : '浅色' }}</c-button></c-config-provider
        ></c-space
      >
    </div>
  </div>
</template>

<style scoped>
.preview {
  position: absolute;
  inset: 0 0 auto;
  height: var(--preview-height);
  display: grid;
  place-items: center;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  overflow: hidden;
  isolation: isolate;
  pointer-events: none;
  background: var(--vp-c-bg-soft);
}
.sample {
  width: max-content;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  line-height: 1.5;
  color: var(--ccui-text);
}
.sample .wide {
  width: 176px;
}
.sample iframe {
  border: 0;
  max-width: none;
}
.tile {
  padding: 14px 36px;
  background: var(--ccui-input);
  box-shadow: inset 0 0 0 1px var(--ccui-border);
}
.block {
  display: grid;
  place-items: center;
  min-width: 36px;
  height: 100%;
  min-height: 36px;
  border-radius: 4px;
  background: var(--ccui-selected);
  color: var(--ccui-text);
}
.block:nth-child(even) {
  background: var(--ccui-primary);
  color: var(--ccui-on-primary);
}
.sample :deep(.ccui-calendar__day-box--day) {
  height: 36px;
}
.sample :deep(.ccui-layout) {
  flex-direction: column;
  gap: 4px;
}
.sample :deep(.ccui-layout-header) {
  min-height: 32px;
  line-height: 32px;
}
.sample :deep(.ccui-layout-content) {
  height: 54px;
}
/* Keep both the trigger and panel in the measured area even when Floating UI flips. */
.sample :deep(:is(.ccui-tooltip, .ccui-popover)) {
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 10px;
}
.sample :deep(:is(.ccui-tooltip__popper, .ccui-popover__popper)) {
  position: relative !important;
  transform: none !important;
}
.sample :deep(:is(.ccui-tooltip__arrow, .ccui-popover__arrow)) {
  top: auto !important;
  bottom: -4px !important;
  left: calc(50% - 4px) !important;
}
</style>
