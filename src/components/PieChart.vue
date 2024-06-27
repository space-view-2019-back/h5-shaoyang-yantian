<template>
	<div class="pic">
		<div :id="`pic-box-${idIndex}`">
			<div :id="`pic-chart-${idIndex}`"></div>
		</div>
		<slot></slot>
	</div>
</template>

<script lang="ts" setup>
import { onMounted,  withDefaults, watch, nextTick, computed } from 'vue'
import * as echarts from 'echarts'
import { waterStore } from '@/store/modules/water'

type EChartsOption = echarts.EChartsOption

let option: EChartsOption
let chartDom: HTMLElement
let myChart

type propsType = {
	isOpen: boolean
	type?: string
	data: any
	idIndex: string
}

const props = withDefaults(defineProps<propsType>(), {
	isOpen: false,
	type: 'pic-chart',
	data: [],
	idIndex: '1',
})
const water = waterStore()

const initChart = () => {
	const id = props.isOpen ? `${props.type}-${props.idIndex}` : `min-pic-chart-${props.idIndex}`
	chartDom = document.getElementById(id)!
	myChart = echarts.init(chartDom)
	water.setPicChart(myChart, props.idIndex)
	option && myChart.setOption(option)
}

onMounted(() => {
	setOption()
	initChart()
})

const setOption = () => {
	option = {
		color: ['#ccffff', '#00ccff', '#00ff00', '#ffff00', '#ff9b00', '#ff0000', '#fc8452', '#9a60b4', '#ea7ccc'],
		series: [
			{
				name: '',
				type: 'pie',
				radius: ['30%', '60%'],
				avoidLabelOverlap: false,
        left: '-6%',
				label: {
					color: '#fff',
					fontWeight: 'normal',
					formatter(value: any) {
						return value.name + value.percent + '%'  + ` (${ value.data.value })`
					},
				},
				emphasis: {
					label: {
						show: true,
						fontSize: '12',
						fontWeight: 'bold',
					},
				},
				labelLine: {
					show: true,
					lineStyle: {
						width: 1,
					},
					length: 14,
					length2: 0,
				},
				data: props.data,
			},
			{
				name: '',
				type: 'pie',
				radius: ['30%', '60%'],
        left: '-6%',
				avoidLabelOverlap: false,
				label: {
					show: false,
					position: 'center',
				},
				emphasis: {
					label: {
						show: true,
						fontSize: '12',
						fontWeight: 'normal',
						color: '#fff',
						formatter(value) {
							return value.name + value.percent + '%'
						},
					},
				},
				labelLine: {
					show: false,
				},
				data: props.data,
			},
		],
	}
}
const setMinOption = () => {
	option = {
		color: ['#ccffff', '#00ccff', '#00ff00', '#ffff00', '#ff9b00', '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc'],
		series: [
			{
				name: 'Access From',
				type: 'pie',
				radius: ['30%', '60%'],
				avoidLabelOverlap: false,
				label: {
					show: false,
					color: '#fff',
					fontWeight: 'normal',
					formatter(value) {
						return value.name + value.percent + '%'
					},
				},
				emphasis: {
					label: {
						show: false,
						fontSize: '14',
						fontWeight: 'bold',
					},
				},
				labelLine: {
					show: false,
					lineStyle: {
						width: 1,
					},
					length: 20,
					length2: 0,
				},
				data: props.data,
			},
		],
	}
}

watch([() => props.isOpen, () => props.data], () => {
	if (props.isOpen) {
		;(
			document.getElementById(`pic-box-${props.idIndex}`) as HTMLElement
		).innerHTML = `<div id="${props.type}-${props.idIndex}"> </div>`
		nextTick(() => {
			setOption()
			initChart()
		})
	} else {
		;(
			document.getElementById(`pic-box-${props.idIndex}`) as HTMLElement
		).innerHTML = `<div id="min-pic-chart-${props.idIndex}"> </div>`

		nextTick(() => {
			setMinOption()
			initChart()
		})
	}
})
</script>

<style lang="scss" scoped>
::v-deep(#pic-chart-1),
::v-deep(#pic-chart-2),
#pic-box-1,
#pic-box-2,
.pic {
	position: relative;
	width: 100%;
	height: 100%;
}

.pic {
	margin-top: 10px;
	position: relative;
	display: inline-block;
	width: 49%;
	height: 100%;
}

::v-deep(#min-pic-chart-1),
::v-deep(#min-pic-chart-2) {
	width: 100%;
	height: 129px;
	margin: 0 auto;
	padding-top: 18px;
}

::v-deep(#pic-box-1),
::v-deep(#pic-box-2) {
	position: relative;
}
</style>
