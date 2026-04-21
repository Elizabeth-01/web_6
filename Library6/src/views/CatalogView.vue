<script setup lang="ts">
import { ref, computed } from 'vue';
import { useFavoritesStore } from '../stores/useFavoritesStore';
import BookCard from '../components/BookCard.vue';

const store = useFavoritesStore();
const searchQuery = ref('');

const filteredBooks = computed(() => {
  if (!searchQuery.value) return store.books; // Якщо поле порожнє — показуємо все

  return store.books.filter(book => {
    // 1. Розбиваємо ім'я на масив слів: ["Тарас", "Шевченко"]
    const nameParts = book.author.split(' ');

    // 2. Беремо останнє слово (прізвище) і переводимо в нижній регістр
    const lastName = nameParts[nameParts.length - 1].toLowerCase();

    // 3. Перевіряємо, чи прізвище ПОЧИНАЄТЬСЯ на введений текст
    return lastName.startsWith(searchQuery.value.toLowerCase());
  });
});
</script>

<template>
  <div class="catalog-page">
    <h2>Каталог книг</h2>

    <input
      v-model="searchQuery"
      placeholder="Введіть прізвище автора..."
      class="search-input"
    />

    <div class="catalog-grid">
      <BookCard v-for="book in filteredBooks" :key="book.id" :book="book" />
    </div>
  </div>
</template>

<style scoped>
.search-input {
  padding: 12px;
  width: 500px; /* Збільшили ширину */
  font-size: 16px;
  margin-bottom: 25px;
  border-radius: 8px;
  border: 2px solid #795548; /* Додали колір для акценту */
}
.catalog-grid { display: flex; flex-wrap: wrap; gap: 20px; }
</style>