<template>
	<div class="InformationBox" :class="{ closeDate: !isOpen }">
		<div class="head">
			<div class="mack">
				<img src="../assets/images/mack.png" alt="" />
			</div>
			<div class="title textLen">
				<slot name="title"></slot>
			</div>
			<div class="date-select" v-if="props.type === 'month'">
				<SelectDate
					:type="props.type"
					format="yyyy-MM"
					:isOpen="isOpen"
					@change="monthChange"
					@openChange="openChange"
				/>
			</div>

			<div class="date-select" v-if="props.type === 'date'">
				<SelectDate
					:type="props.type"
					format="yyyy-MM-DD"
					:isOpen="isOpen"
					@change="dateChange"
					@openChange="openChange"
				/>
			</div>

			<div class="date-select datetimerange" v-if="props.type === 'datetimerange'">
				<SelectDate
					:type="props.type"
					format="yyyy-MM-DD HH:mm:ss"
					:isOpen="isOpen"
					@change="timeChange"
					@openChange="openChange"
				/>
			</div>

			<div class="date-select daterange" v-if="props.type === 'daterange'">
				<SelectDate
					:type="props.type"
					format="MM-DD"
					:isOpen="isOpen"
					@change="timeChange"
					@openChange="openChange"
				/>
			</div>

			<div class="date-select convenient" v-if="props.type === 'convenient'">
				<SelectDate
					:type="props.type"
					format="yyyy-MM-DD HH:mm:ss"
					:isOpen="isOpen"
					@change="timeChange"
					@openChange="openChange"
					@changeConvenient="changeConvenient"
				/>
			</div>

			<!-- none-select -->
			<div
				class="date-select default-value textLen"
				v-if="props.type === 'select'"
				:class="{ hiddenSelect: !isOpen }"
			>
				<Select
					v-show="isOpen"
					:value="defaultValue"
					:options="props.options"
					@change="selectChange"
				>
					{{ defaultValue }}
				</Select>
				<div class="drawer" :class="{ openDrawer: !isOpen }">
					<div v-if="isOpen" class="open">
						<img @click.stop="openChange" src="@/assets/images/open.png" alt="" />
					</div>
					<div v-else class="close">
						<img @click.stop="openChange" src="@/assets/images/close.png" alt="" />
					</div>
				</div>
			</div>

			<div
				class="date-select default-value"
				v-if="props.type === 'none'"
				:class="{ hiddenSelect: !isOpen }"
			>
				<div class="drawer" :class="{ openDrawer: !isOpen }">
					<div v-if="isOpen" class="open">
						<img @click.stop="openChange" src="@/assets/images/open.png" alt="" />
					</div>
					<div v-else class="close">
						<img @click.stop="openChange" src="@/assets/images/close.png" alt="" />
					</div>
				</div>
			</div>
		</div>

		<slot> Test </slot>
	</div>
</template>

<script lang="ts" setup>
import { withDefaults, ref, watch } from 'vue'
import SelectDate from './selectDate.vue'
import Select from '@/components/Select.vue'

type propsType = {
	type: string
	isOpen: boolean
	options?: OptionType
	value?: string
}

const props = withDefaults(defineProps<propsType>(), {
	type: 'month',
	isOpen: true,
	options: [
		{
			label: 'slot',
			value: 'slot',
		},
	],
	value: '',
})

const Emits = defineEmits([
	'openChange',
	'timeChange',
	'dateChange',
	'selectChange',
	'changeConvenient',
	'monthChange',
])
const openChange = () => {
	Emits('openChange', props.isOpen)
}

const monthChange = (time: string) => {
	Emits('monthChange', time)
}

const timeChange = (time: string[]) => {
	const [startTime, endTime] = time
	Emits('timeChange', [startTime, endTime])
}

const dateChange = (time: string) => {
	Emits('dateChange', time)
}

const changeConvenient = (text: string) => {
	Emits('changeConvenient', text)
}

// select
const defaultValue = ref(props.value ? props.value : props.options[0]?.label || '-')
const selectChange = (val: string) => {
	defaultValue.value = val
	Emits('selectChange', val)
}
</script>

<style lang="scss" scoped>
.head {
	display: flex;
	position: relative;
	width: 100%;

	.mack {
		width: 34px;
		height: 34px;
		img {
			width: 34px;
			height: 34px;
		}
	}
	.title {
		width: 90%;
		height: 34px;
		line-height: 34px;
		padding-left: 20px;
		font-size: 12px;
		color: #fff;
		background: url(../assets/images/subtract.png);
		background-size: 100% 100%;
	}
	.date-select {
		position: absolute;
		top: 0;
		right: 0;
		width: 94px;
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

			.drawer {
				position: absolute;
				top: 3px;
				right: 0;
				width: 16px;
				height: 16px;
				cursor: pointer;
				img {
					width: 16px;
					cursor: pointer;
				}
			}
		}

		.show-text {
			width: 290px;
			height: 61px;
			background: url(@/assets/images/show-select-time-text.png) no-repeat center;
			background-size: 100% 100%;
			background-position-y: -1px;
		}

		// 隐藏元素
		.n-date-picker {
			height: 0;
			overflow: hidden;
		}
	}

	.datetimerange {
		width: 292px;
		height: 100%;

		// 隐藏元素
		::v-deep(.n-input) {
			height: 0px !important;
		}
	}

	.daterange {
		width: 202px;
		height: 100%;

		// 隐藏元素
		::v-deep(.n-input) {
			height: 0px !important;
		}
		::v-deep(.show-text) {
			width: 100px !important;
		}
	}
	.convenient {
		width: 70px;
	}

	.default-value {
		position: absolute;
		line-height: 35px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		padding-right: 10px;
		.drawer {
			position: absolute;
			top: 3px;
			right: -16px;
			width: 16px;
			height: 16px;
			cursor: pointer;
			img {
				width: 16px;
				cursor: pointer;
			}
		}
	}
	.hiddenSelect {
		.drawer {
			right: -20px !important;
		}
	}
}

.closeDate {
	.select-text {
		background: none !important;
	}
	.drawer {
		right: 10px !important;
	}
	.title {
		background-image: url(@/assets/images/min-subtract.png);
	}
}
</style>
