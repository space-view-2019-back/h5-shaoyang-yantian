<template>
	<div class="month-bar">
		<div class="operation">
			<div class="select-date" @click="showDatePicker">
				<NDatePicker v-model:value="selectDate" type="month" id="datePicker" />
			</div>
			<div class="pause" @click="playOrPause" :class="{ play: isPlay }"></div>
		</div>
		<div class="time-line">
			<div class="left" @click="setIndex(dateIndex - 1)"></div>
			<div class="line">
				<div
					class="item"
					v-for="(item, index) in props.data"
					:key="index"
					:class="[{ end: index > maxLength - 2 }, `item-${index}`]"
				>
					<div class="round" @click="setIndex(index)"></div>
					<div class="round-line" v-if="index < maxLength - 1"></div>
					<div class="text" @click="setIndex(index)">{{ item.label }}</div>
				</div>

				<!-- 当前指向圆点  -->
				<div class="currentRound" :style="{ left: left + 'px' }" />
			</div>
			<div class="right" @click="setIndex(dateIndex + 1)"></div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { onMounted, ref, onUnmounted, withDefaults, computed, watch } from 'vue'
import { NDatePicker } from 'naive-ui'
import { getWaterTimeListModal } from '@/api/waterEnv/modal/basicModal'
import Bus from '@/utils/eventbus'
import { MapLayersStore } from '@/store/modules/MapLayers'
import threadUtil from '@/utils/threadUtil'

type PropsType = {
	data: getWaterTimeListModal[]
}

const props = withDefaults(defineProps<PropsType>(), {
	data: () => [],
})

const store = MapLayersStore()

const Emits = defineEmits(['changTime'])

// 日期选择
const selectDate = ref()
// 指标
const dateIndex = ref(0)
// 最大长度
const maxLength = ref()
// 元素宽度
const itemWidth = ref(0)

const left = computed(() => {
	return itemWidth.value * dateIndex.value
})
watch([() => props.data], () => {
	maxLength.value = props.data.length
})

const setIndex = (target: number, isFirst?: boolean) => {
	if (target < 0 || Number.isNaN(target)) return
	if (target > maxLength.value - 1) return
	if (!itemWidth.value) getItemWidth()
	dateIndex.value = target
	toTarget()
	Emits('changTime', props.data[dateIndex.value].label)
	if (!isFirst) {
		Bus.$emit('selectHistory', props.data[dateIndex.value].label)
	}
}

// 开始或暂停
const isPlay = ref(false)
let timer: any
const playOrPause = (): void => {
	isPlay.value = !isPlay.value
	if (isPlay.value) {
		timer = setInterval(() => {
			if (dateIndex.value >= maxLength.value - 1 || maxLength.value === 1 || !maxLength.value) {
				clearInterval(timer)
				isPlay.value = false
				setIndex(0)
				return
			}
			setIndex(dateIndex.value + 1)
		}, 1000)
		return
	}
	clearInterval(timer)
}

const showDatePicker = () => {
	const ipt = document.getElementById('datePicker')?.getElementsByTagName('input')
	try {
		const [startTime, endTime] = [...(ipt as any)]
		startTime.click()
	} catch (error) {
		console.log(error)
	}
}

// 获取目前每个节点有多大
const getItemWidth = () => {
	itemWidth.value = document.querySelector('.item-0')?.getBoundingClientRect().width || 0
	if (!itemWidth.value) {
		setTimeout(() => {
			getItemWidth()
		}, 10)
	}
}

const toTarget = () => {
	// 判断是否有滚动条
	setTimeout(() => {
		try {
			const targetElement = document.querySelector(`.item-${dateIndex.value}`)
			targetElement?.scrollIntoView({ behavior: 'smooth', inline: 'center' })
		} catch (error) {
			toTarget()
		}
	}, 500)
}
Bus.$on('setIndex', (label: string) => {
	// 首次渲染由Map组件决定渲染哪一个，这里不再执行selectHistory方法
	const defaultIndex = props.data.findIndex((e) => e.label === label)
	const target = defaultIndex > -1 ? defaultIndex : maxLength.value - 1
	setIndex(target, true)
	//设置完之后，设置水质参数图层，避免水质参数被覆盖
	setTimeout(() => {
		store.initLayer()
	}, 600)
})
onUnmounted(() => {
	Bus.$off('setIndex')
})
onMounted(() => {
	getItemWidth()
	toTarget()
})

window.onresize = threadUtil.debounce(() => {
	getItemWidth()
	toTarget()
})
</script>

<style lang="scss" scoped>
.month-bar {
	position: fixed;
	bottom: 20px;
	left: 50%;
	height: 50px;
	display: flex;
	flex-wrap: nowrap;
	align-items: center;
	transform: translateX(-50%);
	z-index: 111;

	.operation {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 56px;
		margin-right: 15px;

		.select-date {
			position: relative;
			cursor: pointer;
			width: 16px;
			height: 16px;
			margin-right: 17px;
			background: url(@/assets/images/date.png) no-repeat;
			background-size: 100% 100%;

			#datePicker {
				position: absolute;
				top: -100%;

				:v-deep(input) {
					height: 0 !important;
					visibility: hidden !important;
				}
				::v-deep(.n-input-wrapper) {
					height: 0 !important;
				}
				::v-deep(.n-input__suffix) {
					display: none;
				}
			}
		}

		.pause {
			cursor: pointer;
			width: 19px;
			height: 19px;
		}
		.pause {
			background: url(@/assets/images/pause.png) no-repeat;
			background-size: 100% 100%;
		}
		.play {
			background: url(@/assets/images/play.png) no-repeat;
			background-size: 100% 100%;
		}
	}
	.time-line {
		display: flex;
		align-items: center;
		height: 100%;
		flex: 1;
		.left {
			width: 16px;
			height: 16px;
			background: url(@/assets/imagesWater/left.png);
			background-size: cover;
			cursor: pointer;
		}
		.right {
			width: 16px;
			height: 16px;
			background: url(@/assets/imagesWater/right.png);
			background-size: cover;
			cursor: pointer;
		}
		.line {
			margin-left: 2px;
			padding-left: 70px;
			position: relative;
			display: flex;
			align-items: center;
			max-width: 950px;
			flex-wrap: nowrap;
			flex: 1;
			overflow-x: auto;
			overflow-y: hidden;

			&::-webkit-scrollbar {
				width: 0px;
				height: 0px;
				background: rgba(11, 29, 58, 0.9);
			}

			&::-webkit-scrollbar-thumb {
				border-radius: 0px;
				background-color: #475a7a;
			}

			.item {
				position: relative;
				display: flex;
				align-items: center;
				min-width: 140px;
				height: 56px;

				.round {
					width: 10px;
					height: 10px;
					border: 2px solid #448df2;
					border-radius: 50%;
					cursor: pointer;

					&:hover {
						background-color: #fff;
					}
				}
				.round-line {
					flex: 1;
					height: 3px;
					background-color: #448df2;
				}
				.text {
					position: absolute;
					top: 60%;
					left: 0;
					font-weight: 700;
					font-size: 12px;
					color: #7c9abd;
					white-space: nowrap;
					transform: translateX(-50%);
					cursor: pointer;
					user-select: none;
					z-index: 999;
					// 文字阴影
					text-shadow: 0px 0px 4px rgba(0, 0, 0, 1);
					&:hover {
						color: #fff;
					}
				}
			}

			.maxItem {
				min-width: 150px;
			}
			.end {
				width: 16px;
			}
			.currentRound {
				position: absolute;
				top: 50%;
				margin-left: 70px;
				left: 0;
				width: 10px;
				height: 10px;
				border-radius: 50%;
				transform: translateY(-50%);
				background-color: #fff;
				transition: all 0.3s;
			}
		}
	}
}
</style>
