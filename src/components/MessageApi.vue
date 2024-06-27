<template>
	<div></div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useMessage } from 'naive-ui'

export default defineComponent({
	setup() {
		window.$message = useMessage()
		/* 其他组件内用法如下 */
		// window.$message.success("success message", options);
		// window.$message.error('error message', options)
		// window.$message.warning('warning messsage', options)
		// window.$message.info('info messsage', options)
	},
})
</script>
