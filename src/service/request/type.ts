import type { AxiosRequestConfig, AxiosResponse } from 'axios'
//拦截器
export interface RequestInterceptors<T = AxiosResponse> {
	requestInterceptor?: (config: AxiosRequestConfig) => AxiosRequestConfig
	requestInterceptorCatch?: (error: any) => any
	responseInterceptor?: (res: T) => T
	rrequestInterceptorCatch?: (error: any) => any
}

export interface DefRequestConfig<T = AxiosResponse> extends AxiosRequestConfig {
	interceptors?: RequestInterceptors<T>
}
