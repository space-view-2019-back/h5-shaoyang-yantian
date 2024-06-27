import { defineStore } from 'pinia'
import MapUtility from '@/utils/MapUtility'
import { timeStore } from './time'
import CommonUtil from '@/utils/common'
import { waterLayersMap } from '@/views/airGroundSpace/hooks/const'

interface Layers {
	pointLayers: LayerNode[]
	waterLayersMap: Record<string, LayerNode[]>
	defaultWaterTime: string
	defaultWaterIndex: string
	regionLayers: LayerNode[]
}

const clockStore = timeStore()

const PointLayers: LayerNode[] = [
	{
		id: 0,
		key: 'buoyData',
		name: '浮标数据',
		active: false,
		disabled: false,
	},
	{
		id: 1,
		key: 'monitor',
		name: '河涌监测站',
		active: false,
		disabled: false,
	},
]

const RegionLayers: LayerNode[] = [
	{
		id: 3,
		key: 'hunanYanTian',
		name: '烟田区域',
		layer: null,
		active: true,
	},
]

export const layersFromLocal = ['2022-04-08', '2022-04-09']
export const MapLayersStore = defineStore('mapLayer', {
	state: (): Layers => {
		return {
			pointLayers: PointLayers, // 浮标数据
			waterLayersMap: waterLayersMap,
			defaultWaterTime: '2024',
			defaultWaterIndex: 'yancao_zhangshi20',
			regionLayers: RegionLayers, // 蒙版
		}
	},
	getters: {},
	actions: {
		initLayer() {
			Object.keys(this.waterLayersMap).forEach((time) => {
				this.waterLayersMap[time].forEach((e) => {
					if (!e.disabled) {
						e.layer = MapUtility.instance().addWmsLayer({
							host: e.url as string,
							layerName: e.layerName!,
							index: 1,
						})
						e.layer.set('name', 'waterLayers')
						if (e.key === this.defaultWaterIndex && time === this.defaultWaterTime) {
							e.layer.setVisible(true)
							e.active = true
						} else {
							e.layer.setVisible(false)
						}
					}
				})
			})
		},
		async initShade() {
			const activeRegion = this.regionLayers.find((e) => e.active)
			await MapUtility.instance().addShadeByName(activeRegion!.key)
		},
		async initShadeReverse() {
			const activeRegion = this.regionLayers.find((e) => e.active)
			await MapUtility.instance().addShadeReverseByName(activeRegion!.key)
		},
		// 切换蒙版
		async swithShadeLayer(node: LayerNode, isZoomTo = true) {
			if (node.active) {
				// 删除蒙版
				MapUtility.instance().removeLayersByName('shade')
				node.active = false
				return
			}
			node.active = !node.active
			this.regionLayers.forEach((e) => {
				if (e.key !== node.key) {
					e.active = false
				}
			})
			await MapUtility.instance().addShadeByName(node.key, isZoomTo)
		},
		// 切换水质参数图层
		switchLayer(node: LayerNode) {
			if (!node.layer) return
			if (node.active) {
				node.layer.setVisible(false)
				node.active = false
				this.defaultWaterIndex = ''
			} else {
				node.layer.setVisible(true)
				node.active = true
				this.defaultWaterIndex = node.key
			}
			const waterLayers = this.waterLayersMap[this.defaultWaterTime]
			waterLayers.forEach((item) => {
				if (item.active && item.layer && item.key !== node.key) {
					item.active = false
					item.layer.setVisible(false)
				}
			})
		},
		// 切换水质参数日期
		changeWaterTime(value: string) {
			// 隐藏之前已打开
			this.waterLayersMap[this.defaultWaterTime].forEach((item) => {
				if (item.active && item.layer) {
					item.active = false
					item.layer.setVisible(false)
				}
			})
			this.defaultWaterTime = value
			// 开启上一次水质参数
			this.waterLayersMap[this.defaultWaterTime].forEach((item) => {
				if (item.layer && item.key === this.defaultWaterIndex) {
					item.active = true
					item.layer.setVisible(true)
				}
			})
		},
		getCurrentTime_UTC() {
			const year = clockStore.currentDateTime.getUTCFullYear().toString()
			const month = CommonUtil.ZeroDecimal(clockStore.currentDateTime.getUTCMonth() + 1)
			const date = CommonUtil.ZeroDecimal(clockStore.currentDateTime.getUTCDate())
			const hour = CommonUtil.ZeroDecimal(clockStore.currentDateTime.getUTCHours())
			return year + month + date + 'T' + hour
		},
	},
})
