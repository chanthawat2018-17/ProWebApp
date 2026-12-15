<template>
  <VContainer class="py-6">
    <div class="d-flex justify-space-between align-center mb-4">
      <h2>จัดการสินค้า (Parts)</h2>
      <VBtn
        color="primary"
        prepend-icon="mdi-plus"
        @click="openDialog()"
      >
        เพิ่มสินค้า
      </VBtn>
    </div>

    <VAlert
      v-if="partStore.error"
      type="error"
      variant="tonal"
      class="mb-4"
    >
      {{ partStore.error }}
    </VAlert>

    <VTextField
      v-model="search"
      prepend-inner-icon="mdi-magnify"
      label="ค้นหา"
      density="compact"
      hide-details
      class="mb-4"
      style="max-width: 320px;"
    />

    <VDataTable
      :headers="headers"
      :items="partStore.parts"
      :search="search"
      :loading="partStore.loading"
      class="elevation-1"
    >
      <template #item.categoryId="{ item }">
        {{ partStore.categoryName(item.categoryId) || '-' }}
      </template>
      <template #item.price="{ item }">
        {{ currency(item.price) }}
      </template>
      <template #item.actions="{ item }">
        <VBtn
          icon="mdi-pencil"
          variant="text"
          color="info"
          @click="openDialog(item)"
        />
        <VBtn
          icon="mdi-delete"
          variant="text"
          color="error"
          @click="confirmDelete(item)"
        />
      </template>
    </VDataTable>

    <!-- เพิ่ม / แก้ไข -->
    <VDialog
      v-model="dialog"
      max-width="600"
    >
      <VCard :title="edited.id ? 'แก้ไขสินค้า' : 'เพิ่มสินค้า'">
        <VForm
          ref="formRef"
          @submit.prevent="savePart"
        >
          <VCardText class="d-flex flex-column ga-3">
            <VTextField
              v-model="edited.name"
              label="ชื่อสินค้า *"
              :rules="[v => !!v?.trim() || 'กรุณากรอกชื่อสินค้า']"
            />
            <VTextField
              v-model.number="edited.price"
              label="ราคา *"
              type="number"
              min="0"
              :rules="[v => (v !== '' && v != null && Number(v) >= 0) || 'ราคาต้องเป็นตัวเลข ≥ 0']"
            />
            <VSelect
              v-model="edited.category_id"
              label="หมวดหมู่ *"
              :items="partStore.categories"
              item-title="name"
              item-value="id"
              :rules="[v => v != null || 'กรุณาเลือกหมวดหมู่']"
            />
            <VTextField
              v-model="edited.sockettype"
              label="Socket Type"
            />
            <VTextField
              v-model="edited.memorytype"
              label="Memory Type"
            />
            <VTextField
              v-model="edited.image"
              label="Image URL"
            />
          </VCardText>

          <VCardActions>
            <VSpacer />
            <VBtn
              variant="text"
              @click="dialog = false"
            >
              ยกเลิก
            </VBtn>
            <VBtn
              color="primary"
              type="submit"
              :loading="saving"
            >
              บันทึก
            </VBtn>
          </VCardActions>
        </VForm>
      </VCard>
    </VDialog>

    <!-- ยืนยันลบ -->
    <VDialog
      v-model="deleteDialog"
      max-width="400"
    >
      <VCard :title="`ลบ “${toDelete?.name}” ?`">
        <VCardActions>
          <VSpacer />
          <VBtn
            variant="text"
            @click="deleteDialog = false"
          >
            ยกเลิก
          </VBtn>
          <VBtn
            color="error"
            :loading="saving"
            @click="deletePart"
          >
            ลบ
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
import { onMounted, reactive, ref } from 'vue'
import { usePartStore } from '@/store/part'
import { api, currency } from '@/apis/catalog'

const partStore = usePartStore()

const search = ref('')
const dialog = ref(false)
const deleteDialog = ref(false)
const saving = ref(false)
const formRef = ref()
const edited = ref({})
const toDelete = ref(null)
const snack = reactive({ show: false, text: '', color: 'success' })

const headers = [
  { title: 'ID', key: 'id', width: 80 },
  { title: 'ชื่อสินค้า', key: 'name' },
  { title: 'ราคา', key: 'price', align: 'end' },
  { title: 'Socket', key: 'socketType' },
  { title: 'Memory', key: 'memoryType' },
  { title: 'หมวดหมู่', key: 'categoryId' },
  { title: '', key: 'actions', sortable: false, align: 'center', width: 120 },
]

onMounted(() => partStore.init(true))

const notify = (text, color = 'success') => Object.assign(snack, { show: true, text, color })

// แปลงจากรูปแบบในแอป → ชื่อคอลัมน์ใน MySQL
const openDialog = (item = null) => {
  edited.value = item
    ? {
        id: item.id,
        name: item.name,
        price: item.price,
        category_id: item.categoryId,
        sockettype: item.socketType ?? '',
        memorytype: item.memoryType ?? '',
        image: item.image ?? '',
      }
    : { name: '', price: null, category_id: null, sockettype: '', memorytype: '', image: '' }
  dialog.value = true
}

const savePart = async () => {
  const { valid } = await formRef.value.validate()
  if (!valid)
    return

  const { id, ...payload } = edited.value

  saving.value = true
  try {
    if (id)
      await api.put(`/parts/${id}`, payload)
    else
      await api.post('/parts', payload)
    dialog.value = false
    notify('บันทึกเรียบร้อย')
    await partStore.init(true)
  }
  catch (err) {
    notify(err.response?.data?.message || 'บันทึกไม่สำเร็จ', 'error')
  }
  finally {
    saving.value = false
  }
}

const confirmDelete = item => {
  toDelete.value = item
  deleteDialog.value = true
}

const deletePart = async () => {
  saving.value = true
  try {
    await api.delete(`/parts/${toDelete.value.id}`)
    deleteDialog.value = false
    notify('ลบเรียบร้อย')
    await partStore.init(true)
  }
  catch (err) {
    notify(err.response?.data?.message || 'ลบไม่สำเร็จ', 'error')
  }
  finally {
    saving.value = false
  }
}
</script>
