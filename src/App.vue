<template>
	<div>
		<n-message-provider>
			<message-api />
		</n-message-provider>

		<n-dialog-provider>
			<DialogApi />
		</n-dialog-provider>

		<n-config-provider :locale="zhCN" :date-locale="dateZhCN">
			<router-view />
		</n-config-provider>

		<!-- <WebSoken /> -->
	</div>
</template>

<script lang="ts">
import MessageApi from '@/components/MessageApi.vue'
import DialogApi from '@/components/DialogApi.vue'
import { NConfigProvider, NMessageProvider, zhCN, dateZhCN, NDialogProvider } from 'naive-ui'
import WebSoken from '@/components/WebSoken.vue'
// 自动提醒用户刷新
import { useUpdate } from '@/utils/update'

export default {
	name: 'App',
	components: {
		NConfigProvider,
		MessageApi,
		NMessageProvider,
		WebSoken,
		NDialogProvider,
		DialogApi,
	},
	setup() {
		// 如果是生产环境, 设置监听提醒用户刷新最新版本
		if (import.meta.env.MODE === 'production') {
			const updater = useUpdate(1000 * 30)
			updater.on('update', () => {
				window.$message.info('检测到新版本，请刷新页面', {
					closable: true,
					duration: 8 * 1000,
				})
			})
		}
		return {
			zhCN,
			dateZhCN,
		}
	},
}
</script>

<style></style>
