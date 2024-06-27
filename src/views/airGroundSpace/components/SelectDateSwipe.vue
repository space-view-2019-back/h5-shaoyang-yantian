<template>
	<div id="waht?" class="select-date-compare" v-if="isSwipe">
		<n-select
			v-model:value="storeRef.leftValue.value"
			:options="storeRef.options.value"
			@update:value="
				(value, option) => {
					handleUpdateValue(value, option, false)
				}
			"
			class="my-select"
		/>
	</div>
	<div id="waht?" class="select-date-compare-right" v-if="isSwipe">
		<n-select
			v-model:value="storeRef.rightVaue.value"
			:options="storeRef.options.value"
			@update:value="
				(value, option) => {
					handleUpdateValue(value, option, true)
				}
			"
			class="my-select"
		/>
	</div>
</template>

<script lang="ts" setup>
import { NSelect } from 'naive-ui'
import { toRaw, onUnmounted, defineModel } from 'vue'
import Bus from '@/utils/eventbus'
import { swipeStroe } from '@/store/modules/swipeOption'
import MapUtility from '@/utils/MapUtility'
import { storeToRefs } from 'pinia'
import 'ol-ext/dist/ol-ext.min.css'
import Swipe from 'ol-ext/control/Swipe'
import { timeList } from '../hooks/const'

const store = swipeStroe()
const storeRef = storeToRefs(store)
const isSwipe = defineModel<boolean>()

function setVisible(pVisible: boolean) {
	isSwipe.value = pVisible
}
function handleUpdateValue(value: string, option: swipeOptionNode, right: boolean) {
	console.log(option.layer)

	if (option.layer) {
		const l = toRaw(option.layer)
		console.log(l)

		MapUtility.instance().swipeCtr?.removeLayer(l)
		MapUtility.instance().swipeCtr?.addLayer(l, right)

		showSwipeLayers()
	}
}

const setSwipeFromChange = (data: any) => {
	store.leftValue = store.options[data.leftIndex].value
	store.rightVaue = store.options[data.rightIndex].value
	if (!isSwipe.value) {
		return
	}
	const l = toRaw(store.options[data.leftIndex].layer)
	MapUtility.instance().swipeCtr?.removeLayer(l)
	const r = toRaw(store.options[data.rightIndex].layer)
	MapUtility.instance().swipeCtr?.removeLayer(r)

	MapUtility.instance().swipeCtr?.addLayer(l, false)
	MapUtility.instance().swipeCtr?.addLayer(r, true)
	showSwipeLayers()
}
Bus.$on('setSwipeFromChange', setSwipeFromChange)

const showSwipeLayers = () => {
	store.options.forEach((element) => {
		const layerName = element.layer?.get('name')
		element.layer.setVisible(layerName == store.leftValue || layerName == store.rightVaue)
	})
}

function loadSelect() {
	const list = timeList
	store.options = []
	for (let i = 0; i < list.length; i++) {
		let layer
		if (list[i].url) {
			// 所有图层放到shade下面
			layer = MapUtility.instance().addXyzLayer(list[i].url!, 1)
		} else {
			// layer = MapUtility.instance().addWmsLayer({
			// 	host,
			// 	layerName: list[i].layerName!,
			// 	index: 2,
			// })
		}
		layer.set('name', list[i].label)
		store.options.push({
			label: list[i].label,
			value: list[i].label,
			layer,
		})
	}
	if (list.length > 1) {
		store.leftValue = list[list.length - 2].label
		store.rightVaue = list[list.length - 1].label
	}
}

function addToSwipe() {
	if (!MapUtility.instance().swipeCtr) {
		MapUtility.instance().swipeCtr = new Swipe()
	}
	MapUtility.instance().MapControl?.removeControl(MapUtility.instance().swipeCtr!)
	MapUtility.instance().MapControl?.addControl(MapUtility.instance().swipeCtr!)
	const layerLeft = store.options.find((f) => {
		return f.value == store.leftValue
	})
	const layerRight = store.options.find((f) => {
		return f.value == store.rightVaue
	})
	MapUtility.instance().swipeCtr!.addLayer(toRaw(layerLeft?.layer), false)
	MapUtility.instance().swipeCtr!.addLayer(toRaw(layerRight?.layer), true)
	showSwipeLayers()
}
function removeSwipe() {
	if (MapUtility.instance().swipeCtr) {
		MapUtility.instance().MapControl?.removeControl(MapUtility.instance().swipeCtr!)
	}
}
function selectHistory(label: string) {
	for (let i = 0; i < store.options.length; i++) {
		if (store.options[i].layer) {
			store.options[i].layer.setVisible(store.options[i].value == label)
		}
	}
}
Bus.$on('selectHistory', selectHistory)
Bus.$on('swipe', addToSwipe)
Bus.$on('removeSwipe', removeSwipe)
Bus.$on('loadSelect', loadSelect)
Bus.$on('SwipeDataVisible', setVisible)
onUnmounted(() => {
	Bus.$off('selectHistory')
	Bus.$off('swipe')
	Bus.$off('removeSwipe')
	Bus.$off('loadSelect')
	Bus.$off('SwipeDataVisible')
	Bus.$off('setPVCeilingStrokeWidth')
})
</script>
<style lang="scss">
.select-date-compare {
	position: absolute;
	top: 6.5rem;
	left: 30rem;
	height: 29px;
	width: 12.75rem;
}
.select-date-compare-right {
	position: absolute;
	top: 6.5rem;
	right: 30rem;
	height: 29px;
	width: 12.75rem;
}
.n-base-selection {
	--n-border-radius: 0px !important;
	--n-border: 0px solid rgb(224, 224, 230) !important;
	--n-border-active: 0px solid #18a058;
	--n-border-focus: 0px solid #36ad6a;
	--n-border-hover: 0px solid #36ad6a;
}
.n-base-selection .n-base-selection-label .n-base-selection-input {
	color: #fff;
}
.n-select {
	background-image: url('@/assets/ecology/bg-select.png');
	background-size: 100% 100%;
	// background-color: rgba(31, 31, 31, 0.804);
}
</style>
