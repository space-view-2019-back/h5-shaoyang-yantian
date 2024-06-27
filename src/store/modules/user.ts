import { defineStore } from 'pinia'
import { UserInfo } from '@/api/user/modal/index'
import { getUserInfo } from '@/api/user/index'
import { removeToken, setToken, getToken } from '@/utils/auth/index'
import router from '@/router/index'

interface User {
	token: string | null
}

export const userStore = defineStore('User', {
	state: (): User => {
		return {
			token: getToken(),
		}
	},
	actions: {
		setUser(token: string) {
			this.token = token
			setToken(token)
		},
		async getUserInfo() {
			// const userInfo = await getUserInfo()
			// this.userInfo = userInfo.data.info
		},
		logOut() {
			this.token = ''
			removeToken()
			router.push('/login')
		},
	},
})
