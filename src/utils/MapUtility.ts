import { Feature, Map, MapEvent, View } from 'ol'
import { Layer, WebGLTile as TileLayer, Tile as CanvasTile, Vector as VectorLayer } from 'ol/layer'
import { OSM, TileWMS, XYZ, Vector as VectorSource, WMTS, BingMaps } from 'ol/source'
import { fromLonLat, getTransform, transformExtent, get as getProjection } from 'ol/proj'
import { WMSCapabilities, GeoJSON, WFS } from 'ol/format'
import { bbox as bboxStrategy } from 'ol/loadingstrategy'
import { Circle, Geometry, LinearRing, LineString, Point } from 'ol/geom'
import Polygon, { circular, fromExtent } from 'ol/geom/Polygon'
import { Style, Fill, Stroke, Icon, Text } from 'ol/style'
import Service from '../service'
import microstationIcon from '../assets/images/station.svg'
import sectionIcon from '../assets/imagesWater/section.png'
import { Extent, boundingExtent, extend, getTopLeft } from 'ol/extent'
import WMTSTileGrid from 'ol/tilegrid/WMTS'
import pakoUtil from '@/utils/pakoUtil.js'
import { getRiverSections } from '@/api/atmosphere/station'
import CircleStyle from 'ol/style/Circle'
import { airStore } from '@/store/modules/air'
import { StyleLike } from 'ol/style/Style'
import Swipe from 'ol-ext/control/Swipe'
import { commonStore } from '@/store/modules/common'
import markerIcon from '@/assets/images/local.png'
import { gcj02towgs84 } from './Gc02toWGS84'
import gcj02Mecator from '@/utils/gcj02Proj'
import { Coordinate } from 'ol/coordinate'
// https://v0.yiketianqi.com/free/day?appid=86866854&appsecret=LVfB3XTg&cityid=CN101043300
const storeCommon = commonStore()
const myAirStore = airStore()
const tianditu_token: string = 'c53adf33f6ac2f6ca54c3f9c9233f125'
// http://t4.tianditu.com/DataServer?T=img_w&tk=c53adf33f6ac2f6ca54c3f9c9233f125&x={x}&y={y}&l={z}
interface InitMapOptions {
	openStreetMap?: boolean
}
interface Label {
	x: number
	y: number
	name: string
	scale?: number
}
var projection = getProjection('EPSG:4326')
var projectionExtent = projection?.getExtent()
const matrixIds = [
	'EPSG:4326:0',
	'EPSG:4326:1',
	'EPSG:4326:2',
	'EPSG:4326:3',
	'EPSG:4326:4',
	'EPSG:4326:5',
	'EPSG:4326:6',
	'EPSG:4326:7',
	'EPSG:4326:8',
	'EPSG:4326:9',
	'EPSG:4326:10',
	'EPSG:4326:11',
	'EPSG:4326:12',
	'EPSG:4326:13',
	'EPSG:4326:14',
	'EPSG:4326:15',
	'EPSG:4326:16',
	'EPSG:4326:17',
	'EPSG:4326:18',
	'EPSG:4326:19',
	'EPSG:4326:20',
	'EPSG:4326:21',
]

//切片大小
const resolutions = [
	0.703125, 0.3515625, 0.17578125, 0.087890625, 0.0439453125, 0.02197265625, 0.010986328125,
	0.0054931640625, 0.00274658203125, 0.001373291015625, 6.866455078125e-4, 3.4332275390625e-4,
	1.71661376953125e-4, 8.58306884765625e-5, 4.291534423828125e-5, 2.1457672119140625e-5,
	1.0728836059570312e-5, 5.364418029785156e-6, 2.682209014892578e-6, 1.341104507446289e-6,
	6.705522537231445e-7, 3.3527612686157227e-7,
]

export default class MapUtility {
	//Singletone instance
	static m_mapUtility: MapUtility
	static instance(): MapUtility {
		if (this.m_mapUtility === undefined) {
			this.m_mapUtility = new MapUtility()
		}
		return this.m_mapUtility
	}

	public MapControl: Map | undefined
	public swipeCtr: Swipe | undefined
	public flashLayer: VectorLayer<VectorSource> | undefined
	public flashSource: VectorSource = new VectorSource()
	private fullExtent: Extent | undefined
	private streetFeatures: Feature<Geometry>[] = []
	private riverFeatures: Feature<Geometry>[] = []
	private reservoirFeatures: Feature<Geometry>[] = []
	private stationFeatures: Feature<Geometry>[] = []
	private waterStationFeatures: Feature<Geometry>[] = []
	private waterProtectionFeatures: Feature<Geometry>[] = []
	public regionLineColor = 'rgba(76,242,218,0.3)'
	private interval: any
	private airStationLayer: VectorLayer<VectorSource> | undefined
	public regionLayer: VectorLayer<VectorSource> | undefined
	public saroundingRegionLayer: VectorLayer<VectorSource> | undefined
	private markerLayer: VectorLayer<VectorSource> | undefined
	private markerBuoLayer: VectorLayer<VectorSource> | undefined
	private markerHeyongLayer: VectorLayer<VectorSource> | undefined
	public airClickFunc: any

	private Dispose() {
		if (this.MapControl) {
			const allLayers = this.MapControl.getAllLayers()
			for (let i = 0; i < allLayers.length; i++) {
				if (allLayers[i].getSource() instanceof VectorSource<Geometry>) {
					//@ts-ignore
					allLayers[i].getSource().clear()
				}
				allLayers[i].getRenderer()?.dispose()
				// allLayers[i].setSource(null)
				this.MapControl.removeLayer(allLayers[i])
			}
		}
		this.swipeCtr?.dispose()
		this.flashLayer?.dispose()
		this.flashSource.dispose()
		this.fullExtent = []
		this.streetFeatures = []
		this.riverFeatures = []
		this.reservoirFeatures = []
		this.stationFeatures = []
		this.waterStationFeatures = []
		this.waterProtectionFeatures = []
		this.MapControl?.dispose()
	}

	public async InitMap(mapContainerId: string, options?: InitMapOptions) {
		this.Dispose()
		this.MapControl = new Map({
			target: mapContainerId,
			view: new View({
				projection: 'EPSG:4326',
				// projection: gcj02Mecator,
				// center: fromLonLat([106.7561064, 28.85]),
				center: storeCommon.center,
				zoom: storeCommon.zoom,
				maxZoom: 19,
			}),
		})

		if (options) {
			if (options.openStreetMap) {
				const osmLayer = new TileLayer({
					source: new OSM(),
				})
				this.MapControl.addLayer(osmLayer)
			}
		}

		this.MapControl.on('moveend', (e: MapEvent) => {
			storeCommon.center = this.MapControl?.getView().getCenter()!
			storeCommon.zoom = this.MapControl?.getView().getZoom()!
			storeCommon.isShp = storeCommon.zoom < 13
			console.log(storeCommon.zoom)
		})
		//ArcGIS
		// this.MapControl?.addLayer(
		// 	new TileLayer({
		// 		source: new XYZ({
		// 			url: arcgisBasemap,
		// 			projection: 'EPSG:3857',
		// 		}),
		// 		preload: Infinity,
		// 	})
		// )
		//Bing 影像底图

		this.MapControl.addLayer(
			new TileLayer({
				source: new BingMaps({
					key: 'AhzYGR4UaEPxePcDcG1g8ZpvUV4xoespdD_LydN9oh0S9XAgMfE8jEzrem1WxTxU',
					imagerySet: 'Aerial',
				}),
				preload: Infinity,
			})
		)

		// this.addWmsLayer({
		// 	host,
		// 	layerName: 'bound',
		// 	index: 0,
		// })
	}
	/**
	 * Add a wms layer to map with giving url and layer name
	 * @param url base url, eg http://[IP]:[port]/geoserver/[namespace]/wms
	 * @param format the wms tile format, 'PNG' default
	 * @param layerName the wms layername, do not contain the namespace
	 * @returns return the layer added
	 */
	public addWmsLayer(option: AddLayerOptions): Layer {
		option.format = option.format ? option.format : 'PNG'
		const wmsLayer = new CanvasTile({
			source: new TileWMS({
				url: option.host,
				params: {
					FORMAT: 'image/' + option.format,
					layers: option.layerName,
					tk: option.tk,
					STYLES: option.styles,
					tiled: true,
					SRS: 'EPSG:4326',
					VERSION: '1.1.1',
				},
				// crossOrigin: 'anonymous',
			}),
			preload: Infinity,
			extent: option.extent,
		})
		// const index = option.layerType == 0 ? 5 : 2
		this.MapControl?.getLayers().insertAt(
			this.MapControl?.getLayers().getLength() - option.index!,
			wmsLayer
		)
		// this.MapControl?.addLayer(wmsLayer)
		return wmsLayer
	}

	public addWmtsLayer(option: AddLayerOptions): Layer {
		option.format = option.format ? option.format : 'PNG'
		const wmtsLayer = new TileLayer({
			source: new WMTS({
				url: option.host,
				layer: option.layerName,
				matrixSet: 'EPSG:4326',
				format: 'image/' + option.format,
				style: '',
				tileGrid: new WMTSTileGrid({
					origin: getTopLeft(projectionExtent!),
					resolutions: resolutions,
					matrixIds: matrixIds,
				}),
			}),
		})
		this.MapControl?.addLayer(wmtsLayer)
		return wmtsLayer
	}
	GetWMSLayer(layer: any, option: AddLayerOptions) {
		if (!layer) {
			layer = MapUtility.instance().addWmsLayer(option)
		}
		return layer
	}
	/**
	 * add xyz tile layer to the map
	 * @param url url of the xyz layer
	 * @returns return the layer added
	 */
	public addXyzLayer(url: string, index?: number): Layer {
		const xyzLayer = new CanvasTile({
			maxZoom: 20,
			source: new XYZ({
				url: url,
				maxZoom: 20,
			}),
		})
		if (!index || index < 0) {
			this.MapControl?.addLayer(xyzLayer)
		} else {
			this.MapControl?.getLayers().insertAt(
				this.MapControl?.getLayers().getLength() - index,
				xyzLayer
			)
		}
		return xyzLayer
	}
	/**
	 * add tms tile layer to the map
	 * @param url url of the tms layer
	 * @returns return the layer added
	 */
	public addTmsLayer(options: AddLayerOptions): Layer {
		const url = `${options.host}/gwc/service/tms/1.0.0/${options.layerName}@EPSG:4326@png/{z}/{x}/{-y}.png`

		const tmsLayer = new TileLayer({
			source: new XYZ({
				url: url,
				// tileUrlFunction: (tileCoord) => {
				// 	const z = tileCoord[0]
				// 	const x = tileCoord[1]
				// 	const y = Math.pow(2, z) + tileCoord[2] - 1
				// 	return `${options.host}/geoserver/gwc/service/tms/1.0.0/${options.layerName}@EPSG:4326@png/${z}/${x}/${y}.png`
				// },
			}),
		})
		this.MapControl?.addLayer(tmsLayer)
		return tmsLayer
	}
	/**
	 * zoom to a layer extent
	 * @param baseUrl base host url, eg http://localhost:8080/geoserver
	 * @param layerName layer name with workspace name, eg qijiang:microstation
	 * @param srs spacial reference, eg EPSG:4326
	 */
	public zoomToLayer(baseUrl: string, layerName: string, srs: string) {
		var parser = new WMSCapabilities()
		fetch(baseUrl + '/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetCapabilities')
			.then(function (response) {
				return response.text()
			})
			.then(function (text) {
				var result = parser.read(text)
				let temp = result.Capability.Layer.Layer.find(
					(l: any) => l.Name.toLowerCase() === layerName.toLowerCase()
				)
				var extent = temp.BoundingBox[0].extent
				MapUtility.instance()
					.MapControl?.getView()
					.fit(extent, {
						padding: [70, 70, 70, 70],
					})
			})
	}
	public addTianditu(type: string, index?: number): Layer {
		const tiandituLayer = new TileLayer({
			source: new XYZ({
				url: `http://t4.tianditu.com/DataServer?T=${type}_w&tk=${tianditu_token}&x={x}&y={y}&l={z}`,
			}),
			// extent: [106.32244653310148, 28.40505392904303, 107.09557756399136, 29.2387096155165],
		})
		if (!index || index < 0) {
			this.MapControl?.addLayer(tiandituLayer)
		} else {
			this.MapControl?.getLayers().insertAt(index, tiandituLayer)
		}
		return tiandituLayer
	}
	public addGoogleMap(type: string): Layer {
		let url = ''
		if (type === 'traffic') {
			url =
				'http://www.google.cn/maps/vt/pb=!1m4!1m3!1i{z}!2i{x}!3i{y}!2m3!1e0!2sm!3i380072576!3m8!2szh-CN!3scn!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!1e0'
		} else {
			url = `http://www.google.cn/maps/vt?lyrs=${type}&x={x}&y={y}&z={z}`
		}
		const googleLayer = new TileLayer({
			source: new XYZ({
				url,
			}),
		})
		this.MapControl?.addLayer(googleLayer)
		return googleLayer
	}
	public addOsm(): Layer {
		const osmLayer = new TileLayer({
			source: new OSM(),
			preload: Infinity,
		})
		this.MapControl?.addLayer(osmLayer)
		return osmLayer
	}
	/**
	 * Add a vector layer to map
	 * @param host base host url, eg http://localhost:8080/geoserver
	 * @param typename layer name with workspace name, eg qijiang:microstation
	 * @param srs spacial reference, eg EPSG:4326
	 * @returns the layer added
	 */
	public addVec(options: AddLayerOptions): Layer {
		const srs = options.srs ? options.srs : 'EPSG:4326'
		const vectorSource = new VectorSource({
			format: new GeoJSON(),
			url: function (extent) {
				return `${options.host}/wfs?service=WFS&version=1.1.0&request=GetFeature&typename=${
					options.layerName
				}
                    &outputFormat=application/json&srsname=${srs}&bbox=${extent.join(',')},${srs}`
			},
			strategy: bboxStrategy,
		})
		const vecLayer = new VectorLayer({
			source: vectorSource,
			style: options.styles,
		})
		MapUtility.instance().MapControl?.addLayer(vecLayer)
		return vecLayer
	}
	private regionStyle = (f: any) => {
		return new Style({
			fill: new Fill({
				color: 'transparent',
			}),
			stroke: new Stroke({
				color: this.regionLineColor,
				width: 2.5,
			}),
			text: new Text({
				text: f.get('name'),
				fill: new Fill({
					color: 'white',
				}),
				font: '14px 微软雅黑',
			}),
		})
	}
	public setRegionVisible(visible: boolean, layer: any) {
		const color = visible ? 'rgba(117, 37, 255, 0.7)' : 'transparent'
		const s = (f: any) => {
			return new Style({
				fill: new Fill({
					color: 'transparent',
				}),
				stroke: new Stroke({
					color,
					width: 2.5,
				}),
				text: new Text({
					text: f.get('name'),
					fill: new Fill({
						color: 'white',
					}),
					font: '14px 微软雅黑',
				}),
			})
		}
		layer.setStyle(s)
	}
	public async addSaroundRegion() {
		//周边区划
		return await Service.get({
			url: '/geomRegion/getGeoJson',
			params: {
				code: 'QI_JIANG_LJX',
			},
		}).then((data) => {
			const fets = this.getFeatures(data)

			const vLyr = new VectorLayer({
				source: new VectorSource({
					features: fets,
				}),
				style: this.regionStyle,
			})
			MapUtility.instance().MapControl?.addLayer(vLyr)

			const flashLayer = new VectorLayer({
				source: this.flashSource,
				zIndex: 9999,
			})
			this.flashLayer = flashLayer
			this.MapControl?.addLayer(flashLayer)
			this.saroundingRegionLayer = vLyr
			return vLyr
		})
	}
	/**
	 * 根究名称加载geojson
	 */
	public async addShadeByName(fileName: string, isZoomTo = true) {
		this.removeLayersByName('shade')
		await Service.get({
			url: `/${fileName}.json`,
			baseURL: '',
		}).then((json) => {
			let features
			try {
				features = new GeoJSON().readFeatures(json.data)
			} catch {
				console.error('json字符串转换为Feature对象时出错！')
			}
			MapUtility.instance().draw(features, isZoomTo)
		})
	}

	public async addShadeReverseByName(fileName: string) {
		await Service.get({
			url: `/${fileName}.json`,
			baseURL: '',
		}).then((json) => {
			const features = new GeoJSON().readFeatures(json.data)

			const vecLayer = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: (f) => {
					return new Style({
						fill: new Fill({
							color: 'rgb(0, 0, 0)',
						}),
						// stroke: new Stroke({
						// 	color: 'rgb(76, 82, 255)',
						// }),
					})
				},
			})
			vecLayer.set('name', fileName)
			this.MapControl?.addLayer(vecLayer)
		})
	}

	public async addShadePolyline(fileName: string) {
		await Service.get({
			url: `/${fileName}.json`,
			baseURL: '',
		}).then((json) => {
			const features = new GeoJSON().readFeatures(json.data)

			const vecLayer = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: (f) => {
					return new Style({
						// fill: new Fill({
						// 	color: 'rgb(0, 0, 0)',
						// }),
						stroke: new Stroke({
							color: 'rgb(76, 82, 255)',
						}),
						text: new Text({
							text: f.get('Name'),
							fill: new Fill({
								color: 'rgb(255, 255, 255, 0.7)',
							}),
							font: '14px 微软雅黑',
						}),
					})
				},
			})
			vecLayer.set('name', fileName)
			this.MapControl?.addLayer(vecLayer)
		})
	}

	/**
	 * 根据名称删除图层
	 */
	public removeLayersByName(name: string) {
		if (!name) return
		this.MapControl!.getLayers().forEach((layer) => {
			if (layer?.get('name') === name) {
				this.MapControl!.removeLayer(layer)
			}
		})
	}

	public async addQiandenghu() {
		await Service.get({
			url: '/qiandenghu84.json',
			baseURL: '',
		}).then((json) => {
			let geometry
			try {
				geometry = new GeoJSON().readGeometry(json.data)
			} catch {
				console.error('json字符串转换为Feature对象时出错！')
			}
			var feature = new Feature({
				geometry: geometry,
			})
			var vectorLayer = new VectorLayer({
				source: new VectorSource({
					features: [feature],
				}),
				style: new Style({
					fill: new Fill({
						color: 'rgba(247,160,0,0.5)',
					}),
					stroke: new Stroke({
						color: 'rgba(68,141,242,1)',
						width: 1,
					}),
				}),
			})
			// MapUtility.instance().MapControl?.addLayer(vectorLayer)
			// 插入到蒙版下面一层
			this.MapControl?.getLayers().insertAt(
				this.MapControl?.getLayers().getLength() - 1,
				vectorLayer
			)
		})
	}
	public async addHuangdongjing() {
		await Service.get({
			url: '/huangdongjing.json',
			baseURL: '',
		}).then((json) => {
			let geometry
			try {
				geometry = new GeoJSON().readGeometry(json.data)
			} catch {
				console.error('json字符串转换为Feature对象时出错！')
			}
			var feature = new Feature({
				geometry: geometry,
			})
			var vectorLayer = new VectorLayer({
				source: new VectorSource({
					features: [feature],
				}),
				style: new Style({
					fill: new Fill({
						color: 'rgba(247,160,0,0.5)',
					}),
					stroke: new Stroke({
						color: 'rgba(68,141,242,1)',
						width: 1,
					}),
				}),
			})
			// MapUtility.instance().MapControl?.addLayer(vectorLayer)
			// 插入到蒙版下面一层
			this.MapControl?.getLayers().insertAt(
				this.MapControl?.getLayers().getLength() - 1,
				vectorLayer
			)
		})
	}
	public async addheyongWater() {
		await Service.get({
			url: '/heyongWater.json',
			baseURL: '',
		}).then((json) => {
			const features = new GeoJSON().readFeatures(json.data)
			const vectorLayer = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: new Style({
					fill: new Fill({
						color: 'rgba(68,141,242,0.3)',
					}),
					stroke: new Stroke({
						color: 'rgba(68,141,242,0.5)',
						width: 1,
					}),
				}),
			})
			vectorLayer.set('name', 'river')
			// MapUtility.instance().MapControl?.addLayer(vectorLayer)
			// 插入到蒙版下面一层
			this.MapControl?.getLayers().insertAt(
				this.MapControl?.getLayers().getLength() - 1,
				vectorLayer
			)
		})
	}

	public addLabels(arr: Label[]) {
		if (!this.markerLayer) {
			this.markerLayer = new VectorLayer({
				source: new VectorSource({
					wrapX: false,
				}),
			})
			this.markerLayer.set('name', 'markers')
			// MapUtility.instance().MapControl?.addLayer(this.markerLayer)
			// 插入到蒙版下面一层
			this.MapControl?.getLayers().insertAt(
				this.MapControl?.getLayers().getLength() - 1,
				this.markerLayer
			)
		}
		arr.forEach((point) => {
			const style = new Style({
				image: new Icon({
					src: markerIcon,
					scale: 0.25,
				}),
				text: new Text({
					text: point.name,
					fill: new Fill({
						color: 'white',
					}),
					font: '12px 微软雅黑',
					offsetY: -20,
					backgroundFill: new Fill({
						color: 'rgb(71, 71, 71)',
					}),
					overflow: true,
				}),
			})
			const feature = new Feature(new Point([point.x, point.y]))
			this.markerLayer!.getSource()?.addFeature(feature)
			feature.setStyle(style)
		})
	}

	// 添加浮标数据
	public addBuoLabels(
		arr: Label[],
		options?: {
			layerName: string
			markerIcon: string
		}
	) {
		if (!this.markerBuoLayer) {
			this.markerBuoLayer = new VectorLayer({
				source: new VectorSource({
					wrapX: false,
				}),
			})
			this.markerBuoLayer.set('name', '浮标')
			// 插入到蒙版下面一层
			this.MapControl?.getLayers().insertAt(
				this.MapControl?.getLayers().getLength() - 1,
				this.markerBuoLayer
			)
		}
		arr.forEach((point) => {
			const style = new Style({
				image: new Icon({
					src: options?.markerIcon || markerIcon,
					scale: point.scale || 0.75,
				}),
				text: new Text({
					text: point.name,
					fill: new Fill({
						color: 'white',
					}),
					font: '14px 微软雅黑',
					offsetY: -20,
					backgroundFill: new Fill({
						color: 'rgb(71, 71, 71)',
					}),
					overflow: true,
				}),
			})
			const feature = new Feature(new Point([point.x, point.y]))
			this.markerBuoLayer!.getSource()?.addFeature(feature)
			feature.setStyle(style)
		})
	}
	public clearBuoLabels() {
		this.markerBuoLayer?.getSource()?.clear()
	}

	// 添加监测站markerHeyongLayer
	public addHeyongLabels(
		arr: Label[],
		options?: {
			layerName: string
			markerIcon: string
		}
	) {
		if (!this.markerHeyongLayer) {
			this.markerHeyongLayer = new VectorLayer({
				source: new VectorSource({
					wrapX: false,
				}),
			})
			this.markerHeyongLayer.set('name', '河涌监测站')
			// 插入到蒙版下面一层
			this.MapControl?.getLayers().insertAt(
				this.MapControl?.getLayers().getLength() - 1,
				this.markerHeyongLayer
			)
		}
		arr.forEach((point) => {
			const style = new Style({
				image: new Icon({
					src: options?.markerIcon || markerIcon,
					scale: point.scale || 0.75,
				}),
				text: new Text({
					text: point.name,
					fill: new Fill({
						color: 'white',
					}),
					font: '14px 微软雅黑',
					offsetY: -22,
					backgroundFill: new Fill({
						color: 'rgb(71, 71, 71)',
					}),
					overflow: true,
				}),
			})
			const feature = new Feature(new Point([point.x, point.y]))
			this.markerHeyongLayer!.getSource()?.addFeature(feature)
			feature.setStyle(style)
		})
	}
	public clearHeyongLabels() {
		this.markerHeyongLayer?.getSource()?.clear()
	}

	public async updateStyle(key: string, dateTime: string) {
		this.airStationLayer?.setStyle(
			new Style({
				image: new Icon({
					src: microstationIcon,
					// scale: 1.5,
				}),
			})
		)
		return
	}

	public async GetFeatures(host: string, namespace: string, layername: string) {
		let features: Feature<Geometry>[] | undefined
		const featureRequest = new WFS().writeGetFeature({
			srsName: 'EPSG:4326',
			featureNS: namespace,
			featurePrefix: namespace,
			featureTypes: [layername],
			outputFormat: 'application/json',
		})

		await fetch(host + '/wfs', {
			method: 'POST',
			body: new XMLSerializer().serializeToString(featureRequest),
		})
			.then(function (response) {
				return response.json()
			})
			.then(function (json) {
				features = new GeoJSON().readFeatures(json)
			})
		return features
	}

	private draw(dataForMart: any, isZoomTo?: boolean) {
		// 将data转换为feature
		const dataPolygon = dataForMart as Feature<Polygon>[]
		// 得到反转擦除后遮盖层数据

		const converGeom = erase(dataPolygon)
		const convertFt = new Feature({ geometry: converGeom })
		// this.converLayer.getSource().addFeature(convertFt)
		const vecLayer = new VectorLayer({
			source: new VectorSource({
				features: [convertFt],
			}),
			style: new Style({
				fill: new Fill({
					color: 'rgba(0,0,0,0.7)',
				}),
				stroke: new Stroke({
					color: 'yellow',
					width: 0,
				}),
			}),
		})
		vecLayer.set('name', 'shade')
		MapUtility.instance().MapControl?.addLayer(vecLayer)

		// 判断是否需要缩放到图层
		if (isZoomTo) {
			const vectorSource = new VectorSource({
				features: dataPolygon,
			})
			this.MapControl!.getView().fit(vectorSource.getExtent(), {
				duration: 500,
				padding: [100, 150, 50, 150],
			})
		}

		function erase(geom: Feature<Polygon>[]) {
			const polygonRing = fromExtent([-180, -90, 180, 90])
			// transformExtent([-180, -90, 180, 90],'EPSG:4326','EPSG:3857')
			// 擦除操作
			for (let i = 0, len = geom.length; i < len; i++) {
				let g = geom[i].getGeometry()
				if (g) {
					const coords = g.getCoordinates()

					coords.forEach((coord) => {
						const linearRing: any = new LineString(coord)
						polygonRing.appendLinearRing(linearRing)
					})
				}
			}
			return polygonRing
		}
	}

	public ZoomToFull() {
		if (this.fullExtent) {
			MapUtility.instance()
				.MapControl?.getView()
				.fit(this.fullExtent, {
					padding: [70, 70, 70, 70],
				})
		}
	}

	public zoomToStreet(streetName: string) {
		this.ZoomToTarget(streetName, 'name', this.streetFeatures)
	}
	public zoomToRiver(name: string) {
		this.ZoomToTarget(name, 'name', this.riverFeatures)
	}
	public zoomToReservoir(name: string) {
		// name = name.substring(0, name.length - 1)
		// name = name.indexOf('鱼咀') > -1 ? name : name + '水源地'
		this.ZoomToTarget(name, 'SYDMC', this.reservoirFeatures)
	}

	public zoomToStation(name: string) {
		this.ZoomToTarget(name, 'name', this.stationFeatures)
	}
	public zoomToWaterStation(name: string) {
		this.ZoomToTarget(name, 'name', this.waterStationFeatures)
	}
	public zoomToWaterProtection(name: string) {
		this.ZoomToTarget(name, 'SYDMC', this.waterProtectionFeatures)
	}
	public ZoomToTarget(name: string, propertyName: string, features: Feature[], pFeature?: Feature) {
		let feature: Feature | undefined
		if (pFeature) {
			feature = pFeature
		} else {
			feature = features.find((f) => {
				return f.get(propertyName) === name
			})
			feature = feature?.clone()
		}
		if (!feature) {
			return
		}
		this.flashSource.clear()
		this.flashSource.addFeature(feature)
		let geometry = feature?.getGeometry()
		if (geometry) {
			this.MapControl?.getView().fit(geometry.getExtent(), {
				padding: [100, 100, 100, 100],
				maxZoom: 17,
				duration: 2000,
				callback: () => {
					MapUtility.instance().flashFeature(feature!, propertyName)
				},
			})
		}
	}
	// 缩放至多点
	public zoomToPoints(points: Coordinate[], padding?: number[]) {
		const extent = boundingExtent(points)
		if (!extent.every(Number.isFinite)) {
			throw new Error('Invalid coordinates')
		}
		// 扩展边界框以确保所有点都可见
		extend(extent, extent)
		this.MapControl?.getView().fit(extent, {
			padding: padding || [120, 150, 150, 100], // 可选的填充
			duration: 500, // 可选的动画持续时间（毫秒）
		})
	}
	private flashFeature(feature: Feature, nameProperty: string) {
		// let stylePolyline: any = feature.getStyle()
		const text = new Text({
			text: feature.get(nameProperty),
			fill: new Fill({
				color: 'white',
			}),
			font: '14px 微软雅黑',
			offsetY: 28,
			backgroundFill: new Fill({
				color: 'rgb(71, 71, 71)',
			}),
			overflow: true,
		})
		let speed: number = 4
		var flashStyle1 = new Style({
			//边框样式
			stroke: new Stroke({
				color: 'green',
				width: 5,
				lineDash: [3, 5],
			}),
			image: new CircleStyle({
				radius: 8,
				fill: new Fill({
					color: 'green',
				}),
			}),
			text,
		})
		var flashStyle2 = new Style({
			//边框样式
			stroke: new Stroke({
				color: 'yellow',
				width: 5,
				// lineDash: [3, 5],
			}),
			image: new CircleStyle({
				radius: 8,
				fill: new Fill({
					color: 'yellow',
				}),
			}),
			text,
		})
		//停止闪烁的标志
		let flag = 0
		this.interval && clearInterval(this.interval)
		//闪烁方法对象
		this.interval = setInterval(function () {
			//闪烁次数
			if (flag <= 10) {
				if (flag % 2 == 0) {
					feature.setStyle(flashStyle1)
				} else {
					feature.setStyle(flashStyle2)
				}
				flag++
			} else {
				//停止闪烁,还原样式,删除间隔对象
				// feature.setStyle(stylePolyline);
				// MapUtility.instance().flashSource.clear()
				// MapUtility.instance().MapControl?.render()
				window.clearInterval(MapUtility.instance().interval)
			}
			//间隔时间
		}, speed * 100)
	}
	public async addParkArea() {
		return await Service.post({
			url: '/geomRegion/getGeoJson',
			params: {
				code: 'QI_JIANG_GYYQ',
			},
		}).then((data) => {
			const features = this.getFeatures(data)
			const lyer = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: new Style({
					stroke: new Stroke({
						color: 'red',
					}),
				}),
			})
			// this.MapControl?.getLayers().insertAt(2, lyer)
			this.MapControl?.addLayer(lyer)
			return lyer
		})
	}
	public async addWaterResLayers() {
		await Service.post({
			url: '/geomRegion/getGeoJson',
			params: {
				code: 'QI_JIANG_HLDM', //河流断面
			},
		}).then((res) => {
			const features = this.getFeatures(res)

			const vecLayer = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: (f) => {
					return new Style({
						fill: new Fill({
							color: 'transparent',
						}),
						stroke: new Stroke({
							color: 'rgb(76, 82, 255)',
						}),
					})
				},
			})
			vecLayer.set('name', 'water')
			this.MapControl?.addLayer(vecLayer)
			this.riverFeatures = features
		})
		await Service.post({
			url: '/geomRegion/getGeoJson',
			params: {
				code: 'QI_JIANG_SYSYFW', //水库水域范围
			},
		}).then((dd) => {
			const features = this.getFeatures(dd)
			const vecLayer = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: (f) => {
					const color = f.get('BHQJB') == '1' ? 'rgb(97, 213, 255)' : 'rgb(97, 255, 123)'
					return new Style({
						fill: new Fill({
							color: 'transparent',
						}),
						stroke: new Stroke({
							color,
						}),
					})
				},
			})
			vecLayer.set('name', 'water')
			this.MapControl?.addLayer(vecLayer)
			this.reservoirFeatures = features
		})
		//断面线
		await Service.post({
			url: '/geomRegion/getGeoJson',
			params: {
				code: 'QI_JIANG_DMX',
			},
		}).then((data) => {
			const features = this.getFeatures(data)
			const vl = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: new Style({
					stroke: new Stroke({
						color: 'rgb(255, 58, 23)', //红色
						width: 4,
					}),
				}),
			})
			this.MapControl?.addLayer(vl)
		})
	}
	public async addWaterProtection() {
		return await Service.post({
			url: '/geomRegion/getGeoJson',
			params: {
				code: 'QI_JIANG_SYLYFW', //河流断面
			},
		}).then((res) => {
			const features = this.getFeatures(res)
			const vecLayer = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: (f) => {
					return new Style({
						fill: new Fill({
							color: 'transparent',
						}),
						stroke: new Stroke({
							color: f.get('BHQJB') == '1' ? 'rgb(76, 82, 255)' : 'darkblue',
						}),
					})
				},
			})
			vecLayer.set('name', 'waterprotection')
			// this.MapControl?.addLayer(vecLayer)
			this.MapControl?.getLayers().insertAt(this.MapControl?.getLayers().getLength() - 2, vecLayer)
			this.waterProtectionFeatures = features
			return vecLayer
			// this.riverFeatures = features
		})
	}
	public async addRiverSection(pstyle?: StyleLike, circle?: boolean, layer?: any) {
		const style = pstyle
			? pstyle
			: (f) => {
					return new Style({
						image: new Icon({
							src: sectionIcon,
						}),
						text: new Text({
							text: f.get('name'),
							fill: new Fill({
								color: 'white',
							}),
							font: '12px 微软雅黑',
							offsetY: 25,
							backgroundFill: new Fill({
								color: 'rgba(59, 56, 79,0.8)',
							}),
							textAlign: 'center',
							textBaseline: 'middle',
						}),
					})
			  }
		const autoFeatures = await getRiverSections(4)
		if (circle) {
			layer.layer = this.generateCircle(autoFeatures)
		}
		const l2 = new VectorLayer({
			source: new VectorSource({
				features: autoFeatures,
			}),
			style,
		})
		l2.set('name', 'section')
		this.MapControl?.addLayer(l2)
		this.waterStationFeatures = autoFeatures
		return l2
	}

	//目标变化检测结果
	public async addChangedRes() {
		Service.post({
			url: '/geomRegion/getGeoJson',
			params: {
				code: 'QI_JIANG_BHJC',
			},
		}).then((data) => {
			const features = this.getFeatures(data)
			const vlyer = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: new Style({
					stroke: new Stroke({
						color: 'rgb(207, 1, 1)',
					}),
					fill: new Fill({
						color: 'rgba(0,0,255,0.1)',
					}),
				}),
			})
			vlyer.set('name', 'change')
			MapUtility.instance().MapControl?.addLayer(vlyer)
		})
	}

	public async addAirStationRegion2() {
		return await Service.post({
			url: '/geomRegion/getGeoJson',
			params: {
				code: 'QI_JIANG_QKZ_1KM',
			},
		}).then((data) => {
			const features = this.getFeatures(data)
			const vlyer = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: new Style({
					stroke: new Stroke({
						color: 'rgb(22, 235, 146)',
					}),
				}),
			})
			MapUtility.instance().MapControl?.addLayer(vlyer)
			return vlyer
		})
	}
	public addAirStationRegion() {
		return this.generateCircle(this.stationFeatures)
	}
	public async addWaterStationRegion2() {
		return await Service.post({
			url: '/geomRegion/getGeoJson',
			params: {
				code: 'QI_JIANG_SZ_1KM',
			},
		}).then((data) => {
			const features = this.getFeatures(data)
			const vlyer = new VectorLayer({
				source: new VectorSource({
					features,
				}),
				style: new Style({
					stroke: new Stroke({
						color: 'rgba(219, 232, 35, 0.886)',
					}),
				}),
			})
			MapUtility.instance().MapControl?.addLayer(vlyer)
			return vlyer
		})
	}
	public addWaterStationRegion() {
		return this.generateCircle(this.waterStationFeatures)
	}

	public generateCircle(features: Feature[]) {
		const metersPerUnit = this.MapControl?.getView().getProjection().getMetersPerUnit()
		const radius = 1000 / metersPerUnit! //半径1km
		const circleFeatures: Feature[] = []
		for (let i = 0; i < features.length; i++) {
			const feature = features[i]
			const circle = new Circle((feature.getGeometry() as Point).getCoordinates(), radius)
			const circleFeature = new Feature({
				geometry: circle,
			})
			circleFeatures.push(circleFeature)
		}
		// const style = new Style({
		// 	renderer(coordinates, state) {
		// 		//@ts-ignore
		// 		const [[x, y], [x1, y1]] = coordinates
		// 		const ctx = state.context
		// 		const dx = x1 - x
		// 		const dy = y1 - y
		// 		const radius = Math.sqrt(dx * dx + dy * dy)

		// 		const innerRadius = 0
		// 		const outerRadius = radius * 1.4

		// 		const gradient = ctx.createRadialGradient(x, y, innerRadius, x, y, outerRadius)
		// 		gradient.addColorStop(0, 'rgba(28,144,204,0)')
		// 		gradient.addColorStop(0.1, 'rgba(28,144,204,0.3)')
		// 		gradient.addColorStop(0.6, 'rgba(28,144,204,0.5)')
		// 		gradient.addColorStop(1, 'rgba(28,144,204,0.8)')
		// 		ctx.beginPath()
		// 		ctx.arc(x, y, radius, 0, 2 * Math.PI, true)
		// 		ctx.fillStyle = gradient
		// 		ctx.fill()

		// 		// ctx.arc(x, y, radius, 0, 2 * Math.PI, true)
		// 		// ctx.strokeStyle = 'rgba(255,0,0,1)'
		// 		// ctx.stroke()
		// 	},
		// })

		const style = new Style({
			stroke: new Stroke({
				color: 'rgb(3,210,192)',
				width: 2,
			}),
		})

		const lyer = new VectorLayer({
			source: new VectorSource({
				features: circleFeatures,
			}),
			style,
		})
		this.MapControl?.addLayer(lyer)
		return lyer
	}

	private getFeatures(res: any) {
		let features: Feature[] = []
		try {
			const jsonFeatures = res.data.gzipped ? pakoUtil.unzip(res.data.info) : res.data.info
			features = new GeoJSON().readFeatures(JSON.parse(jsonFeatures))
		} catch {
			console.error('json字符串转换为Feature对象时出错！')
		}
		return features
	}

	public addMarker(x: number, y: number, name: string) {
		if (!this.markerLayer) {
			this.markerLayer = new VectorLayer({
				source: new VectorSource({
					wrapX: false,
				}),
			})
			MapUtility.instance().MapControl?.addLayer(this.markerLayer)
		}
		const style = new Style({
			image: new Icon({
				src: markerIcon,
				scale: 0.6,
			}),
			text: new Text({
				text: name,
				fill: new Fill({
					color: 'white',
				}),
				font: '14px 微软雅黑',
				offsetY: -40,
				backgroundFill: new Fill({
					color: 'rgb(71, 71, 71)',
				}),
				overflow: true,
			}),
		})
		this.markerLayer.getSource()?.clear()
		const feature = new Feature(new Point(gcj02towgs84(x, y)))
		this.markerLayer.getSource()?.addFeature(feature)
		feature.setStyle(style)
	}

	public addAmap_Cia_Roadnet() {
		const amapUrl =
			'http://wprd0{1-4}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=1&style=8'
		const amapLayer = new CanvasTile({
			source: new XYZ({
				url: amapUrl,
				//使用自定义投影，纠正火星坐标偏移
				projection: gcj02Mecator,
			}),
		})
		this.MapControl?.getLayers().insertAt(2, amapLayer)
		return amapLayer
	}
}
