<script setup lang="ts">
import { computed, inject, ref, shallowRef, markRaw, onMounted, onUnmounted } from 'vue'
import { PivotTable, type IPTDPivotTable, type IPTDPivotTableOptionsInputParams, type IPTDStateInputParams } from '@pivottabledev/js'
import { PTDStateContext } from './PTDStateContext'

interface Props {
  state?: IPTDStateInputParams
  options?: IPTDPivotTableOptionsInputParams
  name?: string
}

const props = defineProps<Props>()

const groupState = inject(PTDStateContext, undefined)
const state = computed(() => props.state ?? groupState?.value)

const wrapperRef = ref<HTMLElement | null>(null)
const pivotTable = shallowRef<IPTDPivotTable | null>(null)

onMounted(() => {
  pivotTable.value = markRaw(PivotTable(wrapperRef.value!, {
    state: state.value,
    options: props.options,
    name: props.name,
  }));
})

onUnmounted(() => {
  if (pivotTable.value) {
    pivotTable.value.dispose()
    pivotTable.value = null
  }
})

const methodCache = new Map<string | symbol, (...args: any[]) => any>()

const handler: ProxyHandler<IPTDPivotTable> = {
  get(_, prop) {
    const instance = pivotTable.value
    if (!instance || !(prop in instance)) return undefined

    const value = (instance as any)[prop]
    if (typeof value !== 'function') return value

    if (!methodCache.has(prop)) {
      methodCache.set(prop, (...args: any[]) =>
        pivotTable.value
          ? (pivotTable.value as any)[prop]?.apply(pivotTable.value, args)
          : undefined
      )
    }
    return methodCache.get(prop)
  },
  has(_, prop) {
    const instance = pivotTable.value
    return !!instance && prop in instance
  },
  ownKeys(_) {
    const instance = pivotTable.value
    return instance ? Reflect.ownKeys(instance) : []
  },
  getOwnPropertyDescriptor(_, prop) {
    const instance = pivotTable.value
    if (!instance || !(prop in instance)) return undefined
    return (
      Reflect.getOwnPropertyDescriptor(instance, prop) ?? {
        configurable: true,
        enumerable: true,
        value: (instance as any)[prop],
      }
    )
  },
}

defineExpose(new Proxy({} as IPTDPivotTable, handler))
</script>

<template>
  <div ref="wrapperRef" style="width:100%;height:100%;">  </div>
</template>
