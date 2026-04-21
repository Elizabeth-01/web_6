<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useFavoritesStore } from '../stores/useFavoritesStore';

const route = useRoute();
const store = useFavoritesStore();

// Шукаємо книгу за ID, який прийшов з URL (наприклад /book/1)
const bookId = Number(route.params.id);
const book = store.books.find(b => b.id === bookId);
</script>

<template>
  <div class="detail-page">
    <div v-if="book" class="detail-card">
      <h1>{{ book.title }}</h1>
      <p><strong>Автор:</strong> {{ book.author }}</p>
      <p><strong>Рік видання:</strong> {{ book.year }}</p>
      <p><strong>Жанр:</strong> {{ book.genre }}</p>
      <button @click="store.toggleFavorite(book)">
        Додати до обраного
      </button>
    </div>
    <div v-else class="detail-card">
      <h2>Книгу не знайдено!</h2>
    </div>
  </div>
</template>

<style scoped>
.detail-page {
  display: flex;
  justify-content: center; /* Центруємо блок посередині */
  padding: 40px;
}

.detail-card {
  background: white; /* БІЛИЙ ФОН */
  padding: 30px;
  border-radius: 15px; /* Заокруглені кути */
  box-shadow: 0 4px 15px rgba(0,0,0,0.2); /* Тінь для виділення на фоні */
  max-width: 500px;
  width: 100%;
}

button {
  margin-top: 20px;
  padding: 10px 20px;
  cursor: pointer;
}
</style>