<template>
  <section class="pisos-destacados">
    <div class="carousel-header">
      <h2 class="carousel-title">Nuestros pisos más destacados</h2>
      <p class="carousel-subtitle">Explora las mejores propiedades seleccionadas especialmente para ti</p>
    </div>

    <div class="carousel-wrapper">
      <button class="arrow left" @click="prevSlide">&#10094;</button>

      <div class="carousel-container" @mouseenter="pauseAutoplay" @mouseleave="startAutoplay">
        <div
          class="carousel-track"
          :style="{ transform: `translateX(-${currentIndex * (100 / visibleCards)}%)` }"
        >
          <div
            v-for="(property, index) in destacados"
            :key="index"
            class="card-item"
            :class="{ active: index === currentIndex + (visibleCards > 1 ? 1 : 0) }"
          >
            <Card :property="property" />
          </div>
        </div>
      </div>

      <button class="arrow right" @click="nextSlide">&#10095;</button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Card from '../comprarAlquilar/card.vue'
import gijonImg from '/public/img/comprar/gijon.jpg'

const destacados = ref([
  { id: 1, image: gijonImg, neighborhood: 'Centro', price: '250.000 €', bedrooms: 3, bathrooms: 2, area: 90 },
  { id: 2, image: gijonImg, neighborhood: 'La Arena', price: '190.000 €', bedrooms: 2, bathrooms: 1, area: 75 },
  { id: 3, image: gijonImg, neighborhood: 'Viesques', price: '310.000 €', bedrooms: 4, bathrooms: 2, area: 110 },
  { id: 4, image: gijonImg, neighborhood: 'El Llano', price: '165.000 €', bedrooms: 2, bathrooms: 1, area: 70 },
  { id: 5, image: gijonImg, neighborhood: 'Montevil', price: '280.000 €', bedrooms: 3, bathrooms: 2, area: 95 },
  { id: 6, image: gijonImg, neighborhood: 'Somió', price: '420.000 €', bedrooms: 5, bathrooms: 3, area: 150 },
  { id: 7, image: gijonImg, neighborhood: 'Contrueces', price: '210.000 €', bedrooms: 3, bathrooms: 1, area: 80 },
  { id: 8, image: gijonImg, neighborhood: 'La Calzada', price: '170.000 €', bedrooms: 2, bathrooms: 1, area: 72 },
  { id: 9, image: gijonImg, neighborhood: 'Ceares', price: '200.000 €', bedrooms: 3, bathrooms: 2, area: 85 },
  { id: 10, image: gijonImg, neighborhood: 'Tremañes', price: '160.000 €', bedrooms: 2, bathrooms: 1, area: 68 },
])

const visibleCards = 3
const currentIndex = ref(0)
let intervalId = null

const nextSlide = () => {
  if (currentIndex.value < destacados.value.length - visibleCards) {
    currentIndex.value++
  } else {
    currentIndex.value = 0
  }
}

const prevSlide = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  } else {
    currentIndex.value = destacados.value.length - visibleCards
  }
}

const startAutoplay = () => {
  if (!intervalId) {
    intervalId = setInterval(nextSlide, 3000)
  }
}

const pauseAutoplay = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  pauseAutoplay()
})
</script>

<style scoped>
.pisos-destacados {
  height: 90vh;
  width: 100%;
  background-color: var(--secondary-color);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-sizing: border-box;
  padding: 2rem 0;
}

.carousel-header {
  text-align: center;
  margin-bottom: 2rem;
}

.carousel-title {
  font-size: 3rem;
  font-weight: bold;
  color: var(--primary-color);
  margin-bottom: 1rem;
  font-family: 'Lexend Deca', sans-serif;
}

.carousel-subtitle {
  font-size: 1.8rem;
  color: var(--tertiary-color);
  font-family: 'Lexend Deca', sans-serif;
}

.carousel-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 1600px;
  position: relative;
  gap: 2rem;
  padding: 0 3rem;
  box-sizing: border-box;
}

.carousel-container {
  flex: 1;
  overflow: hidden;
}

.carousel-track {
  display: flex;
  transition: transform 0.6s ease-in-out;
}

.card-item {
  flex: 0 0 calc(100% / 3);
  box-sizing: border-box;
  padding: 1rem;
  display: flex;
  justify-content: center;
  transition: transform 0.4s ease, opacity 0.4s ease;
  opacity: 0.7;
  transform: scale(0.9);
}

.card-item.active {
  transform: scale(1.1);
  opacity: 1;
  z-index: 2;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 3rem;
  color: var(--primary-color);
  background: none;
  border: none;
  cursor: pointer;
  z-index: 5;
  transition: transform 0.2s, color 0.3s;
}

.arrow:hover {
  transform: translateY(-50%) scale(1.2);
  color: var(--tertiary-color);
}

.left {
  left: -2rem;
}

.right {
  right: -2rem;
}

/* Responsive: reducción de todo */
@media (max-width: 1024px) {
  .carousel-title { font-size: 2.5rem; }
  .carousel-subtitle { font-size: 1.6rem; }
}

@media (max-width: 768px) {
  .carousel-title { font-size: 2rem; }
  .carousel-subtitle { font-size: 1.2rem; }

  .carousel-wrapper { padding: 0 1rem; }

  .card-item {
    flex: 0 0 100%;
    padding: 0.5rem;
  }

  .card-item.active {
    transform: scale(1.05);
  }

  .arrow { display: none; }
}
</style>
