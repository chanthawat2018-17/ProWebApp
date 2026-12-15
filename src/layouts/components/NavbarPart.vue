
<script setup>
import { ref } from 'vue'
import { usePartStore } from '@/store/part'

// ใช้ part store
const part = usePartStore()
// state ของ drawer
const partDrawer = ref(false)

function openPart() {
  partDrawer.value = true
  // คุณสามารถเปิด drawer หรือ modal ที่แสดงรายละเอียดของ part ได้ที่นี่
}
</script>
<template>
  <RouterLink to="/part">
    <IconBtn class="me-2">
      <VIcon icon="mdi-table-account" />
      <VBadge :content="part.items.length" color="error" overlap />
    </IconBtn>
  </RouterLink>
</template>

