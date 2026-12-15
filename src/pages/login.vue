<script setup>
import { useTheme } from 'vuetify'
import { useAuthStore } from '@/store/auth'
import authV1MaskDark from '@images/pages/auth-v1-mask-dark.png'
import authV1MaskLight from '@images/pages/auth-v1-mask-light.png'
import authV1Tree2 from '@images/pages/b2.png'
import authV1Tree from '@images/pages/b1.png'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()
const vuetifyTheme = useTheme()

const form = ref({ email: '', password: '', remember: true })
const isPasswordVisible = ref(false)
const errorMsg = ref('')
const infoMsg = ref('')

const authThemeMask = computed(() => vuetifyTheme.global.name.value === 'light' ? authV1MaskLight : authV1MaskDark)

// กลับไปหน้าที่ตั้งใจจะเข้า (เช่น /cart) หลังล็อกอิน — รับเฉพาะ path ภายในเว็บ
const goNext = () => {
  const r = route.query.redirect
  router.replace(typeof r === 'string' && r.startsWith('/') && !r.startsWith('//') ? r : '/dashboard')
}

const handle = async promise => {
  errorMsg.value = ''
  infoMsg.value = ''
  const res = await promise
  if (res.success)
    goNext()
  else
    errorMsg.value = res.message
}

const login = () => {
  if (!form.value.email || !form.value.password) {
    errorMsg.value = 'กรุณากรอกอีเมลและรหัสผ่าน'

    return
  }
  handle(authStore.signin(form.value.email, form.value.password, form.value.remember))
}

const loginGoogle = () => handle(authStore.signinGoogle())

const forgotPassword = async () => {
  errorMsg.value = ''
  if (!form.value.email) {
    errorMsg.value = 'กรอกอีเมลก่อน แล้วกด “ลืมรหัสผ่าน” อีกครั้ง'

    return
  }
  const res = await authStore.resetPassword(form.value.email)
  if (res.success)
    infoMsg.value = 'ส่งลิงก์ตั้งรหัสผ่านใหม่ไปที่อีเมลแล้ว'
  else
    errorMsg.value = res.message
}
</script>

<template>
  <div class="auth-wrapper d-flex align-center justify-center pa-4">
    <VCard
      class="auth-card pa-4 pt-7"
      max-width="448"
      style="background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);"
    >
      <VCardItem class="justify-center">
        <VCardTitle class="font-weight-semibold text-2xl text-uppercase" style="color: white;">
          เข้าสู่ระบบ
        </VCardTitle>
      </VCardItem>

      <VCardText>
        <VForm @submit.prevent="login">
          <VRow>
            <VCol
              v-if="errorMsg || infoMsg"
              cols="12"
            >
              <VAlert
                :type="errorMsg ? 'error' : 'success'"
                density="compact"
              >
                {{ errorMsg || infoMsg }}
              </VAlert>
            </VCol>

            <!-- email -->
            <VCol cols="12">
              <div style="display: flex; align-items: center; background: white; border-radius: 5px; padding: 8px 12px;">
              <v-icon start class="me-2" color="grey">mdi-at</v-icon>
              <input
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="อีเมล"
                style="border: none; outline: none; width: 100%; font-size: 16px; background: transparent;"
              />
              </div>
            </VCol>


            <!-- password -->
            <VCol cols="12">
              <div style="display: flex; align-items: center; background: white; border-radius: 5px; padding: 8px 12px;">
                  <v-icon start class="me-2" color="grey">mdi-lock-outline</v-icon>
                <input
                  v-model="form.password"
                  :type="isPasswordVisible ? 'text' : 'password'"
                  autocomplete="current-password"
                  placeholder="รหัสผ่าน"
                  style="border: none; outline: none; width: 100%; font-size: 16px; background: transparent;"
                />
                <v-icon
                  end
                  color="grey"
                  style="cursor: pointer;"
                  @click="isPasswordVisible = !isPasswordVisible"
                >
                  {{ isPasswordVisible ? 'mdi-eye-off-outline' : 'mdi-eye-outline' }}
                </v-icon>
              </div>

              <!-- remember me checkbox -->
              <div class="d-flex align-center justify-space-between flex-wrap mt-1 mb-4 ">
                <VCheckbox
                  v-model="form.remember"
                  label="จำฉันเข้าระบบ"
                  color="white"
                />

                <a
                  class="ms-2 mb-1"
                  href="#"
                  style="color: white; text-decoration: underline;"
                  @click.prevent="forgotPassword"
                >
                  ลืมรหัสผ่าน ?
                </a>
              </div>

              <!-- login button -->
              <VBtn
                block
                type="submit"
                color="white"
                style="color: #7c3aed; font-weight: bold; border-radius: 25px; text-transform: none; font-size: 16px;"
                size="large"
                :loading="authStore.loading"
              >
                เข้าสู่ระบบ
              </VBtn>
            </VCol>

            <!-- divider -->
            <VCol cols="12" class="py-2">
              <div class="text-center" style="color: white;">
                หรือเข้าสู่ระบบด้วย
              </div>
            </VCol>

            <!-- Google login button -->
            <VCol cols="12">
              <VBtn
                block
                color="white"
                style="text-transform: none; border-radius: 25px; font-size: 16px;"
                size="large"
                @click="loginGoogle"
              >
                <v-icon start>mdi-google</v-icon>
                เข้าสู่ระบบด้วย Google
              </VBtn>
            </VCol>

            <!-- create account -->
            <VCol
              cols="12"
              class="text-center text-base"
              style="color: white;"
            >
              <span>ไม่ใช่สมาชิก?</span>
              <RouterLink
                class="ms-2"
                to="/register"
                style="color: white; font-weight: bold; text-decoration: underline;"
              >
                สมัครสมาชิก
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

    <!-- bg img -->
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

// แก้ไขสี label ของ TextField เมื่อลอยขึ้น
.v-field--variant-outlined {
  .v-label.v-field-label--floating {
    color: #7c3aed !important;
  }
}

</style>


