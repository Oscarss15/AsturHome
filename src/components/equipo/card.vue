<template>
  <div class="card" :class="{ flipped: isFlipped }">
    <!-- Frente de la tarjeta -->
    <div class="card-front">
      <img :src="foto" :alt="nombre" class="card-img"/>
      <h3>{{ nombre }}</h3>
      <p>{{ cargo }}</p>
      <button @click="flipCard">Sobre mí</button>
    </div>

    <!-- Reverso de la tarjeta -->
    <div class="card-back">
      <div class="back-header">
        <h3>Sobre {{ nombre }}</h3>
      </div>
      <div class="back-content">
        <p>{{ sobreMi }}</p>
      </div>
     <div class="back-socials">
   <a href="#" class="social-icon"><i class="fa-solid fa-phone"></i></a>
  <a href="#" class="social-icon"><i class="fa-solid fa-envelope"></i></a>
  <a href="#" class="social-icon"><i class="fa-brands fa-linkedin-in"></i></a>
</div>
      <div class="back-footer">
        <button @click="flipCard">Volver</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  nombre: String,
  cargo: String,
  foto: String,
  sobreMi: String
})

const isFlipped = ref(false)

function flipCard() {
  isFlipped.value = !isFlipped.value
}
</script>

<style scoped>
.card {
  width: 350px;
  height: 450px;
  perspective: 1000px;
  margin: 1rem;
  position: relative;
}

.card-front, .card-back {
  width: 100%;
  height: 100%;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 5px 15px var(--primary-color, rgba(0,0,0,0.2));
  backface-visibility: hidden;
  position: absolute;
  top: 0;
  left: 0;
  text-align: center;
  transition: transform 0.6s;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  
}

.card-front {
  transform: rotateY(0deg);
}

.card-back {
  transform: rotateY(180deg);
  display: flex;
  flex-direction: column;
}

.card.flipped .card-front {
  transform: rotateY(-180deg);
}

.card.flipped .card-back {
  transform: rotateY(0deg);
}

/* Layout del reverso según porcentajes */
.back-header {
  height: 10%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.back-content {
  height: 65%;
  overflow-y: auto;
  text-align: justify;
  padding: 0 1rem;
}

.back-socials {
  height: 15%;
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.back-footer {
  height: 10%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card-img {
  width: 90%;
  height: 300px;
  object-fit: cover;
  border-radius: 10px 10px 10px 10px;
}

h3 {
  margin: 0.5rem 0;
  font-family: "Lexend Deca", sans-serif;
}

p {
  margin: 0.5rem 0;
  color: #555;
  font-family: "Lexend Deca", sans-serif;
}

button {
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.5s;
}

button:hover {
  background-color: color-mix(in srgb, var(--primary-color) 40%, white 60%);
}
.back-socials {
  height: 20%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
 
}



.social-icon {
  display: grid;
  grid-template-areas: "center";
  place-items: center;
  font-size: 1.2rem;
  width: 3.5rem;
  aspect-ratio: 1;
  border-radius: 50%;
  color: white;
  background-color: var(--primary-color);
  text-decoration: none;
  transition: color 1s ease, background-color 1s ease; 
}

.social-icon > * {
  grid-area: center;
}

.social-icon:hover {
  color: var(--primary-color);
  background-color: white;
}
@media (max-width: 400px) {
  .card {
    width: 300px;
  }
}
</style>
