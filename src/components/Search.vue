<template>
	<div
		class="search"
		:tabindex="-1"
		@blur.capture="showTips(false)"
		@focus.capture="showTips(true)"
		@mouseenter.capture="showInput"
		@mouseleave="hideInput"
	>
		<!-- <n-input-group>


			<n-input
				v-model:value="keywords"
				@input="search"
				v-if="inputVisible"
				ref="searchInput"
				placeholder="关键词"
			/>
			<n-button style="background-color: #0e3b8f; border-color: #0e3b8f" type="primary" circle>
				<template #icon>
					<Icon><Search28Filled /></Icon>
				</template>
			</n-button>
		</n-input-group> -->
		<div class="input-group" :class="{ 'show-input': inputVisible, 'show-tips': tips.length }">
			<input
				type="text"
				v-model="keywords"
				@input="search"
				ref="searchInput"
				placeholder="关键词"
			/>
			<img src="@/assets/images/search.png" />
		</div>
		<div class="search-result" :class="{ 'show-search-record': tipsVisible }">
			<ul>
				<li
					class="li"
					:key="tip"
					v-for="tip in tips"
					@click.capture="zoomTo(tip)"
					@mouseover.capture="loadPreviewMap(tip)"
					@mouseout.capture="clearMyTimeout"
				>
					<div class="search-record">
						<img style="height: 3rem; width: 3rem" src="@/assets/images/search-location.svg" />
						<div class="search-text">
							<span class="title">{{ tip.name }} </span>
							<span class="info text-overflow" style="display: block">{{ tip.district }}</span>
						</div>
					</div>
				</li>
			</ul>
			<div id="preViewMap" class="div-preview-map" v-show="tips.length > 0"></div>
		</div>
	</div>
</template>
<script lang="ts" setup>
import type { InputInst } from 'naive-ui'
import { ref, nextTick } from 'vue'
import Service from '@/service'
import MapUtility from '@/utils/MapUtility'
import { Map, View } from 'ol'
import TileLayer from 'ol/layer/Tile'
import { XYZ } from 'ol/source'

const amapServiceApi_inputtips = 'https://restapi.amap.com/v3/assistant/inputtips'
const gaodeWebserviceApi_Key = 'cd68f03102d0c9f1081fc470975b20fe'
const amapXYZUrl =
	'http://webrd01.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=2&scale=1&style=8'

const searchInput = ref<InputInst | null>(null)
const keywords = ref('')
const tips: any = ref([])
let timeout: any
const tipsVisible = ref(false)
const inputVisible = ref(false)
const showTips = (isShow: boolean) => {
	// tips.value = []
	tipsVisible.value = isShow
	inputVisible.value = isShow
}
const showInput = () => {
	inputVisible.value = true
	tipsVisible.value = true
	nextTick(() => {
		searchInput.value?.focus()
	})
}

const hideInput = () => {
	inputVisible.value = false
	tipsVisible.value = false
}

const clearMyTimeout = () => {
	clearTimeout(timeout)
}
let map: Map | undefined
const loadPreviewMap = (tip: any) => {
	if (timeout) {
		clearTimeout(timeout)
	}
	timeout = setTimeout(() => {
		const coordinatesStr = tip.location.split(',')
		if (coordinatesStr.length < 2) {
			return
		}
		const x = parseFloat(coordinatesStr[0])
		const y = parseFloat(coordinatesStr[1])
		if (!map) {
			map = new Map({
				target: 'preViewMap',
				view: new View({
					projection: 'EPSG:4326',
					center: [x, y],
					zoom: 15,
				}),
				layers: [
					new TileLayer({
						visible: true,
						source: new XYZ({
							// visible: true,
							url: amapXYZUrl,
						}),
					}),
				],
			})
		} else {
			map.getView().setCenter([x, y])
			map.getView().setZoom(15)
		}
	}, 500)
}
const zoomTo = (tip: any) => {
	const coordinatesStr = tip.location.split(',')
	if (coordinatesStr.length < 2) {
		return
	}
	const x = parseFloat(coordinatesStr[0])
	const y = parseFloat(coordinatesStr[1])
	MapUtility.instance()
		.MapControl?.getView()
		.animate({
			center: [x, y],
			zoom: 15,
			duration: 2000,
		})
	MapUtility.instance().addMarker(x, y, tip.name)
}
function search() {
	if (!keywords.value) {
		tips.value = []
		return
	}
	if (timeout) {
		clearTimeout(timeout)
	}
	timeout = setTimeout(() => {
		Service.get({
			url: amapServiceApi_inputtips,
			params: {
				key: gaodeWebserviceApi_Key,
				keywords: keywords.value,
				city: '440600', //仅限佛山
				citylimit: true,
				datatype: 'all',
				output: 'JSON',
			},
		})
			.then((response) => {
				const result = response.data

				/* 校验state */
				if (!parseInt(result.status)) {
					// _this.$fun.toastTip('搜索失败，请检查网络后重试！')
					tips.value = []
					return
				}
				/* 校验count */
				if (!parseInt(result.count)) {
					tips.value = []
					// _this.$fun.toastTip('无此地点，请更换关键词重新搜索！')
					return
				}
				/* 获取tips */
				tips.value = result.tips.filter((f: any) => {
					return f.id.length > 0
				}) //.slice(0, 5)
			})
			.catch((error) => {
				console.log(error)
			})
	}, 500)
}
</script>

<style lang="scss" scoped>
.search {
	position: absolute;
	top: 140px;
	right: 150px;
}
.li {
	color: rgba(223, 223, 223, 0.953);
	margin: 3px 0;

	&:first-child {
		margin-top: 0;
	}
}
.div-preview-map {
	pointer-events: none;
	position: absolute;
	width: 300px;
	height: 300px;
	left: -320px;
	top: 0;
}
:deep(.ol-viewport) {
	border: 3px solid rgba(44, 36, 36, 0.826);
	border-radius: 50%;
}
.input-group {
	position: relative;
	display: flex;
	width: 34px;
	transition: all 0.3s;

	input {
		margin: auto 0;
		width: 96%;
		height: 34px;
		font-size: 16px;
		color: white;
		padding: 5px 10px;
		background-color: transparent;
		border-radius: 5px;
		border: 1px solid transparent;
	}
	img {
		position: absolute;
		right: 0;
		top: 50%;
		transform: translateY(-50%);
		height: 34px;
		width: 34px;
		cursor: pointer;
	}
}

.show-input {
	transition: all 0.3s;
	width: 308px;
	input {
		border: 1px solid #298fe3;
	}
}

.show-tips {
	input {
	}
}

.search-result {
	position: relative;
	margin-right: 20px;
	margin-top: 5px;
	width: 0;
	height: 0;
	border-top: 0px;
	background-color: transparent;
	border-bottom-right-radius: 4px;
	border-bottom-left-radius: 4px;
	transition: all 0.3s;
	overflow: hidden;
}
.search-record {
	display: flex;
	width: 287px;

	.search-text {
		flex: 1;
		display: inline-block;
		padding: 0 10px;

		.info {
			font-size: 12px;
		}
		&:hover {
			cursor: pointer;
			border-radius: 5px;
			background-color: rgba(171, 200, 204, 0.4);
		}
	}
}

.show-search-record {
	width: 287px;
	height: auto;
	transition: all 0.3s;
	overflow: inherit !important;
}
</style>
