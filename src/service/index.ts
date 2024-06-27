import DefRequest from './request'
import { BASE_URL, TIME_OUT } from './request/config'
import { getToken, removeToken } from '@/utils/auth/index'

let timer: any = ''

const blacklist = ['/assistant/inputtips']
const defHttp = new DefRequest({
	baseURL: BASE_URL,
	timeout: TIME_OUT,
	interceptors: {
		requestInterceptor: (config) => {
			//携带token拦截
			const { url = '' } = config
			const token = getToken()
			const flag = blacklist.filter((item) => url.indexOf(item) === -1).length
			if (token && flag) {
				const configs = config.headers as any
				configs.Authorization = token.replaceAll('"', '')
			}
			return config
		},
		requestInterceptorCatch: (err) => {
			// console.log("请求失败的拦截");
			return err
		},
		responseInterceptor: (res) => {
			if (!res.data?.success && res.data?.code === '20011') {
				clearTimeout(timer)
				timer = setTimeout(() => {
					window.$message.warning(res.data?.msg)
					removeToken()
					setTimeout(() => location.reload(), 1000)
				}, 300)
			}
			// console.log("响应成功的拦截");
			return res
		},
		rrequestInterceptorCatch: (err) => {
			// console.log("响应失败的拦截");
			return err
		},
	},
})

export default defHttp
