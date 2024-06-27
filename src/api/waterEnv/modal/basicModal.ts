export interface BasicModal<T> {
	data: {
		success: boolean
		info: T
		gzipped: boolean
	}
}

export type getWaterHldmSzjzModal = {
	city: string
	value: string
	level: string
}

export type getWaterHldmSzjzQuery = {
	paramType: string
	time: string
}

export type getWaterHlzjQualityQuery = {
	time: string
	paramType: string
}

export type getWaterHlzjQualityModal = {
	type: string
	value: string
	time: string
}

export type getWaterTimeListModal = {
	id: string
	type: number
	time: string
	insertTime: string
	label?: string
	expInfo?: string
}

export type getWaterHlskSzjzModal = {
	city: string
	country: string
	level: string
	mtime: string
	value: string
}

export type getWaterParamModal = {
	name: string
	type: string
	detail: string
	wqi: string
	codmn: string
	nh3n: string
	ph: string
	bod: string
	cod: string
	tp: string
	tn: string
	turb: string
	chla: string
	tli: string
	sd: string
	do: string
}

export type getWaterSiteSzjzModal = {
	bodtime: string
	tlilevel: string
	do: 8.048
	phtime: string
	wqitime: string
	type: string
	wqi: 2.11625
	wqilevel: string
	times: string
	chlatime: string
	chlalevel: string
	nh3nlevel: string
	id: 1
	tplevel: string
	tptime: string
	phlevel: string
	ftime: string
	bodlevel: string
	sdlevel: string
	codlevel: string
	tlitime: string
	dolevel: string
	tnlevel: string
	nh3n: 0.058
	sdtime: string
	codmntime: string
	codmnlevel: string
	dotime: string
	codtime: string
	tli: string
	tntime: string
	nh3ntime: string
	name: string
	x: number
	ph: number
	y: number
	tp: number
	codmn: number
}

export type getWaterSiteSzjzQuery = {
	station: string
	time: string
}


export type geWaterDataListQuery = {
	endTime: string
	startTime: string
	stationId: string
}

export type getWaterBuoyQuery = {
	endTime: string
	startTime: string
	buoyId: string
}