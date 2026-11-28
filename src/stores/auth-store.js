import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const accessToken = ref(null)
  const loading = ref(false)
  const errorMessage = ref('')

  const isAuthenticated = computed(() => accessToken.value !== null)
  const role = computed(() => user.value?.role ?? null)

  const login = async (username, password) => {
    loading.value = true
    errorMessage.value = ''
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      if (username === 'user' && password === '123456') {
        accessToken.value = 'mock-jwt-token-user-2026'
        user.value = { id: 1, username: 'user', name: 'ผู้ใช้งานทั่วไป', role: 'user' }
      } else if (username === 'admin' && password === '123456') {
        accessToken.value = 'mock-jwt-token-admin-2026'
        user.value = { id: 2, username: 'admin', name: 'ผู้ดูแลระบบ', role: 'admin' }
      } else {
        throw new Error('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง')
      }
    } catch (error) {
      errorMessage.value = error.message || 'Unable to login.'
      throw error
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    accessToken.value = null
    user.value = null
    errorMessage.value = ''
  }

  return { user, accessToken, loading, errorMessage, isAuthenticated, role, login, logout }
}, {
  persist: true
})