import WebGLVectorLayerRenderer from 'ol/renderer/webgl/VectorLayer.js'
import { asArray } from 'ol/color.js'
import { packColor } from 'ol/renderer/webgl/shaders.js'
import Layer from 'ol/layer/Layer'

export default class WebGLLayer extends Layer {
	public fillColor: string = 'blue'
	public fillOpacity: number = 0
	public strokeColor: string = 'red'
	public strokeOpacity: number = 1
	public strokeWidth: number = 1
	createRenderer(): any {
		const self = this
		return new WebGLVectorLayerRenderer(this, {
			fill: {
				attributes: {
					color: function () {
						const color = asArray(self.fillColor)
						return packColor(color)
					},
					opacity: function () {
						return self.fillOpacity
					},
				},
			},
			stroke: {
				attributes: {
					color: function (feature: any) {
						const color = [...asArray(self.strokeColor)]
						// color.forEach((_, i) => (color[i] = Math.round(color[i] * 0.15))); // darken slightly
						return packColor(color)
					},
					width: function () {
						return self.strokeWidth
					},
					opacity: function () {
						return self.strokeOpacity
					},
				},
			},
		})
	}
}
