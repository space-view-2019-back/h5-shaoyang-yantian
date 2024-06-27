import { ref, watch, onMounted, Ref, onUnmounted } from 'vue'

export const useEcologyPicChartData = () => {
	const key = ['生态破坏类', '生态修复类', '其他']
	const data = ref()
	onMounted(() => {
		getData()
	})

	const getValue = (value: number) => {
		return value % 1 === 0 ? value : Number(value).toFixed(2)
	}

	const getData = async () => {
		const info = {
			生态修复类: 1432552.5053904818,
			其他: 15053522.262454934,
			生态破坏类: 8763858.539682562,
		}
		// const res = await getTotalInfo()
		// const { info, success } = res.data
		// if (success) {
		data.value = key.map((item) => {
			return { name: item, value: getValue(info[item]) }
		})
		// } else {
		// 	data.value = []
		// }
	}
	return data
}
