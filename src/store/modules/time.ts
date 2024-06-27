import { defineStore } from 'pinia'
import { plusDay, accessTimeInAnHour } from '@/utils/Date'
import { number } from 'echarts'

interface ClockState {
	currentTime: string
	currentDate: string
	timing: string
	currentDateTime: Date
	currentCollectTime: Date
	refreshTime: {
		index: number
		time: number
	}
	zoomToData: {
		startTime: string
		stopTime: string
	}
	isPlay: boolean
	timer: any
	timeLine: {
		start: number
		end: number
		errorTimeList: number[]
		timeType: string
		currentTime?: number
	}
	autoRefresh: boolean
}
export const timeStore = defineStore('time', {
	state: (): ClockState => {
		return {
			currentTime: '',
			currentDate: '',
			currentDateTime: new Date(),
			currentCollectTime: new Date(),
			zoomToData: {
				startTime: '',
				stopTime: '',
			},
			isPlay: false,
			timing: '', // 改变触发请求
			timer: '',
			timeLine: {
				start: plusDay(new Date(), -1).getTime(),
				end: accessTimeInAnHour(6).getTime(),
				errorTimeList: [],
				timeType: 'system',
				currentTime: 0,
			},
			autoRefresh: false,
			refreshTime: {
				time: new Date().getTime(),
				index: -1,
			},
		}
	},
	getters: {
		getCurrentDate: (state) => {
			return state.currentDate
		},
		getCurrentTime: (state) => {
			return state.currentTime
		},
	},
	actions: {
		setCurrentDate(date: string): void {
			this.currentDate = date
		},
		setCurrentTime(time: string): void {
			this.currentTime = time
			this.setTiming(time)
		},
		setZoomToData(data: any): void {
			this.zoomToData = data
		},
		setTiming(time: string) {
			clearTimeout(this.timer)
			if (new Date(this.currentDate + ' ' + this.currentTime).getTime() > new Date().getTime()) {
				// this.reset()
				this.refreshTime.index = -1
			} else {
				this.refreshTime.index = 1
			}

			if (this.refreshTime.index > 0) return
			this.timer = setTimeout(() => {
				if (!this.timing) {
					this.timing = time
					return
				}
				if (this.timing) {
					const [nH, nD] = time.split(':')
					const [h, d] = this.timing.split(':')
					if (nH !== h || nD > d + 2) {
						this.timing = time
					}
				}
			}, 300)
		},
		setTimeLine(times: { start: number; end: number }) {
			this.timeLine = { ...this.timeLine, start: times.start, end: times.end }
		},
		setErrorTimeList(error: number[]) {
			const mexTime = Math.max(...error)
			this.timeLine = { ...this.timeLine, errorTimeList: error, currentTime: mexTime }
		},
		setTimeType(type: string) {
			this.timeLine.timeType = type
		},
		setAutoRefresh(autoRefresh: boolean) {
			this.autoRefresh = autoRefresh
		},
		setRefreshTime(refreshTime: { time: number; index: number }) {
			this.refreshTime = refreshTime
		},
		reset() {
			this.setRefreshTime({ time: 0, index: -1 })
			this.timeLine = {
				start: plusDay(new Date(), -1).getTime(),
				end: accessTimeInAnHour(6).getTime(),
				errorTimeList: [],
				timeType: 'system',
				currentTime: 0,
			}
		},
	},
})
