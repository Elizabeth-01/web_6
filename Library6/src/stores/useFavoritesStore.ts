import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Book } from '../types'; // Імпортуємо наш інтерфейс

export const useFavoritesStore = defineStore('favorites', () => {
  // Початкові дані (ваші книги)
  const books = ref<Book[]>([
    { id: 1, author: "Тарас Шевченко", title: "Кобзар", year: 1840, genre: "Поезія", available: true },
    { id: 2, author: "Ліна Костенко", title: "Маруся Чурай", year: 1979, genre: "Роман", available: true },
    { id: 3, author: "Іван Франко", title: "Захар Беркут", year: 1883, genre: "Повість", available: false },
    { id: 4, author: "Леся Українка", title: "Лісова пісня", year: 1911, genre: "Драма", available: true },
    { id: 5, author: "Панас Мирний", title: "Хіба ревуть воли", year: 1880, genre: "Роман", available: true },
    { id: 6, author: "Ольга Кобилянська", title: "Земля", year: 1902, genre: "Повість", available: true }
  ]);

  const favorites = ref<Book[]>([]);

  // Дія для додавання/видалення з обраного
  function toggleFavorite(book: Book) {
    const index = favorites.value.findIndex(b => b.id === book.id);
    if (index > -1) {
      favorites.value.splice(index, 1);
    } else {
      favorites.value.push(book);
    }
  }

  // Обчислювана властивість для підрахунку обраних
  const favoritesCount = computed(() => favorites.value.length);

  return { books, favorites, toggleFavorite, favoritesCount };
});