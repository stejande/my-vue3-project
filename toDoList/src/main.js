import { createApp } from 'vue'
import App from 'App.vue'
import './index.css'
import './style.css'

import Glo from './components/Glo.vue'
const app=createApp(App)
app.component('Glo',Glo)
app.mount('#app')

createApp(App).mount('#app')
