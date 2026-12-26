<script setup lang="ts">
import { withBase } from 'vitepress'
import { ArrowRight, Bot, Grid, Layers, Sparkles } from '@vaebe/ccui-icons'
import { sections } from '../../config/nav'

const symbols = [Layers, Bot, Grid]
</script>

<template>
  <main class="home">
    <header>
      <div>
        <p class="eyebrow">CCUI 3.0 &nbsp; / &nbsp; Vue 3 + TypeScript</p>
        <h1>为个人 AI 助手<br />打造的组件库</h1>
        <p>从第一条消息到任务完成，用 Vue 搭建你的智能工作台。</p>
        <a class="start" :href="withBase('/quick-start')">快速开始 <ArrowRight :size="18" /></a>
      </div>
      <div class="pattern" aria-hidden="true"><Sparkles :size="60" /></div>
    </header>
    <nav aria-label="组件目录">
      <a v-for="(item, i) in sections" :key="item.link" :href="withBase(item.link)" :aria-label="item.text">
        <component :is="symbols[i]" :size="26" />
        <strong>{{ item.text }} <ArrowRight :size="18" /></strong>
        <span>{{ item.description }}</span>
      </a>
    </nav>
  </main>
</template>

<style scoped>
.home {
  max-width: 1160px;
  margin: auto;
  padding: clamp(42px, 8vw, 100px) 28px 56px;
  color: var(--vp-c-text-1);
}
header {
  display: grid;
  grid-template-columns: 3fr 2fr;
  align-items: center;
  gap: 32px;
}
.eyebrow {
  font: 600 14px var(--vp-font-family-mono);
  letter-spacing: 0.04em;
  color: var(--vp-c-brand-1);
}
h1 {
  margin: 20px 0;
  font-size: clamp(36px, 5.3vw, 72px);
  line-height: 1.16;
  font-weight: 700;
  letter-spacing: -0.04em;
}
p,
nav span {
  color: var(--vp-c-text-2);
  line-height: 1.7;
}
.start {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: var(--ccui-on-primary);
  margin-top: 28px;
  padding: 10px 20px;
  font-weight: 600;
}
.start:hover {
  opacity: 0.85;
}
.pattern {
  display: grid;
  place-items: center;
  position: relative;
  isolation: isolate;
  height: 320px;
  background: radial-gradient(var(--vp-c-divider) 1px, transparent 1.5px) center / 16px 16px;
  color: var(--ccui-on-primary);
}
.pattern::before,
.pattern::after {
  content: '';
  position: absolute;
  z-index: -1;
  width: 46%;
  aspect-ratio: 1.2;
  border-radius: 30% 30% 30% 4%;
  background: var(--vp-c-brand-1);
}
.pattern::before {
  transform: translate(-19%, -22%) rotate(-12deg);
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}
.pattern::after {
  transform: rotate(8deg);
}
nav {
  margin-top: clamp(40px, 7vw, 88px);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
nav a {
  padding: 26px;
  background: var(--vp-c-bg-soft);
  border-radius: 16px;
  color: var(--vp-c-brand-1);
}
nav a:hover {
  background: var(--vp-c-default-2);
}
strong {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 20px 0 6px;
  font-size: 20px;
}
nav span {
  font-size: 14px;
}
@media (max-width: 760px) {
  header,
  nav {
    grid-template-columns: 1fr;
  }
  .pattern {
    display: none;
  }
}
</style>
