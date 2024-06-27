<template>
	<div class="currentWeather">
		<div class="exhibition">
			<span>
				<img v-if="weather.weaImg === 'qing'" src="@/assets/weather/Sun.png" alt="晴" />
				<img v-else-if="weather.weaImg === 'yun'" src="@/assets/weather/云.png" alt="多云" />
				<img v-else-if="weather.weaImg === 'bingbao'" src="@/assets/weather/冰雹.png" alt="冰雹" />
				<img v-else-if="weather.weaImg === 'shachen'" src="@/assets/weather/沙尘.png" alt="沙尘" />
				<img v-else-if="weather.weaImg === 'yin'" src="@/assets/weather/阴.png" alt="阴" />
				<img v-else-if="weather.weaImg === 'yu'" src="@/assets/weather/雨.png" alt="雨" />
				<img v-else-if="weather.weaImg === 'xue'" src="@/assets/weather/雪.png" alt="雪" />
				<img v-else-if="weather.weaImg === 'lei'" src="@/assets/weather/雷.png" alt="雷" />
				<img v-else src="@/assets/weather/雾.png" alt="" />
			</span>
			<span class="text">{{ weather.wea }}</span>
			<span class="range">{{ weather.tem }}°C</span>
		</div>
		<!-- <div class="forecast" v-if="!hideRouter">
			<Select
				:options="router.jumpViews"
				@change="router.setCurrentView"
				:value="router.currentView.value"
			>
				<div class="label">{{ router.currentView.label }}</div>
			</Select>
		</div> -->
	</div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, withDefaults } from 'vue'
import { getWeatherInfo } from '@/api/atmosphere/index'
import Select from '@/components/Select.vue'
import { routerStore } from '@/store/modules/router'
import { getWeatherInfoModal } from '@/api/atmosphere/modal/basicModal'

type PropsType = {
	hideRouter?: boolean
}

const props = withDefaults(defineProps<PropsType>(), {
	hideRouter: true,
})

const router = routerStore()

const weather = ref<getWeatherInfoModal>({})

const getCurrentWeather = async () => {
	weather.value = {
		cityid: '101043300',
		city: '綦江',
		wea: '多云',
		tem: '34',
		win: '西北风',
		air: '42',
		updateTime: '14:34',
		weaImg: 'yun',
		temDay: '18',
		temNight: '11',
		winSpeed: '2级',
		winMeter: '7km/h',
	}
	// const res = await getWeatherInfo()
	// if (res.data.success) {
	// 	weather.value = res.data.info || {}
	// } else {
	// 	weather.value = {}
	// }
}

let timer: any
onMounted(async () => {
	router.setCurrentView(location.hash.split('#')[1])
	getCurrentWeather()
	timer = setInterval(() => {
		getCurrentWeather()
	}, 1000 * 60 * 10)
})

onUnmounted(() => {
	clearInterval(timer)
})
</script>

<style lang="scss" scoped>
.currentWeather {
	position: fixed;
	top: 38px;
	right: 40px;
	width: 230px;
	height: 50px;
	display: flex;
	z-index: 999;
	user-select: none;

	.exhibition {
		display: flex;
		width: 100%;
		font-size: 16px;
		color: #fff;
		height: 100%;
		img {
			height: 35px;
			transform: translateY(-10px);
			object-fit: cover;
		}
		span {
			flex: 1;
			text-align: center;
		}
		.range {
			flex: 2;
			text-align: left;
		}
	}
	.forecast {
		display: flex;
		justify-content: right;
		width: 50%;
		::v-deep(.NSelect) {
			.n-select {
				top: -5px;
				left: 0px;
			}
		}
		& > div {
			width: 130px;
			height: 29px;
			line-height: 29px;
			font-size: 12px;
			color: rgb(153, 179, 200);
			padding-left: 20px;
			background-size: 100% 100%;
			white-space: nowrap;
		}
	}
}
</style>
