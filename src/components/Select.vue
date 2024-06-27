<template>
	<div class="NSelect" :class="[props.type]">
		<slot class="lable"> slot</slot>
		<span class="icon">
			<NIcon size="16">
				<svg
					t="1668050567378"
					class="icon"
					viewBox="0 0 1024 1024"
					version="1.1"
					xmlns="http://www.w3.org/2000/svg"
					p-id="2768"
					width="200"
					height="200"
				>
					<path
						d="M517.688889 796.444444c-45.511111 0-85.333333-17.066667-119.466667-51.2L73.955556 381.155556c-22.755556-22.755556-17.066667-56.888889 5.688888-79.644445 22.755556-22.755556 56.888889-17.066667 79.644445 5.688889l329.955555 364.088889c5.688889 5.688889 17.066667 11.377778 28.444445 11.377778s22.755556-5.688889 34.133333-17.066667l312.888889-364.088889c22.755556-22.755556 56.888889-28.444444 79.644445-5.688889 22.755556 22.755556 28.444444 56.888889 5.688888 79.644445L637.155556 739.555556c-28.444444 39.822222-68.266667 56.888889-119.466667 56.888888 5.688889 0 0 0 0 0z"
						p-id="2769"
					></path>
				</svg>
			</NIcon>
		</span>
		<NSpace vertical>
			<NSelect :class="props.size" v-model:value="typeValue" :options="options" />
		</NSpace>
	</div>
</template>

<script lang="ts" setup>
import { withDefaults, ref, watch } from 'vue'
import { asyncData } from '@/store/modules/asyncData'
import { NSelect, NSpace, NIcon } from 'naive-ui'

type Options = { label: string; value: string; disabled?: boolean }[]
type PropsType = {
	options: Options
	size?: string
	value?: string
	filed?: string
	disabled?: string[]
	type?: string
	id?: string
}

const props = withDefaults(defineProps<PropsType>(), {})
const typeValue = ref<string>(props.value ? props.value : '')
const Emits = defineEmits(['change'])
const { airData } = asyncData()

watch([typeValue], () => {
	Emits('change', typeValue.value, props.filed)
})

watch([() => props.value], () => {
	typeValue.value = props.value ? props.value : ''
})
</script>

<style lang="scss" scoped>
.NSelect {
	position: relative;
	display: flex;
	align-items: center;
	.icon {
		margin-left: 5px;
		line-height: 15px;
	}

	.n-select {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		opacity: 0;
		::v-deep(.n-base-selection) {
			height: 100%;
		}
	}
}

.center {
	width: 100%;
	height: 100%;
	color: #fff;
	display: flex;
	align-items: center;
	justify-content: space-around;

	.icon {
		position: absolute;
		right: 10%;
	}
}
</style>
