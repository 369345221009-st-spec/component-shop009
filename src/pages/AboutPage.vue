<!-- src/pages/AboutPage.vue - หน้าเกี่ยวกับร้าน (สัปดาห์ 2) -->
<template>
  <section>
    <h1 tabindex="-1">เกี่ยวกับร้าน</h1>
    <p>ร้านค้าออนไลน์ของชุมชนผู้สูงวัย รวบรวมสินค้าทำมือคุณภาพดีและของฝากพื้นบ้านจากคนในชุมชน</p>

    <h2>สินค้าของเรา</h2>
    <p v-if="loading">กำลังโหลดรายชื่อสินค้า...</p>
    <ul v-else>
      <li v-for="item in products" :key="item.id">
        {{ item.name }} ({{ item.price }} บาท)
      </li>
    </ul>

    <h2>เวลาเปิดร้านและการจัดส่ง</h2>
    <p>เปิดให้บริการทุกวัน เวลา 08:00 - 17:00 น.</p>
    <p>โปรโมชันพิเศษ: ซื้อครบ {{ FREE_SHIP }} บาท ส่งฟรีทันที!</p>
  </section>
</template>

<script setup>
import { onMounted } from 'vue';
import { products, loading, loadProducts, FREE_SHIP } from '../store.js';

onMounted(() => {
  if (products.value.length === 0) {
    loadProducts();
  }
});
</script>
