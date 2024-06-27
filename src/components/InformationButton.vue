<template>
	<button class="button" :class="[props.align, { active: props.active }, props.size]">
		<span>
			<img v-if="props.type === 'observation'" src="@/assets/images/observation.png" alt="微站" />
			<img v-else-if="props.type === 'monitor'" src="@/assets/images/monitor.png" alt="瞭望塔" />
		</span>
		<span>
			<slot> slot </slot>
		</span>
	</button>
</template>

<script lang="ts" setup>
import {  withDefaults } from 'vue'

type propsType = {
	type?: string
	align?: string
	size?: string
	active?: boolean
}

const props = withDefaults(defineProps<propsType>(), {
	type: '',
	align: '',
	active: false,
	size: 'large', // medium
})
</script>

<style lang="scss" scoped>
.button {
	padding: 0 5px;
	min-width: 114px;
	height: 34px;
	line-height: 34px;
	color: #5d7a8b;
	font-size: 14px;
	font-weight: 400;
	background: url(@/assets/images/Information-button.png);
	background-size: 100% 100%;
	border: 1px solid transparent;
	opacity: 0.8;

	&:hover {
		color: #fff;
		cursor: pointer;
		opacity: 1;
	}
}
.active {
	color: #fff;
	cursor: pointer;
	opacity: 1;
}

// size
.large {
	padding: 0 10px;
	min-width: 122px;
}

.medium {
	font-size: 12px;
	min-width: 80px;
	padding: 0 6px;
	height: 30px;
	line-height: 30px;
}
</style>
