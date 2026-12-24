
<template>
  <section>
    <h1>หลังบ้าน (เฉพาะผู้ดูแล)</h1>
    <p>จำนวนสินค้าในร้าน: {{ products.length }} รายการ</p>
    <p>ยอดสุทธิในตะกร้าตอนนี้: {{ netTotal }} บาท</p>

    <h2>เพิ่มสินค้าใหม่</h2>

    <form @submit.prevent="submitProduct">
      <p>
        <label for="new-title">ชื่อสินค้า </label>
        <input id="new-title" v-model.trim="newTitle" required>
      </p>

      <p>
        <label for="new-price">ราคา (บาท) </label>
        <input
          id="new-price"
          v-model.number="newPrice"
          type="number"
          min="0"
          required
        >
      </p>

      <p>
        <label for="new-image">ลิงก์รูปภาพ (ไม่บังคับ) </label>
        <input id="new-image" v-model.trim="newImage" type="url">
      </p>

      <button type="submit" :disabled="saving">
        {{ saving ? 'กำลังบันทึก...' : 'บันทึกสินค้า' }}
      </button>
    </form>

    <p role="status" aria-live="polite">{{ formMsg }}</p>

    <h2>จัดการสินค้า</h2>

    <table>
      <caption>สินค้าในร้าน {{ products.length }} รายการ</caption>

      <thead>
        <tr>
          <th scope="col">ชื่อสินค้า</th>
          <th scope="col">ราคา</th>
          <th scope="col">จัดการ</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="p in products" :key="p.id">
          <td>{{ p.title }}</td>
          <td>{{ p.price }} บาท</td>

          <td>
            <button
              type="button"
              @click="setPrice(p)"
              :aria-label="`ตั้งราคาสินค้า ${p.title}`"
            >
              ✏️ ตั้งราคา
            </button>

            <button
              type="button"
              @click="changePrice(p, 10)"
              :aria-label="`เพิ่มราคาสินค้า ${p.title} 10 บาท`"
            >
              เพิ่ม 10
            </button>

            <button
              type="button"
              @click="changePrice(p, -10)"
              :disabled="p.price < 10"
              :aria-label="`ลดราคาสินค้า ${p.title} 10 บาท`"
            >
              ลด 10
            </button>

            <button
              type="button"
              @click="removeProduct(p)"
              :aria-label="`ลบสินค้า ${p.title}`"
            >
              🗑️ ลบ
            </button>
          </td>
        </tr>

        <tr v-if="products.length === 0">
          <td colspan="3">ยังไม่มีสินค้าในร้าน</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import {
  products,
  netTotal,
  addProduct,
  updatePrice,
  deleteProduct
} from '../store.js';

const newTitle = ref('');
const newPrice = ref(0);
const newImage = ref('');
const saving = ref(false);
const formMsg = ref('');

async function submitProduct() {
  saving.value = true;

  try {
    const problem = await addProduct({
      title: newTitle.value,
      price: newPrice.value,
      image: newImage.value
    });

    if (problem) {
      formMsg.value = '❌ บันทึกไม่สำเร็จ: ' + problem;
      return;
    }

    formMsg.value = `✅ เพิ่ม "${newTitle.value}" แล้ว`;
    newTitle.value = '';
    newPrice.value = 0;
    newImage.value = '';
  } catch (error) {
    formMsg.value = '❌ บันทึกไม่สำเร็จ: ' + error.message;
  } finally {
    saving.value = false;
  }
}

// ตั้งราคาใหม่ด้วย prompt()
async function setPrice(p) {
  const input = prompt(
    `ตั้งราคาใหม่สำหรับ "${p.title}"`,
    String(p.price)
  );

  // กดยกเลิก ไม่ทำอะไร
  if (input === null) return;

  const value = input.trim();
  const newPrice = Number(value);

  // ต้องกรอกข้อมูลและเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป
  if (
    value === '' ||
    !Number.isFinite(newPrice) ||
    !Number.isInteger(newPrice) ||
    newPrice < 0
  ) {
    formMsg.value = '❌ ราคาต้องเป็นจำนวนเต็มตั้งแต่ 0 บาทขึ้นไป';
    return;
  }

  const problem = await updatePrice(p.id, newPrice);

  formMsg.value = problem
    ? '❌ แก้ไขไม่สำเร็จ: ' + problem
    : `✅ ตั้งราคา "${p.title}" เป็น ${newPrice} บาทแล้ว`;
}

async function changePrice(p, step) {
  const newPrice = p.price + step;

  if (newPrice < 0 || !Number.isInteger(newPrice)) return;

  const problem = await updatePrice(p.id, newPrice);

  formMsg.value = problem
    ? '❌ แก้ไขไม่สำเร็จ: ' + problem
    : `✅ ${p.title} ราคาใหม่ ${newPrice} บาท`;
}

async function removeProduct(p) {
  if (!confirm(`ลบสินค้า "${p.title}" ออกจากร้านจริงหรือไม่?`)) {
    return;
  }

  const problem = await deleteProduct(p.id);

  formMsg.value = problem
    ? '❌ ลบไม่สำเร็จ: ' + problem
    : `🗑️ ลบ "${p.title}" แล้ว`;
}
</script>
