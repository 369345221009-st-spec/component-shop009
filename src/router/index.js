import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../pages/HomePage.vue';
import ProductsPage from '../pages/ProductsPage.vue';
import CartPage from '../pages/CartPage.vue';
import AboutPage from '../pages/AboutPage.vue';
import ProductDetailPage from '../pages/ProductDetailPage.vue';
import AdminPage from '../pages/AdminPage.vue';
import LoginPage from '../pages/LoginPage.vue';
import { user, authReady } from '../store.js';

const routes = [
    { path: '/', component: HomePage },
    { path: '/products', component: ProductsPage },
    { path: '/product/:id', component: ProductDetailPage },
    { path: '/cart', component: CartPage },
    { path: '/about', component: AboutPage },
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

router.beforeEach(async(to) => {
    if (to.meta.requiresLogin) {
        await authReady;
        if (!user.value) return '/login';
    }
});

router.afterEach(() => {
    const mainEl = document.getElementById('main');
    if (mainEl) mainEl.focus();
});

export default router;