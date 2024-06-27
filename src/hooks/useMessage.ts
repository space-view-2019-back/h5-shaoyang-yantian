import { MessageOptions } from 'naive-ui'

function successMessage(message: string, options?: MessageOptions) {
	return window.$message.success(message, options)
}

function errorMessage(message: string, options?: MessageOptions) {
	return window.$message.error(message, options)
}

function infoMessage(message: string, options?: MessageOptions) {
	return window.$message.info(message, options)
}
function warningMessage(message: string, options?: MessageOptions) {
	return window.$message.warning(message, options)
}

export const useMessage = () => {
	return {
		successMessage,
		errorMessage,
		infoMessage,
		warningMessage,
	}
}
