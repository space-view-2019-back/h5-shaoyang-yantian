import { ref, watch } from 'vue'
import { getTimeInAnHour } from '@/utils/Date'
import { timeStore } from '@/store/modules/time'

export const useDatetimerange = () => {
	const defaultsValue = ref<Date[]>()
	const dateTime = ref<string[]>([])
	const refresh = ref<boolean>(false)

	const getTime = () => {
		const { currentDate, currentTime } = timeStore()
		if (!currentDate || !currentTime) {
			setTimeout(() => getTime(), 100)
			return
		}
		const startTime = new Date(`${currentDate} ${currentTime}`).getTime()
		defaultsValue.value = [getTimeInAnHour(startTime, -12), getTimeInAnHour(startTime, 18)]
		refresh.value = false
	}

	watch([() => refresh.value], () => {
		if (refresh.value) {
			getTime()
		}
	})

	getTime()
	let timer: any = ''
	const change = (time: string[]) => {
		clearTimeout(timer)
		dateTime.value = time
	}

	return {
		defaultsValue, // 赋默认值
		dateTime, // 用户选择的时间
		change, // 监听
		refresh,
	}
}
