<script setup>
import { ref } from 'vue'
import {
  PTDMain,
  PTDToolbar,
  PTDFlatTable,
  PTDFlatFieldList,
  PTDPivotTable,
  PTDPivotFieldList,
} from '@pivottabledev/vue'

const compositeRef = ref(null)
const flatRef = ref(null)
const pivotRef = ref(null)
const toolbarFlatRef = ref(null)
const toolbarPivotRef = ref(null)
const fieldListFlatRef = ref(null)
const fieldListPivotRef = ref(null)

onMounted(async () => {
  await nextTick()
  compositeRef.value.openFieldList()
})

function openFieldListComposite() {
  compositeRef.value.openFieldList()
}

function openFieldListFlat() {
  toolbarFlatRef.value.openFieldList()
}

function openFieldListPivot() {
  toolbarPivotRef.value.openFieldList()
}

function getCellFlat() {
  const cell = flatRef.value.getCell(0, 0)
  alert(`Value of the first cell: ${cell.value}`)
}

function getCellPivot() {
  const cell = pivotRef.value.getCell(0, 0)
  alert(`Value of the first cell: ${cell.value}`)
}

function setViewType(type) {
  compositeRef.value.setViewType(type)
}

const disabled = true

const optionsPivot = {
  viewType: 'flat',
  totalRowPosition: 'before',
}

const stateMain = {
  id: 'state-0',
  dataset: {
    dataSource: {
      data: [{ Year: 2021, Gender: 'Male', Name: 'Liam', Count: 20000, State: 'CA' }],
      type: 'json',
    },
  },
  slice: {
    rows: [{ name: 'Year' }, { name: 'Gender' }, { name: 'Name' }],
    values: [{ name: 'Count', aggregation: 'sum' }],
    columns: [{ name: 'State' }],
  },
}

const stateFlat = {
  id: 'state-1',
  dataset: {
    dataSource: {
      data: [{ Year: 2021, Gender: 'Male', Name: 'Liam', Count: 20000, State: 'CA' }],
      type: 'json',
    },
  },
}

const statePivot = {
  id: 'state-2',
  dataset: {
    dataSource: {
      data: [{ Year: 2021, Gender: 'Male', Name: 'Liam', Count: 20000, State: 'CA' }],
      type: 'json',
    },
  },
  slice: {
    rows: [{ name: 'Year' }, { name: 'Gender' }, { name: 'Name' }],
    values: [{ name: 'Count', aggregation: 'sum' }],
    columns: [{ name: 'State' }],
  },
}
</script>

<template>
  <main>
    <h1>Vue PivotTableDev Showcase (Nuxt SSR)</h1>

    <ClientOnly>
      <h2 id="main">PivotTableDev</h2>
      <ptd-button size="sm" @click="openFieldListComposite">Open Field List</ptd-button>
      <ptd-button size="sm" @click="setViewType('flat')">Flat view</ptd-button>
      <ptd-button size="sm" @click="setViewType('pivot')">Pivot view</ptd-button>
      <PTDMain ref="compositeRef" :state="stateMain" :options="optionsPivot"
        service-id="main-grid" />

      <h2 id="flat">Flat</h2>
      <ptd-button size="sm" @click="openFieldListFlat">Open field list</ptd-button>
      <ptd-button size="sm" @click="getCellFlat">Get 1st cell</ptd-button>
      <PTDToolbar ref="toolbarFlatRef" :state="stateFlat" />
      <PTDFlatTable ref="flatRef" :state="stateFlat" />
      <PTDFlatFieldList ref="fieldListFlatRef" :state="stateFlat" />

      <h2 id="pivot">Pivot</h2>
      <ptd-button size="sm" @click="openFieldListPivot">Open field list</ptd-button>
      <ptd-button size="sm" @click="getCellPivot">Get 1st cell</ptd-button>
      <PTDToolbar ref="toolbarPivotRef" :state="statePivot" />
      <PTDPivotTable ref="pivotRef" :state="statePivot" />
      <PTDPivotFieldList ref="fieldListPivotRef" :state="statePivot" />
    </ClientOnly>

    <h2 id="toolkit">Toolkit elements use example</h2>
    <ptd-button size="sm" :disabled="disabled">Custom Button</ptd-button>
    <fm-selectable-list data-provider="1,2,3" />
  </main>
</template>
