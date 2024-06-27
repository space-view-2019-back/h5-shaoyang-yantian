import { Layer } from 'ol/layer'
import { defineStore } from 'pinia'

type currentIndexType = { key: string; label: string }
type Layers = { airStation?: Layer; waterStation?: Layer; waterProtection?: Layer }
interface MapState {
	currentIndex: currentIndexType
	isOpen: boolean
	showImage: boolean
	showEditModal: boolean
	layers: Layers
	ecologyTableType: string
	ecologyTableLoading: boolean
	environmentTypeOptions: OptionType[]

	landUseTypeOptions: OptionType[]
	landUseTableType: string
	landUseTableLoading: boolean
	streetTown: string
}

const environmentTypeOptions = [
	{
		label: '拆除房屋用地',
		value: 'CCFWYD',
		close: true,
		id: '',
	},
	{
		label: '交通建设',
		value: 'JTJS',
		close: true,
		id: '',
	},
	{
		label: '新建房屋用地',
		value: 'XJFWYD',
		id: '',
	},
]

const landUseTypeOptions = [
	{
		label: '生态破坏类',
		value: '生态破坏类',
		close: true,
		id: '',
	},
	{
		label: '生态修复类',
		value: '生态修复类',
		close: true,
		id: '',
	},
	{
		label: '其他',
		value: '其他',
		id: '',
	},
]

export const ecologyStore = defineStore('ecology', {
	state: (): MapState => {
		return {
			environmentTypeOptions,
			landUseTypeOptions,
			currentIndex: { label: 'WQI', key: 'WQI' },
			isOpen: true,
			showImage: true, // 显示影象
			showEditModal: false,
			layers: {},
			ecologyTableType: 'CCFWYD',
			ecologyTableLoading: false,
			landUseTableType: '生态破坏类',
			landUseTableLoading: false,
			streetTown: '',
		}
	},
	getters: {},
	actions: {
		setCurrentIndex(index: currentIndexType): void {
			this.currentIndex = index
		},
		setOpen(open: boolean) {
			this.isOpen = open
		},
		setShowImage(show: boolean) {
			this.showImage = show
		},
		setShowEditModal(show: boolean) {
			this.showEditModal = show
		},
		setEnvironmentType(type: string) {
			this.ecologyTableType = type
		},
		setEcologyTableLoading(loading: boolean) {
			this.ecologyTableLoading = loading
		},
		setLandUseType(type: string) {
			this.landUseTableType = type
		},
		setLandUseTableLoading(loading: boolean) {
			this.landUseTableLoading = loading
		},
		setStreetTown(streetTown: string) {
			this.streetTown = streetTown
		},
	},
})
