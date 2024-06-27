import defHttp from '@/service/index'
import { BasicModal } from '@/api/atmosphere/modal/basicModal'
import {
	getTotalInfoModal,
	getChangeTotalModal,
	getChangeTotalQuery,
	getTimeListModal,
} from './modal/index'
import { form } from '@/service/contentType/index'
enum Api {
	getTotalInfo = '/ecology/totalInfo', // 变化总计
	getChangeTotal = '/changedelection/data', // 变化数量统计
	getChangeDetail = '/changedelection/data', // 变化详情
	getTimeList = '/ecology/timeList',
}

export const getTotalInfo = (): Promise<BasicModal<getTotalInfoModal>> => {
	return defHttp.post({
		url: Api.getTotalInfo,
	})
}

export const getChangeTotal = (
	params: getChangeTotalQuery
): Promise<BasicModal<getChangeTotalModal[]>> => {
	return defHttp.get({
		url: Api.getChangeTotal,
		params,
	})
}

export const getChangeDetail = (
	data: getChangeTotalQuery
): Promise<BasicModal<getChangeTotalModal[]>> => {
	return defHttp.get({
		url: Api.getChangeDetail,
		params: {
			node: '20220501',
			type: data.type,
		},
	})
}

export const getTimeList = (): Promise<BasicModal<getTimeListModal>> => {
	return defHttp.get({
		url: Api.getTimeList,
	})
}
