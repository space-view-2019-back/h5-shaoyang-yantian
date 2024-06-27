import { type } from 'os'

export interface BasicModal<T> {
	data: {
		success: boolean
		info: T
		gzipped: boolean
		msg: string
	}
}

export type getAtmParamTypeModal = string[]

export type getLastPramValueModal = {
	level?: string
	value: number
	label?: string
}

export type getStationUrlRecords = {
	id: string
	name: string
	code: string
	longitude: number
	latitude: number
	altitude: number
	type: number
	groupType: string
	level: number
	siteId: string
}
export type getStationUrlModal = {
	records: getStationUrlRecords[]
	maxLimit: number
	pages: number
	total: number
	size: number
	current: number
}

export type getStationList = {
	id?: number
	aqiIndex: string
	co: string
	error: string
	name: string
	no2: string
	o3: string
	pm10: string
	pm25: string
	so2: string
	time: string
	errorList: string[]
}[]

export type getTotalInfoModal = {
	name: string
	errorList: string[]
	aqi: number
	aqiLevel: string
	aqiMax: number
	no2: number
	o3: number
	so2: number
	pm2_5: number
	pm10: number
	co: number
	maxTime: string
	_X_ROW_KEY: string
}

export type getWeatherInfoModal = {
	air?: string
	city?: string
	cityid?: string
	tem?: string
	temDay?: string
	temNight?: string
	updateTime?: string
	wea?: string
	weaImg?: string
	win?: string
	winMeter?: string
	winSpeed?: string
}

export type getTotalInfoQuery = {
	endTime: string
	paramType: string
	startTime: string
	stationType: number
}

export type getMonitorRankingQuery = {
	paramType: string
	startTime: string
}

export type getTimeDataListModal = {
	label: string
}

export type getTimeDataListQuery = {
	end: string
	start: string
	type: string
}

export type getReportListQuery = {
	endDate: string
	startDate: string
	type: string
}

export type getReportListModal = {
	current: number
	hitCount: false
	optimizeCountSql: boolean
	orders: []
	pages: number
	searchCount: boolean
	size: boolean
	total: boolean
	records: []
}

export type addReportModal = {
	success: boolean
	gzipped: boolean
}

export type getWarnListQuery = {
	current: number
	size: number
}

export type getWarnListModal = {
	records: []
	total: number
	size: number
	current: number
	orders: []
	optimizeCountSql: boolean
	hitCount: boolean
	searchCount: boolean
	pages: number
}

export type updateAtmWarnCfgQuery = {
	delayHour: string
	isLive: boolean
	paramList: string[]
	stationList: string[]
}

export type updateAtmWarnCfgModal = {
	gzipped: boolean
	success: boolean
}

export type getSystemCfgModal = {
	success: true
	info: string
	gzipped: boolean
}
