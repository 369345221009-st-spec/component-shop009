
import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../pages/HomePage.vue';
import ProductsPage from '../pages/ProductsPage.vue';
import CartPage from '../pages/CartPage.vue';
import ProductDetailPage from '../pages/ProductDetailPage.vue';
import AdminPage from '../pages/AdminPage.vue';
import LoginPage from '../pages/LoginPage.vue';
import { user, authReady } from '../store.js';

// ตารางจับคู่ path -> component
const routes = [
  { path: '/', component: HomePage },
  { path: '/products', component: ProductsPage },
  { path: '/product/:id', component: ProductDetailPage },
  { path: '/cart', component: CartPage },
  { path: '/login', component: LoginPage },
  {
    path: '/admin',
    component: AdminPage,
    meta: { requiresLogin: true }
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// ยามตรวจสอบก่อนเข้าทุกหน้า
router.beforeEach(async (to) => {
  if (to.meta.requiresLogin) {
    // รอให้ตรวจสอบ Session จาก Supabase เสร็จก่อน
    await authReady;

    // ยังไม่ได้ล็อกอิน -> ไปหน้าเข้าสู่ระบบ
    if (!user.value) return '/login';
  }

  // ไม่คืนค่าอะไร = อนุญาตให้ไปต่อ
});

// ทำงานหลังเปลี่ยนหน้าเสร็จ: ย้ายโฟกัสไปที่เนื้อหาหลัก
router.afterEach(() => {
  document.getElementById('main')?.focus();
});

export default router;
