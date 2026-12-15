<template>
  <div class="dashboard">
    <!-- 🔹 Popup ต้อนรับ -->
    <div v-if="showPopup" class="popup-overlay" @click="closePopup">
      <div class="popup-content" @click.stop>
        <button class="close-btn" @click="closePopup">X</button>
        <div class="popup-inner">
          <img src="/images/4.jpg" alt="Welcome" class="popup-image" />
        </div>
      </div>
    </div>

    <!-- 🔹 สไลด์รูปภาพใหญ่ -->
    <div class="slider-container">
      <div class="slider" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
        <div v-for="(image, index) in images" :key="index" class="slide">
          <img :src="`/images/${image}`" alt="banner" />
        </div>
      </div>
      <div class="dots">
        <span
          v-for="(image, index) in images"
          :key="index"
          class="dot"
          :class="{ active: index === currentIndex }"
          @click="goToSlide(index)"
        ></span>
      </div>
    </div>

    <!-- 🔹 รูปเล็กด้านล่าง -->
    <div class="promo-section">
      <div v-for="(promo, i) in promos" :key="i" class="promo-card">
        <img :src="`/images/${promo}`" :alt="`promo ${i+1}`" />
      </div>
    </div>

    <!-- 🔹 ส่วนสินค้ามาใหม่ -->
    <div class="product-section">
      <h2>สินค้าขายดี!!</h2>

      <div class="slider-box">
        <button class="nav-btn left" aria-label="เลื่อนซ้าย" @click="scrollBy(-300)">‹</button>

        <div class="product-slider" ref="sliderRef">
          <RouterLink
            v-for="item in featured"
            :key="item.id"
            :to="`/product/${item.id}`"
            class="product-card"
          >
            <img :src="item.image || NO_IMAGE" :alt="item.name" class="product-image" />
            <h3 class="product-name">{{ item.name }}</h3>
            <p class="product-price">{{ currency(item.price) }}</p>
          </RouterLink>
        </div>

        <button class="nav-btn right" aria-label="เลื่อนขวา" @click="scrollBy(300)">›</button>
      </div>
    </div>
<v-container class="py-8">
    <div class="mb-6 text-center">
      <h2 class="text-h5 font-weight-bold">บทความ</h2>
    </div>

    <v-row>
      <v-col
        v-for="(article, index) in articles"
        :key="index"
        cols="12" sm="6" md="4"
      >
        <v-card
          class="article-card cursor-pointer d-flex flex-column"
          @click="goToArticle(article.id)"
          style="min-height: 440px;"
        >
          <v-img :src="article.image" height="230px" cover></v-img>
          <v-card-text class="d-flex flex-column flex-grow-1">
            <div>
              <div class="text-caption text-grey-darken-1 mb-1">
                {{ article.date }}
              </div>
              <h3 class="text-subtitle-1 font-weight-bold mb-2 title-fixed">
                {{ article.title }}
              </h3>
              <p class="text-body-2 text-grey-darken-2 summary-fixed">
                {{ article.summary }}
              </p>
            </div>
    
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
</v-container>

<v-container class="mt-10">
  <v-row dense>
    <!-- การ์ด 1 -->
    <v-col cols="6" md="3">
      <v-card class="text-center py-6 h-100">
        <v-icon color="grey-darken-2" size="48">mdi-truck-fast-outline</v-icon>
        <v-card-title class="font-weight-bold text-subtitle-1 mt-2">รับประกันสินค้า</v-card-title>
        <v-card-text class="text-grey text-body-2">
          สุดสายตา
        </v-card-text>
      </v-card>
    </v-col>

    <!-- การ์ด 2 -->
    <v-col cols="6" md="3">
      <v-card class="text-center py-6 h-100">
        <v-icon color="grey-darken-2" size="48">mdi-refresh</v-icon>
        <v-card-title class="font-weight-bold text-subtitle-1 mt-2">เปลี่ยนคืนสินค้า</v-card-title>
        <v-card-text class="text-grey text-body-2">
          เปลี่ยนสินค้าได้ภายใน 7 วัน
        </v-card-text>
      </v-card>
    </v-col>

    <!-- การ์ด 3 -->
    <v-col cols="6" md="3">
      <v-card class="text-center py-6 h-100">
        <v-icon color="grey-darken-2" size="48">mdi-flash-outline</v-icon>
        <v-card-title class="font-weight-bold text-subtitle-1 mt-2">รวดเร็วในการให้บริการ</v-card-title>
        <v-card-text class="text-grey text-body-2">
          ตอบไว ประกอบคอมทันใจ
        </v-card-text>
      </v-card>
    </v-col>

    <!-- การ์ด 4 -->
    <v-col cols="6" md="3">
      <v-card class="text-center py-6 h-100">
        <v-icon color="grey-darken-2" size="48">mdi-shield-check-outline</v-icon>
        <v-card-title class="font-weight-bold text-subtitle-1 mt-2">ชำระเงินปลอดภัย</v-card-title>
        <v-card-text class="text-grey text-body-2">
          ด้วยระบบออนไลน์
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</v-container>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePartStore } from '@/store/part'
import { NO_IMAGE, currency } from '@/apis/catalog'

const router = useRouter()
const partStore = usePartStore()

const images = ['2.jpg', '1.png', '6.jpg']
const promos = ['5.jpg', '7.jpg', '8.jpg']

const currentIndex = ref(0)
const sliderRef = ref(null)
let interval = null

// แสดง popup ต้อนรับครั้งเดียวต่อ session
const showPopup = ref(!sessionStorage.getItem('welcome-shown'))
const closePopup = () => {
  showPopup.value = false
  sessionStorage.setItem('welcome-shown', '1')
}

const featured = computed(() => partStore.parts.slice(0, 12))

const nextSlide = () => { currentIndex.value = (currentIndex.value + 1) % images.length }
const goToSlide = index => { currentIndex.value = index }
const scrollBy = left => sliderRef.value?.scrollBy({ left, behavior: 'smooth' })

onMounted(() => {
  partStore.init()
  interval = setInterval(nextSlide, 4000)
})
onBeforeUnmount(() => clearInterval(interval))

const articles = [
  {
    id: 1,
    title: "วิธีเลือกหน้าจอคอมให้ตรงใจ ทั้งขนาด พาเนล และพอร์ตเชื่อมต่อ",
    summary: "แนะนำวิธีเลือกหน้าจอคอมให้ตรงใจ ทั้งขนาดหน้าจอและพาเนล พร้อมเทคนิคเลือกสเปกที่เหมาะกับการใช้งาน...",
    date: "07 ส.ค. 2568",
    image: "/images/Art1.jpg"
  },
  {
    id: 2,
    title: "5 วิธีเพิ่มความเร็วเน็ต เร่งสปีดอินเท็ตไม่ง้อใครใน 5 นาที",
    summary: "เน็ตช้าไม่ทันใจ ลอง 5 วิธีเพิ่มความเร็วเน็ตในบ้านแบบไม่ต้องเปลี่ยนแพ็กเกจ...",
    date: "08 ต.ค. 2568",
    image: "/images/Art2.jpg"
  },
  {
    id: 3,
    title: "คอมไฟเข้าแต่เปิดไม่ติด แก้เองได้ ลองทำ 3 ขั้นตอนก่อนซ่อม",
    summary: "เปิดคอมไม่ติด ไม่ต้องรีบส่งร้าน! มาดูวิธีเช็กง่าย ๆ ด้วยตัวเองภายในไม่กี่นาที...",
    date: "08 ต.ค. 2568",
    image: "/images/Art3.jpg"
  }
]

const goToArticle = id => router.push(`/article/${id}`)
</script>

<style scoped>
.dashboard {
  width: 100%;
  text-align: center;
}

/* ---------- 🔹 สินค้า ---------- */
.product-section {
  margin-top: 40px;
  padding: 20px;
  position: relative;
}
.slider-box {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.product-slider {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 20px;
  scrollbar-width: none;
}
.product-slider::-webkit-scrollbar {
  display: none;
}
.product-card {
  flex: 0 0 220px;
  color: inherit;
  text-decoration: none;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  padding: 12px;
  transition: 0.3s;
}
.product-card:hover {
  transform: translateY(-4px);
}
.product-image {
  width: 100%;
  height: 180px;
  border-radius: 12px;
  object-fit: contain;
}
.product-name {
  font-size: 0.95rem;
  margin: 8px 0 4px;
  height: 40px;
  overflow: hidden;
}
.product-price {
  color: #ff4757;
  font-weight: bold;
  font-size: 1.1rem;
}

/* 🔹 ปุ่มเลื่อนซ้าย-ขวา */
.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: white;
  border: none;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  border-radius: 50%;
  width: 45px;
  height: 45px;
  font-size: 2rem;
  cursor: pointer;
  z-index: 10;
  transition: 0.3s;
}
.nav-btn:hover {
  background: #f1f1f1;
}
.left {
  left: 5px;
}
.right {
  right: 5px;
}

/* ---------- 🔹 Popup ---------- */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}
.popup-content {
  position: relative;
  max-width: 500px;
  width: 90%;
}
.close-btn {
  position: absolute;
  top: -15px;
  right: -15px;
  background: #ff4757;
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 28px;
  cursor: pointer;
}
.popup-inner {
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
}
.popup-image {
  width: 100%;
  height: auto;
  object-fit: cover;
}

/* ---------- 🔹 Slider ---------- */
.slider-container {
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 20px 0;
}
.slider {
  display: flex;
  transition: transform 0.8s ease-in-out;
}
.slide {
  min-width: 100%;
  display: flex;
  justify-content: center;
}
.slide img {
  width: 95%;
  max-width: 1567px;
  height: auto;
  border-radius: 24px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
  object-fit: cover;
}
.dots {
  position: absolute;
  bottom: 15px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}
.dot {
  width: 10px;
  height: 10px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  cursor: pointer;
}
.dot.active {
  background: white;
  transform: scale(1.2);
}

/* ---------- 🔹 Promo ---------- */
.promo-section {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 25px;
  margin-top: 25px;
  flex-wrap: wrap;
}
.promo-card {
  flex: 1 1 30%;
  display: flex;
  justify-content: center;
}
.promo-card img {
  width: 95%;
  max-width: 480px;
  height: auto;
  border-radius: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
}

/* ---------- 🔹 บทความ (Articles) ---------- */
.dashboard .v-card-text {
  text-align: left !important;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.title-fixed {
  min-height: 48px; /* ให้หัวข้อเท่ากันประมาณ 2 บรรทัด */
  overflow: hidden;
  line-height: 1.3;
}

.summary-fixed {
  min-height: 60px; /* ให้เนื้อหาสรุปเท่ากันประมาณ 3 บรรทัด */
  overflow: hidden;
  color: #555;
  line-height: 1.4;
}

.article-card {
  transition: box-shadow 0.3s;
}
.article-card:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}
</style>
