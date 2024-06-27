import moment from 'moment'
import { defineStore } from 'pinia'
import { defaultParamValue } from '@/config/index'

type currentIndexType = { key: string; label: string }
interface ClockState {
	currentIndex: currentIndexType
	rankingTime: string
	isOpen: boolean
	statisticsType: string
	statisticsTime: string
	picChart: { [key: string]: any }
	rankingLoading: boolean
	position: string
	rankingType: string
	waterParamOptions: OptionType[]
	waterParam: OptionType
	searchTime: string
	systemSelectOptions: OptionType[]
	ParameterIndexDataType: OptionType
	exportLoading: boolean
}
export const waterStore = defineStore('water', {
	state: (): ClockState => {
		return {
			currentIndex: { label: 'WQI', key: 'WQI' },
			rankingTime: '',
			isOpen: false,
			statisticsType: '街镇统计', // 统计类型
			statisticsTime: '',
			picChart: {},
			rankingLoading: false,
			rankingType: '街镇', // 排名类型
			position: '绝对值', //  相对值 绝对值
			searchTime: '2022-09-01',
			systemSelectOptions: [],
			exportLoading: false,
			ParameterIndexDataType: {
				label: '微站',
				value: '1',
				id: '',
			},
			// 检测点
			waterParamOptions: [
				{
					label: '-',
					value: '-',
					id: '',
				},
			],
			waterParam: {
				label: defaultParamValue,
				value: defaultParamValue,
				id: '',
			},
		}
	},
	getters: {
		getCurrentIndex: (state) => {
			return state.currentIndex
		},
	},
	actions: {
		setExportLoading(isLoading) {
			this.exportLoading = isLoading
		},
		setParameterIndexDataType(dataType: string) {
			this.ParameterIndexDataType =
				this.systemSelectOptions.find((item) => item.value === dataType) ||
				this.systemSelectOptions[0]
		},
		setSystemSelectOptions(options: OptionType[]) {
			this.systemSelectOptions = options
		},
		setCurrentIndex(index: currentIndexType): void {
			this.currentIndex = index
		},
		setOpen(open: boolean) {
			this.isOpen = open
		},
		setRankingTime(time: string) {
			this.rankingTime = time
		},
		setStatisticsType(type: string) {
			this.statisticsType = type
		},
		setStatisticsTime(time: string) {
			this.statisticsTime = time
		},
		setPicChart(chart: any, key: string) {
			this.picChart[key] = chart
		},
		setRankingType(type: string) {
			this.rankingType = type
		},
		setPosition(position: string) {
			this.position = position
		},
		setWaterParamOptions(options: OptionType[]) {
			this.waterParamOptions = options
		},
		setWaterParam(param: string) {
			const data =
				this.waterParamOptions.find((item) => item.label === param) || this.waterParamOptions[0]
			this.waterParam = data
		},
		setSearchTime(time: string) {
			this.searchTime = time
		},
		getValueStr(key: string, value: number): string {
			switch (key) {
				case 'CODMn':
				case 'BOD':
				case 'COD':
				case 'NH3N':
				case 'TN':
				case 'DO':
					return value / 1000 + 'mg/L'
				case 'CHLA':
				case 'TP':
					return value / 10000 + 'mg/L'
				case 'pH':
					return (value / 1000).toString()
				case 'SD': //透明度
					return value / 100 + 'cm'
				case 'TLI':
				case 'WQI':
					return value.toString()
				default:
					break
			}
			return value.toString()
		},
	},
})
