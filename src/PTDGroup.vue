<script setup lang="ts">
import { computed, provide } from 'vue'
import type { IPTDStateInputParams } from '@pivottabledev/js'
import { PTDStateContext } from './PTDStateContext'

interface Props {
  state?: IPTDStateInputParams
}

const props = defineProps<Props>()

provide(PTDStateContext, computed(() => props.state))
</script>

<template>
  <slot />
</template>
