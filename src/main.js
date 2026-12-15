import { createApp } from 'vue'
import App from '@/App.vue'
import { registerPlugins } from '@core/utils/plugins'
import { useAuthStore } from '@/store/auth'

// Styles
import '@core/scss/template/index.scss'
import '@layouts/styles/index.scss'
import 'primeicons/primeicons.css'

const app = createApp(App)

// Pinia, Router, Vuetify, ... ถูก register อัตโนมัติจาก src/plugins (ห้าม app.use ซ้ำ)
registerPlugins(app)

// เริ่มฟังสถานะ auth ครั้งเดียวตอนเปิดแอป
useAuthStore().initAuthListener()

app.mount('#app')
