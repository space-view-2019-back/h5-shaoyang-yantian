export const pointLabels = [
	{
		x: 113.14206855773032,
		y: 23.0529126220878,
		name: '千灯湖',
	},
	{
		x: 113.02453345315254,
		y: 23.140466476104663,
		name: '黄洞径水库',
	},
]
// 解放水系
export const timeList = [
	{
		label: '2023年11月',
		url: 'https://tiles.qxsjcloud.com/services/shaoyangshi202311/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2023年09月',
		url: 'https://tiles.qxsjcloud.com/services/shaoyangshi202209/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2024年05月(石)',
		url: 'https://tiles.qxsjcloud.com/services/shimacun202405/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2024年05月(车)',
		url: 'https://tiles.qxsjcloud.com/services/chetoucun202405/tiles/{z}/{x}/{y}.png',
	},
]
const names = [
	{
		key: 'yancao_area',
		label: '烟草区域',
	},
	{
		key: 'yancao_zhangshi20',
		label: '烟草长势',
	},
]
export const waterLayersMap: Record<string, LayerNode[]> = {
	'2024': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `hunanyantian:${item.key}`,
		disabled: false,
		active: false,
		url: 'http://116.205.233.38:8099/geoserver/hunanyantian/wms',
		region: '烟田',
	})),
	// '202312': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:liberate_202312_${item.key}`,
	// 	active: false,
	// 	url: 'http://116.205.233.38:8080/geoserver/foshan/wms',
	// 	region: '解放水系',
	// })),
	// '202402': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:liberate_river_202402_Geo_River_${item.key}`,
	// 	active: false,
	// 	url: 'http://116.205.233.38:8080/geoserver/foshan/wms',
	// 	region: '解放水系',
	// })),
}

export const appendPoints = () => {
	return [
		[23.2419338031, 113.108973613],
		[23.2419338031, 113.108973613],
		[23.2440274909, 113.114907274],
		[23.2492540563, 113.114638744],
		[23.2423825298, 113.120571068],
		[23.249312829, 113.134091522],
		[23.2387687234, 113.152662026],
		[23.2393941251, 113.155632386],
		[23.2180705853, 113.116241599],
		[23.2214666313, 113.122555856],
		[23.2222388259, 113.161743437],
		[23.2138826348, 113.167568],
		[23.2047326554, 113.166818024],
		[23.1805742258, 113.136490901],
		[23.1855270738, 113.14435502],
		[23.1847056839, 113.153416007],
		[23.1784155787, 113.147420955],
		[23.1890196467, 113.154517698],
		[23.195272, 112.96494],
	].map((e) => ({
		x: e[1],
		y: e[0],
		name: '',
		scale: 0.4,
	}))
}
