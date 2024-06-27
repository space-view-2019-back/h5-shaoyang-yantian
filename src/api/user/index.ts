import defHttp from '@/service/index'
import { BasicModal } from '@/api/atmosphere/modal/basicModal'
import { LoginQueryModal, UserInfo } from './modal/index'
enum Api {
	login = '/user/login',
	getUserInfo = '/user/getUserInfo',
	logout = '/user/logout'
}


// 登录
export const Login = (data: LoginQueryModal): Promise<BasicModal<string>> => {
	return defHttp.post({
		url: Api.login,
    data
	})
}

// 获取用户详情
export const getUserInfo = (): Promise<BasicModal<UserInfo>> => {
	return defHttp.post({
		url: Api.getUserInfo,
	})
}

// 用户退出
export const logout = (): Promise<BasicModal<string>> => {
	return defHttp.post({
		url: Api.logout,
	})
}
