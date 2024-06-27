import defHttp from '@/service/index'
import { BasicModal, getAtmParamTypeModal, getLastPramValueModal } from './modal/basicModal'
enum Api {
	getAtmParamType = '/atmosphere/getAtmParamType',
	getLastPramValue = '/atmosphere/getLastPramValue',
}

// 获取大气参数指标
export const getAtmParamType = (): Promise<BasicModal<getAtmParamTypeModal>> => {
	return defHttp.post({
		url: Api.getAtmParamType,
	})
}

// 获取大气参数最新值
export const getLastPramValue = (
	paramType: string,
	startTime?: string
): Promise<BasicModal<getLastPramValueModal>> => {
	let query = {
		paramType,
	}
	if (startTime) {
		query = { startTime, paramType }
	}
	return defHttp.post({
		url: Api.getLastPramValue,
		data: query,
	})
}
