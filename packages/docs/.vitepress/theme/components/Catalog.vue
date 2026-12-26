<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { Search } from '@vaebe/ccui-icons'
import ComponentPreview from './ComponentPreview'

type Group = { text: string; items: { text: string; link: string }[] }
const { theme } = useData<{ sidebar: Record<string, Group[]> }>()
const search = ref('')
const normalize = (text: string) => text.toLowerCase().replace(/[\s-]/g, '')
const groups = computed(() => {
  const query = normalize(search.value)
  return theme.value.sidebar['/components/']
    .slice(1)
    .map((group) => ({
      text: group.text,
      items: group.items
        .map((item) => {
          const slug = item.link.split('/')[2]
          const [name, ...label] = (slug === 'theme' ? 'Theme 主题定制' : item.text).split(' ')
          return { ...item, slug, name, label: label.join(' ') }
        })
        .filter((item) => [group.text, item.text, item.slug].some((value) => normalize(value).includes(query))),
    }))
    .filter((group) => group.items.length)
})
const count = computed(() => groups.value.reduce((sum, group) => sum + group.items.length, 0))
</script>

<template>
  <div class="vp-raw overview">
    <label class="search">
      <Search :size="18" />
      <input v-model="search" type="search" aria-label="搜索组件" placeholder="搜索组件，例如 按钮 或 Button" />
      <span aria-live="polite">{{ count }} 项</span>
    </label>
    <section v-for="group in groups" :key="group.text">
      <h2>
        {{ group.text }} <small>{{ group.items.length }}</small>
      </h2>
      <div class="catalog">
        <a v-for="item in group.items" :key="item.link" :href="withBase(item.link)">
          <ComponentPreview :slug="item.slug" />
          <div>
            <strong>{{ item.name }}</strong> <span>{{ item.label }}</span>
          </div>
        </a>
      </div>
    </section>
    <div v-if="!count" class="empty">没有匹配的组件 <button @click="search = ''">清空搜索</button></div>
  </div>
</template>

<style scoped>
.overview {
  --ink: var(--ccui-primary, var(--vp-c-text-1));
  --paper: var(--vp-c-bg);
  --muted: color-mix(in srgb, var(--ink) 36%, var(--paper));
  --soft: color-mix(in srgb, var(--ink) 11%, var(--paper));
  --edge: var(--vp-c-divider);
}
.search {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  height: 44px;
  margin: 24px 0;
  border: 1px solid var(--edge);
  border-radius: 10px;
  color: var(--vp-c-text-2);
}
.search:focus-within {
  border-color: var(--ink);
}
input {
  flex: 1;
  min-width: 0;
  outline: 0;
  font-size: 14px;
  color: var(--vp-c-text-1);
}
.overview h2 {
  padding: 0;
  border: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 36px 0 16px;
  font-size: 19px;
  font-weight: 600;
}
small,
span {
  font-size: 13px;
  font-weight: 400;
  color: var(--vp-c-text-2);
}
.catalog {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 202px), 1fr));
  gap: 16px;
}
.catalog a {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--edge);
  border-radius: 12px;
  color: var(--vp-c-text-1);
  background: var(--paper);
}
.catalog a > div {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 8px;
  padding: 11px 14px;
  border-top: 1px solid var(--edge);
  font-size: 14px;
  line-height: 22px;
}
.catalog svg {
  width: 100%;
  height: 122px;
  padding: 7px;
  background: var(--vp-c-bg-soft);
  font-family: var(--vp-font-family-base);
}
.catalog a:is(:hover, :focus-visible) {
  border-color: var(--muted);
  box-shadow: 0 4px 14px rgb(0 0 0 / 6%);
}
.empty {
  text-align: center;
  padding: 40px 0;
}
.empty button {
  text-decoration: underline;
  margin-left: 10px;
}
@media (prefers-reduced-motion: no-preference) {
  .catalog a {
    transition:
      border-color 0.16s,
      box-shadow 0.16s;
  }
}
@media (max-width: 510px) {
  .catalog {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .catalog svg {
    height: 94px;
  }
  .catalog a > div {
    flex-direction: column;
    padding: 9px;
    overflow-wrap: anywhere;
  }
}
</style>
