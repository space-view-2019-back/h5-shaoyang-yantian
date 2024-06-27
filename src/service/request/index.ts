import axios from 'axios'
import type { AxiosInstance } from 'axios'
import type { RequestInterceptors, DefRequestConfig } from './type'

class DefRequest {
	instance: AxiosInstance
	interceptors?: RequestInterceptors
	constructor(config: DefRequestConfig) {
		this.instance = axios.create(config)
		this.interceptors = config.interceptors
		//单个实例的拦截
		this.instance.interceptors.request.use(
			this.interceptors?.requestInterceptor,
			this.interceptors?.requestInterceptorCatch
		)
		this.instance.interceptors.response.use(
			this.interceptors?.responseInterceptor,
			this.interceptors?.requestInterceptorCatch
		)
		//添加所有实例的拦截器
		this.instance.interceptors.request.use(
			(config) => {
				return config
			},
			(err) => {
				return err
			}
		)
		this.instance.interceptors.response.use(
			(res) => {
				return res
			},
			(err) => {
				if (err.response?.status === 404) {
					console.log('404的错误')
				}
				return err
			}
		)
	}
	//单个请求多拦截
	request(config: DefRequestConfig): Promise<any> {
		return new Promise((resolve, reject) => {
			//判断单个请求是否有拦截
			if (config.interceptors?.requestInterceptor) {
				config = config.interceptors.requestInterceptor(config)
			}
			this.instance
				.request(config)
				.then((res) => {
					if (config.interceptors?.responseInterceptor) {
						res = config.interceptors.responseInterceptor(res)
					}
					resolve(res)
				})
				.catch((err) => {
					reject(err)
					return err
				})
		})
	}

	get<T = any>(config: DefRequestConfig): Promise<T> {
		return this.request({ ...config, method: 'get' })
	}

	post<T = any>(config: DefRequestConfig): Promise<T> {
		return this.request({ ...config, method: 'post' })
	}

	delete<T = any>(config: DefRequestConfig): Promise<T> {
		return this.request({ ...config, method: 'delete' })
	}

	patch<T = any>(config: DefRequestConfig): Promise<T> {
		return this.request({ ...config, method: 'patch' })
	}
}

export default DefRequest
