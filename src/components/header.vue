<template>
	<div class="header">
		<span>
			{{ props.title }}
		</span>
	</div>
	<div class="tips" :class="{ flexStart: hideIndex }">
		<div class="index" @click="openCurveChart" v-if="!hideIndex">
			<div class="name">{{ props.index }} 指数：</div>
			<div class="number">{{ lastPramValue }}</div>
		</div>
		<div class="date" v-if="!hideIndex">
			<span class="time">
				{{ date[2] }}
			</span>
			<span class="week">
				{{ date[1] }}
			</span>
		</div>

		<div v-if="hideIndex" class="home-date">
			<div class="date">{{ date[0] }} {{ date[1] }}</div>
			<div class="time">{{ date[2] }}</div>
		</div>
	</div>
	<CurrentWeather />
	<!-- <div class="logOut">
		<n-tooltip placement="bottom" trigger="hover">
			<template #trigger>
				<n-button text>
					<img src="@/assets/images/log-out.png" alt="logout" @click="showLogOut" />
				</n-button>
			</template>
			<span> 退出登录 </span>
		</n-tooltip>
	</div> -->
</template>

<script lang="ts" setup>
import { ref, onMounted, withDefaults, onUnmounted } from 'vue'
import { getCurveChartApi } from '@/api/atmosphere/chart'
import EvenBus from '@/utils/eventbus'
import { userStore } from '@/store/modules/user'
import { asyncData } from '@/store/modules/asyncData'
import { NTooltip, NButton } from 'naive-ui'
import CurrentWeather from './CurrentWeather.vue'

type PropsType = {
	index: string
	value: string | number
	title: string
	hideIndex?: boolean
}

const props = withDefaults(defineProps<PropsType>(), {
	index: 'AQI',
	value: '',
	title: '',
	hideIndex: false,
})

const date = ref<string[]>([])
const currentHours = ref()
const lastPramValue = ref(0)
const user = userStore()
const asData = asyncData()

let timing: string

const getLastPramNumber = async () => {
	try {
		const query = {
			site_id: '1373A',
			data_type: 'AQI',
		}
		const res = await getCurveChartApi(query)
		if (res.data.code === 1) {
			const { pred = [], true: current = [] } = res.data['AQI']
			asData.setLineData(res.data['AQI'])
			lastPramValue.value = current.value[current.value.length - 1]
		}
	} catch (error) {
		lastPramValue.value = 60
	}
}

const showLogOut = () => {
	const dialog = window.$dialog
	dialog.warning({
		title: '是否确定退出登录？',
		positiveText: '确定',
		negativeText: '取消',
		onPositiveClick: () => {
			user.logOut()
		},
	})
}

onMounted(() => {
	if (props.hideIndex) {
		return
	}
	// getLastPramNumber()
})

const openCurveChart = () => {
	EvenBus.$emit('curveChart', 'current')
}

// 改变触发请求
const setTiming = (time: string) => {
	if (!timing) {
		timing = time
		return
	}
	if (timing) {
		const [nH, nD, nS] = time.split(':')
		const [h, d, s] = timing.split(':')

		// if (nH !== h || Number(nD) > Number(d) + 2 || Number(nS) > Number(s) + 3) {
		// 每三分钟一次
		if (nH !== h || Number(nD) > Number(d) + 2) {
			timing = time
			getLastPramNumber()
			EvenBus.$emit('changeTiming')
		}
	}
}

let changeTimeAnimationFrame = 0
window.cancelAnimationFrame(changeTimeAnimationFrame)
const changeTime = () => {
	date.value = []
	const myDate = new Date()
	const day = ['日', '一', '二', '三', '四', '五', '六']
	let dateStr = ''
	// dateStr += myDate.getFullYear() + '.'
	// dateStr += myDate.getMonth() > 9 ? myDate.getMonth() + 1 + '.' : `0${myDate.getMonth() + 1}` + '.'
	// dateStr += myDate.getDate() > 9 ? myDate.getDate() : `0${myDate.getDate()}`
	date.value.push(dateStr)
	date.value.push(`星期${day[myDate.getDay()]}`)

	let timeStr = ''
	timeStr += myDate.getHours() > 9 ? myDate.getHours() + ':' : '0' + myDate.getHours() + ':' //获取系统时，
	if (currentHours.value && currentHours.value != timeStr) {
		EvenBus.$emit('hoursChange')
	}
	currentHours.value = timeStr
	timeStr += myDate.getMinutes() > 9 ? myDate.getMinutes() + ':' : '0' + myDate.getMinutes() + ':' //分
	timeStr += myDate.getSeconds() > 9 ? myDate.getSeconds() : '0' + myDate.getSeconds() //秒

	setTiming(timeStr)
	date.value.push(timeStr)
	changeTimeAnimationFrame = requestAnimationFrame(changeTime)
}

changeTimeAnimationFrame = requestAnimationFrame(changeTime)

onUnmounted(() => {
	window.cancelAnimationFrame(changeTimeAnimationFrame)
})
</script>

<style lang="scss" scoped>
.header {
	display: flex;
	position: absolute;
	top: 0;
	left: 50%;
	width: 100%;
	height: 179px;
	line-height: 75px;
	transform: translateX(-50%);
	z-index: 1;
	background-image: url(@/assets/images/header.png);
	background-repeat: no-repeat;
	background-size: 100% 100%;
	// pointer-events: none;

	font-size: 35px;
	font-weight: 700;
	color: #fff;
	justify-content: center;
	font-family: inherit;
	letter-spacing: 2px;
	span {
		background: linear-gradient(to top, #d4e4f8, #ffffff);
		-webkit-background-clip: text;
		color: transparent;
	}
}

.tips {
	position: fixed;
	display: flex;
	align-items: center;
	top: 30px;
	left: 30px;
	width: 550px;
	height: 30px;
	font-size: 22px;
	color: #fff;
	z-index: 111;

	.index {
		display: flex;
		align-items: center;
		flex-wrap: nowrap;
		justify-content: flex-end;
		height: 20px;
		width: 210px;
		font-size: 20px;
		font-weight: bold;
		text-align: right;
		cursor: pointer;

		.name {
			color: #fff;
			white-space: normal;
			user-select: none;
		}
		.number {
			color: #ffc300;
			white-space: normal;
			user-select: none;
		}
	}

	.date {
		text-align: center;
		flex: 1;
		color: #fff;
		user-select: none;
		.time {
			display: inline-block;
			width: 55%;
			font-size: 24px;
			letter-spacing: 2.4px;
			color: #fff;
			user-select: none;
			font-family: pmzd;
			vertical-align: middle;
		}
		.week {
			font-size: 16px;
			font-weight: bold;
			vertical-align: middle;
			color: #b9bcbd;
		}
	}

	.home-date {
		width: 160px;
		text-align: center;
		.date {
			color: #b3b4b6;
			font-weight: bold;
		}
		.time {
			width: 100%;
			padding-left: 15px;
			font-size: 28px;
			letter-spacing: 4px;
			line-height: 25px;
			font-weight: bold;
			font-family: pmzd;
		}
	}
}

.tips-right {
	position: absolute !important;
	display: flex;
	align-items: center;
	z-index: 1;
	top: 30px;
	right: 30px;
	width: 320px;
	height: 48px;
	background-color: #fff;
}
.logOut {
	position: absolute !important;
	display: flex;
	align-items: center;
	z-index: 1;

	top: 30px;
	right: 30px;
	.user-name {
		font-size: 18px;
		margin-right: 10px;
	}
	img {
		width: 18px;
		height: 18px;
		cursor: pointer;
	}
}

.flexStart {
	padding-top: 20px;
	padding-right: 20px;
	justify-content: flex-start;
}
</style>
