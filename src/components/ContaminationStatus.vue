<template>
	<div class="ContaminationStatus" v-if="air.position === '绝对值'" :class="air.currentIndex"></div>
	<div class="ContaminationStatus relative" v-else></div>
</template>

<script setup lang="ts">
import { airStore } from '@/store/modules/air'

const air = airStore()
</script>

<style lang="scss" scoped>
.ContaminationStatus {
	display: flex;
	align-items: center;
	position: absolute;
	bottom: -52px;
	right: 50px;
	width: 340px;
	height: 31px;
	text-align: center;
	font-size: 12px;
	background-color: rgba($color: #000000, $alpha: 0.2);
	background-size: cover;
	flex-wrap: nowrap;
}
.relative {
	width: 314px;
	height: 30px;
	background: url(@/assets/images/air-index/relative.png) no-repeat;
	background-size: cover;
}
.AQI {
	width: 340px;
	height: 31px;
	background: url(@/assets/images/air-index/AQI.png) no-repeat;
	background-size: cover;
}

.CO {
	width: 340px;
	height: 31px;
	background: url(@/assets/images/air-index/CO.png) no-repeat;
	background-size: cover;
}

.NO2 {
	width: 340px;
	height: 31px;
	background: url(@/assets/images/air-index/NO2.png) no-repeat;
	background-size: cover;
}

.O3 {
	width: 340px;
	height: 31px;
	background: url(@/assets/images/air-index/O3.png) no-repeat;
	background-size: cover;
}

.PM2_5 {
	width: 340px;
	height: 31px;
	background: url(@/assets/images/air-index/PM2.5.png) no-repeat;
	background-size: cover;
}

.PM10 {
	width: 340px;
	height: 31px;
	background: url(@/assets/images/air-index/PM10.png) no-repeat;
	background-size: cover;
}

.SO2 {
	width: 340px;
	height: 31px;
	background: url(@/assets/images/air-index/S02.png) no-repeat;
	background-size: cover;
}
</style>
