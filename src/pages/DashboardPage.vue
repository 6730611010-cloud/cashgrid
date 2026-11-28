<template>
  <q-page class="q-pa-md">
    <div class="text-h5 text-weight-bold q-mb-md">ภาพรวมการเงิน (Dashboard)</div>

    <div class="row q-col-gutter-md q-mb-lg">
      <div class="col-12 col-md-4">
        <q-card class="bg-primary text-white">
          <q-card-section>
            <div class="text-subtitle2">ยอดเงินคงเหลือสุทธิ</div>
            <div class="text-h4 text-weight-bold q-mt-xs">฿ {{ txStore.balance.toLocaleString() }}</div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-12 col-md-4">
        <q-card class="bg-positive text-white">
          <q-card-section>
            <div class="text-subtitle2">รายรับทั้งหมด</div>
            <div class="text-h4 text-weight-bold q-mt-xs">+ ฿ {{ txStore.totalIncome.toLocaleString() }}</div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-12 col-md-4">
        <q-card class="bg-negative text-white">
          <q-card-section>
            <div class="text-subtitle2">รายจ่ายทั้งหมด</div>
            <div class="text-h4 text-weight-bold q-mt-xs">- ฿ {{ txStore.totalExpense.toLocaleString() }}</div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <q-card>
      <q-card-section class="row items-center justify-between">
        <div class="text-h6">รายการเคลื่อนไหวล่าสุด</div>
        <q-btn color="primary" label="เพิ่ม / จัดการรายการ" icon="edit" :to="{ name: 'transactions' }" />
      </q-card-section>
      <q-separator />
      <q-list separator>
        <q-item v-for="item in txStore.items.slice(0, 5)" :key="item.id">
          <q-item-section avatar>
            <q-icon
              :name="item.type === 'income' ? 'arrow_upward' : 'arrow_downward'"
              :color="item.type === 'income' ? 'positive' : 'negative'"
            />
          </q-item-section>
          <q-item-section>
            <q-item-label class="text-weight-bold">{{ item.title }}</q-item-label>
            <q-item-label caption>{{ item.category }} • {{ item.date }} (โดย {{ item.owner }})</q-item-label>
          </q-item-section>
          <q-item-section side>
            <span :class="item.type === 'income' ? 'text-positive text-weight-bold' : 'text-negative text-weight-bold'">
              {{ item.type === 'income' ? '+' : '-' }} ฿{{ Number(item.amount).toLocaleString() }}
            </span>
          </q-item-section>
        </q-item>
        <q-item v-if="txStore.items.length === 0">
          <q-item-section class="text-grey text-center q-pa-md">ยังไม่มีรายการข้อมูล</q-item-section>
        </q-item>
      </q-list>
    </q-card>
  </q-page>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTransactionStore } from '../stores/transaction-store.js'

const txStore = useTransactionStore()
onMounted(() => {
  txStore.fetchAll()
})
</script>