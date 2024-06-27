<template>
	<div class="map-box">
		<div id="map" class="box"></div>
		<!-- 图例 -->
		<img class="img" :src="waterUrl" v-if="false" alt="" />
	</div>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, computed } from 'vue'
import 'ol/ol.css'
import MapUtility from '@/utils/MapUtility'
import Bus from '@/utils/eventbus'
import { pointLabels } from '../hooks/const'
import threadUtil from '@/utils/threadUtil'
import { MapLayersStore } from '@/store/modules/MapLayers'
import waterUrl from '@/assets/imagesWater/status/temp.png'

const store = MapLayersStore()

// const isShowLegend = computed(() => {
// 	return store.waterLayersMap[store.defaultWaterTime].find((e) => e.active)
// })

/**
 * 顺序（从底往上）：全黑-各日期影像图-水质参数-shade
 */
async function initMap() {
	await MapUtility.instance().InitMap('map')
	// 里边全黑
	await store.initShadeReverse()
	// 外层半透明黑
	await store.initShade()

	Bus.$emit('loadTimeListImages')
	await threadUtil.sleep(1000)
	//参数
	store.initLayer()

	MapUtility.instance().addWmsLayer({
		host: 'http://116.205.233.38:8099/geoserver/hunanyantian/wms',
		layerName: 'hunanyantian:yan_merge1',
		index: 1,
	})
	await MapUtility.instance().addShadePolyline('hunanYanTianThree')

	// MapUtility.instance().addWmsLayer({
	// 	host: 'http://116.205.233.38:8099/geoserver/hunanyantian/wms',
	// 	layerName: 'hunanyantian:yancao_zhangshi20',
	// 	index: 1,
	// })

	// 加载时间序列影像，并打开默认数据
	// await MapUtility.instance().addheyongWater()
	// await MapUtility.instance().addHuangdongjing()
	// 隔0.5秒之后加载水质参数图层
	// store.initLayer()
	// await threadUtil.sleep(1000)
	// await MapUtility.instance().addQiandenghu()
	// MapUtility.instance().addLabels(pointLabels)
}

onMounted(initMap)
onUnmounted(() => {})
</script>

<style lang="scss" scoped>
#map {
	height: 100vh;
	width: 100vw;
	background-color: rgb(0, 25, 46);
}

.img {
	position: absolute;
	right: 2%;
	bottom: 60px;
	width: 300px;
}

.layer-tip {
	max-width: 300px;
	height: 50%;
	background-color: rgb(42, 42, 42);
	color: white;
	padding: 15px;
	border-radius: 10px;
	font-size: 16px;

	div {
		display: flex;
		flex-direction: row-reverse;
	}

	z-index: 9999;
}
#layer-tip-div {
	display: flex;
}
.loading {
	margin: auto;
}
.pop {
	color: rgba(255, 255, 255, 0.626);
	// width: 258px;
	// height: 180px;
	background-image: url('@/assets/images/pop.png');
	background-size: 100% 100%;
	position: relative;
	display: flex;
	.content {
		display: flex;
		flex-direction: column;
		margin: 22.5px;
		margin-top: 16px;
		span {
			margin-top: 9px;
		}
		.span-from-to {
			margin: 0 5px;
			color: rgb(255, 255, 255);
			font-style: italic;
		}
	}
	.close {
		position: absolute;
		right: 0;
		top: 0;
		:hover {
			color: yellow;
			cursor: 'hand';
		}
		width: 25px;
		text-align: center;
	}
	.close:hover {
		color: yellow;
		cursor: pointer;
	}
}
</style>
