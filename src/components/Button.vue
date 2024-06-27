<template>
	<button
		:disabled="props.disabled"
		class="button"
		:class="[props.align, { active: props.active, text: !props.type, prohibit: props.disabled }]"
	>
		<span class="img">
			<img v-if="props.type === 'observation'" src="@/assets/images/observation.png" alt="微站" />
			<img v-else-if="props.type === 'monitor'" src="@/assets/images/monitor.png" alt="瞭望塔" />
			<img
				v-else-if="props.type === 'watch'"
				class="watch"
				src="@/assets/imagesWater/watch.png"
				alt="监测点"
			/>
			<slot name="icon"></slot>
		</span>
		<span class="text">
			<slot> slot </slot>
		</span>
	</button>
</template>

<script lang="ts" setup>
import { withDefaults, ref } from 'vue'

type propsType = {
	type?: string
	align?: string
	active?: boolean
	disabled?: boolean
}

const props = withDefaults(defineProps<propsType>(), {
	type: '',
	align: '',
	active: false,
	disabled: false,
})
</script>

<style lang="scss" scoped>
.button {
	margin: 0 auto;
	padding: 0;
	width: 73px;
	height: 33px;
	line-height: 28px;
	font-weight: bold;
	color: #fff;
	border: 0;
	font-size: 12px;
	text-align: center;
	white-space: nowrap;
	cursor: pointer;
	font-family: emoji;
	background: url(@/assets/images/btn-bg.png) no-repeat;
	background-size: 100% 101%;

	&:active,
	&:hover {
		font-weight: bold;
		background: url(@/assets/images/btn-bg-active.png) no-repeat;
		background-size: 100% 100%;
	}
	img,
	::v-deep(.img img) {
		vertical-align: middle;
		width: 14px;
		height: 14px;
	}
	.text {
		user-select: none;
		font-size: 12px;
		transform: scale(0.91, 0.91);
	}
	.watch {
		margin-right: 5px;
	}
}
.left {
	padding-left: 8px;
	text-align: left;
}
.active {
	font-weight: bold;
	background: url(@/assets/images/btn-bg-active.png) no-repeat;
	background-size: 100% 100%;
}
.disabled {
	color: gray;
	border: 2px solid gray;
	border-radius: 5px;
	background: unset;
	&:active,
	&:hover {
		background: unset;
		cursor: no-drop;
	}
}
.text {
	div {
		width: 100%;
	}
}
</style>
