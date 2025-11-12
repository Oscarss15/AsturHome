<template>
  <div tabindex="0">
    <!-- Grid de tarjetas -->
    <div class="cards-container">
      <Card 
        v-for="(property, index) in paginatedProperties" 
        :key="index" 
        :property="property" 
      />
    </div>

    <!-- Paginación dinámica -->
    <div class="pagination">
      <!-- Primera página -->
      <button @click="goToFirstPage" :disabled="currentPage === 1" class="nav-btn">
        &laquo;&laquo;
      </button>

      <!-- Anterior -->
      <button @click="prevPage" :disabled="currentPage === 1" class="nav-btn">
        &laquo;
      </button>

      <!-- Botones de páginas dinámicos -->
      <button 
        v-for="page in visiblePages" 
        :key="page" 
        @click="goToPage(page)" 
        :class="['page-btn', { active: currentPage === page }]">
        {{ page }}
      </button>

      <!-- Siguiente -->
      <button @click="nextPage" :disabled="currentPage === totalPages" class="nav-btn">
        &raquo;
      </button>

      <!-- Última página -->
      <button @click="goToLastPage" :disabled="currentPage === totalPages" class="nav-btn">
        &raquo;&raquo;
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import Card from './card.vue';
import gijonImg from '/public/img/comprar/gijon.jpg';

// Datos de ejemplo con ID único
const properties = Array.from({ length: 80 }, (_, i) => ({
  id: i + 1, // 🔹 ID único necesario para la navegación
  image: gijonImg,
  neighborhood: `Barrio ${i + 1}`,
  price: `${200000 + i * 1000} €`,
  bedrooms: 2 + (i % 3),
  bathrooms: 1 + (i % 2),
  area: 80 + i * 5,
}));

const itemsPerPage = 10;
const currentPage = ref(1);
const totalPages = Math.ceil(properties.length / itemsPerPage);

// Tarjetas visibles en la página actual
const paginatedProperties = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return properties.slice(start, end);
});

// Máximo de botones en el índice según pantalla
const maxIndexButtons = ref(5);

const updateMaxButtons = () => {
  if (window.innerWidth <= 600) {
    maxIndexButtons.value = 3; // móvil
  } else {
    maxIndexButtons.value = 5; // escritorio
  }
};

onMounted(() => {
  updateMaxButtons();
  window.addEventListener('resize', updateMaxButtons);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateMaxButtons);
});

// Funciones de navegación
function nextPage() { if (currentPage.value < totalPages) currentPage.value++; }
function prevPage() { if (currentPage.value > 1) currentPage.value--; }
function goToPage(page) { currentPage.value = page; }
function goToFirstPage() { currentPage.value = 1; }
function goToLastPage() { currentPage.value = totalPages; }

// Páginas visibles (máximo según maxIndexButtons)
const visiblePages = computed(() => {
  const half = Math.floor(maxIndexButtons.value / 2);
  let start = currentPage.value - half;
  let end = currentPage.value + half;

  if (maxIndexButtons.value % 2 === 0) {
    end -= 1; // ajuste para número par
  }

  if (start < 1) {
    end += 1 - start;
    start = 1;
  }
  if (end > totalPages) {
    start -= end - totalPages;
    end = totalPages;
  }
  start = Math.max(start, 1);

  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);
  return pages;
});
</script>

<style scoped>
/* ⬇️ Tus estilos intactos */
.cards-container {
  display: grid;
  gap: 20px;
  padding: 20px;
  grid-template-columns: repeat(5, 1fr);
  justify-items: center;
}

@media (max-width: 1024px) {
  .cards-container { grid-template-columns: repeat(2, 1fr); justify-items: center; }
}

@media (max-width: 600px) {
  .cards-container { grid-template-columns: 1fr; justify-items: center; }
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin: 20px 0;
}

.page-btn,
.nav-btn {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.2s ease;
}

.page-btn {
  background-color: #eee;
  color: #333;
}

.page-btn:hover {
  background-color: #ddd;
}

.page-btn.active {
  background-color: var(--primary-color);
  color: white;
}

.nav-btn {
  background-color: var(--primary-color);
  color: white;
}

.nav-btn:disabled {
  background-color: gray;
  cursor: not-allowed;
}
</style>
