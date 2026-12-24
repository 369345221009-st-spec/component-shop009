<template>
  <section class="panel">
    <!-- slot ตั้งชื่อ "header" + มีข้อความเริ่มต้นถ้าพ่อไม่เติม -->
    <header class="panel-head">
      <slot name="header">หัวข้อเริ่มต้น</slot>
    </header>

    <!-- slot แบบ default: เนื้อหาหลักที่พ่อยังเข้ามา -->
    <div class="panel-body">
      <slot></slot>
    </div>

    <!-- slot ตั้งชื่อ "footer" -->
    <footer class="panel-foot">
      <slot name="footer"></slot>
    </footer>
  </section>
</template>

<style scoped>
.panel { border: 1px solid #E7E2D6; border-radius: 14px; overflow: hidden; margin: 16px 0; }
.panel-head { background: #0E8C7B; color: #fff; padding: 12px 16px; font-weight: 600; }
.panel-body { padding: 16px; }
.panel-foot { border-top: 1px solid #eee; padding: 12px 16px; background: #FBFAF6; }
</style>