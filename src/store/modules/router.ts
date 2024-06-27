import { defineStore } from 'pinia'
import router from '@/router/index'

interface airStoreType {
	jumpViews: OptionType[]
	currentView: OptionType
}

const jumpViews = [
	{
		id: '5',
		label: '空天地',
		value: '/airGroundSpace',
	},
	// {
	// 	id: '0',
	// 	label: '大气监控',
	// 	value: '/air',
	// },
	// {
	// 	id: '1',
	// 	label: '水环境监控',
	// 	value: '/water',
	// },
	// {
	// 	id: '2',
	// 	label: '光伏规划',
	// 	value: '/PV',
	// },
	// {
	// 	id: '3',
	// 	label: '土地利用',
	// 	value: '/ecology',
	// },
	// {
	// 	id: '4',
	// 	label: 'GEP一张图',
	// 	value: '/GEP',
	// },
]

const currentView = jumpViews.find((item) => window.location.href.indexOf(item.value) > -1)

export const routerStore = defineStore('router', {
	state: (): airStoreType => {
		return {
			jumpViews,
			currentView: currentView ? currentView : jumpViews[0],
		}
	},
	getters: {},
	actions: {
		setCurrentView(value: string) {
			const view = jumpViews.find((item) => value === item.value)
			this.currentView = view ? view : jumpViews[0]
			if (view) {
				router.push(view.value)
			}
		},
	},
})
