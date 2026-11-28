import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import { useAuthStore } from '../stores/auth-store.js'
import { Notify } from 'quasar'

export default function () {
  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createWebHistory()
  })

  Router.beforeEach((to, from, next) => {
    const authStore = useAuthStore()
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
      Notify.create({ type: 'warning', message: 'กรุณาเข้าสู่ระบบก่อนใช้งาน' })
      return next({ name: 'login' })
    }
    if (to.meta.roles && !to.meta.roles.includes(authStore.role)) {
      Notify.create({ type: 'negative', message: 'คุณไม่มีสิทธิ์เข้าถึงหน้านี้ (เฉพาะ Admin)' })
      return next({ name: 'dashboard' })
    }
    next()
  })

  return Router
}