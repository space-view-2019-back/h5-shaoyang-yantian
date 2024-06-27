<template>
	<div class="foot">
		<div class="content">
			<div class="btn" @click="changeImage" :class="{ active: btn1 }">历史影像</div>
			<div class="btn" @click="changeCurtain" :class="{ active: btn2 }">拉帘对比</div>
		</div>
	</div>
	<img class="img1" :src="bianxingUrl" v-if="isShowBianxing" alt="" />
	<img class="img2" :src="waterUrl" v-if="isShowLegend" alt="" />
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ecologyStore } from '@/store/modules/ecology'
import Bus from '@/utils/eventbus'
import bianxingUrl from '@/assets/imagesWater/bianxing.png'
import waterUrl from '@/assets/imagesWater/status/temp.png'
import { MapLayersStore } from '@/store/modules/MapLayers'
const store = MapLayersStore()

const isShowBianxing = computed(() => {
	return store.pointLayers.find((e) => e.name === '沉降监测')?.active
})

const isShowLegend = computed(() => {
	return store.waterLayersMap[store.defaultWaterTime].find((e) => e.active)
})

const ecology = ecologyStore()

const btn1 = ref(ecology.showImage)
const btn2 = ref(false)

const changeImage = () => {
	btn1.value = true
	btn2.value = false
	ecology.setShowImage(true)
	ecology.setOpen(true)

	Bus.$emit('removeSwipe')
	Bus.$emit('SwipeDataVisible', false)
}

const changeCurtain = () => {
	btn2.value = true
	btn1.value = false
	ecology.setShowImage(false)
	ecology.setOpen(false)

	//
	Bus.$emit('swipe')
	Bus.$emit('SwipeDataVisible', true)
}
</script>

<style lang="scss" scoped>
.foot {
	position: fixed;
	left: 50%;
	width: 100%;
	bottom: 15px;
	height: 68px;
	width: 1530px;
	transform: translateX(-50%);
	background: url(@/assets/ecology/foot.png) no-repeat;
	background-size: cover;

	.content {
		position: absolute;
		left: 50.55%;
		bottom: 20px;
		width: 263px;
		height: 28px;
		display: flex;
		align-items: center;
		transform: translateX(-50%);
		.btn {
			width: 133px;
			height: 28px;
			line-height: 28px;
			font-size: 12px;
			background: url(@/assets/ecology/foot-button.png) no-repeat;
			background-size: contain;
			text-align: center;
			color: #fff;
			margin-right: 17px;
			cursor: pointer;

			&:hover {
				background-image: url(@/assets/ecology/foot-button-active.png);
			}
		}

		.active {
			background-image: url(@/assets/ecology/foot-button-active.png);
		}
	}
}
.img1 {
	position: absolute;
	right: 160px;
	bottom: 100px;
	width: 120px;
	border-radius: 5px;
	overflow: hidden;
}

.img2 {
	position: absolute;
	right: 2%;
	bottom: 60px;
	width: 300px;
}
</style>
