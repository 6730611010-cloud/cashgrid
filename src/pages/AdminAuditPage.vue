<template>
  <q-page class="q-pa-md">
    <q-banner class="bg-deep-orange-1 text-deep-orange-10 q-mb-md rounded-borders">
      <template v-slot:avatar><q-icon name="admin_panel_settings" color="deep-orange" /></template>
      หน้านี้เข้าถึงได้เฉพาะผู้ใช้งานสิทธิ์ <strong>Admin</strong> เท่านั้น (ป้องกันด้วย Vue Router Role Guard)
    </q-banner>

    <div class="text-h5 text-weight-bold q-mb-md">สรุปข้อมูลผู้ใช้งานทั้งหมดในระบบ</div>

    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-6">
        <q-card bordered flat>
          <q-card-section>
            <div class="text-subtitle1 text-weight-bold">จำนวนรายการทั้งหมดในฐานข้อมูล MockAPI</div>
            <div class="text-h3 text-primary q-mt-sm">{{ txStore.items.length }} รายการ</div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-12 col-md-6">
        <q-card bordered flat>
          <q-card-section>
            <div class="text-subtitle1 text-weight-bold">API Endpoint ที่เชื่อมต่ออยู่</div>
            <div class="text-caption text-grey-8 q-mt-sm">https://6b08494858419b87a4397365.mockapi.io/api/transactions</div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTransactionStore } from '../stores/transaction-store.js'

const txStore = useTransactionStore()
onMounted(() => txStore.fetchAll())
</script>