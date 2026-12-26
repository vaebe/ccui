<script setup lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import { CcAutoComplete } from '@ccui/auto-complete'
import { CcButton } from '@ccui/button'
import { CcCascader } from '@ccui/cascader'
import { CcCheckBox } from '@ccui/check-box'
import { CcCheckableTag, CcCheckableTagGroup } from '@ccui/checkable-tag'
import { CcConfigProvider } from '@ccui/config-provider'
import { CcColorPicker } from '@ccui/color-picker'
import { CcDatePicker } from '@ccui/date-picker'
import { type FormFinishInfo, CcForm, CcFormItem, CcFormList, CcFormProvider } from '@ccui/form'
import { CcInput } from '@ccui/input'
import { CcInputNumber } from '@ccui/input-number'
import { CcInputOtp } from '@ccui/input-otp'
import { CcInputSearch } from '@ccui/input-search'
import { CcMentions } from '@ccui/mentions'
import { CcRadio, CcRadioGroup } from '@ccui/radio'
import { CcRangePicker } from '@ccui/range-picker'
import { CcRate } from '@ccui/rate'
import { CcSegmented } from '@ccui/segmented'
import { CcSelect } from '@ccui/select'
import { CcSlider } from '@ccui/slider'
import { CcSwitch } from '@ccui/switch'
import { CcTextarea } from '@ccui/textarea'
import { CcTimePicker } from '@ccui/time-picker'
import { CcTimeRangePicker } from '@ccui/time-range-picker'
import { CcTransfer } from '@ccui/transfer'
import { CcTreeSelect } from '@ccui/tree-select'

const autoCompleteValue = ref('')
const cascaderValue = ref<Array<string | number> | null>(['asia', 'china', 'shanghai'])
const disabledCascaderValue = ref<Array<string | number> | null>(null)
const disabledCascaderChanges = ref(0)
const checkedItems = ref([1])
const checkedChanges = ref(0)
const darkChoices = ref(false)
const checkboxValue = ref(false)
const disabledCheckboxValue = ref(false)
const disabledCheckboxChanges = ref(0)
const tagChecked = ref(false)
const tagGroupValue = ref<Array<string | number>>(['vue'])
const colorValue = ref('#ff0000')
const dateValue = ref<string | null>('2026-07-21')
const rangeValue = ref<[string, string] | null>(['2026-07-20', '2026-07-22'])
const numberValue = ref(2)
const otpValue = ref('')
const searchValue = ref('')
const searchResult = ref('not-searched')
const textareaValue = ref('')
const mentionsValue = ref('')
const radioValue = ref('alpha')
const standaloneRadio = ref<string | number>('')
const rateValue = ref(1)
const segmentedValue = ref('daily')
const selectValue = ref<string | number | null>(null)
const searchableSelectValue = ref<string | number | null>(null)
const multipleSelectValue = ref<Array<string | number>>([])
const sliderValue = ref(20)
const switchChanges = ref(0)
const switchValue = ref(false)
const timeValue = ref<string | null>('09:30:00')
const timeRangeValue = ref<[string, string] | null>(['09:00:00', '18:00:00'])
const transferTargetKeys = ref<string[]>([])
const transferSelectedKeys = ref<string[]>([])
const disabledTransferTargetKeys = ref<string[]>([])
const disabledTransferSelectedKeys = ref<string[]>([])
const disabledTransferChanges = ref(0)
const disabledTransferSelectChanges = ref(0)
const treeValue = ref<string | null>('leaf-a')
const draftModel = reactive({ draft: 'Original' })
const providerModel = reactive({ name: 'Ready' })
const providerResult = ref('not-submitted')
const providerChange = ref('not-changed')

function onSearch(value: string) {
  searchResult.value = value
}

function prepareTransferLeft() {
  transferTargetKeys.value = ['banana']
  transferSelectedKeys.value = ['banana']
}

const cascaderOptions = [
  {
    value: 'asia',
    label: 'Asia',
    children: [
      {
        value: 'china',
        label: 'China',
        children: [{ value: 'shanghai', label: 'Shanghai' }],
      },
    ],
  },
]

const transferData = [
  { key: 'apple', title: 'Apple' },
  { key: 'banana', title: 'Banana' },
  { key: 'cherry', title: 'Cherry', disabled: true },
]

const treeData = [
  {
    value: 'parent',
    label: 'Parent',
    children: [
      { value: 'leaf-a', label: 'Leaf A' },
      { value: 'leaf-b', label: 'Leaf B' },
      { value: 'leaf-disabled', label: 'Leaf Disabled', disabled: true },
    ],
  },
]

const FormListHarness = defineComponent({
  name: 'E2EFormListHarness',
  setup() {
    const model = reactive<{ items: Array<{ value: string }> }>({ items: [{ value: 'first' }] })
    return () =>
      h(CcForm, { model }, () =>
        h(
          CcFormList,
          { name: 'items' },
          {
            default: (
              fields: Array<{ key: number; name: number }>,
              operation: { add: Function; remove: Function; move: Function },
            ) =>
              h('div', [
                ...fields.map((field) =>
                  h('div', { key: field.key, 'data-testid': 'form-list-row' }, [
                    h(CcInput, {
                      modelValue: model.items[field.name]?.value ?? '',
                      'onUpdate:modelValue': (value: string) => {
                        const item = model.items[field.name]
                        if (item) item.value = value
                      },
                    }),
                    h(
                      'button',
                      {
                        type: 'button',
                        'aria-label': `Remove row ${field.name + 1}`,
                        onClick: () => operation.remove(field.name),
                      },
                      'Remove',
                    ),
                  ]),
                ),
                h(
                  'button',
                  { type: 'button', 'data-testid': 'form-list-add', onClick: () => operation.add({ value: 'new' }) },
                  'Add row',
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    'data-testid': 'form-list-insert',
                    onClick: () => operation.add({ value: 'inserted' }, 0),
                  },
                  'Insert first',
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    'data-testid': 'form-list-move',
                    disabled: fields.length < 2,
                    onClick: () => operation.move(0, fields.length - 1),
                  },
                  'Move first to end',
                ),
                h('output', { 'data-testid': 'form-list-value' }, JSON.stringify(model.items)),
              ]),
          },
        ),
      )
  },
})

function onProviderFinish(name: string, info: FormFinishInfo) {
  info.forms.draft.resetFields()
  providerResult.value = `${name}:${JSON.stringify(info.values)}`
}

function onProviderChange(name: string, info: { changedFields: Array<{ name: string; value: unknown }> }) {
  providerChange.value = `${name}:${JSON.stringify(info.changedFields)}`
}
</script>

<template>
  <div class="input-fixtures" data-testid="input-fixtures">
    <section data-testid="auto-complete-fixture">
      <h2>AutoComplete</h2>
      <cc-config-provider :theme="{ palette: 'clay', mode: 'dark', token: { overlay: '#433222' } }">
        <cc-auto-complete
          :options="['Pear']"
          popup-append-to-body
          placeholder="Scoped fruit"
          :ui="{ popup: 'fruit-popup' }"
        />
      </cc-config-provider>
      <cc-auto-complete v-model="autoCompleteValue" :options="['Apple', 'Banana', 'Cherry']" placeholder="Find fruit" />
      <cc-auto-complete :options="['Disabled']" placeholder="Disabled fruit" disabled />
      <CcButton data-testid="auto-complete-external" native-type="button" @click="autoCompleteValue = 'Cherry'">
        Set Cherry
      </CcButton>
      <output data-testid="auto-complete-value">{{ autoCompleteValue }}</output>
    </section>

    <section data-testid="cascader-fixture">
      <h2>Cascader</h2>
      <cc-cascader v-model="cascaderValue" :options="cascaderOptions" clearable />
      <cc-cascader
        v-model="disabledCascaderValue"
        :options="cascaderOptions"
        placeholder="Disabled cascader"
        disabled
        @change="disabledCascaderChanges++"
      />
      <CcButton
        data-testid="cascader-external"
        native-type="button"
        @click="cascaderValue = ['asia', 'china', 'shanghai']"
      >
        Reset cascader
      </CcButton>
      <output data-testid="cascader-value">{{ JSON.stringify(cascaderValue) }}</output>
      <output data-testid="disabled-cascader-value">{{ JSON.stringify(disabledCascaderValue) }}</output>
      <output data-testid="disabled-cascader-changes">{{ disabledCascaderChanges }}</output>
    </section>

    <section data-testid="checkbox-fixture">
      <h2>CcCheckBox</h2>
      <cc-check-box v-model="checkboxValue" label="Accept terms" />
      <cc-check-box
        v-model="disabledCheckboxValue"
        label="Disabled checkbox"
        disabled
        @change="disabledCheckboxChanges++"
      />
      <CcButton data-testid="checkbox-external" native-type="button" @click="checkboxValue = true"
        >Check externally</CcButton
      >
      <cc-config-provider :theme="{ palette: 'clay', mode: darkChoices ? 'dark' : 'light' }">
        <cc-check-box-group v-model="checkedItems" aria-label="Tools" :ui="{ item: 'tool' }" @change="checkedChanges++">
          <cc-check-box :label="1" :ui="{ icon: 'tool-mark' }">Search</cc-check-box>
          <cc-check-box :label="0">Files</cc-check-box>
          <cc-check-box :label="2" disabled>Locked</cc-check-box>
        </cc-check-box-group>
        <button type="button" @click="checkedItems = [0]">Restore files</button>
        <button type="button" @click="darkChoices = !darkChoices">Toggle tools theme</button>
        <output data-testid="checked-items">{{ JSON.stringify(checkedItems) }}</output>
        <output data-testid="checked-changes">{{ checkedChanges }}</output>
      </cc-config-provider>
      <output data-testid="checkbox-value">{{ checkboxValue }}</output>
      <output data-testid="disabled-checkbox-value">{{ disabledCheckboxValue }}</output>
      <output data-testid="disabled-checkbox-changes">{{ disabledCheckboxChanges }}</output>
    </section>

    <section data-testid="checkable-tag-fixture">
      <h2>CcCheckableTag</h2>
      <cc-checkable-tag v-model:checked="tagChecked">Standalone tag</cc-checkable-tag>
      <cc-checkable-tag disabled>Disabled tag</cc-checkable-tag>
      <cc-checkable-tag-group
        v-model="tagGroupValue"
        :options="[
          { label: 'Vue', value: 'vue' },
          { label: 'React', value: 'react' },
          { label: 'Angular', value: 'angular', disabled: true },
        ]"
      />
      <output data-testid="tag-value">{{ tagChecked }}</output>
      <output data-testid="tag-group-value">{{ JSON.stringify(tagGroupValue) }}</output>
    </section>

    <section data-testid="color-picker-fixture">
      <h2>ColorPicker</h2>
      <cc-color-picker v-model="colorValue" show-text allow-clear />
      <cc-color-picker model-value="#000000" disabled />
      <CcButton data-testid="color-external" native-type="button" @click="colorValue = '#0000ff'">Set blue</CcButton>
      <output data-testid="color-value">{{ colorValue || 'empty' }}</output>
    </section>

    <section data-testid="date-fixture">
      <h2>Date pickers</h2>
      <CcDatePicker v-model="dateValue" format="YYYY-MM-DD" clearable />
      <CcRangePicker v-model="rangeValue" format="YYYY-MM-DD" clearable />
      <CcDatePicker placeholder="Disabled date" disabled />
      <CcRangePicker :placeholder="['Disabled start', 'Disabled end']" disabled />
      <CcButton data-testid="date-external" native-type="button" @click="dateValue = '2026-08-01'">Set date</CcButton>
      <CcButton data-testid="range-external" native-type="button" @click="rangeValue = ['2026-08-01', '2026-08-05']">
        Set range
      </CcButton>
      <output data-testid="date-value">{{ dateValue || 'empty' }}</output>
      <output data-testid="range-value">{{ JSON.stringify(rangeValue) }}</output>
    </section>

    <section data-testid="form-list-fixture">
      <h2>CcFormList</h2>
      <FormListHarness />
    </section>

    <section data-testid="form-provider-fixture">
      <h2>CcFormProvider</h2>
      <cc-form-provider @form-finish="onProviderFinish" @form-change="onProviderChange">
        <cc-form
          name="profile"
          :model="providerModel"
          :rules="{ name: { required: true, message: 'Provider name required' } }"
        >
          <cc-form-item name="name" label="Provider name" html-for="provider-name">
            <cc-input id="provider-name" v-model="providerModel.name" />
          </cc-form-item>
          <CcButton native-type="submit">Submit provider form</CcButton>
        </cc-form>
        <cc-form name="draft" :model="draftModel">
          <cc-form-item name="draft" label="Sibling draft" html-for="provider-draft">
            <cc-input id="provider-draft" v-model="draftModel.draft" />
          </cc-form-item>
        </cc-form>
      </cc-form-provider>
      <CcButton data-testid="provider-clear" native-type="button" @click="providerModel.name = ''"
        >Clear provider name</CcButton
      >
      <output data-testid="provider-value">{{ providerResult }}</output>
      <output data-testid="provider-change">{{ providerChange }}</output>
    </section>

    <section data-testid="number-otp-search-fixture">
      <h2>Number, OTP and Search</h2>
      <cc-input-number v-model="numberValue" :min="0" :max="5" aria-label="Quantity" />
      <cc-input-otp v-model="otpValue" :length="4" />
      <cc-input-search v-model="searchValue" enter-button="Search" clearable @search="onSearch" />
      <cc-input-number :model-value="1" disabled aria-label="Disabled quantity" />
      <cc-input-number :model-value="1" readonly aria-label="Readonly quantity" />
      <cc-input-otp model-value="" :length="4" disabled />
      <cc-input-search placeholder="Disabled search" disabled />
      <CcButton data-testid="number-external" native-type="button" @click="numberValue = 5">Set maximum</CcButton>
      <CcButton data-testid="otp-external" native-type="button" @click="otpValue = '9876'">Set OTP</CcButton>
      <output data-testid="number-value">{{ numberValue }}</output>
      <output data-testid="otp-value">{{ otpValue }}</output>
      <output data-testid="search-value">{{ searchResult }}</output>
    </section>

    <section data-testid="textarea-mentions-fixture">
      <h2>Textarea and Mentions</h2>
      <cc-textarea
        v-model="textareaValue"
        placeholder="Write notes"
        :rows="2"
        :max-length="12"
        allow-clear
        show-count
      />
      <cc-mentions v-model="mentionsValue" :options="['alice', 'bob']" placeholder="Mention a person" />
      <cc-textarea placeholder="Readonly notes" model-value="fixed" readonly />
      <cc-mentions placeholder="Disabled mentions" :options="['nobody']" disabled />
      <CcButton data-testid="textarea-external" native-type="button" @click="textareaValue = 'external'"
        >Set notes</CcButton
      >
      <CcButton data-testid="mentions-external" native-type="button" @click="mentionsValue = '@bob '"
        >Set mention</CcButton
      >
      <output data-testid="textarea-value">{{ textareaValue }}</output>
      <output data-testid="mentions-value">{{ mentionsValue }}</output>
    </section>

    <section data-testid="choice-fixture">
      <h2>Choice controls</h2>
      <cc-radio v-model="standaloneRadio" label="Standalone radio" />
      <cc-radio-group v-model="radioValue">
        <cc-radio label="alpha">Alpha</cc-radio>
        <cc-radio label="beta">Beta</cc-radio>
        <cc-radio label="gamma" disabled>Gamma</cc-radio>
      </cc-radio-group>
      <cc-rate v-model="rateValue" />
      <cc-rate :model-value="4" read-only />
      <cc-segmented
        v-model="segmentedValue"
        :options="['daily', 'weekly', { label: 'monthly', value: 'monthly', disabled: true }]"
      />
      <cc-select
        v-model="selectValue"
        :options="[
          { label: 'Small', value: 'small' },
          { label: 'Large', value: 'large' },
          { label: 'Medium disabled', value: 'medium', disabled: true },
        ]"
        placeholder="Choose size"
        clearable
      />
      <div data-testid="searchable-select">
        <cc-select
          v-model="searchableSelectValue"
          :options="[
            { label: 'Alpha choice', value: 'alpha' },
            { label: 'Beta choice', value: 'beta' },
            { label: 'Gamma choice', value: 'gamma' },
          ]"
          placeholder="Search choices"
          show-search
        />
      </div>
      <div data-testid="multiple-select">
        <cc-select
          v-model="multipleSelectValue"
          :options="[
            { label: 'Alpha choice', value: 'alpha' },
            { label: 'Beta choice', value: 'beta' },
            { label: 'Gamma choice', value: 'gamma' },
          ]"
          placeholder="Choose many"
          multiple
        />
      </div>
      <cc-slider show-input v-model="sliderValue" :min="0" :max="100" :step="10" aria-label="Volume" />
      <cc-switch v-model="switchValue" @change="switchChanges++" />
      <output data-testid="switch-changes">{{ switchChanges }}</output>
      <cc-select :options="[{ label: 'Never', value: 'never' }]" placeholder="Disabled select" disabled />
      <cc-slider :model-value="50" disabled aria-label="Disabled slider" />
      <cc-switch disabled />
      <CcButton data-testid="rate-external" native-type="button" @click="rateValue = 5">Set five stars</CcButton>
      <CcButton data-testid="segmented-external" native-type="button" @click="segmentedValue = 'weekly'"
        >Set weekly</CcButton
      >
      <CcButton data-testid="select-external" native-type="button" @click="selectValue = 'small'">Set small</CcButton>
      <CcButton data-testid="slider-min" native-type="button" @click="sliderValue = 0">Set slider minimum</CcButton>
      <CcButton data-testid="slider-max" native-type="button" @click="sliderValue = 100">Set slider maximum</CcButton>
      <CcButton data-testid="switch-external" native-type="button" @click="switchValue = true">Switch on</CcButton>
      <output data-testid="standalone-radio-value">{{ standaloneRadio }}</output>
      <output data-testid="radio-value">{{ radioValue }}</output>
      <output data-testid="rate-value">{{ rateValue }}</output>
      <output data-testid="segmented-value">{{ segmentedValue }}</output>
      <output data-testid="select-value">{{ selectValue }}</output>
      <output data-testid="searchable-select-value">{{ searchableSelectValue }}</output>
      <output data-testid="multiple-select-value">{{ JSON.stringify(multipleSelectValue) }}</output>
      <output data-testid="slider-value">{{ sliderValue }}</output>
      <output data-testid="switch-value">{{ switchValue }}</output>
    </section>

    <section data-testid="time-fixture">
      <h2>Time pickers</h2>
      <CcTimePicker v-model="timeValue" clearable />
      <CcTimeRangePicker v-model="timeRangeValue" clearable />
      <CcTimePicker placeholder="Disabled time" disabled />
      <CcTimeRangePicker placeholder="Disabled time range" disabled />
      <CcButton data-testid="time-external" native-type="button" @click="timeValue = '10:45:30'">Set time</CcButton>
      <CcButton
        data-testid="time-range-external"
        native-type="button"
        @click="timeRangeValue = ['08:00:00', '12:00:00']"
      >
        Set time range
      </CcButton>
      <output data-testid="time-value">{{ timeValue || 'empty' }}</output>
      <output data-testid="time-range-value">{{ JSON.stringify(timeRangeValue) }}</output>
    </section>

    <section data-testid="transfer-fixture">
      <h2>CcTransfer</h2>
      <CcTransfer
        v-model:target-keys="transferTargetKeys"
        v-model:selected-keys="transferSelectedKeys"
        :data-source="transferData"
        :titles="['Available', 'Chosen']"
        show-search
      />
      <div data-testid="disabled-transfer">
        <CcTransfer
          v-model:target-keys="disabledTransferTargetKeys"
          v-model:selected-keys="disabledTransferSelectedKeys"
          :data-source="[{ key: 'locked', title: 'Locked item' }]"
          :titles="['Disabled available', 'Disabled chosen']"
          disabled
          @change="disabledTransferChanges++"
          @select-change="disabledTransferSelectChanges++"
        />
      </div>
      <CcButton data-testid="transfer-external" native-type="button" @click="transferTargetKeys = ['banana']">
        Choose Banana
      </CcButton>
      <CcButton data-testid="transfer-prepare-left" native-type="button" @click="prepareTransferLeft">
        Select chosen Banana
      </CcButton>
      <output data-testid="transfer-value">{{ JSON.stringify(transferTargetKeys) }}</output>
      <output data-testid="transfer-selected-value">{{ JSON.stringify(transferSelectedKeys) }}</output>
      <output data-testid="disabled-transfer-value">{{ JSON.stringify(disabledTransferTargetKeys) }}</output>
      <output data-testid="disabled-transfer-selected-value">{{ JSON.stringify(disabledTransferSelectedKeys) }}</output>
      <output data-testid="disabled-transfer-changes">{{ disabledTransferChanges }}</output>
      <output data-testid="disabled-transfer-select-changes">{{ disabledTransferSelectChanges }}</output>
    </section>

    <section data-testid="tree-select-fixture">
      <h2>CcTreeSelect</h2>
      <CcTreeSelect v-model="treeValue" :tree-data="treeData" tree-default-expand-all clearable />
      <CcTreeSelect :tree-data="treeData" placeholder="Disabled tree" disabled />
      <CcButton data-testid="tree-external" native-type="button" @click="treeValue = 'leaf-b'">Set Leaf B</CcButton>
      <output data-testid="tree-value">{{ treeValue || 'empty' }}</output>
    </section>
  </div>
</template>

<style scoped>
.input-fixtures {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  margin-top: 24px;
}

.input-fixtures section {
  min-width: 0;
  padding: 16px;
  border: 1px solid #dbe3ee;
  border-radius: 10px;
  background: #fff;
}

.input-fixtures h2 {
  margin: 0 0 12px;
  font-size: 16px;
}

.input-fixtures output {
  display: block;
  min-height: 20px;
  margin-top: 8px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

[data-testid='transfer-fixture'] {
  grid-column: 1 / -1;
  overflow-x: auto;
}
</style>
