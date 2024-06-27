import { Layer } from 'ol/layer'
import { defineStore } from 'pinia'

interface swipeOption {
	options: swipeOptionNode[]
	leftValue: string
	rightVaue: string
}
const opts = [
	{
		label: '2020年1月',
		value: '2020-05-23',
	},
	{
		label: '2022年5月',
		value: '2022-06-10',
	},
]
export const swipeStroe = defineStore('swipeConfig', {
	state: (): swipeOption => {
		return {
			options: opts,
			leftValue: opts[0].value,
			rightVaue: opts[1].value,
		}
	},
})
