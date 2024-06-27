import { defineStore } from 'pinia'

const rankingOptions: OptionType[] = [
	{
		label: '街镇',
		value: '街镇',
		close: true,
		active: true,
		prohibit: false,
		id: '',
	},
	{
		label: '监测站',
		value: '监测站',
		close: false,
		active: false,
		prohibit: false,
		id: '',
	},
	{
		label: '重点排污企业',
		value: '重点排污企业',
		close: true,
		active: false,
		prohibit: false,
		id: '',
	},
	{
		label: '园区排名',
		value: '园区排名',
		close: false,
		active: false,
		prohibit: false,
		id: '',
	},
]

const ParameterIndexDataTypes: OptionType[] = [
	{
		label: '街道',
		value: 'value',
		id: '',
	},
	{
		label: '园区',
		value: 'iaqi',
		id: '',
	},
	{
		label: '企业',
		value: 'level',
		id: '',
	},
	{
		label: '微站',
		value: 'level',
		id: '',
	},
	{
		label: '瞭望塔',
		value: 'level',
		id: '',
	},
]

const reportTypes: OptionType[] = [
	{
		label: '所有',
		value: '',
		id: '',
	},
	{
		label: '日报',
		value: '1',
		id: '',
	},
	{
		label: '周报',
		value: '2',
		id: '',
	},
	{
		label: '热点网格',
		value: '4',
		id: '',
	},
]
interface airStoreType {
	msg: string
	counter: number
	open: boolean
	currentIndex: string
	waterCurrentIndex: string
	position: string
	trendLatelyTime: string
	rankingOptions: OptionType[]
	ParameterIndexDataTypes: OptionType[]
	ParameterIndexDataType: OptionType
	nationalStationName?: string
	weatherIndexLoading: boolean
	weatherIndexTime: string
	rankingType: string
	reportTypes: OptionType[]
	reportType: OptionType
	parameterIndexValue: string
	systemSelectOptions: OptionType[]
	exportLoading: boolean
}

export const airStore = defineStore('air', {
	state: (): airStoreType => {
		return {
			rankingOptions,
			ParameterIndexDataTypes,
			reportTypes,
			msg: 'hello world!',
			counter: 0,
			open: true,
			currentIndex: 'AQI', // 当前选中指标
			waterCurrentIndex: 'WQI', // 当前选中指标
			position: '相对值', //  相对值 绝对值
			trendLatelyTime: '近48小时', // 大气参数趋势时间段
			ParameterIndexDataType: {
				label: '微站',
				value: '1',
				id: '',
			},
			weatherIndexLoading: false,
			weatherIndexTime: '', // 大气参数时间
			rankingType: rankingOptions[0].label,
			reportType: {
				label: '所有',
				value: '',
				id: '',
			},
			parameterIndexValue: 'AQI',
			systemSelectOptions: [],
			exportLoading: false,
		}
	},
	getters: {
		doubleCount: (state) => {
			return state.counter * 2
		},
	},
	actions: {
		changeMsg(name: string): void {
			this.msg = name
		},
		setOpen(open: boolean) {
			this.open = open
		},
		setCurrentIndex(currentIndex: string) {
			this.currentIndex = currentIndex
		},
		setWaterCurrentIndex(currentIndex: string) {
			this.waterCurrentIndex = currentIndex
		},
		setPosition(isRelative: boolean) {
			this.position = isRelative ? '相对值' : '绝对值'
		},
		setTrendLatelyTime(timeType: string) {
			this.trendLatelyTime = timeType
		},
		setParameterIndexDataType(dataType: string) {
			this.ParameterIndexDataType =
				this.systemSelectOptions.find((item) => item.value === dataType) ||
				this.systemSelectOptions[0]
		},
		setParameterIndexValue(value: string) {
			this.parameterIndexValue = value
		},
		setWeatherIndexLoading(loading: boolean) {
			this.weatherIndexLoading = loading
		},
		setWeatherIndexTime(time: string) {
			this.weatherIndexTime = time
		},
		setRankingType(type: string) {
			this.rankingType = type
		},
		setReportType(type: string) {
			this.reportType = this.reportTypes.find((item) => item.value === type) || this.reportTypes[0]
		},
		getReportTypeLabel(type: string) {
			return this.reportTypes.find((item) => item.value === type)?.label
		},
		setSystemSelectOptions(options: OptionType[]) {
			this.systemSelectOptions = options
		},
		setExportLoading(exportLoading: boolean) {
			this.exportLoading = exportLoading
		},
	},
})
