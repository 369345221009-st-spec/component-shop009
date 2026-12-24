
<template>
  <nav aria-label="เมนูหลัก">
    <!-- เมนูหลัก -->
    <router-link to="/">หน้าแรก</router-link>
    <router-link to="/products">สินค้า</router-link>
    <router-link to="/cart">ตะกร้า ({{ itemCount }})</router-link>

    <!-- ซ่อนเมนูหลังบ้านถ้ายังไม่ได้ล็อกอิน -->
    <router-link v-if="user" to="/admin">หลังบ้าน</router-link>

    <!-- เข้าสู่ระบบ / ออกจากระบบ -->
    <router-link v-if="!user" to="/login">เข้าสู่ระบบ</router-link>

    <span v-else>
      👤 {{ user.email }}
      <button @click="logout">ออกจากระบบ</button>
    </span>
  </nav>

  <p class="live" role="status" aria-live="polite">
    {{ liveMsg }}
  </p>

  <!-- หน้าปัจจุบันจะแสดงตรง router-view -->
  <main id="main" tabindex="-1">
    <router-view />
  </main>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import {
  itemCount,
  loadProducts,
  liveMsg,
  startRealtime,
  stopRealtime,
  user,
  signOut
} from './store.js';

const router = useRouter();

async function logout() {
  const { error } = await import('./supabase.js')
    .then(({ supabase }) => supabase.auth.signOut());

  if (error) {
    console.error('ออกจากระบบไม่สำเร็จ:', error.message);
    return;
  }

  router.push('/');
}

onMounted(() => {
  loadProducts();
  startRealtime();
});

onUnmounted(stopRealtime);
</script>

<style>
nav {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  padding: 12px 0;
  border-bottom: 1px solid #e7e2d6;
}

nav a {
  padding: 6px 12px;
  border-radius: 8px;
  text-decoration: none;
}

/* เมนูหน้าที่เปิดอยู่ */
nav a.router-link-exact-active {
  background: #0E8C7B;
  color: #fff;
}

main:focus {
  outline: none;
}
</style>
