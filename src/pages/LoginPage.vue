<template>
  <q-page class="flex flex-center bg-grey-2 q-pa-md">
    <q-card class="q-pa-lg shadow-3 bg-white" style="width: 100%; max-width: 440px; border-radius: 12px;">
      <q-card-section class="text-center q-pb-sm">
        <q-icon name="account_balance_wallet" size="56px" color="primary" class="q-mb-xs" />
        <div class="text-h4 text-weight-bolder text-primary" style="letter-spacing: 1px;">
          CASHGRID
        </div>
        <div class="text-body2 text-grey-7 q-mt-xs">
          กรุณากรอกชื่อผู้ใช้และรหัสผ่านเพื่อเข้าใช้งานระบบ
        </div>
      </q-card-section>

      <q-card-section class="q-pt-md q-gutter-y-md">
        <q-input
          v-model="username"
          label="ชื่อผู้ใช้ (Username)"
          outlined
          lazy-rules
          :rules="[val => !!val || 'กรุณากรอกชื่อผู้ใช้']"
          @keyup.enter="onLogin"
        >
          <template v-slot:prepend>
            <q-icon name="person" color="grey-7" />
          </template>
        </q-input>

        <q-input
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          label="รหัสผ่าน (Password)"
          outlined
          lazy-rules
          :rules="[val => !!val || 'กรุณากรอกรหัสผ่าน']"
          @keyup.enter="onLogin"
        >
          <template v-slot:prepend>
            <q-icon name="lock" color="grey-7" />
          </template>
          <template v-slot:append>
            <q-icon
              :name="showPassword ? 'visibility' : 'visibility_off'"
              class="cursor-pointer text-grey-7"
              @click="showPassword = !showPassword"
            />
          </template>
        </q-input>

        <q-banner v-if="authStore.errorMessage" class="bg-red-1 text-negative rounded-borders" dense>
          <template v-slot:avatar>
            <q-icon name="error" color="negative" />
          </template>
          {{ authStore.errorMessage }}
        </q-banner>

        <q-btn
          color="primary"
          label="เข้าสู่ระบบ"
          class="full-width text-weight-bold q-py-sm"
          size="md"
          unelevated
          :loading="authStore.loading"
          :disable="!username || !password"
          @click="onLogin"
        />
      </q-card-section>

      <q-separator class="q-my-sm" />

      <q-card-section class="q-pt-sm text-grey-7 text-body2">
        <div class="q-mb-xs">บัญชีสำหรับทดสอบระบบ:</div>
        <div class="row">
          <div class="col-6">
            <div>ชื่อ <span class="text-weight-medium">user</span></div>
            <div>รหัส <span class="text-weight-medium">123456</span></div>
          </div>
          <div class="col-6">
            <div>ชื่อ <span class="text-weight-medium">admin</span></div>
            <div>รหัส <span class="text-weight-medium">123456</span></div>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth-store.js'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const showPassword = ref(false)

const onLogin = async () => {
  try {
    await authStore.login(username.value, password.value)
    $q.notify({
      type: 'positive',
      icon: 'check_circle',
      message: `ยินดีต้อนรับ, ${authStore.user.username}!`,
      caption: `สิทธิ์การใช้งาน: ${authStore.user.role}`
    })
    router.push({ name: 'dashboard' })
  } catch (error) {
    console.error(error)
  }
}
</script>
