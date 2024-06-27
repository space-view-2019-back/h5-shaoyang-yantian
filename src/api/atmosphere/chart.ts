import defHttp from '@/service/index'

enum Api {
	CurveChartURL = '/atmosphere/siteForecast',
	getAtmosphereSiteYaogan = '/atmosphere/atmosphereSiteYaogan',
}

// 站点预测
export const getCurveChartApi = (params: any) => {
	return defHttp.post({
		url: Api.CurveChartURL,
		data: {
			...params,
			queryPred: true,
			queryYg: true,
			siteId: '3350A',
		},
	})
}

// 大气参数遥感曲线
export const getAtmosphereSiteYaogan = (data: any) => {
	return defHttp.post({
		url: Api.getAtmosphereSiteYaogan,
		data,
	})
}
