<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" @click="leftDrawerOpen = !leftDrawerOpen" />
        <q-toolbar-title class="text-weight-bold">
          <q-icon name="account_balance_wallet" class="q-mr-sm" />
          CASHGRID
        </q-toolbar-title>
        <q-chip color="white" text-color="primary" icon="person" class="q-mr-sm">
          {{ authStore.user?.username }} ({{ authStore.role }})
        </q-chip>
        <q-btn flat round icon="logout" @click="confirmLogout">
          <q-tooltip>ออกจากระบบ</q-tooltip>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="bg-grey-1">
      <q-list padding>
        <q-item-label header class="text-grey-7 text-weight-bold">เมนูหลัก</q-item-label>

        <q-item clickable v-ripple :to="{ name: 'dashboard' }" exact>
          <q-item-section avatar><q-icon name="dashboard" /></q-item-section>
          <q-item-section>ภาพรวมการเงิน (Dashboard)</q-item-section>
        </q-item>

        <q-item clickable v-ripple :to="{ name: 'transactions' }">
          <q-item-section avatar><q-icon name="receipt_long" /></q-item-section>
          <q-item-section>จัดการรายรับ-รายจ่าย</q-item-section>
        </q-item>

        <q-separator class="q-my-sm" />
        <q-item-label header class="text-grey-7 text-weight-bold">ส่วนผู้ดูแลระบบ</q-item-label>

        <q-item clickable v-ripple :to="{ name: 'admin' }">
          <q-item-section avatar><q-icon name="admin_panel_settings" color="deep-orange" /></q-item-section>
          <q-item-section>ตรวจสอบระบบ (Admin Only)</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container class="bg-grey-2">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth-store.js'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

const leftDrawerOpen = ref(false)
const authStore = useAuthStore()
const router = useRouter()
const $q = useQuasar()

const confirmLogout = () => {
  $q.dialog({
    title: 'ยืนยันการออกจากระบบ',
    message: 'คุณต้องการออกจากระบบใช่หรือไม่?',
    cancel: true,
    persistent: true
  }).onOk(() => {
    authStore.logout()
    $q.notify({ type: 'info', message: 'ออกจากระบบเรียบร้อยแล้ว' })
    router.push({ name: 'login' })
  })
}
</script>
