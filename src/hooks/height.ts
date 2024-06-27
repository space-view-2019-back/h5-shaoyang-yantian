import { ref, onMounted } from 'vue'

/**
 * 获取剩余高度
 * @param surplusHeight Ref高度对象
 * @param container 页面容器
 * @param parent 父级容器
 * @param boxClass 被减高度
 */

export const useGetHeight = (container: string, parent: string, boxClass: string[]) => {
	const surplusHeight = ref()
	onMounted(() => {
		getHeight()
	})

	const getHeight = () => {
		const containerHeight = document.querySelector(`${container} ${parent}`)?.clientHeight
		const heights = boxClass.map((item) => {
			return document.querySelector(`${container} ${item}`)?.clientHeight
		})
		

		const sumHeight = heights.reduce((sum: number, height: number = 0) => {
			return Number.isNaN(height) ? sum : sum + height
		}, 0)

		surplusHeight.value = containerHeight ? containerHeight - sumHeight + 'px' : 0
	}
	return surplusHeight
}
