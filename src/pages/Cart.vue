<template>
  <VContainer class="py-6">
    <h1 class="text-h4 mb-4">
      ตะกร้าสินค้า
    </h1>

    <VAlert
      v-if="!cart.items.length"
      type="info"
      variant="tonal"
      class="mb-4"
    >
      ยังไม่มีสินค้าในตะกร้า
      <template #append>
        <VBtn
          to="/part"
          variant="text"
        >
          เลือกซื้อสินค้า
        </VBtn>
      </template>
    </VAlert>

    <template v-else>
      <VTable>
        <thead>
          <tr>
            <th style="width: 56px;" />
            <th>สินค้า</th>
            <th
              class="text-center"
              style="width: 220px;"
            >
              จำนวน
            </th>
            <th
              class="text-right"
              style="width: 140px;"
            >
              ราคาต่อชิ้น
            </th>
            <th
              class="text-right"
              style="width: 160px;"
            >
              ราคารวม
            </th>
            <th
              class="text-center"
              style="width: 72px;"
            >
              ลบ
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in cart.items"
            :key="item.id"
          >
            <td>
              <VAvatar
                rounded="lg"
                size="40"
              >
                <VImg :src="item.image || NO_IMAGE" />
              </VAvatar>
            </td>
            <td class="font-weight-medium">
              {{ item.name }}
            </td>
            <td class="text-center">
              <div class="d-inline-flex align-center">
                <VBtn
                  size="small"
                  variant="outlined"
                  icon="mdi-minus"
                  :disabled="item.qty <= 1"
                  @click="cart.decreaseQty(item.id)"
                />
                <VTextField
                  :model-value="item.qty"
                  type="number"
                  min="1"
                  density="compact"
                  hide-details
                  class="mx-2"
                  style="width: 80px;"
                  @change="e => cart.setQty(item.id, e.target.value)"
                />
                <VBtn
                  size="small"
                  variant="outlined"
                  icon="mdi-plus"
                  @click="cart.increaseQty(item.id)"
                />
              </div>
            </td>
            <td class="text-right">
              {{ currency(item.price) }}
            </td>
            <td class="text-right">
              {{ currency(item.price * item.qty) }}
            </td>
            <td class="text-center">
              <VBtn
                icon="mdi-delete"
                variant="text"
                color="error"
                aria-label="ลบสินค้า"
                @click="cart.removeFromCart(item.id)"
              />
            </td>
          </tr>
        </tbody>
      </VTable>

      <VRow class="mt-6">
        <VCol
          cols="12"
          md="6"
          offset-md="6"
        >
          <VCard class="pa-4">
            <div class="d-flex justify-space-between">
              <span class="font-weight-bold">ยอดสุทธิ ({{ cart.itemCount }} ชิ้น)</span>
              <span class="text-error font-weight-bold">{{ currency(cart.totalPrice) }}</span>
            </div>

            <VAlert
              v-if="!authStore.isLoggedIn"
              type="warning"
              variant="tonal"
              density="compact"
              class="mt-4"
            >
              กรุณาเข้าสู่ระบบก่อนสั่งซื้อ
            </VAlert>

            <div class="d-flex justify-end ga-2 mt-4">
              <VBtn
                color="error"
                variant="outlined"
                :disabled="placing"
                @click="cart.clearCart()"
              >
                ล้างตะกร้า
              </VBtn>
              <VBtn
                color="success"
                :loading="placing"
                @click="handleCheckout"
              >
                {{ authStore.isLoggedIn ? 'สั่งซื้อ' : 'เข้าสู่ระบบเพื่อสั่งซื้อ' }}
              </VBtn>
            </div>
          </VCard>
        </VCol>
      </VRow>
    </template>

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
import { useRouter } from 'vue-router'
import { useCartStore } from '@/store/cart'
import { useAuthStore } from '@/store/auth'
import { useTransactionStore } from '@/store/transaction'
import { NO_IMAGE, currency } from '@/apis/catalog'

const router = useRouter()
const cart = useCartStore()
const authStore = useAuthStore()
const transactionStore = useTransactionStore()

const placing = ref(false)
const snack = reactive({ show: false, text: '', color: 'success' })

const handleCheckout = async () => {
  if (!authStore.isLoggedIn)
    return router.push({ path: '/login', query: { redirect: '/cart' } })
  if (!cart.items.length || placing.value)
    return

  placing.value = true
  try {
    await transactionStore.checkout(cart.items, 'cart')
    cart.clearCart()
    router.push('/transaction')
  }
  catch (err) {
    console.error('checkout error:', err)
    Object.assign(snack, { show: true, color: 'error', text: `สั่งซื้อไม่สำเร็จ: ${err.message}` })
  }
  finally {
    placing.value = false
  }
}
</script>
