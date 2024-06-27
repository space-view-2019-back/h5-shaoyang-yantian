<template>
	<div id="chart-box">
		<div :id="props.type"></div>
	</div>
</template>

<script lang="ts" setup>
import {  withDefaults, watch, nextTick, ref } from 'vue'
import * as echarts from 'echarts/core'
import {
	TitleComponent,
	TitleComponentOption,
	ToolboxComponent,
	ToolboxComponentOption,
	TooltipComponent,
	TooltipComponentOption,
	GridComponent,
	GridComponentOption,
	LegendComponent,
	LegendComponentOption,
} from 'echarts/components'
import { LineChart, LineSeriesOption } from 'echarts/charts'
import { UniversalTransition } from 'echarts/features'
import { CanvasRenderer } from 'echarts/renderers'
import { chartsStore } from '@/store/modules/charts'
import { airStore } from '@/store/modules/air'

echarts.use([
	TitleComponent,
	ToolboxComponent,
	TooltipComponent,
	GridComponent,
	LegendComponent,
	LineChart,
	CanvasRenderer,
	UniversalTransition,
])

type EChartsOption = echarts.ComposeOption<
	| TitleComponentOption
	| ToolboxComponentOption
	| TooltipComponentOption
	| GridComponentOption
	| LegendComponentOption
	| LineSeriesOption
>
type propsType = {
	isOpen: boolean
	type?: string
	data?: {
		time: string[]
		value: number[]
		type?: string
	}
}

let chartDom: HTMLElement

let myChart

let option: EChartsOption

const { setAtmosphericTrend } = chartsStore()
const air = airStore()

const props = withDefaults(defineProps<propsType>(), {
	isOpen: false,
	type: 'line-chart',
})

const setLineChar = (): void => {
	if (myChart) {
		myChart.clear()
	}
	myChart = echarts.init(chartDom)
	setAtmosphericTrend(myChart)
	if (option) {
		myChart.setOption(option)
	}
}

const setOption = () => {
	chartDom = document.getElementById(props.type)!
	option = {
		tooltip: {
			trigger: 'axis',
			appendToBody: true,
			position: function (pt) {
				return [pt[0], '10%']
			},
			backgroundColor: 'rgba(6, 21, 47, 0.7)',
			borderColor: '#083158',
			textStyle: {
				color: '#b0d8f5',
				fontSize: 12,
			},
			valueFormatter(value: string): string {
				const val = Number(value) % 1 === 0 ? value : Number(value).toFixed(2)
				return val
			},
		},
		grid: {
			top: '20px',
			left: '5px',
			right: '15px',
			bottom: '5px',
			containLabel: true,
		},
		dataZoom: [
			{
				type: 'inside',
			},
		],
		xAxis: {
			type: 'category',
			boundaryGap: false,
			data: props.data?.time,
			axisLabel: {
				color: 'rgba(153, 179, 200, 1)',
				align: 'left',
				formatter(value: string) {
					if (props.data?.type === 'month') return value
					if (air.trendLatelyTime.indexOf('小时') > -1) {
						return value.split(' ')[1]
					}
					if (air.trendLatelyTime.indexOf('年') > -1) {
						const [Y, M] = value.split(' ')[0].split('-')
						return `${Y}-${M}`
					}
					const [Y, M, D] = value.split(' ')[0].split('-')
					return `${M}-${D}`
				},
			},
			axisTick: {
				show: false, // 不显示坐标轴刻度线
			},
		},
		yAxis: {
			type: 'value',
			splitLine: {
				//网格线
				lineStyle: {
					type: 'dashed', //设置网格线类型 dotted：虚线   solid:实线
					color: 'rgba(153, 179, 200, 0.5)',
				},
				show: true, //隐藏或显示
			},
			axisLabel: {
				color: 'rgba(153, 179, 200, 1)',
			},
			splitNumber: 4,
			boundaryGap: [0.2, 0.2],
		},
		series: [
			{
				name: air.currentIndex,
				type: 'line',
				stack: 'Total',
				symbol: 'none',
				data: props.data?.value,
				lineStyle: {
					color: '#3f91d8',
				},
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{
							offset: 0,
							color: '#3f91d8',
						},
						{
							offset: 1,
							color: 'rgba(24, 50, 84, 0.1)',
						},
					]),
				},
			},
		],
	}
}

const setMinOption = () => {
	chartDom = document.getElementById('min-chart')!
	option = {
		tooltip: {
			trigger: 'axis',
			show: false,
		},
		grid: {
			top: '0px',
			left: '0px',
			right: '0px',
			bottom: '0px',
		},
		dataZoom: [
			{
				type: 'inside',
			},
		],
		xAxis: {
			type: 'category',
			boundaryGap: false,
			data: props.data?.time,
			axisLabel: {
				color: 'rgba(153, 179, 200, 1)',
				align: 'left',
				formatter(value: string) {
					if (air.trendLatelyTime.indexOf('小时') > -1) {
						return value.split(' ')[1]
					}
					if (air.trendLatelyTime.indexOf('年') > -1) {
						const [Y, M] = value.split(' ')[0].split('-')
						return `${Y}-${M}`
					}
					const [Y, M, D] = value.split(' ')[0].split('-')
					return `${M}-${D}`
				},
			},
			show: false,
		},
		yAxis: {
			type: 'value',
			splitLine: {
				//网格线
				lineStyle: {
					type: 'dashed', //设置网格线类型 dotted：虚线   solid:实线
					color: 'rgba(153, 179, 200, 0.5)',
				},
				show: true, //隐藏或显示
			},
			axisLabel: {
				color: 'rgba(153, 179, 200, 1)',
			},
			show: false,
		},
		series: [
			{
				name: air.currentIndex,
				type: 'line',
				stack: 'Total',
				symbol: 'none',
				data: props.data?.value,
				lineStyle: {
					color: '#3f91d8',
				},
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{
							offset: 0,
							color: '#3f91d8',
						},
						{
							offset: 1,
							color: 'rgba(24, 50, 84, 0.1)',
						},
					]),
				},
			},
		],
	}
}

watch([() => props.isOpen, () => props.data], () => {
	if (props.isOpen) {
		;(
			document.getElementById('chart-box') as HTMLElement
		).innerHTML = `<div id="${props.type}"> </div>`
		nextTick(() => {
			setOption()
			setLineChar()
		})
	} else {
		;(document.getElementById('chart-box') as HTMLElement).innerHTML = '<div id="min-chart"> </div>'
		nextTick(() => {
			setMinOption()
			setLineChar()
		})
	}
})
</script>

<style lang="scss" scoped>
::v-deep(#line-chart) {
	width: 400px;
	height: 183px;
}

::v-deep(#min-chart) {
	width: 235px;
	height: 70px;
}

::v-deep(#water) {
	width: 100%;
	height: 100%;
}
</style>
