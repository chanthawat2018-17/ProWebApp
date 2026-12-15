//store/cart.vue
<template>
  <v-container>
    <h1 class="text-h4 mb-4">ตะกร้าสินค้า</h1>
    <v-simple-table>
      <thead>
        <tr>
          <th>สินค้า</th>
          <th>จำนวน</th>
          <th>ราคา</th>
          <th>ลบ</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in cart.items" :key="item.id">
          <td>{{ item.name }}</td>
          <td>
            <v-btn size="small" variant="outlined" @click="cart.decreaseQty(item.id)">-</v-btn>
            <span class="mx-2">{{ item.qty }}</span>
            <v-btn size="small" variant="outlined" @click="cart.increaseQty(item.id)">+</v-btn>
          </td>
          <td>{{ (item.price * item.qty).toLocaleString() }} บาท</td>
          <td>
            <v-btn icon color="red" @click="cart.removeFromCart(item.id)">
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </td>
        </tr>
      </tbody>
    </v-simple-table>

    <div class="text-right mt-4">
      <h2>รวม: {{ cart.totalPrice.toLocaleString() }} บาท</h2>
      <v-btn color="success" class="mt-2">สั่งซื้อ</v-btn>
    </div>
  </v-container>
</template>

<script setup>
import { useCartStore } from '@/store/cart'
const cart = useCartStore()
</script>
