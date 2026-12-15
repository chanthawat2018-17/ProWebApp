<script setup>
const year = new Date().getFullYear()

// แก้ลิงก์ตามต้องการ
const social = {
  facebook:  'https://www.facebook.com/tonnam.tony',
  line:      'https://line.me/',
  tiktok:    'https://www.tiktok.com/',
  instagram: 'https://www.instagram.com/',
  youtube:   'https://www.youtube.com/',
}

const linksAbout = [
  { text: 'ติดต่อเรา', to: '/contactus' },
  { text: 'เกี่ยวกับเรา', to: '/aboutus' },
  { text: 'นโยบายความเป็นส่วนตัว', to: '/privacy' },
]

const linksCustomer = [
  { text: 'สินค้าทั้งหมด', to: '/part' },
  { text: 'จัดสเปกคอม', to: '/build' },
  { text: 'การรับประกันสินค้า', to: '/insurance' },
]
</script>

<template>
  <VFooter height="auto" class="app-footer">
    <VContainer class="py-12">
      <VRow>
        <!-- แบรนด์ + คำอธิบาย -->
        <VCol cols="12" md="4" class="mb-8 mb-md-0">
          <div class="brand">
            <span>CY</span><span class="brand-cpu">CORE</span>
          </div>
          <p class="mt-4 text-muted">
            ถ้าคุณชอบคอมพิวเตอร์ เราคือเพื่อนกัน CYCORE ร้านจำหน่ายอุปกรณ์คอมพิวเตอร์
           รับประกันชิ้น บริการจัดสเปกคอมพิวเตอร์
            ตามการใช้งานในงบประมาณที่ลูกค้าเลือกได้เอง
          </p>
        </VCol>

        <!-- เกี่ยวกับเรา -->
        <VCol cols="12" sm="6" md="3" class="mb-8 mb-md-0">
          <h3 class="section-title">เกี่ยวกับเรา</h3>
          <ul class="link-list">
            <li v-for="(l, i) in linksAbout" :key="i">
              <RouterLink :to="l.to">{{ l.text }}</RouterLink>
            </li>
          </ul>
        </VCol>

        <!-- บริการลูกค้า -->
        <VCol cols="12" sm="6" md="3" class="mb-8 mb-md-0">
          <h3 class="section-title">บริการลูกค้า</h3>
          <ul class="link-list">
            <li v-for="(l, i) in linksCustomer" :key="i">
              <RouterLink :to="l.to">{{ l.text }}</RouterLink>
            </li>
          </ul>
        </VCol>

        <!-- ติดต่อเรา -->
        <VCol cols="12" md="2">
          <h3 class="section-title">ติดต่อเรา</h3>
          <address class="contact">
            999 ตำบล เมือง อำเภอเมืองขอนแก่น ขอนแก่น 26130<br>
            อีเมล: <a href="mailto:Tonnam@cycore.com">Tonnam@cycore.com</a>
          </address>
        </VCol>
      </VRow>

      <VDivider class="my-8" />

      <VRow class="align-center">
        <VCol cols="12" md="6" class="text-center text-md-start">
          <div class="social">
            <VBtn :href="social.facebook" target="_blank" rel="noopener" variant="text" icon aria-label="Facebook">
              <VIcon icon="mdi-facebook" />
            </VBtn>
            <VBtn :href="social.line" target="_blank" rel="noopener" variant="text" icon aria-label="LINE">
              <VIcon icon="mdi-line" />
            </VBtn>
            <VBtn :href="social.youtube" target="_blank" rel="noopener" variant="text" icon aria-label="YouTube">
              <VIcon icon="mdi-youtube" />
            </VBtn>
            <VBtn :href="social.tiktok" target="_blank" rel="noopener" variant="text" icon aria-label="TikTok">
              <VIcon icon="mdi-tiktok" />
            </VBtn>
            <VBtn :href="social.instagram" target="_blank" rel="noopener" variant="text" icon aria-label="Instagram">
              <VIcon icon="mdi-instagram" />
            </VBtn>
          </div>
        </VCol>
        <VCol cols="12" md="6" class="text-center text-md-end">
          <small class="text-muted">© {{ year }} CYCORE. All rights reserved.</small>
        </VCol>
      </VRow>
    </VContainer>
  </VFooter>
</template>

<style scoped>
.app-footer{
  background: #0b0b0b;   /* ดำสนิทสบายตา */
  color: #fff;
}

.text-muted{ color:#e6e6e6; }

.section-title{
  font-weight: 800;
  font-size: 1.5rem;     /* ใกล้เคียงภาพ */
  margin-bottom: .75rem;
}

.link-list{
  list-style: none;
  padding: 0;
  margin: 0;
}
.link-list li{ margin: .35rem 0; }
.link-list a{
  color: #eaeaea;
  text-decoration: none;
}
.link-list a:hover{ text-decoration: underline; }

.brand{
  font-weight: 900;
  font-size: 2rem;
  letter-spacing: .5px;
  display: inline-block;
}
.brand-cpu{ color: #bdbdbd; margin-left: 2px; }

/* ที่อยู่ */
.contact{
  font-style: normal;
  line-height: 1.6;
}
.contact a{ color:#eaeaea; }

/* ปรับระยะห่างไอคอนโซเชียล */
.social :deep(.v-btn){
  margin-right: .25rem;
}
</style>
