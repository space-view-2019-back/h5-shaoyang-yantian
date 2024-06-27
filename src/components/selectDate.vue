<template>
	<div>
		<!-- 月份选择器 -->
		<div class="date-select" :class="{ noneSelect: !isOpen }" v-if="props.type === 'month'">
			<NDatePicker
				v-model:value="month"
				type="month"
				format="yyyy-MM"
				:id="domId"
				placeholder="时间选择"
				v-if="isOpen"
			>
				<template #date-icon>
					<span></span>
				</template>
			</NDatePicker>
			<div class="select-text" @click="showDateSelect">
				<span v-if="isOpen">
					<span v-if="!month">时间选择</span>
					<span v-else>{{ format(month, 'yyyy-MM') }}</span>
				</span>
				<div class="drawer" v-if="showClose">
					<div v-if="isOpen" class="open">
						<img @click.stop="openChange" src="@/assets/images/open.png" alt="" />
					</div>
					<div v-else class="close">
						<img @click.stop="openChange" src="@/assets/images/close.png" alt="" />
					</div>
				</div>
			</div>
		</div>

		<!-- 日选择器 -->
		<div class="date-select" :class="{ noneSelect: !isOpen }" v-if="props.type === 'date'">
			<NDatePicker
				v-model:value="date"
				type="date"
				format="yyyy-MM"
				:id="domId"
				placeholder="时间选择"
				v-if="isOpen"
			>
				<template #date-icon>
					<span></span>
				</template>
			</NDatePicker>
			<div class="select-text" @click="showDateSelect">
				<span v-if="isOpen">
					<span v-if="!date">时间选择</span>
					<span v-else>{{ format(date, 'yyyy-MM') }}</span>
				</span>
				<div class="drawer" v-if="showClose">
					<div v-if="isOpen" class="open">
						<img @click.stop="openChange" src="@/assets/images/open.png" alt="" />
					</div>
					<div v-else class="close">
						<img @click.stop="openChange" src="@/assets/images/close.png" alt="" />
					</div>
				</div>
			</div>
		</div>

		<!-- 时间选择器 -->
		<div
			class="date-select datetimerange"
			:class="[{ noneSelect: !isOpen }]"
			v-if="props.type === 'datetimerange'"
		>
			<NDatePicker
				v-model:value="range"
				type="datetimerange"
				placeholder="时间选择"
				ref="datetimerange"
				:id="domId"
				v-if="isOpen"
			>
				<template #date-icon>
					<span>-</span>
				</template>
			</NDatePicker>

			<div class="select-text" :class="[{ 'show-text': range }, textAlign]" @click="showDateSelect">
				<span v-if="isOpen">
					<span v-if="!range">时间选择</span>
					<span v-else
						>{{ format(range[0], 'yyyy-MM-DD   HH:mm:ss') }} ~
						{{ format(range[1], 'yyyy-MM-DD   HH:mm:ss') }}
					</span>
				</span>
				<div class="drawer" v-if="showClose">
					<div v-if="isOpen" class="open">
						<img @click.stop="openChange" src="@/assets/images/open.png" alt="" />
					</div>
					<div v-else class="close">
						<img @click.stop="openChange" src="@/assets/images/close.png" alt="" />
					</div>
				</div>
			</div>
		</div>

		<!-- 日月选择器 -->
		<div
			class="date-select datetimerange"
			:class="{ noneSelect: !isOpen }"
			v-if="props.type === 'daterange'"
		>
			<NDatePicker
				v-model:value="range"
				type="daterange"
				placeholder="时间选择"
				ref="datetimerange"
				:id="domId"
				v-if="isOpen"
			>
				<template #date-icon>
					<span>1111</span>
				</template>
			</NDatePicker>

			<div class="select-text" :class="{ 'show-text': range }" @click="showDateSelect">
				<span v-if="isOpen">
					<span v-if="!range">时间选择</span>
					<span v-else
						>{{ format(range[0], 'MM-DD') }} ~
						{{ format(range[1], 'MM-DD') }}
					</span>
				</span>
				<div class="drawer" v-if="showClose">
					<div v-if="isOpen" class="open">
						<img @click.stop="openChange" src="@/assets/images/open.png" alt="" />
					</div>
					<div v-else class="close">
						<img @click.stop="openChange" src="@/assets/images/close.png" alt="" />
					</div>
				</div>
			</div>
		</div>

		<!-- 时间快捷选择器 -->
		<div
			class="data-convenient"
			v-if="props.type === 'convenient'"
			:class="{ 'hide-convenient': !isOpen }"
		>
			<Select
				:value="air.trendLatelyTime"
				:options="convenientOptions"
				@change="changeConvenient"
				v-show="isOpen"
			>
				{{ air.trendLatelyTime }}
			</Select>

			<div class="drawer" v-if="showClose">
				<div v-if="isOpen" class="open">
					<img @click.stop="openChange" src="@/assets/images/open.png" alt="" />
				</div>
				<div v-else class="close">
					<img @click.stop="openChange" src="@/assets/images/close.png" alt="" />
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { withDefaults, ref, watch, onMounted } from 'vue'
import { NDatePicker } from 'naive-ui'
import Select from './Select.vue'
import { format } from '@/utils/Date'
import { airStore } from '@/store/modules/air'
import { useDataPicker } from '@/hooks/useDatePicker'

type propsType = {
	type: string
	isOpen?: boolean
	format?: string
	showClose?: boolean
	value?: null
	date?: number
	textAlign?: string // 'left' | ''
}

const props = withDefaults(defineProps<propsType>(), {
	type: 'month',
	isOpen: true,
	showClose: true,
	value: () => null,
})

const air = airStore()
const usePicker = useDataPicker()

const Emits = defineEmits(['openChange', 'change', 'changeConvenient'])

const openChange = () => {
	Emits('openChange', props.isOpen)
}

// 月份选择
const month = ref(props.date)
// 日选择
const date = ref(props.date)
// 时间选择
const range = ref(props.value)
// 时间选择组件
const datetimerange = ref('datetimerange')
// 触发 时间选择组件
const domId = 'datetimerange' + String(Date.now())
const showDateSelect = () => {
	if (!props.isOpen) return
	usePicker()
	const ipt: any = document.getElementById(domId)?.getElementsByTagName('input')
	console.log(domId)

	try {
		const [startTime, endTime] = [...ipt]
		startTime.click()
	} catch (error) {
		console.log(error)
	}
}
const change = () => {
	if (props.type === 'month') {
		return Emits('change', props.format ? format(month.value, props.format) : month.value)
	}
	if (props.type === 'date') {
		return Emits('change', props.format ? format(date.value, props.format) : date.value)
	}

	if (!range.value) return
	let [startTime, endTime] = range.value

	Emits(
		'change',
		props.format ? [format(startTime, props.format), format(endTime, props.format)] : range.value
	)
}
watch([() => month.value, () => range.value, () => date.value], () => {
	change()
})
onMounted(() => {
	change()
})

type convenientOptionsType = {
	label: string
	value: string
}
// 时间便捷选择器
const convenientOptions: convenientOptionsType[] = [
	{
		label: '近24小时',
		value: '近24小时',
	},
	{
		label: '近48小时',
		value: '近48小时',
	},
	{
		label: '近一周',
		value: '近一周',
	},
	{
		label: '近一月',
		value: '近一月',
	},
	{
		label: '近一年',
		value: '近一年',
	},
]
const changeConvenient = (text: string) => {
	return Emits('changeConvenient', text)
}
</script>

<style scoped lang="scss">
.date-select {
	width: 100%;
	color: #547588;
	height: 100%;
	.icon {
		font-size: 20px;
		font-weight: bold;
		color: #d7ba5e;
		transform: translateY(-10px);
	}

	::v-deep(.n-input) {
		height: 34px !important;
	}

	::v-deep(.n-input__suffix) {
		display: none;
	}

	.select-text {
		position: absolute;
		top: 50%;
		right: 0;
		padding-left: 5px;
		width: 70px;
		height: 61px;
		line-height: 61px;
		font-size: 12px;
		transform: translateY(-50%);
		color: #6c8ca1;
		background: url(@/assets/images/select-time.png) no-repeat center;
		background-size: 100% 100%;
		white-space: nowrap;

		.drawer {
			position: absolute;
			top: 3px;
			right: -20px;
			width: 16px;
			height: 16px;
			cursor: pointer;
			img {
				width: 16px;
				cursor: pointer;
			}
		}
	}

	.left {
		right: auto;
		left: 0;
	}

	.show-text {
		width: 280px;
		height: 61px;
		font-size: 14px;
		font-weight: 400;
		background: url(@/assets/images/show-select-time-text.png) no-repeat center;
		background-size: 100% 100%;
		background-position-y: -1px;
	}

	// 隐藏元素
	.n-date-picker {
		height: 0;
		overflow: hidden;
	}
	.data-convenient {
		width: 70px;
		padding-left: 10px;
		height: 35px;
		line-height: 35px;
		color: #6c8ca1;
		font-size: 12px;
		background: url(@/assets/images/select-time.png) no-repeat center;
		background-size: 100% 167%;
		white-space: nowrap;

		::v-deep(.icon) {
			display: none;
		}

		.drawer {
			position: absolute;
			top: 3px;
			right: -20px;
			width: 16px;
			height: 16px;
			cursor: pointer;
			img {
				width: 16px;
				cursor: pointer;
			}
		}
	}
}

.noneSelect {
	.select-text {
		background: none !important;
	}
}

.hide-convenient {
	background: none !important;
}
</style>
