<script setup>
import { useAuthStore } from '@/store/auth'

const authStore = useAuthStore()

const items = computed(() => [
  { title: 'หน้าหลัก', to: '/dashboard', icon: 'mdi-home' },
  { title: 'สินค้า', to: '/part', icon: 'mdi-desktop-tower-monitor' },
  { title: 'จัดสเปกคอม', to: '/build', icon: 'mdi-desktop-tower' },
  authStore.isLoggedIn && { title: 'ประวัติการสั่งซื้อ', to: '/transaction', icon: 'mdi-credit-card-clock-outline' },
  authStore.isAdmin && { title: 'จัดการสินค้า', to: '/admin-part', icon: 'mdi-cog-outline' },
  { title: 'เกี่ยวกับเรา', to: '/aboutus', icon: 'mdi-message-text-outline' },
  { title: 'ติดต่อเรา', to: '/contactus', icon: 'mdi-face-agent' },
].filter(Boolean))
</script>

<template>
  <!-- จอ md ขึ้นไป -->
  <div class="d-none d-md-flex flex-wrap justify-center">
    <VBtn
      v-for="it in items"
      :key="it.to"
      :to="it.to"
      variant="text"
      class="text-high-emphasis me-1"
    >
      <VIcon
        :icon="it.icon"
        start
        size="18"
      />
      {{ it.title }}
    </VBtn>
  </div>

  <!-- จอเล็ก -->
  <div class="d-flex d-md-none">
    <VMenu location="bottom">
      <template #activator="{ props }">
        <VBtn
          v-bind="props"
          icon
          variant="text"
          aria-label="เมนู"
        >
          <VIcon icon="ri-menu-line" />
        </VBtn>
      </template>
      <VList>
        <VListItem
          v-for="it in items"
          :key="it.to"
          :to="it.to"
          :prepend-icon="it.icon"
          :title="it.title"
        />
      </VList>
    </VMenu>
  </div>
</template>
