<template>
	<!-- message-box -->
	<div class="message-box">
		<div class="message-title">烟草图层信息</div>
		<div class="message-item-content">面积：2.37km²</div>
		<div class="message-item-content">
			长势：
			<p>一类烟：858535.0 m²</p>
			<p>二类烟：1233253.5 m²</p>
			<p>三类烟：267166.6 m²</p>
			<p>四类烟：10013.3 m²</p>
		</div>
	</div>
	<div class="tool-bar">
		<div class="waterParams tool-bar-item">
			<FunctionBox align="center" title="参数" type="atmosphere">
				<Button
					v-for="node in waterLayers"
					:active="node.active"
					:key="node.id"
					:disabled="node.disabled"
					@click="switchLayer(node)"
					>{{ node.name }}</Button
				>
			</FunctionBox>
		</div>
		<!-- <div class="region tool-bar-item">
			<FunctionBox>
				<div class="switch">
					<SystemCheckBox
						v-for="item in store.pointLayers"
						:key="item.name"
						:active="item.active"
						@click="showCheckBox(item)"
						>{{ item.name }}</SystemCheckBox
					>
				</div>
			</FunctionBox>
		</div> -->
	</div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, toRaw } from 'vue'
import Button from '@/components/Button.vue'
import FunctionBox from '@/components/FunctionBox.vue'
import { MapLayersStore } from '@/store/modules/MapLayers'
import SystemCheckBox from '@/components/SystemCheckBox.vue'
import { buoyDataList } from '@/api/waterEnv/index'
import MapUtility from '@/utils/MapUtility'
import markerIconUrl from '@/assets/imagesWater/buoy0.png'
import markerIconUrl2 from '@/assets/imagesWater/marker.png'
import threadUtil from '@/utils/threadUtil'
import { appendPoints } from '../hooks/const'
const store = MapLayersStore()

const waterLayers = computed(() => {
	if (store.waterLayersMap[store.defaultWaterTime]) {
		return store.waterLayersMap[store.defaultWaterTime]
	} else {
		return []
	}
})

const switchLayer = (node: LayerNode) => {
	store.switchLayer(node)
}

// 控制checkbox的显示

const showCheckBox = async (node: LayerNode) => {
	if (node.key === 'buoyData') {
		await changebuoyLayer(node)
	} else if (node.key === 'monitor') {
		await changeMonitorLayer(node)
	} else if (node.key === 'ps_hb1') {
		await changeDeformationLayer(node)
	}
}

// 浮标数据显隐
const isBuoyOpen = ref(false)
const changebuoyLayer = async (node: LayerNode) => {
	if (node.active) {
		MapUtility.instance().clearBuoLabels()
		node.active = false
		isBuoyOpen.value = false
	} else {
		const points = await getBuoyData()
		console.log(points)
		if (points) {
			MapUtility.instance().addBuoLabels(points, {
				layerName: '浮标',
				markerIcon: markerIconUrl,
			})
			node.active = true
			isBuoyOpen.value = true
			// 缩放至浮标
			// MapUtility.instance().zoomToPoints(points.map((e) => [e.x, e.y]))
		}
		// 开启自动监测
		updateBuoyData()
	}
	// setTimeout(() => {
	// 	console.log(MapUtility.instance().MapControl?.getLayers())
	// }, 2000)
}

// 河涌监测站显隐
const changeMonitorLayer = async (node: LayerNode) => {
	if (node.active) {
		MapUtility.instance().clearHeyongLabels()
		node.active = false
	} else {
		const points = [
			{ name: '里水河断面1', x: 113.161881, y: 23.197493 },
			{ name: '里水河断面2', x: 113.137995, y: 23.198948 },
			{ name: '南围公涌断面', x: 113.136207, y: 23.241635 },
			{ name: '泥蒲涌断面', x: 113.149617, y: 23.194743 },
			{ name: '高顶尾涌断面', x: 113.113067, y: 23.228929 },
			{ name: '里水河断面3', x: 113.168777, y: 23.172469 },
			{ name: '山脚闸站外断面', x: 113.11676, y: 23.250747 },
		]
		MapUtility.instance().addHeyongLabels(points, {
			layerName: '河涌监测站',
			markerIcon: markerIconUrl2,
		})
		node.active = true
		// 缩放
		MapUtility.instance().zoomToPoints(points.map((e) => [e.x, e.y]))
	}
}

/**
 * 变形监测
 */
const changeDeformationLayer = async (node: LayerNode) => {
	console.log(node)

	if (node.active) {
		MapUtility.instance().MapControl?.removeLayer(toRaw(node.layer))
		node.layer = null
		node.active = false
	} else {
		node.layer = MapUtility.instance().addWmsLayer({
			host: node.url as string,
			layerName: node.layerName!,
			index: 1,
		})
		// 打开佛山的蒙版
		const foshanNode = store.regionLayers.find((e) => e.name === '佛山市')
		store.swithShadeLayer(foshanNode!, false)
		// 定位到坐标
		MapUtility.instance().zoomToPoints([
			[113.112376, 23.071275],
			[113.163611, 22.982303],
			[113.032187, 22.918655],
			[112.968578, 22.979402],
		])
		node.layer.setOpacity(0.85)
		node.active = true
	}
}

const getBuoyData = async () => {
	const res = await buoyDataList({
		current: 1,
		pages: 10,
	})
	if (res.data?.success) {
		const points = (res.data.info.records || []).map((e) => {
			return {
				x: e.longitude,
				y: e.latitude,
				name: '',
				scale: 0.4,
			}
		})
		return points.concat(appendPoints())
	}
}

const updateBuoyData = async () => {
	while (true) {
		if (!isBuoyOpen.value) {
			break
		}
		await threadUtil.sleep(1000 * 60)
		const points = await getBuoyData()
		if (points && isBuoyOpen.value) {
			MapUtility.instance().addBuoLabels(points, {
				layerName: '浮标',
				markerIcon: markerIconUrl,
			})
		}
	}
}

onMounted(() => {})
onBeforeUnmount(() => {})
</script>

<style lang="scss" scoped>
.tool-bar {
	position: absolute;
	top: 110px;
	right: 25px;
	width: 110px;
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
		.text {
			display: block;
			width: 90px;
			font-size: 12px !important ;
			margin-left: 4px;
			text-align: center;
		}
		.icon {
			transform: scale(0.85);
			margin-left: 0 !important;
			right: 1px;
		}
	}
}

.message-box {
	position: absolute;
	top: 260px;
	right: 25px;
	width: 180px;
	height: 200px;
	color: #ccc;
	background-color: rgba(0, 0, 0, 0.5);
	border-radius: 20px;
	z-index: 1;
	padding: 10px;
	font-size: 14px;
	.message-title {
		text-align: center;
		margin-bottom: 12px;
		color: #00e6ff;
		font-weight: bold;
	}
	p {
		padding-left: 16px;
	}
}
.region {
	width: 100%;
	height: 70px;
	padding-top: 5px;
	font-size: 12px;
	.switch {
		padding: 0 5px;
		.check-box {
			margin-top: 5px;
			.check {
				margin-right: 5px;
			}
			::v-deep(.text) {
				text-align: center;
			}
		}

		::v-deep(.n-checkbox-box-wrapper) {
			width: 16px;
			height: 14px;
			.n-checkbox-box {
				width: 14px;
				height: 14px;
				border-radius: 3px;
			}
		}
		::v-deep(.n-checkbox__label) {
			flex: 1;
			display: inline-block;
			text-align: center;
			padding: 0 !important;
			height: 14px;
			line-height: 14px;
		}
	}
	span {
		margin-left: 5px;
	}
}
.tool-bar-item {
	margin-bottom: 13px;
	width: 100%;
	.function-box {
		background-image: url(@/assets/images/atmosphere-small.png);
		:deep(.content) {
			padding-top: 0px;
			button {
				margin-bottom: 10px;
				font-size: 12px;
			}
		}
	}
}

.waterParams {
	height: 132px;
	margin-top: 2px;
}
</style>
