import { userToken } from '@/utils/const'

export function setToken(token: string) {
	return window.localStorage.setItem(userToken, token)
}

export function getToken() {
	return getAuthCache(userToken)
}

export function removeToken() {
	return window.localStorage.removeItem(userToken)
}

export function getAuthCache<T>(key: string) {
	return window.localStorage.getItem(key)
}
