import Service from '@/service'
import { Feature } from 'ol'
import { Point } from 'ol/geom'

enum Api {
	waterStationUrl = '/station/list',
}

export async function getRiverSections(type: number) {
	let features: Feature[] = []
	await Service.post({
		url: Api.waterStationUrl,
		data: {
			type,
		},
	}).then((res) => {
		const records = res.data.info.records
		for (let i = 0; i < records.length; i++) {
			const feature = new Feature(new Point([records[i].longitude, records[i].latitude]))
			feature.set('id', records[i].id)
			feature.set('name', records[i].name)
			feature.set('code', records[i].code)
			feature.set('altitude', records[i].altitude)
			feature.set('type', records[i].type)
			feature.set('level', records[i].level)
			feature.set('detail', records[i].siteId)
			features.push(feature)
		}
	})
	return features
}
