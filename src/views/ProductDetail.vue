<template>
  <VContainer class="py-6">
    <div
      v-if="partStore.loading"
      class="text-center py-12"
    >
      <VProgressCircular
        indeterminate
        color="primary"
        size="56"
      />
    </div>

    <VAlert
      v-else-if="!product"
      type="warning"
      variant="tonal"
    >
      ไม่พบสินค้านี้
      <template #append>
        <VBtn
          to="/part"
          variant="text"
        >
          กลับไปหน้าสินค้า
        </VBtn>
      </template>
    </VAlert>

    <template v-else>
      <VRow>
        <VCol
          cols="12"
          md="5"
        >
          <VImg
            :src="product.image || NO_IMAGE"
            height="400"
            class="rounded-lg"
          />
        </VCol>

        <VCol
          cols="12"
          md="7"
        >
          <h1 class="text-h5 font-weight-bold mb-3">
            {{ product.name }}
          </h1>
          <h2 class="text-h4 text-error font-weight-bold mb-4">
            {{ currency(product.price) }}
          </h2>

          <VBtn
            color="primary"
            @click="addToCart"
          >
            เพิ่มลงตะกร้า
          </VBtn>
          <VBtn
            variant="text"
            class="ms-2"
            @click="router.back()"
          >
            ย้อนกลับ
          </VBtn>
        </VCol>
      </VRow>

      <VDivider class="my-8" />

      <h2 class="text-h6 font-weight-bold mb-4">
        คุณสมบัติสินค้า
      </h2>
      <VTable density="comfortable">
        <tbody>
          <tr
            v-for="row in specs"
            :key="row.label"
          >
            <td
              class="font-weight-medium"
              width="40%"
            >
              {{ row.label }}
            </td>
            <td>{{ row.value }}</td>
          </tr>
        </tbody>
      </VTable>
    </template>

    <VSnackbar
      v-model="snackbar"
      timeout="1500"
      color="success"
    >
      เพิ่มลงตะกร้าแล้ว
    </VSnackbar>
  </VContainer>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePartStore } from '@/store/part'
import { useCartStore } from '@/store/cart'
import { NO_IMAGE, currency } from '@/apis/catalog'

const route = useRoute()
const router = useRouter()
const partStore = usePartStore()
const cart = useCartStore()
const snackbar = ref(false)

// โหลดข้อมูลกรณีเปิดลิงก์ตรง/รีเฟรชหน้า
onMounted(() => partStore.init())

const product = computed(() => partStore.partById(route.params.id))

const specs = computed(() => {
  const p = product.value

  return [
    { label: 'หมวดหมู่', value: partStore.categoryName(p.categoryId) },
    { label: 'ประเภท', value: p.type },
    { label: 'Socket', value: p.socketType },
    { label: 'Memory', value: p.memoryType },
  ].filter(r => r.value)
})

const addToCart = () => {
  cart.addToCart(product.value)
  snackbar.value = true
}
</script>
