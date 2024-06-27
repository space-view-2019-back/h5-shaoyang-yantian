import Service from '@/service'
import { Feature } from 'ol'
import { GeoJSON } from 'ol/format'
import { Geometry, Point } from 'ol/geom'

enum Api {
	stationUrl = '/liveData/list',
}

export async function getPictureNodes() {
	let features: Feature[] = []
	await Service.post({
		url: Api.stationUrl,
	}).then((res) => {
		const records = res.data.info
		for (let i = 0; i < records.length; i++) {
			const feature = new Feature(new GeoJSON().readGeometry(records[i].geom))
			feature.set('id', records[i].id)
			feature.set('addr', records[i].addr)
			feature.set('addrDetail', records[i].addrDetail)
			feature.set('insertTime', records[i].insertTime)
			feature.set('imageList', records[i].imageList)
			feature.set('imageList', records[i].imageList)
			feature.set('geom', records[i].geom)
			feature.set('layerName', 'picture')
			features.push(feature)
		}
	})
	return features
}
