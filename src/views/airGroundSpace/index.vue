<template>
	<div class="air-ground-space">
		<Header :title="title" index="AQI" :hideIndex="true" value="16" />
		<Map />
		<ToolbarLeft />
		<ToolbarRight />
		<CurrentWeather v-if="false" hideRouter />
		<!-- <MonthBar :data="data" class="month-bar" v-show="!isSwipe" /> -->
		<!-- <Foot /> -->

		<!-- <SelectDateSwipe v-model="isSwipe" /> -->
	</div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Header from '@/components/header.vue'
import CurrentWeather from '@/components/CurrentWeather.vue'
import MonthBar from '@/components/MonthBar.vue'
import Foot from './components/foot.vue'
import Map from './components/Map.vue'
import SelectDateSwipe from './components/SelectDateSwipe.vue'
import { timeList } from './hooks/const'
import ToolbarLeft from './components/ToolbarLeft.vue'
import ToolbarRight from './components/ToolbarRight.vue'

const title = '邵阳市数字烟田卫星遥感监测系统'
const isSwipe = ref<boolean>(false) // true-拉帘

const data = ref()
onMounted(() => {
	data.value = timeList
})
</script>

<style lang="scss" scoped>
.air-ground-space {
	height: 100vh;
	background-color: #000;
	::v-deep(.month-bar) {
		bottom: 80px;
		.item {
			width: 200px !important;
		}
		.end {
			width: 16px !important;
		}
	}
	::v-deep(.header) {
		height: 148px;
		line-height: 68px;
		font-size: 24px;
	}
}

.mask-top {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 60px;
	background: url(@/assets/images/mask-top.png);
	background-size: 100% 100%;
}
.mask-right {
	position: absolute;
	top: 0;
	right: 0;
	width: 145px;
	height: 100%;
	background: url(@/assets/images/mask-right.png);
	background-size: 100% 100%;
}
.mask-bottom {
	position: absolute;
	bottom: 0;
	left: 0;
	width: 100%;
	height: 44px;
	background: url(@/assets/images/mask-bottom.png);
	background-size: 100% 100%;
}
.mask-left {
	position: absolute;
	top: 0;
	left: 0;
	width: 430px;
	height: 100%;
	background: url(@/assets/images/mask-left.png);
	background-size: 100% 100%;
	transition: all 0.5s;
}

.close {
	.mask-left {
		width: 320px;
	}
}
</style>
