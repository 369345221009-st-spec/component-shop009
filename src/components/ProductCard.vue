<template>
  <div class="product-card">
    <img :src="image" :alt="title" class="product-image" />
    <h3>{{ title }}</h3>
    <p>ราคา {{ price }} บาท</p>
    
    <!-- ลิงก์ไปหน้ารายละเอียดของสินค้าชิ้นนี้ เช่น /product/2 -->
    <router-link :to="'/product/' + id">ดูรายละเอียด</router-link>
    
    <p class="desc">{{ desc }}</p>
    <button @click="$emit('add', { id, title, price })">🛒 เพิ่มลงตะกร้า</button>
  </div>
</template>

<script setup>
defineProps({
  id: Number,
  title: String,
  price: Number,
  image: String,
  desc: String
});

defineEmits(['add']);
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 12px;
}
.product-image {
  width: 100%;
  max-width: 200px;
  height: auto;
  border-radius: 4px;
}
.desc {
  color: #666;
  font-size: 0.9em;
}
</style>