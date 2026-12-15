<script setup>
import { useCartStore } from '@/store/cart'

const cart = useCartStore()
</script>

<template>
  <IconBtn
    to="/cart"
    aria-label="ตะกร้าสินค้า"
  >
    <VBadge
      :model-value="cart.itemCount > 0"
      :content="cart.itemCount"
      color="error"
    >
      <VIcon icon="ri-shopping-cart-line" />
    </VBadge>
  </IconBtn>
</template>
