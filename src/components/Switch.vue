<template>
	<div
		class="dx-switch-warpper"
		:class="switchDisabledClass ? 'dx-switch-disabled' : ''"
		@click="changeSwitchStatus"
	>
		<div class="dx-switch-status" :class="switchStatusClass">
			<span class="dx-switch-text">
				<slot></slot>
			</span>
		</div>
	</div>
</template>

<script lang="ts">
import { ComponentInternalInstance, getCurrentInstance, ref, PropType, watchEffect } from 'vue'

export default {
	props: {
		checked: {
			required: false,
			default: undefined,
			type: Boolean,
		},
		defaultChecked: {
			required: false,
			default: undefined,
			type: Boolean,
		},
		disabled: {
			required: false,
			default: false,
			type: Boolean,
		},
		openText: {
			required: false,
			default: '',
			type: String,
		},
		closeText: {
			required: false,
			default: '',
			type: String,
		},
	},
	setup(props) {
		const currentInstance: ComponentInternalInstance | null = getCurrentInstance()
		const checkedValue = ref(props.checked)
		const switchDisabledClass = ref(props.disabled)
		const switchStatusClass = ref('dx-switch-close')
		const switchStatusText = ref('')

		const changeSwitchStatus = function (e: Event) {
			if (props.disabled) {
				return
			}
			currentInstance?.emit('switchClick', checkedValue.value, e)

			if (props.checked !== undefined) {
				checkedValue.value = props.checked
			} else if (!props.disabled) {
				checkedValue.value = !checkedValue.value
				currentInstance?.emit('change', checkedValue.value, e)
			}
		}

		if (props.checked === true) {
			checkedValue.value = true
		} else if (props.checked === false) {
			checkedValue.value = false
		} else if (props.defaultChecked === true) {
			checkedValue.value = true
		} else if (props.defaultChecked === false) {
			checkedValue.value = false
		}

		watchEffect(() => {
			if (checkedValue.value) {
				switchStatusClass.value = 'dx-switch-open'
				switchStatusText.value = props.openText as string
			} else {
				switchStatusClass.value = 'dx-switch-close'
				switchStatusText.value = props.closeText as string
			}
		})

		return {
			checkedValue,
			switchStatusClass,
			switchStatusText,
			switchDisabledClass,
			changeSwitchStatus,
		}
	},
}
</script>

<style lang="scss" scoped>
.dx-switch-warpper {
	min-width: 38px;
	height: 18px;
	cursor: pointer;
	display: inline-block;
	position: relative;
	user-select: none;
	border-radius: 12px;
	overflow: hidden;
	vertical-align: middle;

	.dx-switch-status {
		width: 100%;
		height: 100%;
		border-radius: 12px;
		vertical-align: bottom;
		overflow: hidden;
	}

	.dx-switch-open {
		background-color: #5fe051;
		border: 1px solid #5fe051;

		transition: all 0.5s;
		border: 1px solid rgba($color: #ffffff, $alpha: 0.2);
		.dx-switch-text {
			padding-right: 24px;
			padding-left: 6px;
			font-size: 12px;
			color: #fff;
		}
		&::before {
			margin-top: 0px;
			margin-left: calc(100% - 17px);
			position: absolute;
			content: '';
			width: 16px;
			height: 16px;
			border-radius: 8px;
			background-color: #fff;
			transition: all 0.5s;
		}
	}

	.dx-switch-close {
		background-color: #e5e5e5;
		border: 1px solid #e5e5e5;
		transition: all 0.5s;
		.dx-switch-text {
			padding-right: 6px;
			padding-left: 24px;
			font-size: 12px;
			color: #fff;
			transition: all 0.5s;
		}
		&::before {
			position: absolute;
			margin-top: 0px;
			content: '';
			width: 16px;
			height: 16px;
			border-radius: 8px;
			background-color: #fff;
			transition: all 0.5s;
		}
	}
}

.dx-switch-disabled {
	cursor: not-allowed;
	.dx-switch-open {
		background-color: #18a058;
		border: 1px solid #18a058;
		&::before {
			margin-top: 3px;
			margin-left: calc(100% - 22px);
			position: absolute;
			content: '';
			width: 18px;
			height: 18px;
			border-radius: 8px;
			background-color: #fff;
		}
	}
}
</style>
