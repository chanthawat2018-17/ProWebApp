<template>
  <VContainer class="py-6">
    <VCard class="pa-6">
      <div class="d-flex justify-space-between align-center mb-4">
        <h2>ข้อมูลส่วนตัว</h2>
        <VBtn
          color="primary"
          @click="openEdit"
        >
          แก้ไขข้อมูลส่วนตัว
        </VBtn>
      </div>

      <VRow>
        <VCol
          cols="12"
          md="3"
          class="d-flex justify-center"
        >
          <VAvatar size="100">
            <VImg :src="authStore.user?.photoURL || avatar" />
          </VAvatar>
        </VCol>

        <VCol
          cols="12"
          md="9"
        >
          <VList density="compact">
            <VListItem>
              <strong>ชื่อ - นามสกุล:</strong> {{ authStore.displayName || '-' }}
            </VListItem>
            <VListItem>
              <strong>อีเมล:</strong> {{ authStore.user?.email }}
            </VListItem>
            <VListItem>
              <strong>สิทธิ์:</strong> {{ authStore.isAdmin ? 'ผู้ดูแลระบบ' : 'ลูกค้า' }}
            </VListItem>
          </VList>
        </VCol>
      </VRow>
    </VCard>

    <VDialog
      v-model="editDialog"
      max-width="400"
    >
      <VCard title="แก้ไขข้อมูลส่วนตัว">
        <VCardText>
          <VTextField
            v-model="newName"
            label="ชื่อ - นามสกุล"
            autofocus
          />
        </VCardText>
        <VCardActions>
          <VSpacer />
          <VBtn
            variant="text"
            @click="editDialog = false"
          >
            ยกเลิก
          </VBtn>
          <VBtn
            color="primary"
            :loading="authStore.loading"
            :disabled="!newName.trim()"
            @click="save"
          >
            บันทึก
          </VBtn>
        </VCardActions>
      </VCard>
    </VDialog>

    <VSnackbar
      v-model="snack.show"
      :color="snack.color"
    >
      {{ snack.text }}
    </VSnackbar>
  </VContainer>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useAuthStore } from '@/store/auth'
import avatar from '@images/avatars/by_ton.png'

const authStore = useAuthStore()
const editDialog = ref(false)
const newName = ref('')
const snack = reactive({ show: false, text: '', color: 'success' })

const openEdit = () => {
  newName.value = authStore.user?.displayName ?? authStore.displayName
  editDialog.value = true
}

const save = async () => {
  const res = await authStore.updateName(newName.value)

  Object.assign(snack, res.success
    ? { show: true, color: 'success', text: 'บันทึกข้อมูลเรียบร้อยแล้ว' }
    : { show: true, color: 'error', text: res.message })
  if (res.success)
    editDialog.value = false
}
</script>
