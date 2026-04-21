<script setup lang="ts">
import type { Book } from '../types';
import { useFavoritesStore } from '../stores/useFavoritesStore';

const props = defineProps<{ book: Book }>();
const store = useFavoritesStore();
</script>

<template>
  <div class="book-card">
    <h3>{{ book.title }}</h3>
    <p>Автор: {{ book.author }}</p>

    <button @click="store.toggleFavorite(book)">
      {{ store.favorites.find(b => b.id === book.id) ? 'Видалити з обраного' : 'Додати в обране' }}
    </button>

    <RouterLink :to="'/book/' + book.id" class="details-link">Детальніше</RouterLink>
  </div>
</template>

<style scoped>
.book-card { background: white; padding: 15px; border-radius: 8px; border: 1px solid #ccc; }
.details-link { display: block; margin-top: 10px; color: blue; }
</style>