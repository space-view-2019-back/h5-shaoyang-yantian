<template>
	<div class="tool-bar">
		<!-- <div class="shadeLayers tool-bar-item">
			<FunctionBox align="center" title="区域" type="atmosphere">
				<Button
					v-for="node in regionLayers"
					:active="node.active"
					:key="node.id"
					@click="swithShadeLayer(node)"
					>{{ node.name }}</Button
				>
			</FunctionBox>
		</div> -->
		<!-- <div class="monitor-time tool-bar-item">
			<FunctionBox align="center" title="监测时间" type="atmosphere">
				<Button
					v-for="node in waterLayerOptions"
					:active="currentMonitorTime === node.value"
					:key="node.value"
					@click="changeMonitorDate(node.value)"
					>{{ node.label }}</Button
				>
			</FunctionBox>
		</div> -->
		<div class="image-time tool-bar-item">
			<FunctionBox align="center" title="影像时间" type="atmosphere">
				<!-- <Select :options="options" :value="currentTime" @change="changeDate">
					<span class="text">{{ currentTime }}</span>
				</Select> -->
				<Button v-for="node in options" :key="node.value" @click="changeDate(node)">{{
					node.label
				}}</Button>
			</FunctionBox>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import Button from '@/components/Button.vue'
import FunctionBox from '@/components/FunctionBox.vue'
import { MapLayersStore } from '@/store/modules/MapLayers'
import eventbus from '@/utils/eventbus'
import { timeList } from '../hooks/const'
import MapUtility from '@/utils/MapUtility'
import { Layer } from 'ol/layer'
import { unionBy } from 'lodash'

const store = MapLayersStore()
const regionLayers = computed(() => store.regionLayers)

// 水质可选列表
const waterLayerOptions = computed(() => {
	const options = Object.keys(store.waterLayersMap).map((item) => {
		return { label: formatDate(item), value: item }
	})
	// 排序
	options.sort((a, b) => a.value.localeCompare(b.value))
	console.log(options)
	return options
})
// 监测时间
const currentMonitorTime = computed(() => store.defaultWaterTime)
const changeMonitorDate = (value: string) => {
	store.changeWaterTime(value)
}

// 时间格式化
const formatDate = (date: string) => {
	const year = date.slice(0, 4)
	const month = date.slice(4, 6)
	const day = date.slice(6, 8)
	const append = date.slice(8)
	if (append) {
		if (day) {
			return `${year}年${month}月${day}日(${append})`
		} else {
			return `${year}年${month}月(${append})`
		}
	} else {
		if (day) {
			return `${year}年${month}月${day}日`
		} else {
			return `${year}年${month}月`
		}
	}
}

const swithShadeLayer = (node: LayerNode) => {
	// 切换蒙版
	store.swithShadeLayer(node)
}

const options = computed(() => {
	const opt = timeList.map((e) => ({
		label: e.label,
		value: e.url,
		active: true,
	}))
	// return unionBy(opt, 'label')
	return opt
})
const currentTime = ref()
const changeDate = (node) => {
	// currentTime.value = value
	// loadImages()
	const layer = labelLayerMaps[node.value]
	layer.setVisible(!node.active)
	node.active = !node.active
}
type LabelLayerMaps = {
	[key: string]: Layer
}
const labelLayerMaps: LabelLayerMaps = {}
const loadImages = () => {
	for (let i = 0; i < timeList.length; i++) {
		// 所有图层放到shade下面
		if (!labelLayerMaps[timeList[i].url]) {
			labelLayerMaps[timeList[i].url] = MapUtility.instance().addXyzLayer(timeList[i].url!, 1)
			labelLayerMaps[timeList[i].url].set('name', timeList[i].label)
		}
		labelLayerMaps[timeList[i].url].setVisible(true)

		// if (currentTime.value === timeList[i].label) {
		// 	labelLayerMaps[timeList[i].url].setVisible(true)
		// } else if (!currentTime.value && i === timeList.length - 1) {
		// 	labelLayerMaps[timeList[i].url].setVisible(true)
		// 	currentTime.value = timeList[i].label
		// } else {
		// 	labelLayerMaps[timeList[i].url].setVisible(false)
		// }
	}
}

onMounted(() => {
	eventbus.$on('loadTimeListImages', loadImages)
})
</script>

<style lang="scss" scoped>
.tool-bar {
	position: absolute;
	top: 110px;
	left: 25px;
	width: 120px;
	height: calc(100% - 160px);
	overflow-y: auto;
	overflow-x: hidden;
	z-index: 1;
	user-select: none;
	&::-webkit-scrollbar {
		width: 0;
		height: 10px;
	}

	&::-webkit-scrollbar-thumb {
		border-radius: 10px;
	}
	:deep(.NSelect) {
		color: #00e6ff;
		transform: scale(0.9);
	}
}
.tool-bar-item {
	margin-bottom: 13px;
	width: 100%;
	.function-box {
		background-image: url(@/assets/images/atmosphereParams.png);
		:deep(.content) {
			padding-top: 0px;
			button {
				margin-bottom: 10px;
				font-size: 12px;
			}
		}
	}
}

.shadeLayers {
	height: 86px;
	.function-box {
		background-image: url(@/assets/images/atmosphere-small.png);
	}
}

.monitor-time,
.image-time {
	.function-box {
		padding-left: 0px;
		padding-right: 0px;
	}
	.text {
		// 文字超出不换行，用省略号
		text-align: center;
		width: 108px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
}
.monitor-time {
	height: 176px;
	.function-box {
		background-image: url(@/assets/images/atmosphere-small.png);
	}
	:deep(.button) {
		padding: 0 4px;
		width: 90px;
	}
}
.image-time {
	height: 212px;
	.function-box {
		background-image: url(@/assets/images/atmosphereParams.png);
	}
}
</style>
