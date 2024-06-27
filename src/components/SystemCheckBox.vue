<template>
	<div class="check-box" :class="[{ prohibit: props.disable }]" ref="checkBox">
		<span class="check" :class="{ active: props.active }"></span>
		<span class="text textLen">
			<slot></slot>
		</span>
	</div>
</template>

<script setup lang="ts">
import { withDefaults } from 'vue'
type PropsType = {
	active?: boolean
	size?: string
	disable?: boolean
}

const props = withDefaults(defineProps<PropsType>(), {
	active: false,
})
</script>

<style lang="scss" scoped>
.check-box {
	display: flex;
	align-items: center;
	cursor: pointer;
	user-select: none;
	font-size: 12px;

	.check {
		display: inline-block;
		margin-right: 0px;
		margin-bottom: 5px;
		min-width: 15px;
		height: 15px;
		background: url(@/assets/images/settings-check.png) no-repeat;
		background-size: contain;
		transform: scale(1.4);
	}

	.text {
		flex: 1;
		text-align: left;
		margin-left: 5px;
	}
	.active {
		background-image: url(@/assets/images/settings-check-active.png);
		background-position: center;
		transform: scale(1.4);
	}
}
</style>
