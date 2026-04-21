<script setup lang="ts">
import { useFavoritesStore } from '../stores/useFavoritesStore';
const store = useFavoritesStore();
</script>

<template>
  <div class="favorites-wrapper">
    <div class="favorites-card">
      <h2>Ваше обране</h2>
      <div v-if="store.favorites.length === 0">Список поки порожній.</div>
      <ul v-else>
        <li v-for="book in store.favorites" :key="book.id">
          {{ book.title }} — {{ book.author }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.favorites-wrapper { padding: 40px; display: flex; justify-content: center; }
.favorites-card {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  width: 100%;
  max-width: 600px;
}
</style>