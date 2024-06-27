import { defineStore } from 'pinia'

interface ClockState {
	atmosphericTrend: any
}
export const chartsStore = defineStore('charts', {
	state: (): ClockState => {
		return {
			atmosphericTrend: '',
		}
	},
	getters: {},
	actions: {
    // 大气趋势曲线图
		setAtmosphericTrend(data: any): void {
			this.atmosphericTrend = data
		},
	},
})
