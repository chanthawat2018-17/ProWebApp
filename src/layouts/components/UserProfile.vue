<script setup>
import { useAuthStore } from '@/store/auth'
import avatar from '@images/avatars/by_ton.png'

const authStore = useAuthStore()
const router = useRouter()

const logout = async () => {
  await authStore.signout()
  router.push('/login')
}
</script>

<template>
  <VBtn
    v-if="!authStore.isLoggedIn"
    to="/login"
    variant="tonal"
    color="primary"
    size="small"
    prepend-icon="ri-login-box-line"
  >
    เข้าสู่ระบบ
  </VBtn>

  <VAvatar
    v-else
    class="cursor-pointer"
    color="primary"
    variant="tonal"
  >
    <VImg :src="authStore.user?.photoURL || avatar" />

    <VMenu
      activator="parent"
      width="240"
      location="bottom end"
      offset="14px"
    >
      <VList>
        <VListItem>
          <VListItemTitle class="font-weight-semibold">
            {{ authStore.displayName }}
          </VListItemTitle>
          <VListItemSubtitle>{{ authStore.isAdmin ? 'Admin' : 'User' }}</VListItemSubtitle>
        </VListItem>

        <VDivider class="my-2" />

        <VListItem
          to="/profile"
          prepend-icon="ri-user-line"
          title="โปรไฟล์"
        />
        <VListItem
          to="/transaction"
          prepend-icon="mdi-credit-card-clock-outline"
          title="ประวัติการสั่งซื้อ"
        />

        <VDivider class="my-2" />

        <VListItem
          prepend-icon="ri-logout-box-r-line"
          title="ออกจากระบบ"
          @click="logout"
        />
      </VList>
    </VMenu>
  </VAvatar>
</template>
