import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '../boot/axios.js'

export const useTransactionStore = defineStore('transactions', () => {
  const items = ref([])
  const loading = ref(false)
  const errorMessage = ref('')

  const totalIncome = computed(() =>
    items.value.filter((t) => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0)
  )
  const totalExpense = computed(() =>
    items.value.filter((t) => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0)
  )
  const balance = computed(() => totalIncome.value - totalExpense.value)

  async function fetchAll() {
    loading.value = true
    errorMessage.value = ''
    try {
      const response = await api.get('/transactions')
      items.value = response.data
    } catch (error) {
      errorMessage.value = error.response ? `Server Error (${error.response.status})` : 'ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้'
    } finally {
      loading.value = false
    }
  }

  async function addTransaction(newTx) {
    const response = await api.post('/transactions', newTx)
    items.value.unshift(response.data)
  }

  async function updateTransaction(id, updatedData) {
    const response = await api.put(`/transactions/${id}`, updatedData)
    const index = items.value.findIndex((item) => item.id === id)
    if (index !== -1) items.value[index] = response.data
  }

  async function deleteTransaction(id) {
    await api.delete(`/transactions/${id}`)
    items.value = items.value.filter((item) => item.id !== id)
  }

  return { items, loading, errorMessage, totalIncome, totalExpense, balance, fetchAll, addTransaction, updateTransaction, deleteTransaction }
})