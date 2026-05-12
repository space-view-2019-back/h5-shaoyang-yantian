import type { RouteLocationNormalized, RouteRecordNormalized } from 'vue-router'
import * as XLSX from 'xlsx'
import { airStore } from '@/store/modules/air'

const air = airStore()

export const noop = () => {}

/**
 * @description:  Set ui mount node
 */
export function getPopupContainer(node?: HTMLElement): HTMLElement {
	return (node?.parentNode as HTMLElement) ?? document.body
}

/**
 * Add the object as a parameter to the URL
 * @param baseUrl url
 * @param obj
 * @returns {string}
 * eg:
 *  let obj = {a: '3', b: '4'}
 *  setObjToUrlParams('www.baidu.com', obj)
 *  ==>www.baidu.com?a=3&b=4
 */
export function setObjToUrlParams(baseUrl: string, obj: any): string {
	let parameters = ''
	for (const key in obj) {
		parameters += key + '=' + encodeURIComponent(obj[key]) + '&'
	}
	parameters = parameters.replace(/&$/, '')
	return /\?$/.test(baseUrl) ? baseUrl + parameters : baseUrl.replace(/\/?$/, '?') + parameters
}

export function getRawRoute(route: RouteLocationNormalized): RouteLocationNormalized {
	if (!route) return route
	const { matched, ...opt } = route
	return {
		...opt,
		matched: (matched
			? matched.map((item) => ({
					meta: item.meta,
					name: item.name,
					path: item.path,
			  }))
			: undefined) as RouteRecordNormalized[],
	}
}

export const getUUID = () => {
	return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
		const r = (Math.random() * 16) | 0
		const v = c === 'x' ? r : (r & 0x3) | 0x8
		return v.toString(16)
	})
}

// 返回文件大小
export const getSize = (total: string) => {
	const limit = Number(total)
	if (!limit) return ''
	var size = ''
	if (limit < 0.1 * 1024) {
		//小于0.1KB，则转化成B
		size = limit.toFixed(2) + 'B'
	} else if (limit < 0.1 * 1024 * 1024) {
		//小于0.1MB，则转化成KB
		size = (limit / 1024).toFixed(2) + 'KB'
	} else if (limit < 0.1 * 1024 * 1024 * 1024) {
		//小于0.1GB，则转化成MB
		size = (limit / (1024 * 1024)).toFixed(2) + 'MB'
	} else {
		//其他转化成GB
		size = (limit / (1024 * 1024 * 1024)).toFixed(2) + 'GB'
	}

	var sizeStr = size + '' //转成字符串
	var index = sizeStr.indexOf('.') //获取小数点处的索引
	var dou = sizeStr.substr(index + 1, 2) //获取小数点后两位的值
	if (dou == '00') {
		//判断后两位是否为00，如果是则删除00
		return sizeStr.substring(0, index) + sizeStr.substr(index + 3, 2)
	}
	return size
}

// a标签下载
export const download = (url: string, fileName: string): void => {
	const a = document.createElement('a')
	a.href = url
	a.download = fileName
	a.style.display = 'none'
	a.target = '_blank'
	a.click()
	setTimeout(() => a.remove(), 0)
}

// 后端导出
export const exportExcel = (data, res, fun?) => {
	if (!data) {
		// 如果没有data数据就不进行操作
		return
	}

	// 获取headers中的filename文件名
	let tempName = decodeURIComponent(res.headers['file-name'])
	const blob = new Blob([data], { type: 'application/vnd.ms-excel' }) // 转换成二进制对象
	if ('download' in document.createElement('a')) {
		// 不是IE浏览器
		const url = window.URL.createObjectURL(blob) // 二进制对象转换成url地址
		const link = document.createElement('a')
		link.style.display = 'none'
		link.href = url
		link.setAttribute('download', tempName)
		document.body.appendChild(link)
		link.click()
		document.body.removeChild(link) // 下载完成移除元素
		window.URL.revokeObjectURL(url) // 释放掉blob对象
	} else {
		window.navigator.msSaveBlob(blob, tempName)
	}

	setTimeout(() => {
		if (fun) {
			fun()
		}
	}, 1000)
}
