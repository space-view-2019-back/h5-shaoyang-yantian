import { ref } from 'vue'

// 时间选择器 - 选择月份后关闭弹窗事件
export const useDataPicker = () => {
	const timer = ref()
	const nodeTimer = ref()

	return () => {
		try {
			clearTimeout(timer.value)
			timer.value = setTimeout(() => {
				document.querySelectorAll('.n-date-panel-month__month-year').forEach((node) => {
					node.addEventListener('click', (e: any) => {
						clearTimeout(nodeTimer.value)
						nodeTimer.value = setTimeout(() => {
							const className = e.target?.className || ''
							const text = e.target?.outerText || ''
							if (
								className.indexOf('n-date-panel-month-calendar__picker-col-item--selected') > -1 &&
								text.length < 3
							) {
								const event = new MouseEvent('click', {
									// 创建一个点击事件
									bubbles: true,
									cancelable: true,
									view: window,
								})
								node.children[0].dispatchEvent(event) // 分派事件
							}
						}, 50)
					})
				})
			}, 300)
		} catch (error) {
			console.log(error)
		}
	}
}
