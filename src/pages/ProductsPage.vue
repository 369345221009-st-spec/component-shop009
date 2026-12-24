<template>
  <Panel>
    <template #header>🛍️ สินค้าชุมชน</template>

    <p v-if="loading" role="status">⏳ กำลังโหลดสินค้า...</p>
    <div v-else-if="errorMsg" role="alert">
      <p>{{ errorMsg }}</p>
      <button @click="loadProducts">ลองใหม่</button>
    </div>

    
    <ProductCard
      v-else
      v-for="item in products"
      :key="item.id"
      :id="item.id"
      :title="item.title"
      :price="item.price"
      :image="item.image"
      @add="addToCart" />

    <template #footer>
      <p aria-live="polite">🛒 ตะกร้า: {{ itemCount }} ชิ้น · ยอดรวม {{ totalPrice }} บาท</p>
      <p role="status" aria-live="polite">{{ notice }}</p>
      <router-link to="/cart">ไปที่ตะกร้า ➔</router-link>
    </template>
  </Panel>
</template>

<script setup>
import Panel from '../components/Panel.vue';
import ProductCard from '../components/ProductCard.vue';
import {
  products,itemCount,totalPrice,notice,addToCart,
  loading,errorMsg,loadProducts
} from '../store.js';
</script>