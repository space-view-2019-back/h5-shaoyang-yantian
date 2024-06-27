import router from '@/router'
import { userStore } from '@/store/modules/user'
import { setRem } from '@/utils/toRem'

const whiteList = ['/login']

router.beforeEach(async (to, from, next) => {
	const user = userStore()

	if (user.token) {
		// 登录成功，直接放行
		next()
	} else {
		// 未登录可以访问白名单页面
		if (whiteList.indexOf(to.path) !== -1) {
			next()
		} else {
			next(`/login`)
		}
	}
	setTimeout(() => {
		console.log(12)
		setRem()
	}, 100)
})
