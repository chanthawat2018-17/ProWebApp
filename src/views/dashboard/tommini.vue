<template>
  <div class="blog-detail">
    <h1>{{ article.title }}</h1>
    <img :src="article.image" alt="blog" class="blog-img" />
    <p>{{ article.content }}</p>

    <router-link to="/">⬅ กลับหน้าแดชบอร์ด</router-link>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRoute } from "vue-router"

const route = useRoute()
const article = ref({})

const blogs = [
  {
    id: 1,
    title: "วิธีเลือกหน้าจอคอมให้ตรงใจ ทั้งขนาด พาเนล และพอร์ตเชื่อมต่อ",
    image: "/images/blog1.jpg",
    content: "รายละเอียดบทความนี้...",
  },
  {
    id: 2,
    title: "5 วิธีเพิ่มความเร็วเน็ต เร่งสปีดเน็ตไม่ง้อช่างใน 5 นาที",
    image: "/images/blog2.jpg",
    content: "รายละเอียดบทความนี้...",
  },
]

onMounted(() => {
  const blogId = Number(route.params.id)
  article.value = blogs.find((b) => b.id === blogId) || {}
})
</script>

<style scoped>
.blog-detail {
  max-width: 900px;
  margin: 50px auto;
  padding: 20px;
}
.blog-img {
  width: 100%;
  border-radius: 16px;
  margin-bottom: 20px;
}
</style>
