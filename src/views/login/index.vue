<template>
	<div class="login-container">
		<div class="login-container__panel">
			<div class="login-header">空天地智能监测技术赋能城市水体生态治理场景示范</div>
			<div class="form-container">
				<n-form size="small" ref="formRef" :label-width="80" :model="loginForm" :rules="rules">
					<n-form-item path="mobile" label="用户名">
						<n-input v-model:value="loginForm.mobile" placeholder="" />
					</n-form-item>
					<n-form-item path="smsCode" label="密码">
						<n-input
							v-model:value="loginForm.smsCode"
							placeholder=""
							clearable
							type="password"
							show-password-on="mousedown"
						></n-input>
						<!-- <n-button class="sms-button" @click="getVerificationCode" :disabled="isCodeSent">
							<span v-if="isCodeSent">{{ count }}s后重新获取</span>
							<span v-else>获取验证码</span>
						</n-button> -->
					</n-form-item>
					<div class="bottom-btn">
						<n-button type="info" round size="small" @click="submit"> 登录 </n-button>
					</div>
				</n-form>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { FormInst, NForm, NFormItem, NInput, NButton } from 'naive-ui'
import { userStore } from '@/store/modules/user'
import router from '@/router'

const formRef = ref<FormInst | null>(null)
const rules = reactive({
	mobile: {
		required: true,
		trigger: ['blur'],
		validator: (rule: any, value: any) => {
			value = value.trim()
			if (!value) {
				return new Error('用户名不能为空')
			}
			//  else if (!/^1[3456789]\d{9}$/.test(value)) {
			// 	return new Error('手机号码有误，请重填')
			// }
			else {
				return true
			}
		},
	},
	smsCode: {
		required: true,
		trigger: ['blur'],
		validator: (rule: any, value: any) => {
			if (!value) {
				return new Error('密码不能为空')
			} else {
				return true
			}
		},
	},
})
const loginForm = reactive({
	mobile: '',
	smsCode: '',
})
const isCodeSent = ref(false)
const count = ref(60)

let timer: TimeoutHandle | null

const getVerificationCode = () => {
	window.$message.success('验证码发送成功')
	count.value = 60
	isCodeSent.value = true
	if (!timer) {
		timer = setInterval(() => {
			if (count.value > 0 && count.value <= 60) {
				count.value--
			} else {
				isCodeSent.value = false
				clearInterval(timer as TimeoutHandle)
				timer = null
			}
		}, 1000)
	}
}

const submit = () => {
	formRef.value?.validate((errors) => {
		if (!errors) {
			const encodedMobile = btoa('jiefang123')
			const encodedCode = btoa('abc123')
			if (loginForm.mobile === atob(encodedMobile) && loginForm.smsCode === atob(encodedCode)) {
				window.$message.success('登录成功')
				const user = userStore()
				user.setUser('K5eJEK4kaMXQl41qRJ0nCSABCkOpsHKKnKWxMyvdE2SWakDNdlFoR4XhWPIe9d8iTzfwhW')
				router.push('/')
			} else {
				window.$message.error('用户名或密码错误')
			}
		}
	})
}

onMounted(() => {})
</script>

<style lang="scss" scoped>
.login-container {
	width: 100vw;
	height: 100vh;
	background: url(@/assets/background/login_background.png) no-repeat;
	background-size: cover;
	.login-container__panel {
		width: 500px;
		height: 375px;
		background: #fff;
		border-radius: 10px;
		box-shadow: 0 0 2px #ccc;
		position: absolute;
		left: 15%;
		top: 50%;
		transform: translate(0%, -50%);
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		.login-header {
			font-size: 18px;
			margin-bottom: 32px;
			color: #4d4d4d;
			font-family: 'Microsoft YaHei';
			padding: 16px;
		}
		.form-container {
			width: 360px;
			height: 230px;
			.n-form-item {
				// height: 70px;
				line-height: 16px !important;
			}
			:deep(.n-form-item-label) {
				padding: 0;
				line-height: 16px;
				height: 16px;
				min-height: 16px;
			}
			.n-input {
				height: 24px;
				border-radius: 0;
				background-color: #fff;
				border: none !important;
				border-bottom: 1px solid #ccc !important;
				.n-input-wrapper {
					border: none !important;
					box-shadow: none !important;
				}
			}
			:deep(.n-input__input-el) {
				color: #4d4d4d !important;
			}
			.n-input--focus {
				background-color: transparent !important;
				:deep(.n-input__state-border) {
					display: none;
				}
			}
			.n-input--error-status {
				:deep(.n-input__state-border) {
					display: none;
				}
			}
			:deep(.n-form-item-feedback__line) {
				font-size: 12px;
			}

			.sms-button {
				margin-left: 6px;
			}
			.bottom-btn {
				margin-top: 16px;
				width: 100%;
				text-align: right;
			}
		}
	}
}
</style>
