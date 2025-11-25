import type { UserModule } from './types'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { createHead } from '@unhead/vue/client'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import pinia from './stores'
import './styles/main.css'

const app = createApp(App)
app.use(createHead()).use(pinia).use(router).use(VueQueryPlugin)
// install all modules under `modules/`
Object.values(import.meta.glob<{ install: UserModule }>('./modules/*.ts', { eager: true })).forEach((module) => {
  module.install?.({ app, router })
})
app.mount('#app')
