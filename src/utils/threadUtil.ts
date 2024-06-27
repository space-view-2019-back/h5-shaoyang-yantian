export default {
	sleep(time: number) {
		return new Promise((resolve) => setTimeout(resolve, time))
	},
	// 函数防抖
	debounce(fn: Function, wait: number = 300) {
		let timer: TimeoutHandle | null = null
		return function (this: any, ...args: any[]) {
			if (timer) clearTimeout(timer)
			timer = setTimeout(() => {
				fn.apply(this, args)
			}, wait)
		}
	},
}
