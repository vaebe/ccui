<script setup lang="ts">
import { ref } from 'vue'
import { CcAlert } from '@ccui/alert'
import { CcAvatar } from '@ccui/avatar'
import { CcBadge } from '@ccui/badge'
import { CcBadgeRibbon } from '@ccui/badge-ribbon'
import { CcBorderBeam } from '@ccui/border-beam'
import { CcBreadcrumb, CcBreadcrumbItem } from '@ccui/breadcrumb'
import { CcButton, CcButtonGroup } from '@ccui/button'
import { CcButton3d } from '@ccui/button-3d'
import { CcCard } from '@ccui/card'
import { CcCardMeta } from '@ccui/card-meta'
import { CcConfigProvider } from '@ccui/config-provider'
import { CcDescriptions, CcDescriptionsItem } from '@ccui/descriptions'
import { CcDivider } from '@ccui/divider'
import { CcEmpty } from '@ccui/empty'
import { CcFlex } from '@ccui/flex'
import { CcCol, CcRow } from '@ccui/grid'
import { CcIcon } from '@ccui/icon'
import { CcContent, CcFooter, CcHeader, CcLayout, CcSider } from '@ccui/layout'
import { CcProgress } from '@ccui/progress'
import { CcResult } from '@ccui/result'
import { CcSkeleton } from '@ccui/skeleton'
import { CcSkeletonNode } from '@ccui/skeleton-node'
import { CcPanel, CcSplitter } from '@ccui/splitter'
import { CcSpace } from '@ccui/space'
import { CcSpaceCompact } from '@ccui/space-compact'
import { CcSpin } from '@ccui/spin'
import { CcSteps } from '@ccui/steps'
import { CcTag } from '@ccui/tag'
import { CcTimeline, CcTimelineItem } from '@ccui/timeline'
import { CcLink, CcParagraph, CcText, CcTitle, CcTypography } from '@ccui/typography'
import { CcWatermark } from '@ccui/watermark'

const plainCard = ref(false)
const buttonClicks = ref(0)
const alertCloses = ref(0)
const currentStep = ref(1)
const iconClicks = ref(0)
const siderCollapsed = ref(false)
const tagClosed = ref(false)
const motion = ref(true)

/** 直接修改祖先 class，确保 BorderBeam 只能通过真实 border-box 变化感知边框更新。 */
function widenBorderBeamHost(): void {
  document.querySelector('[data-testid="border-beam-dynamic-wrap"]')?.classList.add('is-wide')
}
</script>

<template>
  <section class="display-fixtures" data-testid="display-fixtures">
    <section data-testid="display-feedback">
      <CcAlert
        type="warning"
        message="Storage almost full"
        description="Remove unused files"
        show-icon
        closable
        @close="alertCloses++"
      />
      <output data-testid="alert-close-count">{{ alertCloses }}</output>
      <CcProgress :percent="42" />
      <CcResult status="success" title="Payment complete" sub-title="Receipt is ready" />
      <CcSpin tip="Loading preview"><div>Preview content</div></CcSpin>
    </section>

    <section data-testid="display-identity">
      <cc-avatar name="Ada Lovelace" :width="48" :height="48" />
      <cc-badge :count="120"><span>Inbox</span></cc-badge>
      <button @click="motion = false">Disable motion</button>
      <cc-config-provider :motion="motion">
        <cc-tag color="processing">Processing</cc-tag>
        <cc-badge status="processing" />
      </cc-config-provider>
      <cc-badge-ribbon text="Featured" placement="end"><div>Ribbon content</div></cc-badge-ribbon>
      <cc-border-beam color="#1677ff"><div>Beam content</div></cc-border-beam>
      <cc-border-beam as-child :count="3" border-width="2px">
        <div
          data-testid="border-beam-child-host"
          style="position: relative; overflow: hidden; border: 2px solid transparent; border-radius: 12px 12px 0 0"
        >
          Clipped beam content
        </div>
      </cc-border-beam>
      <div class="border-beam-dynamic-wrap" data-testid="border-beam-dynamic-wrap">
        <button type="button" @click="widenBorderBeamHost">Widen beam border</button>
        <cc-border-beam as-child>
          <div class="border-beam-dynamic-host" data-testid="border-beam-dynamic-host">Dynamic beam content</div>
        </cc-border-beam>
      </div>
      <cc-tag v-if="!tagClosed" color="success" closable @close="tagClosed = true">Stable</cc-tag>
    </section>

    <section data-testid="display-navigation">
      <CcBreadcrumb>
        <CcBreadcrumbItem href="/home">Home</CcBreadcrumbItem>
        <CcBreadcrumbItem>Components</CcBreadcrumbItem>
      </CcBreadcrumb>
      <CcSteps
        v-model:current="currentStep"
        type="navigation"
        :items="[
          { title: 'Account', description: 'Create account' },
          { title: 'Profile', description: 'Add profile' },
          { title: 'Done', description: 'Finish setup' },
        ]"
      />
      <cc-timeline>
        <cc-timeline-item color="green">Project created</cc-timeline-item>
        <cc-timeline-item type="warning">Review requested</cc-timeline-item>
      </cc-timeline>
    </section>

    <section data-testid="display-actions">
      <cc-button-group size="small">
        <cc-button type="primary" @click="buttonClicks++">Primary action</cc-button>
        <cc-button disabled>Unavailable action</cc-button>
      </cc-button-group>
      <cc-button-3d type="success" @click="buttonClicks++">3D action</cc-button-3d>
      <output data-testid="display-button-clicks">{{ buttonClicks }}</output>
      <cc-icon aria-label="Settings icon" size="24px" color="rgb(255, 0, 0)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4z" /></svg>
      </cc-icon>
      <cc-icon aria-label="Clickable icon" clickable @click="iconClicks++">+</cc-icon>
      <output data-testid="icon-click-count">{{ iconClicks }}</output>
    </section>

    <section data-testid="display-content">
      <button type="button" @click="plainCard = !plainCard">Toggle card style</button>
      <cc-config-provider :theme="{ mode: 'dark', token: { text: '#ededab' } }">
        <cc-card header="Release notes" :unstyled="plainCard" :ui="{ body: 'release-body' }">
          <cc-card-meta title="Version 2" description="A stable release" />
        </cc-card>
      </cc-config-provider>
      <cc-descriptions title="User profile" bordered :column="2">
        <cc-descriptions-item label="Name">Grace Hopper</cc-descriptions-item>
        <cc-descriptions-item label="Role">Admiral</cc-descriptions-item>
      </cc-descriptions>
      <cc-divider>More content</cc-divider>
      <CcEmpty description="Nothing to display" />
    </section>

    <section data-testid="display-layout">
      <cc-flex justify="space-between" align="center" :gap="12"><span>Flex A</span><span>Flex B</span></cc-flex>
      <cc-row :gutter="16"><cc-col :span="8">Column A</cc-col><cc-col :span="16">Column B</cc-col></cc-row>
      <cc-layout>
        <cc-header>Site header</cc-header>
        <cc-layout>
          <cc-sider v-model:collapsed="siderCollapsed" :width="160" :collapsed-width="64" collapsible breakpoint="md">
            Side navigation
          </cc-sider>
          <cc-content>Page content</cc-content>
        </cc-layout>
        <cc-footer>Site footer</cc-footer>
      </cc-layout>
      <cc-space direction="vertical" :size="12"><span>Space A</span><span>Space B</span></cc-space>
      <cc-space-compact><cc-button>Compact A</cc-button><cc-button>Compact B</cc-button></cc-space-compact>
      <output data-testid="sider-collapsed">{{ siderCollapsed }}</output>
    </section>

    <section data-testid="reading-layout" style="width: min(600px, 80vw); padding: 0; border: 0">
      <cc-splitter style="height: 180px">
        <cc-panel default-size="30%" min="20%" max="50%" :ui="{ root: 'left-pane' }">Notes</cc-panel>
        <cc-panel>
          <cc-content>
            <cc-flex wrap :gap="8"
              ><span style="width: 100px">Actions</span><span style="width: 100px">History</span></cc-flex
            >
            <cc-paragraph :ellipsis="{ rows: 2, expandable: true }">{{ 'longword'.repeat(50) }}</cc-paragraph>
          </cc-content>
        </cc-panel>
      </cc-splitter>
    </section>

    <section data-testid="display-loading">
      <CcSkeleton active avatar :paragraph="{ rows: 2 }" />
      <CcSkeletonNode active width="80px" height="24px"><span>CcSkeleton custom node</span></CcSkeletonNode>
    </section>

    <section data-testid="display-typography">
      <cc-typography>
        <cc-title :level="3">Typography title</cc-title>
        <cc-text strong>Strong text</cc-text>
        <cc-paragraph code>const answer = 42</cc-paragraph>
        <cc-link href="#display-target" target="_self">Documentation link</cc-link>
      </cc-typography>
    </section>

    <section id="display-target" data-testid="display-watermark">
      <cc-watermark content="CCUI E2E"><div>Protected document</div></cc-watermark>
    </section>
  </section>
</template>

<style scoped>
.display-fixtures {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
}

.display-fixtures > section {
  min-width: 0;
  padding: 16px;
  border: 1px solid #dbe3ee;
  border-radius: 10px;
  background: #fff;
}

[data-testid='display-feedback'],
[data-testid='display-navigation'],
[data-testid='display-content'],
[data-testid='display-layout'],
[data-testid='display-loading'],
[data-testid='display-typography'] {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

[data-testid='display-identity'],
[data-testid='display-actions'] {
  display: flex;
  align-items: center;
  align-content: flex-start;
  flex-wrap: wrap;
  gap: 24px;
}

[data-testid='display-watermark'] {
  min-height: 120px;
}

.border-beam-dynamic-host {
  position: relative;
  box-sizing: content-box;
  width: 160px;
  padding: 8px;
  border: 2px solid transparent;
}

.border-beam-dynamic-wrap.is-wide .border-beam-dynamic-host {
  border-width: 6px;
}
</style>
