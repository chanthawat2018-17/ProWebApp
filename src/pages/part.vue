<template>
  <VContainer
    class="content-center"
    fluid
  >
    <VRow>
      <!-- Sidebar หมวดหมู่ -->
      <VCol
        cols="12"
        sm="3"
        md="2"
      >
        <VList
          v-model:selected="selectedList"
          nav
          density="comfortable"
          mandatory
        >
          <VListItem
            :value="ALL"
            prepend-icon="mdi-format-list-bulleted"
            title="ทั้งหมด"
          />
          <VListItem
            v-for="category in partStore.categories"
            :key="category.id"
            :value="category.id"
            prepend-icon="mdi-cog"
            :title="category.name"
          />
        </VList>
      </VCol>

      <!-- Main -->
      <VCol
        cols="12"
        sm="9"
        md="10"
      >
        <h1 class="text-h5 font-weight-bold mb-3">
          {{ categoryTitle }}
        </h1>

        <!-- Search + Filter + Sort -->
        <div class="filter-bar mb-6">
          <VTextField
            v-model="partStore.searchText"
            prepend-inner-icon="mdi-magnify"
            density="comfortable"
            label="ค้นหาสินค้า (ชื่อ/ประเภท)"
            clearable
            hide-details
            style="min-width: 220px; max-width: 280px;"
          />
          <VSelect
            v-model="selectedSocket"
            :items="partStore.distinctSocketTypes"
            label="Socket Type"
            clearable
            hide-details
            density="comfortable"
            style="min-width: 160px;"
          />
          <VSelect
            v-model="selectedMemory"
            :items="partStore.distinctMemoryTypes"
            label="Memory Type"
            clearable
            hide-details
            density="comfortable"
            style="min-width: 160px;"
          />
          <VSelect
            v-model="partStore.sortBy"
            :items="sortItems"
            label="เรียงตาม"
            hide-details
            density="comfortable"
            style="min-width: 160px;"
          />
          <VBtnToggle
            v-model="partStore.sortDir"
            density="comfortable"
            variant="outlined"
            mandatory
          >
            <VBtn
              value="asc"
              icon="mdi-arrow-up"
              title="น้อย→มาก / ก-ฮ"
            />
            <VBtn
              value="desc"
              icon="mdi-arrow-down"
              title="มาก→น้อย / ฮ-ก"
            />
          </VBtnToggle>
          <VBtn
            variant="text"
            color="primary"
            @click="clearAllFilters"
          >
            รีเซ็ต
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

        <div
          v-if="partStore.loading"
          class="text-center mt-8"
        >
          <VProgressCircular
            indeterminate
            color="primary"
            size="64"
          />
          <p class="mt-4 text-medium-emphasis">
            กำลังโหลดข้อมูลสินค้า...
          </p>
        </div>

        <VRow v-else>
          <VCol
            v-for="item in filteredParts"
            :key="item.id"
            cols="12"
            sm="6"
            md="4"
            lg="3"
          >
            <VCard
              elevation="3"
              class="d-flex flex-column h-100"
            >
              <RouterLink :to="`/product/${item.id}`">
                <VImg
                  :src="item.image || NO_IMAGE"
                  :alt="item.name"
                  height="180"
                  class="ma-4"
                />
              </RouterLink>
              <VCardText class="flex-grow-1">
                <RouterLink
                  :to="`/product/${item.id}`"
                  class="font-weight-medium text-subtitle-1 mb-2 d-block text-high-emphasis"
                >
                  {{ item.name }}
                </RouterLink>
                <div
                  v-if="item.type"
                  class="text-body-2 text-medium-emphasis mb-1"
                >
                  ประเภท: {{ item.type }}
                </div>
                <div
                  v-if="item.socketType"
                  class="text-body-2 text-info mb-1"
                >
                  Socket: {{ item.socketType }}
                </div>
                <div
                  v-if="item.memoryType"
                  class="text-body-2 text-info mb-1"
                >
                  Memory: {{ item.memoryType }}
                </div>
                <div class="text-error text-h6 font-weight-bold">
                  {{ currency(item.price) }}
                </div>
              </VCardText>
              <VCardActions>
                <VBtn
                  color="primary"
                  variant="elevated"
                  block
                  @click="addToCart(item)"
                >
                  เพิ่มลงตะกร้า
                </VBtn>
              </VCardActions>
            </VCard>
          </VCol>

          <VCol
            v-if="!filteredParts.length && !partStore.error"
            cols="12"
          >
            <VAlert
              type="info"
              variant="tonal"
            >
              ไม่พบสินค้าที่ตรงกับเงื่อนไขที่เลือก
            </VAlert>
          </VCol>
        </VRow>
      </VCol>
    </VRow>

    <VSnackbar
      v-model="snackbar"
      timeout="1500"
      color="success"
    >
      เพิ่ม {{ lastAdded }} ลงตะกร้าแล้ว
    </VSnackbar>
  </VContainer>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { usePartStore } from '@/store/part'
import { useCartStore } from '@/store/cart'
import { NO_IMAGE, currency } from '@/apis/catalog'

const partStore = usePartStore()
const cart = useCartStore()

const ALL = 'all'
const selectedSocket = ref(null)
const selectedMemory = ref(null)
const snackbar = ref(false)
const lastAdded = ref('')

const sortItems = [
  { title: 'ความเกี่ยวข้อง', value: 'relevance' },
  { title: 'ราคา', value: 'price' },
  { title: 'ชื่อสินค้า', value: 'name' },
]

onMounted(() => partStore.init())

const selectedList = computed({
  get: () => [partStore.selectedCategory ?? ALL],
  set: val => {
    const v = val?.[0] ?? ALL
    partStore.selectedCategory = v === ALL ? null : v
    selectedSocket.value = null
    selectedMemory.value = null
  },
})

const filteredParts = computed(() => partStore.visibleParts.filter(p =>
  (!selectedSocket.value || p.socketType === selectedSocket.value)
  && (!selectedMemory.value || p.memoryType === selectedMemory.value)))

const categoryTitle = computed(() => partStore.categoryName(partStore.selectedCategory) || 'สินค้าทั้งหมด')

const addToCart = item => {
  cart.addToCart(item)
  lastAdded.value = item.name
  snackbar.value = true
}

const clearAllFilters = () => {
  partStore.clearFilters()
  selectedSocket.value = null
  selectedMemory.value = null
}
</script>

<style scoped>
.content-center {
  max-width: 1400px;
  margin-inline: auto;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
</style>
