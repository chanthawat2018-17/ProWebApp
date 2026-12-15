<!-- src/pages/transaction.vue -->
<template>
  <v-container class="py-6">
    <div class="d-flex align-center justify-space-between mb-4">
      <h1 class="text-h4">ประวัติการสั่งซื้อ</h1>
      <v-btn
        v-if="authStore.isAdmin"
        color="error"
        variant="outlined"
        :disabled="transactionStore.count === 0"
        @click="clearTransactions"
      >
        ล้างประวัติ
      </v-btn>
    </div>

    <v-alert
      v-if="transactionStore.error"
      type="error"
      variant="tonal"
      class="mb-4"
    >
      {{ transactionStore.error }}
    </v-alert>

    <div
      v-if="transactionStore.loading"
      class="text-center py-8"
    >
      <v-progress-circular indeterminate color="primary" />
    </div>

    <v-alert
      v-else-if="transactionStore.count === 0"
      type="info"
      variant="outlined"
      class="mb-4"
    >
      ยังไม่มีรายการสั่งซื้อ
    </v-alert>

    <v-data-table
      v-else
      :headers="headers"
      :items="tableItems"
      item-key="id"
      class="elevation-1 rounded-xl"
    >
      <template #item.dateStr="{ item }">
        <v-chip color="primary" size="small" class="text-white">
          {{ item.dateStr }}
        </v-chip>
      </template>

      <template #item.total="{ item }">
        <span class="font-weight-bold">
          {{ currency(item.total) }}
        </span>
      </template>

      <template #item.action="{ item }">
        <v-btn icon color="primary" @click="viewDetail(item)">
          <v-icon>mdi-eye</v-icon>
        </v-btn>
      </template>
    </v-data-table>

    <v-dialog v-model="dialog" max-width="720" scrollable>
      <v-card>
        <v-card-title class="d-flex align-center">
          <span class="text-h6">รายละเอียดคำสั่งซื้อ</span>
          <v-spacer />
          <v-btn icon @click="dialog = false"><v-icon>mdi-close</v-icon></v-btn>
        </v-card-title>

        <v-divider />

        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <div><strong>เลขที่:</strong> {{ selected?.id }}</div>
              <div><strong>วันที่:</strong> {{ selected?.dateStr }}</div>
              <div><strong>จำนวนสินค้า:</strong> {{ selected?.count }} ชิ้น</div>
              <div v-if="authStore.isAdmin && selected?.userEmail"><strong>ลูกค้า:</strong> {{ selected.userEmail }}</div>
            </v-col>

            <v-col cols="12" md="6" class="text-md-right">
              <div class="mb-2"><strong>สถานะ:</strong>
                <v-chip
                  size="small"
                  :color="selected?.status === 'completed' ? 'green' : 'orange'"
                  variant="tonal"
                >
                  {{ selected?.status === 'completed' ? 'สำเร็จ' : 'รอดำเนินการ' }}
                </v-chip>
              </div>
              <div><strong>ยอดรวมสุทธิ:</strong> {{ currency(selected?.total) }}</div>
            </v-col>
          </v-row>

          <v-table class="mt-4">
            <thead>
              <tr>
                <th>สินค้า</th>
                <th class="text-center" style="width:120px">จำนวน</th>
                <th class="text-right" style="width:160px">ราคารวม</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(p, i) in selectedItems" :key="i">
                <td>
                  <div class="font-weight-medium">{{ p.name }}</div>
                </td>
                <td class="text-center">{{ p.qty }}</td>
                <td class="text-right">{{ currency(p.price * p.qty) }}</td>
              </tr>
            </tbody>
          </v-table>

          <v-divider class="my-4" />

          <div class="d-flex justify-space-between font-weight-bold">
            <span>ยอดสุทธิ</span>
            <span class="text-error">{{ currency(selected?.total) }}</span>
          </div>
        </v-card-text>

        <v-card-actions>
          <v-spacer />
          <v-btn color="primary" @click="dialog = false">ปิด</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useTransactionStore } from '@/store/transaction'
import { useAuthStore } from '@/store/auth'
import { currency } from '@/apis/catalog'

const transactionStore = useTransactionStore()
const authStore = useAuthStore()

onMounted(() => transactionStore.initRealtime())
onUnmounted(() => transactionStore.stopRealtime())

const clearTransactions = async () => {
  if (!confirm('ต้องการล้างประวัติการสั่งซื้อทั้งหมดหรือไม่?'))
    return
  try {
    await transactionStore.clearAll()
  }
  catch (err) {
    console.error('ลบไม่สำเร็จ:', err)
    alert('เกิดข้อผิดพลาดระหว่างลบข้อมูล')
  }
}

const headers = [
  { title: 'เลขที่', key: 'id', width: 200 },
  { title: 'วันที่', key: 'dateStr', width: 200 },
  { title: 'จำนวนสินค้า', key: 'count', width: 140, align: 'end' },
  { title: 'ยอดรวม', key: 'total', width: 160, align: 'end' },
  { title: '', key: 'action', sortable: false, width: 80, align: 'center' },
]

const toLocalDateTime = t => {
  if (!t)
    return 'กำลังบันทึก...'
  const d = t.toDate ? t.toDate() : new Date(t)

  return d.toLocaleString('th-TH')
}

const tableItems = computed(() =>
  transactionStore.transactions.map(t => ({
    ...t,
    dateStr: toLocalDateTime(t.createdAt),
    count: (t.items ?? []).reduce((n, i) => n + (i.qty || 0), 0),
    total: t.total ?? 0,
  })))

const dialog = ref(false)
const selected = ref(null)
const selectedItems = computed(() => selected.value?.items ?? [])
const viewDetail = row => {
  selected.value = row
  dialog.value = true
}
</script>
