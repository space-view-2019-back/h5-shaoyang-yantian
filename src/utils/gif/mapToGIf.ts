import type { Map } from 'ol'
import GIFEncoder from './src/GIFEncoder'

// const GIF = require('./gif')
// const GIFEncoder = require('gif-encoder-2')

class MapToGIF {
	map: Map
	public static gif: any | undefined
	constructor(map: Map) {
		this.map = map
		const size = map.getSize()
		// if (!MapToGIF.gif) {
		MapToGIF.gif = new GIFEncoder(size![0], size![1])
		console.log('constructor')

		MapToGIF.gif.setDelay(300)
		MapToGIF.gif.start()
		// }

		// var gif = new GIF({
		// 	workers: 2,
		// 	quality: 10,
		// })
	}

	public CaptureMap() {
		const map = this.map
		map.once('rendercomplete', function () {
			const mapCanvas = document.createElement('canvas')
			const size = map.getSize()
			mapCanvas.width = size![0]
			mapCanvas.height = size![1]
			const mapContext = mapCanvas.getContext('2d')
			Array.prototype.forEach.call(
				map.getViewport().querySelectorAll('.ol-layer canvas, canvas.ol-layer'),
				function (canvas) {
					if (canvas.width > 0) {
						const opacity = canvas.parentNode.style.opacity || canvas.style.opacity
						mapContext!.globalAlpha = opacity === '' ? 1 : Number(opacity)
						let matrix
						const transform = canvas.style.transform
						if (transform) {
							// Get the transform parameters from the style's transform matrix
							matrix = transform
								.match(/^matrix\(([^\(]*)\)$/)[1]
								.split(',')
								.map(Number)
						} else {
							matrix = [
								parseFloat(canvas.style.width) / canvas.width,
								0,
								0,
								parseFloat(canvas.style.height) / canvas.height,
								0,
								0,
							]
						}
						// Apply the transform to the export map context
						CanvasRenderingContext2D.prototype.setTransform.apply(mapContext, matrix)
						const backgroundColor = canvas.parentNode.style.backgroundColor
						if (backgroundColor) {
							mapContext!.fillStyle = backgroundColor
							mapContext!.fillRect(0, 0, canvas.width, canvas.height)
						}
						mapContext!.drawImage(canvas, 0, 0)
					}
				}
			)
			mapContext!.globalAlpha = 1
			const trans = new DOMMatrix([1, 0, 0, 1, 0, 0])
			mapContext!.setTransform(trans)
			// console.log(mapContext!.getImageData(0, 0, 1, 1))

			MapToGIF.gif.addFrame(mapContext)
			console.log('frame added!')
			console.log(MapToGIF.gif.frames)
		})
		map.renderSync()
	}

	public GenerateGIF(name: string) {
		// MapToGIF.gif.render()
		// //图片合成后
		// MapToGIF.gif.on('finished', (blob) => {
		// 	let a = document.createElement('a')
		// 	a.href = URL.createObjectURL(blob)
		// 	a.download = name + '.gif'
		// 	a.click()
		// 	MapToGIF.gif.abort()
		// })

		MapToGIF.gif.finish()
		const buffer = MapToGIF.gif.out.getData()
		console.log('gif encoder finished')

		console.log(buffer)
		console.log(MapToGIF.gif)

		const fileName = name
		const blob = new Blob([buffer], { type: 'image/gif' })
		const a = document.createElement('a')
		a.href = URL.createObjectURL(blob)
		a.download = fileName
		a.click()
		// URL.createObjectURL()
	}
}

export default MapToGIF
