import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'
import { getToken } from '@/utils/auth/index'

const routes: Array<RouteRecordRaw> = [
	{
		path: '/',
		name: '主页',
		component: () => import('@/views/airGroundSpace/index.vue'),
	},
	// {
	// 	path: '/login',
	// 	name: '登录',
	// 	component: () => import('@/views/login/index.vue'),
	// },
	{
		path: '/:W+',
		component: () => import('@/views/error-page/404.vue'),
	},
]

const router = createRouter({
	history: createWebHashHistory(),
	routes,
})

export default router
