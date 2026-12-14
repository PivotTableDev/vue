import { ECharts, type IPTDEChartsInputParams, type IPTDECharts } from '@pivottabledev/js'

export const PTDCharts = {
  ECharts(chart: object, params: IPTDEChartsInputParams): IPTDECharts {
    return ECharts(chart, params)
  },
}
