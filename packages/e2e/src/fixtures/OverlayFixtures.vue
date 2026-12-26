<script setup lang="ts">
import { ref } from 'vue'
import { CcButton } from '@ccui/button'
import { CcConfigProvider } from '@ccui/config-provider'
import { CcDrawer } from '@ccui/drawer'
import { CcDropdown } from '@ccui/dropdown'
import { CcMessage } from '@ccui/message'
import { CcModal } from '@ccui/modal'
import { CcNotification } from '@ccui/notification'
import { CcPopconfirm } from '@ccui/popconfirm'
import { CcPopover } from '@ccui/popover'
import { CcTooltip } from '@ccui/tooltip'
import { CcUpload } from '@ccui/upload'
import type { CustomRequestOptions, UploadFile } from '@ccui/upload/src/upload-types'

const dropdownSelection = ref('none')
const persistentDropdownSelection = ref('none')
const confirmation = ref('pending')
const focusConfirmation = ref('pending')
const manualPopover = ref(false)
const darkInside = ref(true)
const manualTooltip = ref(false)

const modalVisible = ref(false)
const strictModalVisible = ref(false)
const destroyModalVisible = ref(false)
const parentModalVisible = ref(false)
const childModalVisible = ref(false)
const modalResult = ref('pending')

const drawerVisible = ref(false)
const strictDrawerVisible = ref(false)
const destroyDrawerVisible = ref(false)
const parentDrawerVisible = ref(false)
const childDrawerVisible = ref(false)
const drawerResult = ref('pending')

const messageCloseResult = ref('pending')
const notificationCloseResult = ref('pending')
let savedMessage: { close: () => void } | undefined
let savedNotification: { close: () => void } | undefined

const successfulUploadFiles = ref<UploadFile[]>([])
const failedUploadFiles = ref<UploadFile[]>([])
const progressingUploadFiles = ref<UploadFile[]>([])
const guardedUploadFiles = ref<UploadFile[]>([])
const limitedUploadFiles = ref<UploadFile[]>([])
const acceptedUploadFiles = ref<UploadFile[]>([])
const successfulRequest = ref('pending')
const guardedUploadReject = ref('none')
const limitedUploadReject = ref('none')

const dropdownItems = [
  { key: 'edit', label: 'Edit record' },
  { key: 'delete', label: 'Delete record', danger: true },
  { key: 'disabled', label: 'Disabled record', disabled: true },
]

function showMessage(type: 'info' | 'success' | 'warning' | 'error' | 'loading') {
  CcMessage[type](`E2E ${type} message`, 0)
}

function showMessagePlacements() {
  CcMessage.open({ content: 'Message top left', placement: 'topLeft', duration: 0 })
  CcMessage.open({ content: 'Message bottom right', placement: 'bottomRight', duration: 0 })
}

function showMessageMaxCount() {
  CcMessage.config({ maxCount: 2 })
  CcMessage.info('Message oldest', 0)
  CcMessage.info('Message middle', 0)
  CcMessage.info('Message newest', 0)
}

function showClosableMessage() {
  CcMessage.open({
    content: 'Closable message',
    duration: 0,
    showClose: true,
    onClose: () => (messageCloseResult.value = 'closed'),
  })
}

function showStatusMessage() {
  CcMessage.open({ content: 'Polite message', duration: 0, role: 'status' })
}

function showSavedMessage() {
  savedMessage = CcMessage.info('Saved handle message', 0)
}

function showNotification(type: 'info' | 'success' | 'warning' | 'error') {
  CcNotification[type]({
    title: `E2E ${type} notification`,
    description: `${type} notification body`,
    duration: 0,
  })
}

function showNotificationPlacements() {
  CcNotification.info({ title: 'Notification top left', placement: 'topLeft', duration: 0 })
  CcNotification.info({ title: 'Notification bottom', placement: 'bottom', duration: 0 })
}

function showNotificationMaxCount() {
  CcNotification.config({ maxCount: 2 })
  CcNotification.info({ title: 'Notification oldest', duration: 0 })
  CcNotification.info({ title: 'Notification middle', duration: 0 })
  CcNotification.info({ title: 'Notification newest', duration: 0 })
}

function showClosableNotification() {
  CcNotification.info({
    title: 'Closable notification',
    duration: 0,
    onClose: () => (notificationCloseResult.value = 'closed'),
  })
}

function showStatusNotification() {
  CcNotification.open({ title: 'Polite notification', duration: 0, role: 'status' })
}

function showSavedNotification() {
  savedNotification = CcNotification.info({ title: 'Saved handle notification', duration: 0 })
}

function requestHandle() {
  return { abort: () => undefined }
}

function successfulUploadRequest(options: CustomRequestOptions) {
  successfulRequest.value = `${options.file.name}:${options.file.type}`
  queueMicrotask(() => options.onSuccess({ requestId: 'fixture-success' }))
  return requestHandle()
}

function failedUploadRequest(options: CustomRequestOptions) {
  queueMicrotask(() => options.onError(new Error('fixture upload failed')))
  return requestHandle()
}

function progressingUploadRequest(options: CustomRequestOptions) {
  queueMicrotask(() => options.onProgress(42))
  return requestHandle()
}

function allowUpload(file: File) {
  return !file.name.endsWith('.blocked')
}

function recordGuardedUploadReject(file: File, reason: string) {
  guardedUploadReject.value = `${file.name}:${reason}`
}

function recordLimitedUploadReject(file: File, reason: string) {
  limitedUploadReject.value = `${file.name}:${reason}`
}

function uploadState(file?: UploadFile) {
  let response = ''
  if (typeof file?.response === 'string') response = file.response
  if (file?.response && typeof file.response === 'object' && 'requestId' in file.response) {
    response = String(file.response.requestId)
  }
  return `${file?.name ?? 'none'}:${file?.status ?? 'none'}:${file?.percent ?? 0}:${response}`
}
</script>

<template>
  <section class="fixture overlay-components-fixture" data-testid="overlay-components-fixture">
    <h2>Overlay and provider components</h2>

    <CcConfigProvider unstyled :theme="{ mode: 'light' }" data-testid="outer-scope">
      <CcConfigProvider unstyled :theme="{ palette: 'clay', mode: darkInside ? 'dark' : 'light' }" :motion="false">
        <button data-testid="switch-scope" @click="darkInside = !darkInside">Switch theme</button>
        <CcTooltip content="Local tip" :ui="{ popper: 'local-tip' }"><button>Local hint</button></CcTooltip>
        <CcPopover placement="right" :ui="{ popper: 'local-layer' }">
          <button>Local popup</button>
          <template #content><button>Inside popup</button></template>
        </CcPopover>
      </CcConfigProvider>
    </CcConfigProvider>
    <CcConfigProvider unstyled :theme="{ mode: 'dark' }" data-testid="outer-dark">
      <CcConfigProvider unstyled :theme="{ mode: darkInside ? 'light' : 'dark' }">
        <CcDropdown :items="dropdownItems" :ui="{ popper: 'local-menu' }"><button>Local choices</button></CcDropdown>
        <CcPopconfirm title="Local confirm" :ui="{ popper: 'local-confirm' }"
          ><button>Local delete</button></CcPopconfirm
        >
      </CcConfigProvider>
    </CcConfigProvider>
    <CcConfigProvider direction="rtl" :theme="{ algorithm: 'compact', token: { colorPrimary: '#123456' } }">
      <CcButton data-testid="configured-button">Configured button</CcButton>
    </CcConfigProvider>

    <div class="fixture-group" data-testid="modal-fixtures">
      <CcButton
        data-ccui-modal-trigger
        data-testid="open-basic-modal"
        native-type="button"
        @click="modalVisible = true"
      >
        Open basic modal
      </CcButton>
      <CcButton data-testid="open-strict-modal" native-type="button" @click="strictModalVisible = true">
        Open strict modal
      </CcButton>
      <CcButton data-testid="open-destroy-modal" native-type="button" @click="destroyModalVisible = true">
        Open destroy modal
      </CcButton>
      <CcButton data-testid="open-parent-modal" native-type="button" @click="parentModalVisible = true">
        Open parent modal
      </CcButton>
      <CcButton
        data-testid="confirm-short"
        @click="
          CcModal.confirm({
            title: 'Continue?',
            content: 'OK?',
            cancelText: 'Go back',
            okText: 'Continue now',
            onOk: () => {
              modalResult = 'confirmed'
            },
            onCancel: () => {
              modalResult = 'cancelled'
            },
          })
        "
        >Confirm</CcButton
      >
      <output data-testid="modal-visible">{{ modalVisible }}</output>
      <output data-testid="modal-result">{{ modalResult }}</output>

      <CcConfigProvider unstyled :theme="{ mode: 'dark', palette: 'clay' }">
        <cc-modal
          class="sample-modal"
          :ui="{ footer: 'actions' }"
          v-model:visible="modalVisible"
          title="Basic modal"
          ok-text="Save modal"
          cancel-text="Cancel modal"
          @ok="modalResult = 'ok'"
          @cancel="modalResult = 'cancel'"
        >
          <CcButton native-type="button">Modal first action</CcButton>
          <CcButton native-type="button">Modal last action</CcButton>
        </cc-modal>
      </CcConfigProvider>
      <cc-modal
        v-model:visible="strictModalVisible"
        title="Strict modal"
        :closable="false"
        :mask-closable="false"
        :close-on-esc="false"
        :footer="null"
      >
        <CcButton native-type="button" @click="strictModalVisible = false">Close strict modal inside</CcButton>
      </cc-modal>
      <cc-modal v-model:visible="destroyModalVisible" title="Destroy modal" destroy-on-close :footer="null">
        <label>Destroy modal input <input data-testid="destroy-modal-input" /></label>
        <CcButton native-type="button" @click="destroyModalVisible = false">Close destroy modal</CcButton>
      </cc-modal>
      <cc-modal v-model:visible="parentModalVisible" title="Parent modal" :footer="null">
        <CcButton native-type="button" @click="childModalVisible = true">Open child modal</CcButton>
        <CcButton native-type="button" @click="parentModalVisible = false">Close parent modal</CcButton>
        <cc-modal v-model:visible="childModalVisible" title="Child modal" :footer="null">
          <CcButton native-type="button">Child modal action</CcButton>
        </cc-modal>
      </cc-modal>
    </div>

    <div class="fixture-group" data-testid="drawer-fixtures">
      <CcButton data-testid="open-basic-drawer" native-type="button" @click="drawerVisible = true"
        >Open basic drawer</CcButton
      >
      <CcButton data-testid="open-strict-drawer" native-type="button" @click="strictDrawerVisible = true">
        Open strict drawer
      </CcButton>
      <CcButton data-testid="open-destroy-drawer" native-type="button" @click="destroyDrawerVisible = true">
        Open destroy drawer
      </CcButton>
      <CcButton data-testid="open-parent-drawer" native-type="button" @click="parentDrawerVisible = true">
        Open parent drawer
      </CcButton>
      <output data-testid="drawer-visible">{{ drawerVisible }}</output>
      <output data-testid="drawer-result">{{ drawerResult }}</output>

      <CcConfigProvider unstyled :theme="{ mode: 'light', palette: 'graphite' }">
        <cc-drawer v-model:visible="drawerVisible" title="Basic drawer" placement="left" footer="Drawer footer">
          <CcButton native-type="button" @click="drawerResult = 'action'">Drawer action</CcButton>
        </cc-drawer>
      </CcConfigProvider>
      <cc-drawer
        v-model:visible="strictDrawerVisible"
        title="Strict drawer"
        :closable="false"
        :mask-closable="false"
        :close-on-esc="false"
        :footer="null"
      >
        <CcButton native-type="button" @click="strictDrawerVisible = false">Close strict drawer inside</CcButton>
      </cc-drawer>
      <cc-drawer v-model:visible="destroyDrawerVisible" title="Destroy drawer" destroy-on-close>
        <label>Destroy drawer input <input data-testid="destroy-drawer-input" /></label>
        <CcButton native-type="button" @click="destroyDrawerVisible = false">Close destroy drawer</CcButton>
      </cc-drawer>
      <cc-drawer v-model:visible="parentDrawerVisible" title="Parent drawer" :push="{ distance: 120 }">
        <CcButton native-type="button" @click="childDrawerVisible = true">Open child drawer</CcButton>
        <cc-drawer v-model:visible="childDrawerVisible" title="Child drawer">
          <CcButton native-type="button">Child drawer action</CcButton>
        </cc-drawer>
      </cc-drawer>
    </div>

    <div class="fixture-group" data-testid="small-overlay-fixtures">
      <CcDropdown trigger="click" :items="dropdownItems" @select="dropdownSelection = String($event.key)">
        <CcButton native-type="button">Open dropdown</CcButton>
      </CcDropdown>
      <CcDropdown trigger="hover" :items="dropdownItems">
        <CcButton native-type="button">Hover dropdown</CcButton>
      </CcDropdown>
      <CcDropdown trigger="click" :items="dropdownItems" disabled>
        <CcButton native-type="button">Disabled dropdown</CcButton>
      </CcDropdown>
      <CcDropdown
        trigger="click"
        :items="dropdownItems"
        :hide-on-click="false"
        @select="persistentDropdownSelection = String($event.key)"
      >
        <CcButton native-type="button">Persistent dropdown</CcButton>
      </CcDropdown>
      <output data-testid="dropdown-selection">{{ dropdownSelection }}</output>
      <output data-testid="persistent-dropdown-selection">{{ persistentDropdownSelection }}</output>

      <CcPopover title="Popover title" content="Popover body" trigger="click" effect="dark">
        <CcButton native-type="button">Open popover</CcButton>
      </CcPopover>
      <CcPopover title="Focus popover" content="Focus popover body" trigger="focus">
        <CcButton native-type="button">Focus popover trigger</CcButton>
      </CcPopover>
      <CcPopover title="Disabled popover" content="Disabled popover body" trigger="click" disabled>
        <CcButton native-type="button">Disabled popover trigger</CcButton>
      </CcPopover>
      <CcPopover v-model:visible="manualPopover" title="Manual popover" content="Manual popover body" trigger="manual">
        <CcButton native-type="button">Manual popover trigger</CcButton>
      </CcPopover>
      <CcButton native-type="button" @click="manualPopover = !manualPopover">Toggle manual popover</CcButton>

      <CcTooltip content="Helpful tooltip" trigger="hover">
        <CcButton native-type="button">Hover for tooltip</CcButton>
      </CcTooltip>
      <CcTooltip content="Focus tooltip" trigger="focus">
        <CcButton native-type="button">Focus tooltip trigger</CcButton>
      </CcTooltip>
      <CcTooltip content="Click tooltip" trigger="click">
        <CcButton native-type="button">Click tooltip trigger</CcButton>
      </CcTooltip>
      <CcTooltip content="Disabled tooltip" trigger="hover" disabled>
        <CcButton native-type="button">Disabled tooltip trigger</CcButton>
      </CcTooltip>
      <CcTooltip v-model:visible="manualTooltip" content="Manual tooltip" trigger="manual">
        <CcButton native-type="button">Manual tooltip trigger</CcButton>
      </CcTooltip>
      <CcButton native-type="button" @click="manualTooltip = !manualTooltip">Toggle manual tooltip</CcButton>

      <CcPopconfirm
        title="Delete this item?"
        description="This cannot be undone"
        confirm-text="Delete"
        cancel-text="Keep"
        @confirm="confirmation = 'confirmed'"
        @cancel="confirmation = 'cancelled'"
      >
        <CcButton native-type="button">Open confirmation</CcButton>
      </CcPopconfirm>
      <CcPopconfirm title="Disabled confirmation" disabled>
        <CcButton native-type="button">Disabled confirmation trigger</CcButton>
      </CcPopconfirm>
      <CcPopconfirm
        title="Focus confirmation"
        trigger="focus"
        confirm-text="Accept focus confirmation"
        cancel-text="Reject focus confirmation"
        @confirm="focusConfirmation = 'confirmed'"
        @cancel="focusConfirmation = 'cancelled'"
      >
        <CcButton native-type="button">Focus confirmation trigger</CcButton>
      </CcPopconfirm>
      <output data-testid="confirmation-result">{{ confirmation }}</output>
      <output data-testid="focus-confirmation-result">{{ focusConfirmation }}</output>
    </div>

    <div class="fixture-group" data-testid="message-fixtures">
      <CcButton
        v-for="type in ['info', 'success', 'warning', 'error', 'loading']"
        :key="type"
        native-type="button"
        @click="showMessage(type as any)"
      >
        Show {{ type }} message
      </CcButton>
      <CcButton native-type="button" @click="showMessagePlacements">Show message placements</CcButton>
      <CcButton native-type="button" @click="showMessageMaxCount">Show message max count</CcButton>
      <CcButton native-type="button" @click="showClosableMessage">Show closable message</CcButton>
      <CcButton native-type="button" @click="showStatusMessage">Show status message</CcButton>
      <CcButton native-type="button" @click="showSavedMessage">Show saved message</CcButton>
      <CcButton native-type="button" @click="savedMessage?.close()">Close saved message</CcButton>
      <CcButton native-type="button" @click="CcMessage.destroy()">Destroy messages</CcButton>
      <output data-testid="message-close-result">{{ messageCloseResult }}</output>
    </div>

    <div class="fixture-group" data-testid="notification-fixtures">
      <CcButton
        v-for="type in ['info', 'success', 'warning', 'error']"
        :key="type"
        native-type="button"
        @click="showNotification(type as any)"
      >
        Show {{ type }} notification
      </CcButton>
      <CcButton native-type="button" @click="showNotificationPlacements">Show notification placements</CcButton>
      <CcButton native-type="button" @click="showNotificationMaxCount">Show notification max count</CcButton>
      <CcButton native-type="button" @click="showClosableNotification">Show closable notification</CcButton>
      <CcButton native-type="button" @click="showStatusNotification">Show status notification</CcButton>
      <CcButton native-type="button" @click="showSavedNotification">Show saved notification</CcButton>
      <CcButton native-type="button" @click="savedNotification?.close()">Close saved notification</CcButton>
      <CcButton native-type="button" @click="CcNotification.destroy()">Destroy notifications</CcButton>
      <output data-testid="notification-close-result">{{ notificationCloseResult }}</output>
    </div>

    <div class="fixture-group" data-testid="advanced-upload-fixtures">
      <div data-testid="successful-upload-fixture">
        <cc-upload
          accept=".txt,text/plain"
          :custom-request="successfulUploadRequest"
          @update:file-list="successfulUploadFiles = $event"
        />
        <output data-testid="successful-upload-state">{{ uploadState(successfulUploadFiles[0]) }}</output>
        <output data-testid="successful-request">{{ successfulRequest }}</output>
      </div>

      <div data-testid="failed-upload-fixture">
        <cc-upload :custom-request="failedUploadRequest" @update:file-list="failedUploadFiles = $event" />
        <output data-testid="failed-upload-state">{{ uploadState(failedUploadFiles[0]) }}</output>
      </div>

      <div data-testid="progressing-upload-fixture">
        <cc-upload :custom-request="progressingUploadRequest" @update:file-list="progressingUploadFiles = $event" />
        <output data-testid="progressing-upload-state">{{ uploadState(progressingUploadFiles[0]) }}</output>
      </div>

      <div data-testid="guarded-upload-fixture">
        <cc-upload
          v-model:file-list="guardedUploadFiles"
          multiple
          :before-upload="allowUpload"
          @reject="recordGuardedUploadReject"
        />
        <output data-testid="guarded-upload-count">{{ guardedUploadFiles.length }}</output>
        <output data-testid="guarded-upload-reject">{{ guardedUploadReject }}</output>
      </div>

      <div data-testid="limited-upload-fixture">
        <cc-upload v-model:file-list="limitedUploadFiles" multiple :max-count="2" @reject="recordLimitedUploadReject" />
        <output data-testid="limited-upload-count">{{ limitedUploadFiles.length }}</output>
        <output data-testid="limited-upload-reject">{{ limitedUploadReject }}</output>
      </div>

      <div data-testid="accepted-upload-fixture">
        <cc-upload v-model:file-list="acceptedUploadFiles" accept="image/png,.txt" multiple />
        <output data-testid="accepted-upload-types">
          {{ acceptedUploadFiles.map((file) => file.type).join(',') }}
        </output>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fixture-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-block: 16px;
  padding-block: 12px;
  border-block-start: 1px solid #e2e8f0;
}
</style>
