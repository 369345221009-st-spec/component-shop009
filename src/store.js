
import { ref, reactive, computed, watch } from 'vue';
import { supabase } from './supabase.js';

export const products = ref([]);
export const loading = ref(true);
export const errorMsg = ref('');

export const cart = ref([]);
export const notice = ref('');
export const FREE_SHIP = 200;

export const auth = reactive({ loggedIn: false });

export const totalPrice = computed(() =>
  cart.value.reduce((sum, item) => sum + item.price, 0)
);

export const itemCount = computed(() => cart.value.length);

export const shippingFee = computed(() => {
  if (itemCount.value === 0) return 0;
  return totalPrice.value >= FREE_SHIP ? 0 : 30;
});

export const netTotal = computed(() =>
  totalPrice.value + shippingFee.value
);

export const progress = computed(() =>
  Math.min(100, Math.round(totalPrice.value / FREE_SHIP * 100))
);

export const remaining = computed(() =>
  Math.max(0, FREE_SHIP - totalPrice.value)
);

watch(totalPrice, (newVal, oldVal) => {
  if (newVal >= FREE_SHIP && oldVal < FREE_SHIP) {
    notice.value = 'ยอดถึง 200 บาทแล้ว – ส่งฟรีทันที!';
  } else if (newVal < FREE_SHIP) {
    notice.value = '';
  }
});

export function addToCart(product) {
  cart.value.push(product);
}

export function clearCart() {
  cart.value = [];
}

export function toggleLogin() {
  auth.loggedIn = !auth.loggedIn;
}

export async function loadProducts() {
  if (products.value.length === 0) loading.value = true;

  errorMsg.value = '';

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('price');

  if (error) {
    errorMsg.value = 'โหลดสินค้าไม่สำเร็จ กรุณาลองใหม่';
    console.error(error);
  } else {
    products.value = data;
  }

  loading.value = false;
}

export async function addProduct(newItem) {
  const { error } = await supabase.from('products').insert(newItem);

  if (error) return error.message;

  await loadProducts();
  return '';
}

export const liveMsg = ref('');
let channel = null;

export function startRealtime() {
  if (channel) return;

  channel = supabase
    .channel('products-changes')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'products' },
      () => {
        liveMsg.value = '🔔 มีการอัปเดตสินค้า – แสดงข้อมูลล่าสุดแล้ว';

        setTimeout(() => {
          liveMsg.value = '';
        }, 5000);

        loadProducts();
      }
    )
    .subscribe();
}

export function stopRealtime() {
  if (channel) {
    supabase.removeChannel(channel);
    channel = null;
  }
}

export const user = ref(null);

export const authReady = supabase.auth.getSession().then(({ data }) => {
  user.value = data.session?.user ?? null;
});

supabase.auth.onAuthStateChange((event, session) => {
  user.value = session?.user ?? null;
});

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  return error ? error.message : '';
}

export async function signOut() {
  await supabase.auth.signOut();
}

// --------- แก้ไข / ลบสินค้า (Update / Delete) ---------

export async function updatePrice(id, newPrice) {
  const { data, error } = await supabase
    .from('products')
    .update({ price: newPrice })
    .eq('id', id)
    .select();

  if (error) return error.message;
  if (data.length === 0) {
    return 'ไม่มีสิทธิ์แก้ไข (ยังไม่ได้ล็อกอิน?) หรือไม่พบสินค้า';
  }

  await loadProducts();
  return '';
}

export async function deleteProduct(id) {
  const { data, error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
    .select();

  if (error) return error.message;
  if (data.length === 0) {
    return 'ไม่มีสิทธิ์ลบ (ยังไม่ได้ล็อกอิน?) หรือไม่พบสินค้า';
  }

  await loadProducts();
  return '';
}
