<script setup>
import VerticalNavSectionTitle from '@/@layouts/components/VerticalNavSectionTitle.vue';
import VerticalNavLink from '@layouts/components/VerticalNavLink.vue';
</script>

<template>
  
  <!-- 👉 Apps & Pages -->
  <VerticalNavSectionTitle
    :item="{
      heading: ' หน้าหลัก',
    }"
  />

  <VerticalNavLink
    :item="{
      title: 'part สินค้า',
      icon: 'mdi-desktop-tower-monitor',
      to: '/part',
    }"
  />

  <VerticalNavLink
    :item="{
      title: 'Build สเปกคอม',
      icon: 'mdi-desktop-tower',
      to: '/build',
    }"
  />
  
  <!-- 👉 Finance -->
  <VerticalNavSectionTitle
    :item="{
      heading: 'การเงิน',
    }"
  />

  

  <VerticalNavLink
    :item="{
      title: 'ธุรกรรมย้อนหลัง',
      icon: 'mdi-credit-card-clock-outline',
      to: '/transaction',
    }"
  />

  <!-- 👉 User Interface -->
  <VerticalNavSectionTitle
    :item="{
      heading: 'เกี่ยวกับเรา',
    }"
  />
  
  <VerticalNavLink
    :item="{
      title: 'เกี่ยวกับเรา',
      icon: 'mdi-message-text-outline',
      to: '/AboutUs',
    }"
  />
  
  <VerticalNavLink
    :item="{
      title: 'ติดต่อเรา',
      icon: 'mdi-face-agent',
      to: '/Contactus',
    }"
  />
  <VerticalNavSectionTitle
    :item="{
      heading: 'การประกันสินค้า',
    }"
  />
  <VerticalNavLink
    :item="{
      title: 'การประกันสินค้า',
      icon: 'mdi-basket-check',
      to: '/insurance',
    }"
  />
  <VerticalNavSectionTitle
    :item="{
      heading: 'นโยบายส่วนตัว',
    }"
  />
  <VerticalNavLink
    :item="{
      title: 'นโยบายความเป็นส่วนตัว',
      icon: 'mdi-shield-account',
      to: '/Privacy',
    }"
  />
</template>
