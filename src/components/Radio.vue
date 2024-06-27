<template>
	<div class="radio" @click="change">
		<div class="round">
			<div :class="{ active: active }"></div>
		</div>
		<div class="text">
			<slot></slot>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { withDefaults } from 'vue'

type propsType = {
	active: boolean
}

const props = withDefaults(defineProps<propsType>(), {
	active: false,
})

const Emits = defineEmits(['change'])

const change = () => {
	Emits('change', !props.active)
}
</script>

<style lang="scss" scoped>
.radio {
	display: flex;
	align-items: center;
	height: 16px;
	cursor: pointer;
	user-select: none;
	.round {
		position: relative;
		width: 16px;
		height: 16px;
		border: 1px solid rgb(255, 255, 255);
		border-radius: 50%;

		.active {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			width: 9px;
			height: 9px;
			border-radius: 50%;
			background-color: #68de5b;
			transition: all 0.05s;
		}
	}
	.text {
		max-width: 80%;
		font-size: 12px;
		margin-left: 2px;
		transform: scale(0.91, 0.91);
		white-space: nowrap;
	}
}
</style>
