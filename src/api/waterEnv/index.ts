import defHttp from '@/service/index'
import {
	BasicModal,
	getWaterHldmSzjzModal,
	getWaterHldmSzjzQuery,
	getWaterHlzjQualityQuery,
	getWaterHlzjQualityModal,
	getWaterTimeListModal,
	getWaterHlskSzjzModal,
	getWaterParamModal,
	getWaterSiteSzjzQuery,
	getWaterSiteSzjzModal,
	geWaterDataListQuery,
} from './modal/basicModal'

enum Api {
	getWaterHlzjQuality = '/waterRequest/waterHlzjQuality', // 街镇河流统计
	getWaterHldmQuality = '/waterRequest/waterHldmQuality', // 河流街镇统计
	getWaterHldmSzjz = '/waterRequest/waterHldmSzjz', // 街镇水质排名
	getWaterHlzjSzjz = '/waterRequest/waterHlzjSzjz', // 断面水质排名
	getWaterTimeList = '/water/watersj', // 水质时间列表
	getWaterHlskSzjz = '/waterRequest/waterHlskSzjz', // 水库水质排名
	getWaterParam = '/station/waterParam', // 水质监测点参数指标总览
	getWaterSiteSzjz = '/waterRequest/waterSiteSzjz', // 监测站点水质均值
	getWaterWaterSzjz = '/waterRequest/waterWaterSzjz', // 水源地水质排名
	geWaterDataList = '/wateData/list', // 水质数据列表
	getListExcellistExcel = '/wateData/listExcel', // 水质数据列表导出
	buoyDataList = '/buoyData/list', // 浮标数据
}

// 浮标数据列表
export const buoyDataList = (data): Promise<BasicModal<any>> => {
	return defHttp.post({
		url: Api.buoyDataList,
		data
	})
}

// 水质数据列表
export const getListExcellistExcel = (
	data: geWaterDataListQuery
): Promise<BasicModal<getWaterHlzjQualityModal[]>> => {
	return defHttp.post({
		url: Api.getListExcellistExcel,
		data,
		responseType: 'arraybuffer',
	})
}

// 水质数据列表
export const geWaterDataList = (
	data: geWaterDataListQuery
): Promise<BasicModal<getWaterHlzjQualityModal[]>> => {
	return defHttp.post({
		url: Api.geWaterDataList,
		data,
	})
}

// 河流曲面统计
export const getWaterHldmQuality = (
	data: getWaterHlzjQualityQuery
): Promise<BasicModal<getWaterHlzjQualityModal[]>> => {
	return defHttp.post({
		url: Api.getWaterHldmQuality,
		data,
	})
}

// 河流街镇统计
export const getWaterHlzjQuality = (
	data: getWaterHlzjQualityQuery
): Promise<BasicModal<getWaterHlzjQualityModal[]>> => {
	return defHttp.post({
		url: Api.getWaterHlzjQuality,
		data,
	})
}

// 街镇水质排名
export const getWaterHldmSzjz = (
	data: getWaterHldmSzjzQuery
): Promise<BasicModal<getWaterHldmSzjzModal[]>> => {
	return defHttp.post({
		url: Api.getWaterHldmSzjz,
		data,
	})
}

// 断面水质排名
export const getWaterHlzjSzjz = (
	data: getWaterHldmSzjzQuery
): Promise<BasicModal<getWaterHldmSzjzModal[]>> => {
	return defHttp.post({
		url: Api.getWaterHlzjSzjz,
		data,
	})
}

// 水质时间列表
export const getWaterTimeList = (): Promise<BasicModal<getWaterTimeListModal[]>> => {
	return defHttp.get({
		url: Api.getWaterTimeList,
	})
}

// 水库水质排名
export const getWaterHlskSzjz = (
	data: getWaterHldmSzjzQuery
): Promise<BasicModal<getWaterHlskSzjzModal[]>> => {
	return defHttp.post({
		url: Api.getWaterHlskSzjz,
		data,
	})
}

// 水质监测点参数指标总览
export const getWaterParam = (): Promise<BasicModal<getWaterParamModal[]>> => {
	return defHttp.post({
		url: Api.getWaterParam,
	})
}

// 水质监测点参数指标总览
export const getWaterSiteSzjz = (
	data: getWaterSiteSzjzQuery
): Promise<BasicModal<getWaterSiteSzjzModal[]>> => {
	return defHttp.post({
		url: Api.getWaterSiteSzjz,
		data,
	})
}

// 水源地水质排名
export const getWaterWaterSzjz = (
	data: getWaterHldmSzjzQuery
): Promise<BasicModal<getWaterHlskSzjzModal[]>> => {
	return defHttp.post({
		url: Api.getWaterWaterSzjz,
		data,
	})
}
