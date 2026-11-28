<template>
  <q-page class="q-pa-md">
    <div class="row items-center justify-between q-mb-md">
      <div class="text-h5 text-weight-bold">จัดการรายการรายรับ-รายจ่าย</div>
      <q-btn color="primary" icon="add" label="เพิ่มรายการใหม่" @click="openDialog()" />
    </div>

    <q-table
      :rows="txStore.items"
      :columns="columns"
      row-key="id"
      :loading="txStore.loading"
      :filter="filter"
      flat
      bordered
    >
      <template v-slot:top-right>
        <q-input dense debounce="300" v-model="filter" placeholder="ค้นหารายการ...">
          <template v-slot:append><q-icon name="search" /></template>
        </q-input>
      </template>

      <template v-slot:body-cell-type="props">
        <q-td :props="props">
          <q-badge :color="props.row.type === 'income' ? 'positive' : 'negative'">
            {{ props.row.type === 'income' ? 'รายรับ' : 'รายจ่าย' }}
          </q-badge>
        </q-td>
      </template>

      <template v-slot:body-cell-amount="props">
        <q-td :props="props" class="text-weight-bold">
          ฿ {{ Number(props.row.amount).toLocaleString() }}
        </q-td>
      </template>

      <template v-slot:body-cell-actions="props">
        <q-td :props="props" class="q-gutter-x-xs">
          <q-btn flat round dense color="warning" icon="edit" @click="openDialog(props.row)" />
          <q-btn flat round dense color="negative" icon="delete" @click="confirmDelete(props.row)" />
        </q-td>
      </template>
    </q-table>

    <q-dialog v-model="dialogOpen" persistent>
      <q-card style="min-width: 360px">
        <q-card-section>
          <div class="text-h6">{{ isEdit ? 'แก้ไขรายการ' : 'เพิ่มรายการใหม่' }}</div>
        </q-card-section>

        <q-card-section class="q-gutter-y-sm">
          <q-input v-model="form.title" label="ชื่อรายการ" outlined dense />
          <q-input v-model.number="form.amount" type="number" label="จำนวนเงิน (บาท)" outlined dense />
          <q-select
            v-model="form.type"
            :options="[{ label: 'รายรับ', value: 'income' }, { label: 'รายจ่าย', value: 'expense' }]"
            emit-value
            map-options
            label="ประเภท"
            outlined
            dense
          />
          <q-select
            v-model="form.category"
            :options="['อาหาร', 'เดินทาง', 'ช้อปปิ้ง', 'บันเทิง', 'เงินเดือน', 'อื่นๆ']"
            label="หมวดหมู่"
            outlined
            dense
          />
          <q-input v-model="form.date" type="date" label="วันที่" outlined dense />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="ยกเลิก" v-close-popup :disable="saving" />
          <q-btn
            color="primary"
            :label="isEdit ? 'บันทึกการแก้ไข' : 'เพิ่มรายการ'"
            :loading="saving"
            @click="saveItem"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTransactionStore } from '../stores/transaction-store.js'
import { useAuthStore } from '../stores/auth-store.js'
import { useQuasar } from 'quasar'

const txStore = useTransactionStore()
const authStore = useAuthStore()
const $q = useQuasar()

const filter = ref('')
const dialogOpen = ref(false)
const isEdit = ref(false)
const editId = ref(null)
const saving = ref(false)

const form = ref({
  title: '',
  amount: 0,
  type: 'expense',
  category: 'อาหาร',
  date: new Date().toISOString().slice(0, 10),
  owner: authStore.user?.username || 'user'
})

const columns = [
  { name: 'date', label: 'วันที่', field: 'date', align: 'left', sortable: true },
  { name: 'title', label: 'รายการ', field: 'title', align: 'left', sortable: true },
  { name: 'category', label: 'หมวดหมู่', field: 'category', align: 'left' },
  { name: 'type', label: 'ประเภท', field: 'type', align: 'center' },
  { name: 'amount', label: 'จำนวนเงิน', field: 'amount', align: 'right', sortable: true },
  { name: 'owner', label: 'ผู้บันทึก', field: 'owner', align: 'center' },
  { name: 'actions', label: 'จัดการ', field: 'actions', align: 'center' }
]

onMounted(() => txStore.fetchAll())

const openDialog = (row = null) => {
  if (row) {
    isEdit.value = true
    editId.value = row.id
    form.value = { ...row }
  } else {
    isEdit.value = false
    editId.value = null
    form.value = {
      title: '',
      amount: 0,
      type: 'expense',
      category: 'อาหาร',
      date: new Date().toISOString().slice(0, 10),
      owner: authStore.user?.username || 'user'
    }
  }
  dialogOpen.value = true
}

const saveItem = async () => {
  if (!form.value.title || Number(form.value.amount) <= 0) {
    $q.notify({ type: 'warning', message: 'กรุณากรอกชื่อรายการและจำนวนเงินให้ถูกต้อง' })
    return
  }

  saving.value = true
  try {
    const payload = {
      ...form.value,
      amount: Number(form.value.amount)
    }
    if (isEdit.value) {
      await txStore.updateTransaction(editId.value, payload)
      $q.notify({ type: 'positive', message: 'แก้ไขรายการสำเร็จ' })
    } else {
      await txStore.addTransaction(payload)
      $q.notify({ type: 'positive', message: 'เพิ่มรายการสำเร็จ' })
    }
    dialogOpen.value = false
  } catch (error) {
    console.error('Save error:', error)
    $q.notify({
      type: 'negative',
      message: `บันทึกไม่สำเร็จ: ${error.response?.status || error.message}`
    })
  } finally {
    saving.value = false
  }
}

const confirmDelete = (row) => {
  $q.dialog({
    title: 'ยืนยันการลบ',
    message: `ต้องการลบรายการ "${row.title}" ใช่หรือไม่?`,
    cancel: true,
    persistent: true
  }).onOk(async () => {
    try {
      await txStore.deleteTransaction(row.id)
      $q.notify({ type: 'negative', message: 'ลบรายการเรียบร้อยแล้ว' })
    } catch (error) {
      $q.notify({ type: 'negative', message: `ลบไม่สำเร็จ: ${error.message}` })
    }
  })
}
</script>