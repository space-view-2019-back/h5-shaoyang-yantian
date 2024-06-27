let BASE_URL = ''
const TIME_OUT = 10000
if (process.env.NODE_ENV === 'development') {
	// BASE_URL = 'http://116.205.233.38:9092/'
	BASE_URL = '/bd'
} else if (process.env.NODE_ENV == 'production') {
	// BASE_URL = 'http://10.67.206.5:9092/'
	BASE_URL = 'http://116.205.233.38:7022/bd/'
} else {
	BASE_URL = 'http://test'
}

// const ws = 'ws://10.67.206.5:8231/socket/message'
const ws = 'ws://116.205.233.38:7031/socket/message'
const ws_buoy = 'ws://116.205.233.38:9092/socket/message'

//创智佛山项目wms服务地址
const wmsHost = 'http://124.70.208.204/geoserver/w440600/wms?'
const arcgisBasemap =
	'http://map.geoq.cn/arcgis/rest/services/ChinaOnlineStreetPurplishBlue/MapServer/tile/{z}/{y}/{x}'
// const wmsHost = '/geoserver/w440600/wms?'
// const arcgisBasemap = '/arcgis/rest/services/ChinaOnlineStreetPurplishBlue/MapServer/tile/{z}/{y}/{x}'
const terrainUrl = 'http://116.205.233.38:8002/foshanterrain'
// const terrainUrl = 'http://localhost:8000/terrain'
// const terrainUrl = 'http://localhost:9003/terrain/3nStz8US'
export { BASE_URL, TIME_OUT, ws, ws_buoy, wmsHost, arcgisBasemap, terrainUrl }
