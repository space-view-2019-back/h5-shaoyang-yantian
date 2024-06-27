<template>
	<div></div>
</template>

<script lang="ts" setup>
import {  ref, onUnmounted, reactive } from 'vue'

import pako from 'pako'
import { getToken } from '@/utils/auth/index'
import threadUtil from '@/utils/threadUtil'
import { getUUID } from '@/utils/index'
import { ws } from '@/service/request/config'
import EventBus from '@/utils/eventbus'

import { pushWarn } from '@/api/atmosphere/index'

const props = defineProps({
	pageName: {
		type: String,
		default: '',
	},
})

const isDestroy = ref<boolean>(false)
let wsObj: any = reactive({})

/**
 * 初始化WebSocket
 */
const init = (): void => {
	// const { webSocketUrl } = useGlobSetting()
	// console.log(`${this.pageName}页面,正在初始化Websocket!`)
	if (wsObj.onmessage) {
		safeClose()
	}
	/* 各页面的url都是此格式，仅根据连接成功后发送的消息类型，表达当前连接类型 */
	// let Secure = webSocketUrl.includes('qxsjcloud') ? 'wss' : 'ws'
	let token = getToken()
	// const url = `${Secure}://${webSocketUrl}/infoWebSocket/${getUUID()}/${token}`
	const url = `${ws}/${token}`

	wsObj = new WebSocket(url)
	wsObj.onmessage = onMessage
	wsObj.onopen = onOpen
	wsObj.onerror = onError
	wsObj.onclose = onClose
}
/**
 * 连接建立之后执行回调函数
 */
const onOpen = async (): Promise<void> => {
	// openNotification('success', '提示', `${props.pageName}页面,Websocket与服务器连接成功!`)
	/* WS连接成功后调用父组件相应的连接成功业务代码 */
	await pushWarn()
	try {
		EventBus.$emit('onWSOpen')
	} catch (e) {}
}
/**
 * 数据接收
 */
const onMessage = (e: any): void => {
	let msg = e.data
	if (!msg || msg === 'success') {
		return
	}
	if (msg instanceof Blob) {
		console.log('msg instanceof Blob')

		/* gzip压缩过的消息处理 */
		const reader = new FileReader()
		reader.onload = () => {
			let arrayBuffer = reader.result
			try {
				// @ts-ignore
				let data = pako.ungzip(new Uint8Array(arrayBuffer), { to: 'string' })
				EventBus.$emit('onWSMessage', data)
			} catch (err) {
				console.log('Error ' + err)
			}
		}
		reader.readAsArrayBuffer(msg)
	} else {
		/* 正常字符串消息处理 */
		try {
			if (msg === '连接成功') {
				return
			}
			const data = JSON.parse(msg)
			if (data.type === 'WARN') {
				setTimeout(() => {
					EventBus.$emit('onWSMessage', data)
				}, 1000)
			}
		} catch (error) {
			console.log(error)
		}
	}
}
/**
 * 断开连接（正常断开、异常断开都会触发）
 */
const onClose = (): void => {
	// console.log(`${this.pageName}页面,Websocket与服务器断开连接!`)
	try {
		/* 可选，父类不一定要构造此方法 */
		EventBus.$emit('onWSClose')
	} catch (e) {}
}
/**
 * 连接建立失败
 */
const onError = (): void => {
	// openNotification('error', '错误', `${props.pageName}页面,Websocket与服务器连接失败!`)
	window.$message.error(`错误, ${props.pageName}, Websocket与服务器连接失败!`)
}
/**
 * 数据发送
 */
const sendMessage = async (message: any): Promise<void> => {
	const readyState = wsObj?.readyState

	if (readyState === WebSocket.OPEN) {
		wsObj.send(message)
		// console.log(`${pageName}页面,WebSocket已发送消息${JSON.stringify(message)}!`)
	} else if (readyState === WebSocket.CONNECTING) {
		// console.log(`${pageName}页面,WebSocket正在创建连接，消息发送等待中...`)
		await threadUtil.sleep(400)
		await sendMessage(message)
	}
}

const keepAlive = async (): Promise<void> => {
	while (true) {
		if (isDestroy.value) {
			break
		}
		if (wsObj && wsObj.readyState === WebSocket.OPEN) {
			await sendMessage(JSON.stringify({ type: 'heart' }))
		} else if (wsObj && wsObj.readyState === WebSocket.CONNECTING) {
			// WebSocket正在进行连接，等待
		} else {
			// console.log(`${pageName}页面,检测到WebSocket断开，即将进行重连!`)
			if (location.hash.indexOf('/login') === -1) {
				init()
			}
		}
		await threadUtil.sleep(1000)
	}
}
/**
 * 安全销毁WebSocket
 */
const safeClose = (): void => {
	/* 对象为空直接return */
	if (!wsObj) {
		return
	}

	/* 当前状态为已连接或连接中才进行close */
	const readyState = wsObj.readyState
	if (readyState === WebSocket.OPEN || readyState === WebSocket.CONNECTING) {
		wsObj.close()
	}

	/* 置空对象 */
	wsObj = null
}

/**
 * 维持WebSocket存活
 */
keepAlive()
// 关闭
onUnmounted(() => {
	isDestroy.value = true
	safeClose()
})
</script>
