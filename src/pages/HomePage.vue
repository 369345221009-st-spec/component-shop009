<template>
  <section>
    <h1>ร้านค้าชุมชนผู้สูงวัย</h1>
    <p>สนับสนุนสินค้าจากกลุ่มแม่บ้านและผู้สูงวัยในชุมชน</p>
    <router-link to="/products">ดูสินค้าทั้งหมด →</router-link>
    <p><router-link to="/about">รู้จักร้านของเรา</router-link></p>

    <!-- สถานะล็อกอินจริงจาก Supabase -->
    <p>สถานะ: {{ user ? 'ล็อกอินแล้ว' : 'ยังไม่ล็อกอิน' }}</p>

    <router-link v-if="!user" to="/login">
      เข้าสู่ระบบ
    </router-link>

    <p v-else>
      ยินดีต้อนรับ {{ user.email }}
    </p>

    <!-- 🧪 ชั่วคราว: ทดสอบ RLS - ลองเพิ่มสินค้าแล้วลบทิ้ง -->
    <p>
      
    </p>

    <p role="status">{{ testMsg }}</p>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { user, addProduct } from '../store.js';

const testMsg = ref('');

async function tryInsert() {
  const problem = await addProduct({
    title: 'ทดสอบ RLS',
    price: 1
  });

  testMsg.value = problem
    ? '❗ ฐานข้อมูลปฏิเสธ: ' + problem
    : '⚠️ เพิ่มได้ — ถ้ายังไม่ได้ล็อกอิน แปลว่า RLS ยังไม่ทำงาน';
}
</script>
