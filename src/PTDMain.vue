<script setup lang="ts">
import { computed, inject, ref, shallowRef, markRaw, onMounted, onUnmounted } from 'vue'
import { AllInOne, type IPTDAllInOne, type IPTDAllInOneOptionsInputParams, type IPTDStateInputParams } from '@pivottabledev/js'
import { PTDStateContext } from './PTDStateContext'

interface Props {
  state?: IPTDStateInputParams
  options?: IPTDAllInOneOptionsInputParams
}

const props = defineProps<Props>()

const groupState = inject(PTDStateContext, undefined)
const state = computed(() => props.state ?? groupState?.value)

const wrapperRef = ref<HTMLElement | null>(null)
const main = shallowRef<IPTDAllInOne | null>(null)

onMounted(() => {
  main.value = markRaw(AllInOne(wrapperRef.value!, {
    state: state.value,
    options: props.options,
  }));
})

onUnmounted(() => {
  if (main.value) {
    main.value.dispose()
    main.value = null
  }
})

const methodCache = new Map<string | symbol, (...args: any[]) => any>()

const handler: ProxyHandler<IPTDAllInOne> = {
  get(_, prop) {
    const instance = main.value
    if (!instance || !(prop in instance)) return undefined

    const value = (instance as any)[prop]
    if (typeof value !== 'function') return value

    if (!methodCache.has(prop)) {
      methodCache.set(prop, (...args: any[]) =>
        main.value
          ? (main.value as any)[prop]?.apply(main.value, args)
          : undefined
      )
    }
    return methodCache.get(prop)
  },
  has(_, prop) {
    const instance = main.value
    return !!instance && prop in instance
  },
  ownKeys(_) {
    const instance = main.value
    return instance ? Reflect.ownKeys(instance) : []
  },
  getOwnPropertyDescriptor(_, prop) {
    const instance = main.value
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

defineExpose(new Proxy({} as IPTDAllInOne, handler))
</script>

<template>
  <div ref="wrapperRef" style="width:100%;height:100%;"></div>
</template>
