<script setup>
import Footer from '@/layouts/components/Footer.vue'
import TopNavItems from '@/layouts/components/TopNavItems.vue'
import NavbarThemeSwitcher from '@/layouts/components/NavbarThemeSwitcher.vue'
import UserProfile from '@/layouts/components/UserProfile.vue'
import NavbarCart from '@/layouts/components/NavbarCart.vue'
import logo from '@/assets/images/logo-full.png'
</script>

<template>
  <div class="layout-wrapper layout-navbar-top layout-footer-static">
    <!-- 👉 Navbar -->
    <header class="layout-navbar navbar-blur">
      <!-- ✅ ใช้ grid 3 คอลัมน์: ซ้ายโลโก้ | กลางเมนู | ขวาไอคอน -->
      <div class="navbar-grid">
        <!-- ซ้าย: โลโก้ -->
        <div class="nav-left">
          <RouterLink to="/dashboard" class="d-flex align-center text-decoration-none">
            <img :src="logo" alt="CYCORE" height="40" class="me-3" />
          </RouterLink>
        </div>

        <!-- กลาง: เมนู -->
        <div class="nav-center">
          <TopNavItems />
        </div>

        <!-- ขวา: ไอคอนต่าง ๆ -->
        <div class="nav-right">
          <NavbarCart />
          <NavbarThemeSwitcher />
          <UserProfile />
        </div>
      </div>
    </header>

    <!-- 👉 Main Content -->
    <main class="layout-page-content">
      <div class="page-content-container">
        <slot />
      </div>
    </main>

    <!-- 👉 Footer -->
    <Footer />
  </div>
</template>

<style lang="scss">
@use "@layouts/styles/mixins";

/* ─────────────── Layout Structure ─────────────── */
.layout-wrapper.layout-navbar-top {
  display: flex;
  flex-direction: column;
  min-block-size: 100dvh;
  background-color: rgb(var(--v-theme-background));

  /* Navbar ส่วนบน */
  .layout-navbar {
    position: sticky;
    top: 0;
    z-index: 10;
    backdrop-filter: blur(6px);
    background-color: rgba(255, 255, 255, 0.8);
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  }

  /* Main content */
  .layout-page-content {
    flex-grow: 1;
    display: flex;
    justify-content: center;

    .page-content-container {
      @include mixins.boxed-content;
      width: 100%;
      padding-inline: 16px;
      margin-top: 24px;
      margin-bottom: 24px;
    }
  }

  footer {
    margin-top: auto;
  }
}

/* ─────────────── Navbar 3 คอลัมน์ ─────────────── */
.navbar-grid {
  display: grid;
  grid-template-columns: auto 1fr auto; /* ซ้าย | กลาง | ขวา */
  align-items: center;
  gap: 12px;
  width: 100%;
  padding-block: 8px;

  /* ใช้มิกซิน boxed-content เพื่อให้ตรงกลางตามธีม */
  @include mixins.boxed-content;
}

/* กลาง: เมนูอยู่กึ่งกลางจริง ๆ */
.nav-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* ปุ่มขวาเว้นระยะ */
.nav-right .v-btn {
  margin-inline-start: 4px;
}

/* มือถือ: ให้เมนูชิดซ้ายเล็กน้อย */
@media (max-width: 960px) {
  .nav-center {
    justify-content: flex-start;
  }
}

/* Hover effect สำหรับเมนู */
.navbar-grid .v-btn.text-high-emphasis {
  font-weight: 500;
  &:hover {
    color: rgb(var(--v-theme-primary));
  }
}
.nav-right {
  display: flex;
  align-items: center;
  gap: 6px;

  /* ให้ทุกไอคอนและ avatar อยู่ตรงแนวกลาง */
}
</style>
