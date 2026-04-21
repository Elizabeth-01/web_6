<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <header>
    <nav>
      <RouterLink to="/">Головна</RouterLink> |
      <RouterLink to="/catalog">Каталог</RouterLink> |
      <RouterLink to="/favorites">Обране</RouterLink> </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>

<style scoped>
nav {
  padding: 15px;
  background: rgba(240, 240, 240, 0.9);
  text-align: center;
}
nav a { margin: 0 10px; text-decoration: none; color: #333; font-weight: bold; }

:global(body) {
  margin: 0;
  padding: 0;
  /* Використовуємо @ для шляху до src */
  background-image: url('фон.avif');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  min-height: 100vh;
}
</style>