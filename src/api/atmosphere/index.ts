import defHttp from '@/service/index'
import {
	BasicModal,
	getStationList,
	getWeatherInfoModal,
	getMonitorRankingQuery,
	getTimeDataListModal,
	getTimeDataListQuery,
	getReportListModal,
	getReportListQuery,
	addReportModal,
	getWarnListQuery,
	getWarnListModal,
	updateAtmWarnCfgQuery,
	updateAtmWarnCfgModal,
	getSystemCfgModal,
	getStationUrlModal,
	getTotalInfoQuery,
	getTotalInfoModal,
} from './modal/basicModal'
import { form } from '@/service/contentType/index'
enum Api {
	getStationList = '/station/atmosphereParam',
	getWeatherInfo = '/other/weatherInfo',
	getMonitorRanking = '/atmosphere/atmosphereRegionRank',
	getTimeDataList = '/atmosphere/atmimeList',
	getReportList = '/atmosphere/reportList',
	addReport = '/atmosphere/addReport',
	getWarnList = '/other/getWarnList',
	updateAtmWarnCfg = '/other/updateAtmWarnCfg',
	getSystemCfg = '/other/getSystemCfg',
	getStationUrl = '/station/list',
	pushWarn = '/other/pushWarn',
	getAtmosphereRegionRankyl = '/atmosphere/atmosphereRegionRankyl', // 园区排名
	getAtmosphereQiyeYaogan = '/atmosphere/atmosphereQiyeYaogan', // 获取企业污染排名
	getTotalInfo = '/atmosphere/totalInfo', // 统计中心
	getSystemSelect = '/other/getSystemSelect', // 获取系统下拉框
	totalExcel = '/atmosphere/totalExcel', // 获取系统下拉框
}

// 统计中心
export const totalExcel = (data: getTotalInfoQuery): Promise<BasicModal<getTotalInfoModal[]>> => {
	return defHttp.post({
		url: Api.totalExcel,
		data,
		responseType: 'arraybuffer',
	})
}

// 获取系统下拉框
export const getSystemSelect = (code: string): Promise<BasicModal<string>> => {
	const fromData = new FormData()
	fromData.append('code', code)
	return defHttp.post({
		url: Api.getSystemSelect,
		data: fromData,
		headers: {
			'Content-Type': form,
		},
	})
}

// 统计中心
export const getTotalInfo = (data: getTotalInfoQuery): Promise<BasicModal<getTotalInfoModal[]>> => {
	return defHttp.post({
		url: Api.getTotalInfo,
		data,
	})
}

// 获取监测站点
export const getAtmosphereQiyeYaogan = (
	data: getMonitorRankingQuery
): Promise<BasicModal<getStationUrlModal>> => {
	return defHttp.post({
		url: Api.getAtmosphereQiyeYaogan,
		data,
	})
}

// 获取监测站点
export const getStationUrl = (type: string): Promise<BasicModal<getStationUrlModal>> => {
	return defHttp.post({
		url: Api.getStationUrl,
		data: {
			type,
		},
	})
}

// 监测站排名
export const getAmosphereParam = (siteId: string): Promise<BasicModal<getStationList>> => {
	const fromData = new FormData()
	fromData.append('siteId', siteId)
	return defHttp.post({
		url: Api.getStationList,
		data: fromData,
		headers: {
			'Content-Type': form,
		},
	})
}

// 街镇排名
export const getMonitorRanking = (data: getMonitorRankingQuery) => {
	return defHttp.post({
		url: Api.getMonitorRanking,
		data,
	})
}

// 园区排名
export const getAtmosphereRegionRankyl = (data: getMonitorRankingQuery) => {
	return defHttp.post({
		url: Api.getAtmosphereRegionRankyl,
		data,
	})
}

// 获取当前天气
export const getWeatherInfo = (): Promise<BasicModal<getWeatherInfoModal>> => {
	return defHttp.post({
		url: Api.getWeatherInfo,
	})
}

// 获取时间线上数据时间点
export const getTimeDataList = (
	data: getTimeDataListQuery
): Promise<BasicModal<getTimeDataListModal[]>> => {
	const fromData = new FormData()
	fromData.append('end', data.end)
	fromData.append('start', data.start)
	fromData.append('type', data.type)
	return defHttp.post({
		url: Api.getTimeDataList,
		data: fromData,
		headers: {
			'Content-Type': form,
		},
	})
}

// 大气日报列表
export const getReportList = (
	data: getReportListQuery
): Promise<BasicModal<getReportListModal>> => {
	return defHttp.post({
		url: Api.getReportList,
		data,
	})
}

// 添加报告
export const addReport = (data: FormData): Promise<BasicModal<addReportModal>> => {
	return defHttp.post({
		url: Api.addReport,
		data,
	})
}

// 获取报警列表
export const getWarnList = (data: getWarnListQuery): Promise<BasicModal<getWarnListModal>> => {
	return defHttp.post({
		url: Api.getWarnList,
		data,
	})
}

// 更新系统配置
export const updateAtmWarnCfg = (
	data: updateAtmWarnCfgQuery
): Promise<BasicModal<updateAtmWarnCfgModal>> => {
	return defHttp.post({
		url: Api.updateAtmWarnCfg,
		data,
	})
}

// 获取系统配置
export const getSystemCfg = (): Promise<BasicModal<getSystemCfgModal>> => {
	const fromData = new FormData()
	fromData.append('code', 'AMT_WARN_CFG')
	return defHttp.post({
		url: Api.getSystemCfg,
		data: fromData,
		headers: {
			'Content-Type': form,
		},
	})
}

// 报警信息推送
export const pushWarn = () => {
	return defHttp.post({
		url: Api.pushWarn,
	})
}
