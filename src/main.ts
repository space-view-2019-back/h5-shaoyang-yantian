import { createApp } from 'vue'
import router from './router/index'
import { setupStore } from '@/store'
import App from './App.vue'
import VXETable from 'vxe-table'
import 'vxe-table/lib/style.css'

import '@/utils/toRem'

/* 系统全局样式引入 */
import '@/styles/index.scss'

// import './permission'

// document.oncontextmenu = function (event) {
// 	event.preventDefault()
// }
// The URL on your server where CesiumJS's static files are hosted.

const app = createApp(App).use(router).use(VXETable)
setupStore(app)
app.mount('#app')
