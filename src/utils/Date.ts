import moment from 'moment'

// http://momentjs.cn/docs/#/displaying/
//  'YYYY-MM-DD HH:mm:ss'
export const format = (time: number, str: string): string => {
	return moment(time).format(str)
}

/**
 * 加n天
 */
export function plusDay(date: any, dayToPlus: number): Date {
	let cloneDate = new Date(JSON.parse(JSON.stringify(date)))
	const numb = cloneDate.setDate(cloneDate.getDate() + dayToPlus)
	return new Date(numb)
}

//获取 N 小时后的日期  时间
export const accessTimeInAnHour = (n: number = 1) => {
	var date = new Date()
	var date1 = new Date().getTime() // 获取当前时间戳
	// 当前时间戳+3600s（一小时，其他时间通过计算时间戳进行相应加减），重新设置 Date 对象
	date.setTime(date1 + 3600000)
	return new Date(date.setTime(date1 + 3600000 * n))
}

//获取当前参入时间 N 小时后的日期  时间
export const getTimeInAnHour = (startTime: number, n: number = 1) => {
	var date = new Date(startTime)
	var date1 = new Date(startTime).getTime() // 获取当前时间戳
	// 当前时间戳+3600s（一小时，其他时间通过计算时间戳进行相应加减），重新设置 Date 对象
	date.setTime(date1 + 3600000)
	return new Date(date.setTime(date1 + 3600000 * n))
}

// 毫秒转时间
export function toDate(date: number) {
	let time = ''
	const hours = parseInt((date % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
	const minutes = parseInt((date % (1000 * 60 * 60)) / (1000 * 60))
	const seconds = (date % (1000 * 60)) / 1000
	if (hours) {
		time += `${hours}h`
	}

	if (minutes) {
		time += ` ${minutes}min`
	}

	if (seconds) {
		time += ` ${seconds}s`
	}

	if (!time) {
		time = '---'
	}

	return time
}

// "2023-02-07T15:00:00" 转北京时间 => '2023-2-7 15:00:00'
export const toBJ_Timestamp = (timeString: string) => {
	if (!timeString) {
		return
	}
	const date = new Date(timeString)
	const timestamp = date.getTime()
	const tzOffsetMin = date.getTimezoneOffset()
	const bjTimestamp = timestamp + (tzOffsetMin + 480) * 60 * 1000
	const reg = new RegExp('/', 'g')
	const result = new Date(bjTimestamp).toLocaleString().replace(reg, '-')
	return result
}