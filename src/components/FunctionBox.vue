<template>
	<div class="function-box " :class="[props.align, props.type, props.size]">
		<div class="title" v-if="props.title">{{ props.title }}</div>
		<div class="content">
			<slot> Slot </slot>
		</div>
	</div>
</template>

<script lang="ts" setup>
import {  withDefaults } from 'vue'
import { useMessage } from 'naive-ui'

type PropsType = {
	align?: string
	type?: string
	title?: string
	size?: string
}
const props = withDefaults(defineProps<PropsType>(), {
	align: '',
	type: '', // atmosphere
	size: '',
})
</script>

<style lang="scss" scoped>
.function-box {
	padding: 5px;
	padding-top: 10px;
	width: 100%;
	height: 100%;
	background: url(../assets/images/box-border.png) no-repeat;
	background-size: 100% 100%;

	.content {
		width: 100%;
		height: 100%;
		color: #fff;
	}
}
.center {
	text-align: center;
}
.atmosphere {
	background: url(../assets/images/atmosphereParamtBorder.png) no-repeat;
	background-size: 100% 100%;
	.title {
		margin-top: 0px;
		font-size: 18px;
		color: #00e6ff;
		font-weight: bold;
	}
}
.medium {
	background-image: url(../assets/images/box-border-medium.png);
}
.title-small {
	background: url(../assets/images/atmosphere-small.png) no-repeat;
	background-size: 100% 103%;
}
</style>
