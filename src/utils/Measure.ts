import Draw from 'ol/interaction/Draw.js'
import Overlay from 'ol/Overlay.js'
import { Circle as CircleStyle, Fill, Stroke, Style } from 'ol/style.js'
import { LineString, Polygon } from 'ol/geom.js'
import { Vector as VectorSource } from 'ol/source.js'
import { Vector as VectorLayer } from 'ol/layer.js'
import { getArea, getLength } from 'ol/sphere.js'
import { unByKey } from 'ol/Observable.js'
import MapUtility from './MapUtility'

const source = new VectorSource()

const vector = new VectorLayer({
	source: source,
	style: new Style({
		fill: new Fill({
			color: 'rgba(255, 255, 255, 0.2)',
		}),
		stroke: new Stroke({
			color: '#ffcc33',
			width: 2,
		}),
		image: new CircleStyle({
			radius: 7,
			fill: new Fill({
				color: '#ffcc33',
			}),
		}),
	}),
})

/**
 * Currently drawn feature.
 * @type {import("../src/ol/Feature.js").default}
 */
let sketch

/**
 * The help tooltip element.
 * @type {HTMLElement}
 */
let helpTooltipElement

/**
 * Overlay to show the help messages.
 * @type {Overlay}
 */
let helpTooltip

/**
 * The measure tooltip element.
 * @type {HTMLElement}
 */
let measureTooltipElement

/**
 * Overlay to show the measurement.
 * @type {Overlay}
 */
let measureTooltip

/**
 * Message to show when the user is drawing a polygon.
 * @type {string}
 */
const continuePolygonMsg = 'Click to continue drawing the polygon'

/**
 * Message to show when the user is drawing a line.
 * @type {string}
 */
const continueLineMsg = 'Click to continue drawing the line'

/**
 * Handle pointer move.
 * @param {import("../src/ol/MapBrowserEvent").default} evt The event.
 */
const pointerMoveHandler = function (evt) {
	if (evt.dragging) {
		return
	}
	/** @type {string} */
	let helpMsg = 'Click to start drawing'

	if (sketch) {
		const geom = sketch.getGeometry()
		if (geom instanceof Polygon) {
			helpMsg = continuePolygonMsg
		} else if (geom instanceof LineString) {
			helpMsg = continueLineMsg
		}
	}

	helpTooltipElement.innerHTML = helpMsg
	helpTooltip.setPosition(evt.coordinate)

	helpTooltipElement.classList.remove('hidden')
}

// const typeSelect = document.getElementById('type')

let draw // global so we can remove it later

/**
 * Format length output.
 * @param {LineString} line The line.
 * @return {string} The formatted length.
 */
const formatLength = function (line) {
	line = line.clone().transform('EPSG:4326', 'EPSG:3857')
	const length = getLength(line, {
		projection: 'EPSG:3857',
	})
	let output
	if (length > 1000) {
		output = Math.round((length / 1000) * 100) / 100 + ' ' + '千米'
	} else {
		output = Math.round(length * 100) / 100 + ' ' + '米'
	}
	return output
}

/**
 * Format area output.
 * @param {Polygon} polygon The polygon.
 * @return {string} Formatted area.
 */
const formatArea = function (polygon) {
	const area = getArea(polygon)
	let output
	if (area > 10000) {
		output = Math.round((area / 1000000) * 100) / 100 + ' ' + 'km<sup>2</sup>'
	} else {
		output = Math.round(area * 100) / 100 + ' ' + 'm<sup>2</sup>'
	}
	return output
}

function addInteraction() {
	// const type = typeSelect.value == 'area' ? 'Polygon' : 'LineString'

	const map = MapUtility.instance().MapControl!
	map.addLayer(vector)

	// map.on('pointermove', pointerMoveHandler)

	// map.getViewport().addEventListener('mouseout', mouseoutHanlder)
	map.un('singleclick', MapUtility.instance().airClickFunc)
	const type = 'LineString'
	draw = new Draw({
		source: source,
		type: type,
		style: new Style({
			fill: new Fill({
				color: 'rgba(255, 255, 255, 0.2)',
			}),
			stroke: new Stroke({
				color: 'rgba(0, 0, 0, 0.5)',
				lineDash: [10, 10],
				width: 2,
			}),
			image: new CircleStyle({
				radius: 5,
				stroke: new Stroke({
					color: 'rgba(0, 0, 0, 0.7)',
				}),
				fill: new Fill({
					color: 'rgba(255, 255, 255, 0.2)',
				}),
			}),
		}),
	})
	map.addInteraction(draw)

	createMeasureTooltip()
	// createHelpTooltip()

	let listener
	draw.on('drawstart', function (evt) {
		// set sketch
		sketch = evt.feature

		/** @type {import("../src/ol/coordinate.js").Coordinate|undefined} */
		let tooltipCoord = evt.coordinate

		listener = sketch.getGeometry().on('change', function (evt) {
			const geom = evt.target
			let output
			if (geom instanceof Polygon) {
				output = formatArea(geom)
				tooltipCoord = geom.getInteriorPoint().getCoordinates()
			} else if (geom instanceof LineString) {
				output = formatLength(geom)
				tooltipCoord = geom.getLastCoordinate()
			}
			measureTooltipElement.innerHTML = output
			measureTooltip.setPosition(tooltipCoord)
		})
	})

	draw.on('drawend', function () {
		measureTooltipElement.className = 'ol-tooltip ol-tooltip-static'
		measureTooltip.setOffset([0, -7])
		// unset sketch
		sketch = null
		// unset tooltip so that a new one can be created
		measureTooltipElement = null
		createMeasureTooltip()
		unByKey(listener)
	})
}

function removeInteraction() {
	MapUtility.instance().MapControl!.removeInteraction(draw)
	MapUtility.instance().MapControl!.removeLayer(vector)
	const overlayers = MapUtility.instance().MapControl!.getOverlays()
	overlayers.forEach((element) => {
		MapUtility.instance().MapControl!.removeOverlay(element)
	})
	vector.getSource()?.clear()
	// MapUtility.instance().MapControl!.un('pointermove', pointerMoveHandler)
	// MapUtility.instance().MapControl!.getViewport().removeEventListener('mouseout', mouseoutHanlder)
	MapUtility.instance().MapControl?.on('singleclick', MapUtility.instance().airClickFunc)
}

/**
 * Creates a new help tooltip
 */
function createHelpTooltip() {
	if (helpTooltipElement) {
		helpTooltipElement.parentNode.removeChild(helpTooltipElement)
	}
	helpTooltipElement = document.createElement('div')
	helpTooltipElement.className = 'ol-tooltip hidden'
	helpTooltip = new Overlay({
		element: helpTooltipElement,
		offset: [15, 0],
		positioning: 'center-left',
	})
	MapUtility.instance().MapControl!.addOverlay(helpTooltip)
}

/**
 * Creates a new measure tooltip
 */
function createMeasureTooltip() {
	if (measureTooltipElement) {
		measureTooltipElement.parentNode.removeChild(measureTooltipElement)
	}
	measureTooltipElement = document.createElement('div')
	measureTooltipElement.className = 'ol-tooltip ol-tooltip-measure'
	measureTooltip = new Overlay({
		element: measureTooltipElement,
		offset: [0, -15],
		positioning: 'bottom-center',
		stopEvent: false,
		insertFirst: false,
	})
	MapUtility.instance().MapControl!.addOverlay(measureTooltip)
}

/**
 * Let user change the geometry type.
typeSelect.onchange = function () {
	map.removeInteraction(draw)
	addInteraction()
}
 */

// addInteraction()

export { addInteraction, removeInteraction }
