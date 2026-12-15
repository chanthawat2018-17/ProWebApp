<template>
  <v-container fluid class="py-6">
    <v-row>
      <!-- Sidebar -->
      <v-col cols="12" md="3">
        <v-card class="pa-3 sticky-sidebar" elevation="2">
          <div class="d-flex align-center justify-space-between mb-3">
            <h3 class="mb-0">สเปกของคุณ</h3>
            <v-chip size="small" variant="tonal">
              เลือกแล้ว {{ buildStore.selectedPartsCount }}/{{ partStore.categories.length }}
            </v-chip>
          </div>

          <v-list nav density="compact">
            <v-list-item
              v-for="cat in partStore.categories"
              :key="cat.id"
              :active="currentCategory === cat.id"
              @click="currentCategory = cat.id"
            >
              

              <v-list-item-title>
                <template v-if="buildStore.selectedByCategory(cat.id)">
                  <div class="d-flex align-center">
                    <v-img
                      :src="buildStore.selectedByCategory(cat.id).image || NO_IMAGE"
                      width="40"
                      height="40"
                      class="mr-2 rounded"
                      cover
                    />
                    <span class="text-truncate">{{ buildStore.selectedByCategory(cat.id).name }}</span>
                  </div>
                </template>

                <template v-else>
                  <span class="text-grey text-caption">{{ cat.name }}</span>
                </template>
              </v-list-item-title>

              <template #append>
                <div v-if="buildStore.selectedByCategory(cat.id)" class="text-right">
                  <div class="font-weight-bold">
                    {{ currency(buildStore.selectedByCategory(cat.id).price) }}
                  </div>
                  <VBtn
                    icon="mdi-close"
                    size="x-small"
                    variant="text"
                    aria-label="เอาออก"
                    @click.stop="buildStore.removePart(cat.id)"
                  />
                </div>

                <v-btn
                  v-else
                  size="small"
                  variant="outlined"
                  @click.stop="currentCategory = cat.id"
                >
                  เลือก
                </v-btn>
              </template>
            </v-list-item>
          </v-list>

          <v-divider class="my-4" />

          <div class="d-flex justify-space-between">
            <span class="font-weight-bold">ยอดรวมทั้งหมด</span>
            <span class="text-red font-weight-bold">
              {{ currency(buildStore.totalPrice) }}
            </span>
          </div>

          <v-btn
            color="success"
            class="mt-2"
            block
            :disabled="buildStore.selectedPartsCount === 0"
            @click="addBuildToCart"
          >
            เพิ่มสเปกทั้งหมดลงตะกร้า
          </v-btn>

          <v-btn
            color="red"
            block
            class="mt-2"
            variant="outlined"
            @click="buildStore.clearBuild()"
            :disabled="buildStore.selectedPartsCount === 0"
          >
            ล้างสเปก
          </v-btn>
        </v-card>
      </v-col>

      <!-- Main Content -->
      <v-col cols="12" md="9">
        <div class="d-flex align-center justify-space-between mb-2">
          <h4 class="mb-0">{{ currentCategoryName }}</h4>
          <div class="d-flex ga-2">
            <v-btn variant="text" density="comfortable" :disabled="!hasPrev" @click="goPrev()">
              <v-icon start>mdi-chevron-left</v-icon>ก่อนหน้า
            </v-btn>
            <v-btn variant="text" density="comfortable" :disabled="!hasNext" @click="goNext()">
              ถัดไป<v-icon end>mdi-chevron-right</v-icon>
            </v-btn>
          </div>
        </div>

        <v-row>
          <v-col
            v-for="part in filteredParts"
            :key="part.id"
            cols="12"
            sm="6"
            md="4"
          >
            <v-card :elevation="buildStore.isSelected(part) ? 6 : 2">
              <v-img :src="part.image || NO_IMAGE" height="160" />
              <v-card-text>
                <div class="font-weight-medium">{{ part.name }}</div>
                <div class="text-grey text-caption mb-1">
                  หมวด: {{ currentCategoryName }}
                </div>
                <div class="text-caption mb-1">
                  <span v-if="part.socketType">Socket: {{ part.socketType }} </span>
                  <span v-if="part.memoryType">Memory: {{ part.memoryType }}</span>
                </div>
                <div class="text-red font-weight-bold">
                  {{ currency(part.price) }}
                </div>
              </v-card-text>
              <v-card-actions>
                <v-btn
                  :color="buildStore.isSelected(part) ? 'success' : 'primary'"
                  variant="elevated"
                  block
                  @click="buildStore.togglePart(part)"
                >
                  <v-icon start>
                    {{ buildStore.isSelected(part) ? 'mdi-check' : 'mdi-plus' }}
                  </v-icon>
                  {{ buildStore.isSelected(part) ? 'เลือกแล้ว (กดเพื่อเอาออก)' : 'เลือก' }}
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>

          <v-col cols="12" v-if="partStore.loading" class="text-center">
            <v-progress-circular indeterminate color="primary" />
          </v-col>

          <v-col cols="12" v-else-if="partStore.error">
            <v-alert type="error" variant="tonal">{{ partStore.error }}</v-alert>
          </v-col>

          <v-col cols="12" v-else-if="filteredParts.length === 0">
            <v-alert type="info" variant="tonal">
              ยังไม่มีสินค้าในหมวดนี้ที่เข้ากันได้กับสเปกปัจจุบัน หรือยังไม่มีสินค้าในหมวดนี้เลย
            </v-alert>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBuildStore } from '@/store/build'
import { usePartStore } from '@/store/part'
import { useCartStore } from '@/store/cart'
import { NO_IMAGE, currency } from '@/apis/catalog'

const router = useRouter()
const buildStore = useBuildStore()
const partStore = usePartStore()
const cart = useCartStore()

const currentCategory = ref(null)

onMounted(async () => {
  await partStore.init()
  if (currentCategory.value == null && partStore.categories.length)
    currentCategory.value = partStore.categories[0].id
})

const currentCategoryName = computed(() => partStore.categoryName(currentCategory.value) || 'เลือกหมวด')

// สินค้าในหมวดที่เข้ากันได้กับสเปกปัจจุบัน (logic อยู่ใน build store)
const filteredParts = computed(() =>
  currentCategory.value == null ? [] : buildStore.compatibleParts(currentCategory.value))

// ปุ่มก่อนหน้า/ถัดไป
const catIds = computed(() => partStore.categories.map(c => c.id))
const idx = computed(() => catIds.value.indexOf(currentCategory.value))
const hasPrev = computed(() => idx.value > 0)
const hasNext = computed(() => idx.value >= 0 && idx.value < catIds.value.length - 1)
const goPrev = () => { if (hasPrev.value) currentCategory.value = catIds.value[idx.value - 1] }
const goNext = () => { if (hasNext.value) currentCategory.value = catIds.value[idx.value + 1] }

// ส่งสเปกเข้าตะกร้า แล้วไปชำระที่หน้าตะกร้า (ใช้ flow สั่งซื้อเดียวกัน)
const addBuildToCart = () => {
  buildStore.selectedParts.forEach(p => cart.addToCart(p))
  buildStore.clearBuild()
  router.push('/cart')
}
</script>

<style scoped>
.sticky-sidebar {
  position: sticky;
  top: 80px;
}
</style>
