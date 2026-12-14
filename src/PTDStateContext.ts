import type { ComputedRef, InjectionKey } from 'vue'
import type { IPTDStateInputParams } from '@pivottabledev/js'

/**
 * Carries the state shared by an <PTDGroup> to every PivotTableDev component
 * rendered inside it, no matter how deeply it is nested.
 */
export const PTDStateContext: InjectionKey<ComputedRef<IPTDStateInputParams | undefined>> =
  Symbol('PTDStateContext')
