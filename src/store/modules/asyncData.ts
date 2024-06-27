import { defineStore } from 'pinia'
import { IndexType } from '@/utils/const'

type indexOptions = { label: string; value: string }[]
type IndexType = {
	label: string
	value: number
	level?: string
}

interface asyncDataType {
	airData: {
		options: indexOptions
		index: IndexType[]
		monitorOptions: OptionType[]
		warningMonitorType: string
		lineData: any
	}
}

let indexType: IndexType = (localStorage.getItem(IndexType) &&
	JSON.parse(localStorage.getItem(IndexType))) || [
	{
		label: 'AQI',
		value: 12,
		level: '优',
		id: '',
	},
	{
		label: 'CO',
		value: 2,
		level: '优',
		id: '',
	},
]

export const asyncData = defineStore('asyncData', {
	state: (): asyncDataType => {
		return {
			airData: {
				options: [],
				monitorOptions: [],
				warningMonitorType: '所有',
				index: indexType,
				lineData: [],
			},
		}
	},
	getters: {
		getAir: (state) => {
			return state.airData
		},
	},
	actions: {
		async initIndexOptions(data: any): Promise<void> {
			console.log(data, '--data--')
			this.airData.options = data
			// const res = await getAtmParamType()
			// this.airData.options = res.data.info.map((item: string) => ({
			// 	label: item.replaceAll('_', '.'),
			// 	value: item,
			// }))
			// LayersStore.setAirLayers(res.data.info)
		},
		setIndex(index: IndexType[]) {
			this.airData.index = index
		},
		setMonitorOptions(options: OptionType[]) {
			this.airData.monitorOptions = options
		},
		setWarningMonitorType(type: string) {
			console.log(this.airData.warningMonitorType)
			this.airData.warningMonitorType = type
		},
		setLineData(data: any) {
			this.lineData = data
		},
	},
})
