<script setup>
import { useTheme } from 'vuetify'
import { useAuthStore } from '@/store/auth'
import authV1MaskDark from '@images/pages/auth-v1-mask-dark.png'
import authV1MaskLight from '@images/pages/auth-v1-mask-light.png'
import authV1Tree2 from '@images/pages/b2.png'
import authV1Tree from '@images/pages/b1.png'

const vuetifyTheme = useTheme()
const authThemeMask = computed(() => vuetifyTheme.global.name.value === 'light' ? authV1MaskLight : authV1MaskDark)

const authStore = useAuthStore()
const router = useRouter()

const form = ref({ name: '', email: '', password: '', confirmPassword: '' })
const isPasswordVisible = ref(false)
const isConfirmVisible = ref(false)
const errorMsg = ref('')

const register = async () => {
  errorMsg.value = ''
  const { name, email, password, confirmPassword } = form.value

  if (!name.trim() || !email.trim() || !password)
    return (errorMsg.value = 'กรุณากรอกข้อมูลให้ครบ')
  if (password.length < 6)
    return (errorMsg.value = 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร')
  if (password !== confirmPassword)
    return (errorMsg.value = 'รหัสผ่านไม่ตรงกัน')

  const res = await authStore.signup(name, email, password)
  if (res.success)
    router.replace('/dashboard') // Firebase ล็อกอินให้อัตโนมัติหลังสมัคร
  else
    errorMsg.value = res.message
}

const registerGoogle = async () => {
  errorMsg.value = ''
  const res = await authStore.signinGoogle()
  if (res.success)
    router.replace('/dashboard')
  else
    errorMsg.value = res.message
}
</script>

<template>
  <div class="auth-wrapper d-flex align-center justify-center pa-4">
    <VCard
      class="auth-card pa-4 pt-7"
      max-width="480"
      style="background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);"
    >
      <VCardItem class="justify-center">
        <VCardTitle class="font-weight-semibold text-2xl text-uppercase" style="color: white;">
          สมัครสมาชิก
        </VCardTitle>
      </VCardItem>

      <VCardText>
        <VForm @submit.prevent="register">
          <VRow>
            <VCol
              v-if="errorMsg"
              cols="12"
            >
              <VAlert
                type="error"
                density="compact"
              >
                {{ errorMsg }}
              </VAlert>
            </VCol>

            <!-- name -->
            <VCol cols="12">
              <VTextField
                v-model="form.name"
                placeholder="ชื่อผู้ใช้"
                variant="outlined"
                prepend-inner-icon="mdi-account"
                bg-color="white"
                style="border-radius: 25px;"
              />
            </VCol>

            <!-- email -->
            <VCol cols="12">
              <VTextField
                v-model="form.email"
                placeholder="อีเมล"
                type="email"
                variant="outlined"
                prepend-inner-icon="mdi-at"
                bg-color="white"
                style="border-radius: 25px;"
              />
            </VCol>

            <!-- password -->
            <VCol cols="12">
              <VTextField
                v-model="form.password"
                placeholder="รหัสผ่าน"
                :type="isPasswordVisible ? 'text' : 'password'"
                variant="outlined"
                prepend-inner-icon="mdi-lock-outline"
                :append-inner-icon="isPasswordVisible ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
                @click:append-inner="isPasswordVisible = !isPasswordVisible"
                bg-color="white"
                style="border-radius: 25px;"
              />
            </VCol>

            <!-- confirm password -->
            <VCol cols="12">
              <VTextField
                v-model="form.confirmPassword"
                placeholder="ยืนยันรหัสผ่าน"
                :type="isConfirmVisible ? 'text' : 'password'"
                variant="outlined"
                prepend-inner-icon="mdi-lock-check-outline"
                :append-inner-icon="isConfirmVisible ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
                @click:append-inner="isConfirmVisible = !isConfirmVisible"
                bg-color="white"
                style="border-radius: 25px;"
              />
            </VCol>

            <!-- register button -->
            <VCol cols="12">
              <VBtn
                block
                type="submit"
                color="white"
                style="color: #7c3aed; font-weight: bold; border-radius: 25px; text-transform: none; font-size: 16px;"
                size="large"
                :loading="authStore.loading"
              >
                สมัครสมาชิก
              </VBtn>
            </VCol>

            <!-- divider -->
            <VCol cols="12" class="py-2">
              <div class="text-center" style="color: white;">
                หรือสมัครด้วย
              </div>
            </VCol>

            <!-- Google register -->
            <VCol cols="12">
              <VBtn
                block
                color="white"
                style="text-transform: none; border-radius: 25px; font-size: 16px;"
                size="large"
                @click="registerGoogle"
              >
                <v-icon start>mdi-google</v-icon>
                สมัครด้วย Google
              </VBtn>
            </VCol>

            <!-- login link -->
            <VCol cols="12" class="text-center text-base" style="color: white;">
              <span>มีบัญชีอยู่แล้ว?</span>
              <RouterLink
                class="ms-2"
                to="/login"
                style="color: white; font-weight: bold; text-decoration: underline;"
              >
                เข้าสู่ระบบ
              </RouterLink>
            </VCol>
          </VRow>
        </VForm>
      </VCardText>
    </VCard>

    <VImg
      class="auth-footer-start-tree d-none d-md-block"
      :src="authV1Tree"
      :width="400"
    />
    <VImg
      :src="authV1Tree2"
      class="auth-footer-end-tree d-none d-md-block"
      :width="350"
    />
    <VImg
      class="auth-footer-mask d-none d-md-block"
      :src="authThemeMask"
    />
  </div>
</template>

<style lang="scss">
@use "@core/scss/template/pages/page-auth.scss";

.v-field--variant-outlined {
  .v-field__outline {
    --v-field-border-opacity: 1;
  }
}

.v-checkbox {
  .v-label {
    color: white !important;
  }
}
</style>
